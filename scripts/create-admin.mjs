
import { randomBytes, scryptSync } from 'node:crypto';
import { createInterface } from 'node:readline/promises';

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!url || !key) {
  throw new Error('Supabase URL or service role key is missing.');
}

const rl = createInterface({
  input: process.stdin,
  output: process.stdout,
});

try {
  const password = await rl.question('Enter new admin password (minimum 12 characters): ');

  if (password.length < 12 || password.length > 256) {
    throw new Error('Password must be 12–256 characters.');
  }

  const email = 'admin@vedtechservices.in';
  const salt = randomBytes(16).toString('hex');
  const passwordHash = `scrypt$${salt}$${scryptSync(password, salt, 64).toString('hex')}`;

  const headers = {
    apikey: key,
    Authorization: `Bearer ${key}`,
    'Content-Type': 'application/json',
  };

  const existing = await fetch(
    `${url}/rest/v1/admin_users?email=eq.${encodeURIComponent(email)}&select=id,email`,
    { headers }
  );

  if (!existing.ok) throw new Error(await existing.text());

  const records = await existing.json();

  if (records.length) {
    throw new Error('This admin email already exists. No changes made.');
  }

  const response = await fetch(`${url}/rest/v1/admin_users`, {
    method: 'POST',
    headers: { ...headers, Prefer: 'return=representation' },
    body: JSON.stringify({
      email,
      password_hash: passwordHash,
      full_name: 'Chandan Kumar Yajee',
      role: 'super_admin',
      is_active: true,
      totp_enabled: false,
    }),
  });

  if (!response.ok) throw new Error(await response.text());

  console.log('New Super Admin created successfully.');
  console.log('Email:', email);
} finally {
  rl.close();
}
