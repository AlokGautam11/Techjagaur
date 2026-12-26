import { cache } from 'react';
import connectDB from './db';
import Course from '@/models/Course';
import { courseView } from './course-data';
export const getPublishedCourses = cache(async () => {
  await connectDB();
  const records = await Course.find({ isPublished: { $ne: false } }).sort({ sortOrder: 1, createdAt: 1 }).lean();
  return records.map(record => ({ ...courseView(record), updatedAt: record.updatedAt?.toISOString() }));
});
