import { NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import Course from '@/models/Course';
import { requireAdmin } from '@/lib/admin-auth';
import { apiError, HttpError } from '@/lib/api-errors';
import { readCourse, cleanupNewImage } from '@/lib/course-input';
export const dynamic = 'force-dynamic';
export async function GET(request) {
  try {
    const admin = new URL(request.url).searchParams.get('admin') === '1';
    if (admin) await requireAdmin(request);else await connectDB();
    const records = await Course.find(admin ? {} : {
      isPublished: {
        $ne: false
      }
    }).sort({
      sortOrder: 1,
      createdAt: 1
    }).lean();
    return NextResponse.json(records, {
      headers: {
        'Cache-Control': 'no-store'
      }
    });
  } catch (error) {
    return apiError(error);
  }
}
export async function POST(request) {
  let value;
  try {
    await requireAdmin(request);
    value = await readCourse(request);
    if (value.slug && (await Course.exists({
      slug: value.slug
    }))) throw new HttpError(409, 'This course slug is already in use.');
    const record = await Course.create(value);
    return NextResponse.json(record, {
      status: 201
    });
  } catch (error) {
    await cleanupNewImage(value);
    return apiError(error);
  }
}
