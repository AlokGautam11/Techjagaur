import { NextResponse } from 'next/server';
import DirectorPhoto from '@/models/DirectorPhoto';
import { requireAdmin } from '@/lib/admin-auth';
import { apiError } from '@/lib/api-errors';
import { getDirectorPhoto, readDirectorPhoto, cleanupDirectorUpload } from '@/lib/director-photo';

export const dynamic = 'force-dynamic';
export async function GET(request) {
  try {
    await requireAdmin(request);
    return NextResponse.json(await getDirectorPhoto(), { headers: { 'Cache-Control': 'no-store' } });
  } catch (error) { return apiError(error); }
}

export async function PUT(request) {
  let value, previous;
  try {
    await requireAdmin(request);
    previous = await DirectorPhoto.findById('director').lean();
    value = await readDirectorPhoto(request, previous);
    const record = await DirectorPhoto.findByIdAndUpdate('director', { $set: value }, {
      upsert: true, returnDocument: 'after', runValidators: true,
    });
    return NextResponse.json({ image: record.image, alt: record.alt, position: record.position });
  } catch (error) {
    await cleanupDirectorUpload(value, previous);
    return apiError(error);
  }
}

export async function DELETE(request) {
  try {
    await requireAdmin(request);
    await DirectorPhoto.findByIdAndDelete('director');
    // Keep the previous upload in Cloudinary so it remains recoverable.
    return NextResponse.json({ message: 'Photo removed. The director initials will be shown instead.' });
  } catch (error) { return apiError(error); }
}
