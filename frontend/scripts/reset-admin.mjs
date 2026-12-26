import { randomBytes } from 'node:crypto';
import { createRequire } from 'node:module';
import nextEnv from '@next/env';
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

nextEnv.loadEnvConfig(process.cwd());
const require = createRequire(import.meta.url);
const User = require('../src/models/User.js');
const args = process.argv.slice(2);
const emailIndex = args.indexOf('--email');
const email = emailIndex >= 0 ? args[emailIndex + 1]?.trim() : '';
const verifyIndex = args.indexOf('--verify-url');
const verifyUrl = verifyIndex >= 0 ? args[verifyIndex + 1] : 'http://127.0.0.1:3002';

try {
  if (!args.includes('--apply')) throw new Error('Run with --apply to reset the administrator password. Use --email if multiple administrators exist.');
  if (emailIndex >= 0 && (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))) throw new Error('Supply a valid address after --email.');
  if (!process.env.MONGO_URI) throw new Error('MONGO_URI is not configured.');
  const origin = new URL(verifyUrl);
  if (!['http:', 'https:'].includes(origin.protocol) || !['localhost', '127.0.0.1', '[::1]'].includes(origin.hostname) || origin.username || origin.password) {
    throw new Error('Login verification must use a local application URL.');
  }

  await mongoose.connect(process.env.MONGO_URI, { serverSelectionTimeoutMS: 10000 });
  const candidates = await User.find({ role: 'Admin', ...(email ? { email } : {}) }).limit(2);
  if (!candidates.length) throw new Error('No matching administrator account exists. No user was created or changed.');
  if (candidates.length !== 1) throw new Error('Multiple administrators exist. Choose one explicitly with --email.');
  const admin = candidates[0];
  const password = `TJ!${randomBytes(18).toString('base64url')}8a`;
  admin.password = await bcrypt.hash(password, 12);
  admin.passwordChangedAt = new Date();
  await admin.save();

  // Only the hash is stored. The generated password is printed once for the account owner.
  const saved = await User.findById(admin._id).select('password');
  const hashVerified = await bcrypt.compare(password, saved.password);
  let loginVerified = false;
  try {
    const response = await fetch(new URL('/api/users/login', origin), {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: admin.email, password }), signal: AbortSignal.timeout(15000),
    });
    if (response.ok) {
      const result = await response.json();
      const session = await fetch(new URL('/api/admin/session', origin), {
        headers: { Authorization: `Bearer ${result.token}` }, signal: AbortSignal.timeout(15000),
      });
      loginVerified = session.ok && result.role === 'Admin';
    }
  } catch { /* The password is still reset if the local application is offline. */ }
  console.log(JSON.stringify({ reset: true, email: admin.email, password, hashVerified, loginVerified }, null, 2));
} catch (error) {
  console.error('Administrator reset failed:', error.name === 'MongooseServerSelectionError' ? 'Database connection is unavailable.' : error.message);
  process.exitCode = 1;
} finally { await mongoose.disconnect(); }
