import { NextResponse } from 'next/server';
import Showcase from '@/models/Showcase';
import { requireAdmin } from '@/lib/admin-auth';
import { apiError, HttpError, validId } from '@/lib/api-errors';
import { readShowcase, cleanupShowcaseUpload } from '@/lib/showcase-input';

export async function PUT(request, { params }) {
  let value, previous;
  try {
    await requireAdmin(request);
    const { id } = await params;
    validId(id);
    previous = await Showcase.findById(id).lean();
    if (!previous) throw new HttpError(404, 'This item no longer exists.');
    value = await readShowcase(request, previous);
    // The section type is immutable after creation.
    const changes = { ...value };
    delete changes.kind;
    const record = await Showcase.findByIdAndUpdate(id, { $set: changes }, { returnDocument: 'after', runValidators: true });
    if (!record) throw new HttpError(404, 'This item no longer exists.');
    return NextResponse.json(record);
  } catch (error) {
    await cleanupShowcaseUpload(value, previous);
    return apiError(error);
  }
}

export async function DELETE(request, { params }) {
  try {
    await requireAdmin(request);
    const { id } = await params;
    validId(id);
    if (!await Showcase.findByIdAndDelete(id)) throw new HttpError(404, 'This item no longer exists.');
    // Retain uploaded originals in Cloudinary, consistent with course image deletion.
    return NextResponse.json({ message: 'Item removed. Its image remains in Cloudinary.' });
  } catch (error) { return apiError(error); }
}
