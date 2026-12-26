import { NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import Course from '@/models/Course';
import { requireAdmin } from '@/lib/admin-auth';
import { apiError, validId, HttpError } from '@/lib/api-errors';
import { readCourse, cleanupNewImage } from '@/lib/course-input';
export async function GET(request, {
  params
}) {
  try {
    const {
      id
    } = await params;
    validId(id);
    await connectDB();
    const record = await Course.findOne({
      _id: id,
      isPublished: {
        $ne: false
      }
    }).lean();
    if (!record) throw new HttpError(404, 'Course not found.');
    return NextResponse.json(record, {
      headers: {
        'Cache-Control': 'no-store'
      }
    });
  } catch (error) {
    return apiError(error);
  }
}
export async function PUT(request, {
  params
}) {
  let value, previous;
  try {
    await requireAdmin(request);
    const {
      id
    } = await params;
    validId(id);
    previous = await Course.findById(id).lean();
    if (!previous) throw new HttpError(404, 'Course not found.');
    value = await readCourse(request, previous);
    if (value.slug && (await Course.exists({
      slug: value.slug,
      _id: {
        $ne: id
      }
    }))) throw new HttpError(409, 'This course slug is already in use.');
    const record = await Course.findByIdAndUpdate(id, {
      $set: value
    }, {
      returnDocument: 'after',
      runValidators: true
    });
    if (!record) throw new HttpError(404, 'Course no longer exists.');
    return NextResponse.json(record);
  } catch (error) {
    await cleanupNewImage(value, previous);
    return apiError(error);
  }
}
export async function DELETE(request, {
  params
}) {
  try {
    await requireAdmin(request);
    const {
      id
    } = await params;
    validId(id);
    if (!(await Course.findByIdAndDelete(id))) throw new HttpError(404, 'Course not found.');
    // Cloudinary assets are retained: legacy course records can share the same image.
    return NextResponse.json({
      message: 'Course removed.'
    });
  } catch (error) {
    return apiError(error);
  }
}
