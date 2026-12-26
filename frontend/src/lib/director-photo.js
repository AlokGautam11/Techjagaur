import { cache } from 'react';
import sharp from 'sharp';
import cloudinary from './cloudinary';
import connectDB from './db';
import DirectorPhoto from '@/models/DirectorPhoto';
import { HttpError, text } from './api-errors';

export const getDirectorPhoto = cache(async () => {
  await connectDB();
  const record = await DirectorPhoto.findById('director').lean();
  return record ? { image: record.image, alt: record.alt, position: record.position } : null;
});

export async function readDirectorPhoto(request, previous) {
  if (!request.headers.get('content-type')?.startsWith('multipart/form-data')) throw new HttpError(415, 'Use the director photo upload form.');
  if (Number(request.headers.get('content-length')) > 4 * 1024 * 1024) throw new HttpError(413, 'Choose a photo smaller than 3 MB.');
  const form = await request.formData();
  const value = {
    image: previous?.image || '', imagePublicId: previous?.imagePublicId || '',
    alt: text(form.get('alt'), 250), position: text(form.get('position'), 10) || 'top',
  };
  if (!value.alt) throw new HttpError(400, 'Add a description of the director photo.');
  if (!['top', 'center', 'bottom'].includes(value.position)) throw new HttpError(400, 'Choose a valid photo alignment.');
  const file = form.get('image');
  if (file && typeof file !== 'string' && file.size) {
    if (file.size > 3 * 1024 * 1024) throw new HttpError(413, 'Choose a photo smaller than 3 MB.');
    if (!['image/jpeg', 'image/png', 'image/webp', 'image/avif'].includes(file.type)) throw new HttpError(400, 'Upload a JPG, PNG, WebP or AVIF photo.');
    if (!process.env.CLOUDINARY_CLOUD_NAME || !process.env.CLOUDINARY_API_KEY || !process.env.CLOUDINARY_API_SECRET) throw new HttpError(503, 'Cloudinary uploads are not configured.');
    let buffer;
    try {
      buffer = await sharp(Buffer.from(await file.arrayBuffer()), { limitInputPixels: 40000000 })
        .rotate().resize({ width: 1200, height: 1500, fit: 'inside', withoutEnlargement: true })
        .webp({ quality: 88 }).toBuffer();
    } catch { throw new HttpError(400, 'This photo could not be read. Choose a valid image.'); }
    try {
      const uploaded = await cloudinary.uploader.upload('data:image/webp;base64,' + buffer.toString('base64'), {
        folder: 'techjaguar/director', resource_type: 'image', format: 'webp',
      });
      value.image = uploaded.secure_url;
      value.imagePublicId = uploaded.public_id;
    } catch { throw new HttpError(502, 'Cloudinary could not upload the photo. Please try again.'); }
  }
  if (!value.image) throw new HttpError(400, 'Upload a director photo before saving.');
  return value;
}

export async function cleanupDirectorUpload(value, previous) {
  if (!value?.imagePublicId || value.imagePublicId === previous?.imagePublicId) return;
  try { await cloudinary.uploader.destroy(value.imagePublicId, { resource_type: 'image' }); }
  catch { console.error('Director photo upload cleanup failed.'); }
}
