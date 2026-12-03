import {
  Globe, GraduationCap, MapPin, ShoppingCart, Dumbbell, Building2,
  BookOpen, Cpu, Sparkles, HeartPulse, Utensils, Scissors, UtensilsCrossed,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

export interface PortfolioProject {
  id: number;
  name: string;
  slug: string;
  category: string;
  description: string;
  image: string;
  link: string;
  tech: string[];
  features: string[];
  icon: LucideIcon;
  color: string;
  testimonial: { text: string; author: string; role: string };
  caseStudy: { challenge: string; solution: string; result: string };
}

const portfolioProjects: PortfolioProject[] = [
//   {
//     id: 1,
//     name: "VedTech Services",
//     slug: "vedtech-services",
//     category: "Company Website",
//     description: "Professional IT services company website with modern design, service showcase, and client testimonials. Built with React, TypeScript, and Tailwind CSS.",
//     image: "https://miaoda-site-img.s3cdn.medo.dev/images/KLing_e4b0aec3-2ed3-456a-a3f0-e7e03bd46a72.jpg",
//     link: "https://vedtechservices.in/",
//     tech: ["React", "TypeScript", "Tailwind CSS", "Supabase"],
//     features: ["Responsive Design", "SEO Optimized", "Fast Loading", "Modern UI"],
//     icon: Globe,
//     color: "from-blue-500 to-cyan-500",
//     testimonial: { text: "VedTech built us a stunning website that truly represents our brand and drives client conversions.", author: "Chandan Kumar Yajee", role: "Founder, VedTech Services" },
//     caseStudy: { challenge: "Needed a professional web presence to attract enterprise clients across India.", solution: "Built a responsive React + Supabase site with service pages, CRM integration, and AMC portal.", result: "200% increase in inbound leads within 3 months of launch." }
//   },
  {
    id: 2,
    name: "VedArambh — A Sanatan Initiative",
    slug: "vedarambh-a-sanatan-initiative",
    category: "E-Learning Platform",
    description: "Comprehensive online learning platform for Vedic education with course management, student enrollment, and interactive learning modules.",
    image: "/images/VedArambh.png",
    link: "https://vedarambhin.vercel.app/",
    tech: ["Next.js", "React", "MongoDB", "Node.js"],
    features: ["Course Management", "Student Portal", "Payment Integration", "Admin Dashboard"],
    icon: GraduationCap,
    color: "from-purple-500 to-pink-500",
    testimonial: { text: "The platform perfectly captures the essence of Vedic learning with a modern, accessible interface.", author: "Arpit Singh Parihar", role: "Founder, VedArambh" },
    caseStudy: { challenge: "Bridging traditional Vedic education with modern digital learners.", solution: "Developed a full LMS with video lessons, Sanskrit modules, and multi-device support.", result: "500+ students enrolled in the first month after launch." }
  },
//   {
//     id: 3,
//     name: "Explore Bihar",
//     slug: "explore-bihar",
//     category: "Tourism Portal",
//     description: "A vibrant tourism portal showcasing the heritage, culture, and travel destinations of Bihar, helping visitors explore hidden gems across the state.",
//     image: "https://miaoda-site-img.s3cdn.medo.dev/images/KLing_4f5f9d98-cb73-446f-8602-e735ce9d09e2.jpg",
//     link: "https://app-9zmiaritk935.appmedo.com",
//     tech: ["React", "TypeScript", "Tailwind CSS", "Supabase"],
//     features: ["Destination Listings", "Travel Guides", "Interactive Maps", "Photo Gallery"],
//     icon: MapPin,
//     color: "from-green-500 to-teal-500",
//     testimonial: { text: "Finally a platform that showcases Bihar's real beauty. The design is vibrant and the content is engaging.", author: "Rajiv Kumar", role: "Tourism Enthusiast, Patna" },
//     caseStudy: { challenge: "Bihar lacked a modern digital tourism platform to attract visitors.", solution: "Built a full portal with destination guides, photo galleries, and travel tips.", result: "10,000+ page views in the first two weeks post-launch." }
//   },
//   {
//     id: 4,
//     name: "VedArambh Mart",
//     slug: "vedarambh-mart",
//     category: "E-Commerce",
//     description: "Full-featured e-commerce platform with product catalog, shopping cart, payment gateway integration, and order management system.",
//     image: "https://miaoda-site-img.s3cdn.medo.dev/images/KLing_16c6cce9-b651-48a2-90d7-32337177a6b1.jpg",
//     link: "https://app-9gbc95t8hhq9.appmedo.com",
//     tech: ["React", "Node.js", "PostgreSQL", "Stripe"],
//     features: ["Product Catalog", "Shopping Cart", "Payment Gateway", "Order Tracking"],
//     icon: ShoppingCart,
//     color: "from-orange-500 to-amber-500",
//     testimonial: { text: "Our sales doubled after launching VedArambh Mart. The checkout process is seamless.", author: "Priya Sharma", role: "Store Owner, VedArambh Mart" },
//     caseStudy: { challenge: "Needed a scalable online store to sell Vedic and spiritual products nationwide.", solution: "Built a full e-commerce platform with Stripe payments, inventory management, and order tracking.", result: "150+ orders processed in the first month with zero downtime." }
//   },
//   {
//     id: 5,
//     name: "Gurushishya Public School",
//     slug: "gurushishya-public-school",
//     category: "School Management",
//     description: "Complete school management solution with student information system, attendance tracking, grade management, and parent portal.",
//     image: "https://miaoda-site-img.s3cdn.medo.dev/images/KLing_f2e49064-dd13-4267-9ec1-9edde6f60c7e.jpg",
//     link: "https://app-9d204bkggf0h.appmedo.com",
//     tech: ["React", "Supabase", "TypeScript", "Tailwind"],
//     features: ["Student Management", "Attendance System", "Grade Tracking", "Parent Portal"],
//     icon: GraduationCap,
//     color: "from-orange-500 to-red-500",
//     testimonial: { text: "Managing 800+ students is now effortless. Parents love the real-time attendance updates.", author: "Principal Verma", role: "Gurushishya Public School" },
//     caseStudy: { challenge: "Manual record-keeping was causing errors and delays in a school with 800+ students.", solution: "Deployed a full SMS with digital attendance, grade cards, fee management, and parent portal.", result: "Admin workload reduced by 60%; parent satisfaction improved significantly." }
//   },
  {
    id: 6,
    name: "VED FITNESS",
    slug: "ved-fitness",
    category: "Gym Management",
    description: "Modern gym management platform with membership management, workout tracking, payment processing, and trainer scheduling.",
    image: "/images/VEDFITNESS.png",
    link: "https://ved-fitness.vercel.app/",
    tech: ["React", "Firebase", "Tailwind", "Chart.js"],
    features: ["Membership Management", "Workout Tracking", "Payment System", "Trainer Portal"],
    icon: Dumbbell,
    color: "from-red-500 to-pink-500",
    testimonial: { text: "VED FITNESS software transformed how we run our gym. Renewals and billing are now fully automated.", author: "Vikram Singh", role: "Owner, VED FITNESS" },
    caseStudy: { challenge: "Manual membership tracking led to revenue leakage and scheduling conflicts.", solution: "Built an all-in-one gym platform with automated renewals, trainer slots, and workout logs.", result: "Membership renewal rate increased by 40% within 2 months." }
  },
//   {
//     id: 7,
//     name: "VedArambh Group",
//     slug: "vedarambh-group",
//     category: "Company Website",
//     description: "Professional corporate website showcasing company services, portfolio, team members, and client testimonials with modern design.",
//     image: "https://miaoda-site-img.s3cdn.medo.dev/images/KLing_e028bd8a-6917-4f33-9866-edeb9e1ba0a0.jpg",
//     link: "https://app-82srpbr0v9xd.appmedo.com/",
//     tech: ["React", "TypeScript", "Vite", "Tailwind CSS"],
//     features: ["Portfolio Showcase", "Team Section", "Service Pages", "Contact Forms"],
//     icon: Building2,
//     color: "from-indigo-500 to-purple-500",
//     testimonial: { text: "Our new website reflects our group's stature. Enquiries have increased significantly.", author: "MD, VedArambh Group", role: "Managing Director" },
//     caseStudy: { challenge: "An outdated corporate website was harming brand perception for a growing group.", solution: "Redesigned with a premium corporate aesthetic, service showcases, and lead capture forms.", result: "Bounce rate dropped by 45%; enquiry form submissions tripled." }
//   },
//   {
//     id: 8,
//     name: "College Management System",
//     slug: "college-management-system",
//     category: "College Management",
//     description: "End-to-end college administration platform covering student records, faculty management, timetable scheduling, and examination management.",
//     image: "https://miaoda-site-img.s3cdn.medo.dev/images/KLing_e9381e76-0487-4fa3-8074-19842c5c360c.jpg",
//     link: "https://app-8t84np01ksu9.appmedo.com",
//     tech: ["React", "Supabase", "TypeScript", "Tailwind"],
//     features: ["Student Records", "Faculty Portal", "Timetable System", "Exam Management"],
//     icon: GraduationCap,
//     color: "from-cyan-500 to-blue-500",
//     testimonial: { text: "End-to-end college administration is now digital. Examination management alone saves us weeks of effort.", author: "Registrar", role: "College Administration" },
//     caseStudy: { challenge: "College relied on spreadsheets for timetabling and exam scheduling causing frequent errors.", solution: "Built an ERP-style CMS with automated timetable generation and digital mark entry.", result: "Exam result processing time cut from 2 weeks to 2 days." }
//   },
//   {
//     id: 9,
//     name: "Vedarambh Learning Language",
//     slug: "vedarambh-learning-language",
//     category: "Coaching Site",
//     description: "Interactive language coaching website offering structured course content, live sessions, and progress tracking for learners of all levels.",
//     image: "https://miaoda-site-img.s3cdn.medo.dev/images/KLing_10d6a8cc-3624-4d2f-ba57-76a0709a727c.jpg",
//     link: "https://app-99gy8ue2nwu9.appmedo.com",
//     tech: ["React", "Supabase", "Tailwind", "Vite"],
//     features: ["Course Listings", "Live Sessions", "Progress Tracking", "Student Dashboard"],
//     icon: BookOpen,
//     color: "from-violet-500 to-indigo-500",
//     testimonial: { text: "The platform made learning Sanskrit accessible and fun. The progress tracker keeps students motivated.", author: "Language Trainer", role: "Vedarambh Learning" },
//     caseStudy: { challenge: "Language coaching was limited to physical classes with no digital reach.", solution: "Built an online coaching portal with live session scheduling and structured course content.", result: "Enrolled 300+ remote learners within 6 weeks of going live." }
//   },
//   {
//     id: 10,
//     name: "IT Management System",
//     slug: "it-management-system",
//     category: "IT Management",
//     description: "Centralised IT asset and service management system for tracking hardware inventory, support tickets, and maintenance schedules.",
//     image: "https://miaoda-site-img.s3cdn.medo.dev/images/KLing_d7a71210-933a-4c20-9575-19685e0192b2.jpg",
//     link: "https://app-9d1ic5zguu4h.appmedo.com",
//     tech: ["React", "TypeScript", "Supabase", "Tailwind"],
//     features: ["Asset Tracking", "Ticket Management", "Maintenance Logs", "Reports & Analytics"],
//     icon: Cpu,
//     color: "from-slate-500 to-blue-500",
//     testimonial: { text: "Tracking 500+ IT assets across departments used to be a nightmare. Not anymore.", author: "IT Head", role: "Enterprise Client" },
//     caseStudy: { challenge: "Enterprise client had no visibility into IT asset lifecycle or support ticket status.", solution: "Deployed a centralised ITMS with asset tagging, ticket routing, and SLA dashboards.", result: "IT incident resolution time reduced by 35%." }
//   },
//   {
//     id: 11,
//     name: "Beauty Parlour",
//     slug: "beauty-parlour",
//     category: "Beauty & Wellness",
//     description: "Elegant beauty parlour website with service listings, online appointment booking, stylist profiles, and client gallery.",
//     image: "https://miaoda-site-img.s3cdn.medo.dev/images/KLing_c86762e6-307a-46b8-a02e-2d41e1336cb6.jpg",
//     link: "https://app-9grz3x2dsf0h.appmedo.com",
//     tech: ["React", "Supabase", "Tailwind", "Vite"],
//     features: ["Service Catalogue", "Appointment Booking", "Stylist Profiles", "Gallery"],
//     icon: Sparkles,
//     color: "from-pink-500 to-rose-500",
//     testimonial: { text: "No-shows dropped drastically after we launched online bookings. Clients love the reminder system.", author: "Salon Owner", role: "Beauty Parlour" },
//     caseStudy: { challenge: "Walk-in only model caused revenue loss due to no-shows and scheduling conflicts.", solution: "Built an online booking system with stylist selection, reminders, and a service catalogue.", result: "No-show rate decreased by 50%; monthly bookings increased by 35%." }
//   },
//   {
//     id: 12,
//     name: "Vedarambh Learning Platform",
//     slug: "vedarambh-learning-platform",
//     category: "E-Learning Platform",
//     description: "Full-featured e-learning platform with multi-course management, video lessons, assessments, certificates, and student progress dashboards.",
//     image: "https://miaoda-site-img.s3cdn.medo.dev/images/KLing_d72e8eb0-da62-4bf4-884a-4a689512f8c8.jpg",
//     link: "https://app-7vh9c6jdo3cz.appmedo.com",
//     tech: ["React", "Node.js", "Supabase", "Tailwind"],
//     features: ["Multi-Course Portal", "Video Lessons", "Assessments & Quizzes", "Certificates"],
//     icon: BookOpen,
//     color: "from-emerald-500 to-green-500",
//     testimonial: { text: "Our full learning platform is the best investment we made. Students love the certificate feature.", author: "Platform Director", role: "Vedarambh Learning" },
//     caseStudy: { challenge: "Needed a scalable LMS to host 50+ courses for thousands of students simultaneously.", solution: "Built a robust LMS with video hosting, quiz engine, auto-grading, and certificate generation.", result: "1,000+ active learners; 95% course completion rate." }
//   },
//   {
//     id: 13,
//     name: "VedArambh Coaching Center",
//     slug: "vedarambh-coaching-center",
//     category: "Coaching Site",
//     description: "Professional coaching centre website with batch management, study materials, doubt-clearing sessions, and student performance tracking.",
//     image: "https://miaoda-site-img.s3cdn.medo.dev/images/KLing_e9140d2f-35ab-4bc9-bd97-baa8f8bfbc23.jpg",
//     link: "https://app-9j7w69fc8nb5.appmedo.com",
//     tech: ["React", "Supabase", "TypeScript", "Tailwind"],
//     features: ["Batch Management", "Study Materials", "Doubt Sessions", "Performance Reports"],
//     icon: GraduationCap,
//     color: "from-yellow-500 to-orange-500",
//     testimonial: { text: "Managing 20 batches and 400 students is now completely stress-free with this system.", author: "Center Director", role: "VedArambh Coaching" },
//     caseStudy: { challenge: "Coaching centre struggled to manage multiple batches and share study materials efficiently.", solution: "Deployed a batch management portal with digital study resources and doubt-clearing sessions.", result: "Student pass rate improved by 25%; admin effort halved." }
//   },
//   {
//     id: 14,
//     name: "Hospital Management Software",
//     slug: "hospital-management-software",
//     category: "Healthcare",
//     description: "Comprehensive hospital management software covering patient registration, OPD/IPD management, doctor scheduling, billing, and medical records.",
//     image: "https://miaoda-site-img.s3cdn.medo.dev/images/KLing_2ae10b7d-585b-4edf-8f26-23c6665eab2d.jpg",
//     link: "https://app-bsfwui384a2p.appmedo.com",
//     tech: ["React", "Supabase", "TypeScript", "Tailwind"],
//     features: ["Patient Registration", "OPD/IPD Management", "Doctor Scheduling", "Billing System"],
//     icon: HeartPulse,
//     color: "from-red-500 to-rose-500",
//     testimonial: { text: "Patient waiting times reduced and billing errors are now zero. This software is a game-changer.", author: "Hospital Administrator", role: "Multi-specialty Hospital" },
//     caseStudy: { challenge: "Hospital paperwork caused long waiting times and frequent billing errors.", solution: "Implemented a full HMS with digital registration, OPD queues, and automated billing with GST.", result: "Patient processing time cut by 55%; billing accuracy reached 100%." }
//   },
//   {
//     id: 15,
//     name: "Restaurant Management System",
//     slug: "restaurant-management-system",
//     category: "Restaurant Management",
//     description: "Full-stack restaurant management system with table booking, digital menu, order management, kitchen display, and billing with GST support.",
//     image: "https://miaoda-site-img.s3cdn.medo.dev/images/KLing_444e0e4c-4894-44f6-af7c-594e42cc48c8.jpg",
//     link: "https://app-bdycsxwvkmwx.appmedo.com",
//     tech: ["React", "Supabase", "TypeScript", "Tailwind"],
//     features: ["Table Booking", "Digital Menu", "Order Management", "GST Billing"],
//     icon: Utensils,
//     color: "from-amber-500 to-yellow-500",
//     testimonial: { text: "Table management and kitchen display have transformed our service speed and customer experience.", author: "Restaurant Owner", role: "RMS Client" },
//     caseStudy: { challenge: "Peak-hour mismanagement led to order delays and customer dissatisfaction.", solution: "Built a full RMS with real-time kitchen display, table management, and digital menu.", result: "Order fulfilment speed improved by 40%; table turnover rate increased." }
//   },
//   {
//     id: 16,
//     name: "Professional Tailoring Services",
//     slug: "professional-tailoring-services",
//     category: "Fashion & Tailoring",
//     description: "Modern tailoring business website with service catalogue, custom measurement booking, order status tracking, and client testimonials.",
//     image: "https://miaoda-site-img.s3cdn.medo.dev/images/KLing_197f2b54-c3dc-43ca-9a81-12bafc739ff3.jpg",
//     link: "https://app-b6s9hrt0e0w1.appmedo.com",
//     tech: ["React", "Supabase", "Tailwind", "Vite"],
//     features: ["Service Catalogue", "Custom Booking", "Order Tracking", "Client Reviews"],
//     icon: Scissors,
//     color: "from-teal-500 to-cyan-500",
//     testimonial: { text: "Our clients now book online and track their orders live. Business has never been this organised.", author: "Master Tailor", role: "Professional Tailoring" },
//     caseStudy: { challenge: "Custom tailoring orders were hard to track and clients had no visibility on delivery status.", solution: "Built a booking site with custom measurement forms, order status tracking, and SMS notifications.", result: "Customer satisfaction score rose from 3.5 to 4.8 out of 5." }
//   },
//   {
//     id: 17,
//     name: "FoodMart — Food Delivered",
//     slug: "foodmart-food-delivered",
//     category: "Food Delivery",
//     description: "Fast food delivery platform featuring restaurant listings, real-time order tracking, cart management, and seamless payment checkout.",
//     image: "https://miaoda-site-img.s3cdn.medo.dev/images/KLing_f11ac0d9-1a2f-4c21-bb5e-86f0532dcb21.jpg",
//     link: "https://app-awsgr5vo114x.appmedo.com",
//     tech: ["React", "Supabase", "TypeScript", "Tailwind"],
//     features: ["Restaurant Listings", "Real-time Tracking", "Cart & Checkout", "Payment Gateway"],
//     icon: UtensilsCrossed,
//     color: "from-orange-500 to-red-500",
//     testimonial: { text: "FoodMart went live in record time. The real-time tracking feature is loved by every customer.", author: "FoodMart Founder", role: "Food Delivery Startup" },
//     caseStudy: { challenge: "Local restaurants lacked a unified platform to reach online customers.", solution: "Built a multi-restaurant delivery platform with real-time GPS tracking and Razorpay checkout.", result: "50+ restaurants onboarded; 1,000+ orders in the first month." }
//   },
  {
    id: 18,
    name: "Voice Assistant",
    slug: "Voice-Assistant-AI",
    category: "Voice Assistant AI",
    description: "Voice Assistant AI is a cutting-edge application that leverages advanced speech recognition and natural language processing to provide users with an intuitive and interactive voice-controlled experience. It allows users to perform tasks, access information, and control smart devices using voice commands.",
    image: "/voice-assistant-ai.png",
    link: "https://voice-assistant-pearl.vercel.app/",
    tech: ["React", "Supabase", "JavaScript", "Tailwind"],
    features: ["Voice Commands", "Smart Device Control", "Information Retrieval", "Task Automation"],
    icon: Sparkles,
    color: "from-purple-500 to-pink-500",
    testimonial: { text: "Voice Assistant AI has transformed the way I interact with my devices. It's incredibly responsive and accurate.", author: "Tech Enthusiast", role: "User" },
    caseStudy: { challenge: "Users needed a more natural and efficient way to interact with their devices without relying on traditional input methods.", solution: "Developed a voice-controlled AI assistant that understands and executes user commands seamlessly.", result: "Increased user engagement and satisfaction, with a 30% reduction in task completion time." }
  },
  {
    id: 19,
    name: "Fly Nexa",
    slug: "fly-nexa",
    category: "Company Website",
    description: "Fly Nexa is a modern company website that showcases the services and products offered by the organization. It provides a seamless user experience with a focus on aesthetics and functionality.",
    image: "/fly-nexa.png",
    link: "https://fly-nexa-x15r.vercel.app/",
    tech: ["React", "Next.js", "Tailwind"],
    features: ["Modern Design", "Responsive Layout", "User-Friendly Interface", "Performance Optimized"],
    icon: Globe,
    color: "from-green-500 to-teal-500",
    testimonial: { text: "Fly Nexa has been a great asset for our company's online presence.", author: "Business Owner", role: "Client" },
    caseStudy: { challenge: "There was a need for a modern, responsive website that could effectively showcase our services and attract new customers.", solution: "Developed a visually appealing and user-friendly company website using cutting-edge web technologies.", result: "Increased brand awareness and generated a 25% increase in leads." }
  }
];

export const portfolioCategories = ["All", "Company Website", "E-Learning Platform", "Tourism Portal", "E-Commerce", "School Management", "Gym Management", "College Management", "Coaching Site", "IT Management", "Beauty & Wellness", "Healthcare", "Restaurant Management", "Fashion & Tailoring", "Food Delivery"];

export default portfolioProjects;
