import { NextResponse } from 'next/server';
import { randomBytes, scryptSync, timingSafeEqual } from 'node:crypto';
import { currentAdmin, reviewDb } from '@/lib/reviewServer';

export const dynamic = 'force-dynamic';

const allowedRoles = new Set([
  'super_admin',
  'full_access_admin',
  'support_admin',
  'billing_admin',
]);

function response(data: unknown, status = 200) {
  return NextResponse.json(data, {
    status,
    headers: { 'Cache-Control': 'no-store' },
  });
}

function originAllowed(request: Request) {
  const origin = request.headers.get('origin');
  return !(origin && origin !== new URL(request.url).origin)
    && request.headers.get('sec-fetch-site') !== 'cross-site';
}

function verifyBootstrapSecret(received: unknown) {
  const expected = process.env.BOOTSTRAP_ADMIN_SECRET;
  if (typeof received !== 'string' || !expected || expected.length < 32) return false;
  const a = Buffer.from(received);
  const b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
}

function hashPassword(password: string) {
  const salt = randomBytes(16).toString('hex');
  return `scrypt$${salt}$${scryptSync(password, salt, 64).toString('hex')}`;
}

export async function POST(request: Request) {
  if (!originAllowed(request)) return response({ error: 'Invalid request origin.' }, 403);

  try {
    const payload = await request.json();
    const { email, password, full_name, role, bootstrap_secret } = payload ?? {};

    if (
      typeof email !== 'string' || email.trim().length < 3 || email.length > 254 ||
      typeof password !== 'string' || password.length < 12 || password.length > 256 ||
      typeof full_name !== 'string' || full_name.trim().length < 2 || full_name.length > 120
    ) {
      return response({ error: 'Invalid input. Password must be 12–256 characters.' }, 400);
    }

    const normalizedEmail = email.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
      return response({ error: 'Invalid email address.' }, 400);
    }

    const db = reviewDb();
    const password_hash = hashPassword(password);

    // Bootstrap mode: only the first administrator can be created this way.
    if (verifyBootstrapSecret(bootstrap_secret)) {
      const { data, error } = await db.rpc('bootstrap_first_admin', {
        p_email: normalizedEmail,
        p_password_hash: password_hash,
        p_full_name: full_name.trim(),
      });

      if (error) {
        return response({ error: 'Bootstrap failed or bootstrap is already locked.' }, 409);
      }

      return response({ success: true, id: data, role: 'super_admin' }, 201);
    }

    // Normal mode: an active Super Admin session is required.
    const admin = await currentAdmin();
    if (!admin) return response({ error: 'Authentication required.' }, 401);
    if (admin.role !== 'super_admin') {
      return response({ error: 'Super Admin access required.' }, 403);
    }

    if (typeof role !== 'string' || !allowedRoles.has(role)) {
      return response({ error: 'Invalid administrator role.' }, 400);
    }

    const { data: created, error } = await db
      .from('admin_users')
      .insert({
        email: normalizedEmail,
        password_hash,
        full_name: full_name.trim(),
        role,
        is_active: true,
        totp_enabled: false,
        totp_secret: null,
      })
      .select('id,email,full_name,role,is_active,created_at')
      .single();

    if (error) {
      if (error.code === '23505') return response({ error: 'An administrator with this email already exists.' }, 409);
      return response({ error: 'Administrator creation failed.' }, 500);
    }

    return response({ success: true, admin: created }, 201);
  } catch {
    return response({ error: 'Request failed.' }, 400);
  }
}


