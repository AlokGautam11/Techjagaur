import { NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import Enquiry from '@/models/Enquiry';
import Course from '@/models/Course';
import { requireAdmin } from '@/lib/admin-auth';
import { apiError, HttpError, readJSON, text } from '@/lib/api-errors';
import { rateLimit } from '@/lib/rate-limit';
export async function GET(request) {
  try {
    await requireAdmin(request);
    return NextResponse.json(await Enquiry.find().sort({
      createdAt: -1
    }).lean(), {
      headers: {
        'Cache-Control': 'no-store'
      }
    });
  } catch (error) {
    return apiError(error);
  }
}
export async function POST(request) {
  try {
    rateLimit(request, 'enquiry', 8, 10 * 60 * 1000);
    const body = await readJSON(request, 6000);
    if (body.website) throw new HttpError(400, 'Unable to submit this enquiry.');
    const value = {
      name: text(body.name, 100),
      phone: text(body.phone, 30).replace(/[\s()-]/g, ''),
      email: text(body.email, 254).toLowerCase(),
      courseInterested: text(body.courseInterested, 150) || 'Help me choose',
      message: text(body.message, 2000),
      status: 'Pending'
    };
    if (!value.name || !/^([6-9]\d{9}|\+91[6-9]\d{9})$/.test(value.phone)) throw new HttpError(400, 'Enter your name and a valid Indian mobile number.');
    if (value.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.email)) throw new HttpError(400, 'Enter a valid email address.');
    await connectDB();
    if (!['Help me choose', 'General Enquiry', 'General'].includes(value.courseInterested) && !(await Course.exists({
      title: value.courseInterested,
      isPublished: {
        $ne: false
      }
    }))) throw new HttpError(400, 'That program is no longer available. Please choose a current program.');
    const record = await Enquiry.create(value);
    return NextResponse.json({
      id: String(record._id),
      message: 'Your enquiry has been received.'
    }, {
      status: 201
    });
  } catch (error) {
    return apiError(error);
  }
}
