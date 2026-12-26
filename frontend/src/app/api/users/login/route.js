import { NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import User from '@/models/User';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { jwtSecret } from '@/lib/admin-auth';
import { apiError, HttpError, readJSON, text } from '@/lib/api-errors';
import { rateLimit } from '@/lib/rate-limit';
export async function POST(request) {
  try {
    rateLimit(request, 'admin-login', 10, 15 * 60 * 1000);
    const {
      email,
      password
    } = await readJSON(request);
    if (typeof password !== 'string' || password.length > 128 || !text(email, 254)) throw new HttpError(400, 'Enter your email and password.');
    const secret = jwtSecret();
    await connectDB();
    const user = await User.findOne({
      email: text(email, 254).toLowerCase()
    });
    if (!user || user.role !== 'Admin' || !(await bcrypt.compare(password, user.password))) throw new HttpError(401, 'Invalid administrator credentials.');
    const token = jwt.sign({
      id: String(user._id)
    }, secret, {
      algorithm: 'HS256',
      expiresIn: '8h'
    });
    return NextResponse.json({
      _id: String(user._id),
      name: user.name,
      email: user.email,
      role: user.role,
      token
    }, {
      headers: {
        'Cache-Control': 'no-store'
      }
    });
  } catch (error) {
    return apiError(error);
  }
}
