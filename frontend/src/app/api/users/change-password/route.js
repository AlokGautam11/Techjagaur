import { NextResponse } from 'next/server';
import User from '@/models/User';
import bcrypt from 'bcryptjs';
import { requireAdmin } from '@/lib/admin-auth';
import { apiError, HttpError, readJSON } from '@/lib/api-errors';
import { rateLimit } from '@/lib/rate-limit';
export async function POST(request) {
  try {
    rateLimit(request, 'password-change', 8, 15 * 60 * 1000);
    const admin = await requireAdmin(request);
    const {
      currentPassword,
      newPassword
    } = await readJSON(request);
    if (typeof currentPassword !== 'string' || typeof newPassword !== 'string' || newPassword.length < 10 || Buffer.byteLength(newPassword) > 72) throw new HttpError(400, 'Use a new password of at least 10 characters and at most 72 bytes.');
    const user = await User.findById(admin._id);
    if (!(await bcrypt.compare(currentPassword, user.password))) throw new HttpError(400, 'Current password is incorrect.');
    user.password = await bcrypt.hash(newPassword, 12);
    user.passwordChangedAt = new Date();
    await user.save();
    return NextResponse.json({
      message: 'Password updated. Please sign in again.'
    });
  } catch (error) {
    return apiError(error);
  }
}
