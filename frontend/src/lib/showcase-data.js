import { cache } from 'react';
import connectDB from './db';
import Showcase from '@/models/Showcase';

export function showcaseView(record) {
  return {
    id: String(record._id), kind: record.kind, title: record.title,
    description: record.description, image: record.image, alt: record.alt,
    category: record.category, organization: record.organization,
    recipient: record.recipient, year: record.year, isFeatured: record.isFeatured,
    updatedAt: record.updatedAt?.toISOString(),
  };
}

export const getShowcase = cache(async kind => {
  await connectDB();
  const records = await Showcase.find({ kind, isPublished: true })
    .sort({ sortOrder: 1, createdAt: -1 }).lean();
  return records.map(showcaseView);
});
