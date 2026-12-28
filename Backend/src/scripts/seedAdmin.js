import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';
import { connectDB } from '../config/db.js';
import Admin from '../models/Admin.js';

dotenv.config();

const seedAdmin = async () => {
  const email = process.env.ADMIN_EMAIL;
  const password = process.env.ADMIN_PASSWORD;
  const name = process.env.ADMIN_NAME || 'Erukala Srihari';

  if (!email || !password) {
    throw new Error('ADMIN_EMAIL and ADMIN_PASSWORD must be set in .env');
  }

  await connectDB(process.env.MONGODB_URI);

  const existing = await Admin.findOne({ email: email.toLowerCase().trim() });
  if (existing) {
    console.log(`Admin already exists: ${existing.email}`);
    process.exit(0);
  }

  const adminCount = await Admin.countDocuments();
  if (adminCount > 0) {
    console.log('An admin account already exists. Single-admin policy enforced.');
    process.exit(0);
  }

  const passwordHash = await bcrypt.hash(password, 12);
  const created = await Admin.create({
    name,
    email: email.toLowerCase().trim(),
    passwordHash,
  });

  console.log(`Admin initialized: ${created.email}`);
  process.exit(0);
};

seedAdmin().catch((error) => {
  console.error('Admin seed failed:', error);
  process.exit(1);
});
