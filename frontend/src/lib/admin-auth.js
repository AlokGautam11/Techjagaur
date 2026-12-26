import jwt from 'jsonwebtoken';
import connectDB from './db';
import User from '@/models/User';
import { HttpError, validId } from './api-errors';
export function jwtSecret() {
  if (!process.env.JWT_SECRET) throw new HttpError(503, 'Admin authentication is not configured.');
  return process.env.JWT_SECRET;
}
export async function requireAdmin(request) {
  const header = request.headers.get('authorization') || '';
  if (!header.startsWith('Bearer ')) throw new HttpError(401, 'Please sign in as an administrator.');
  let payload;
  const secret = jwtSecret();
  try {
    payload = jwt.verify(header.slice(7), secret, {
      algorithms: ['HS256']
    });
  } catch {
    throw new HttpError(401, 'Your session has expired. Please sign in again.');
  }
  if (!payload || typeof payload !== 'object') throw new HttpError(401, 'Invalid session.');
  try {
    validId(String(payload.id));
  } catch {
    throw new HttpError(401, 'Invalid session.');
  }
  await connectDB();
  const user = await User.findById(payload.id).select('_id name email role passwordChangedAt').lean();
  if (!user || user.role !== 'Admin') throw new HttpError(403, 'Administrator access is required.');
  if (user.passwordChangedAt && payload.iat < Math.floor(new Date(user.passwordChangedAt).getTime() / 1000)) {
    throw new HttpError(401, 'Please sign in again with your current password.');
  }
  return user;
}
