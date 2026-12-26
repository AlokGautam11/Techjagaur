import sharp from 'sharp';
import cloudinary from './cloudinary';
import { HttpError, text } from './api-errors';

export function showcaseKind(kind) {
  if (!['award', 'photo'].includes(kind)) throw new HttpError(400, 'Choose awards or gallery photos.');
  return kind;
}

export async function readShowcase(request, previous) {
  if (!request.headers.get('content-type')?.startsWith('multipart/form-data')) throw new HttpError(415, 'Use the image upload form.');
  if (Number(request.headers.get('content-length')) > 9 * 1024 * 1024) throw new HttpError(413, 'Choose an image smaller than 8 MB.');
  const form = await request.formData();
  const kind = showcaseKind(previous?.kind || form.get('kind'));
  const yearText = text(form.get('year'), 20);
  const value = {
    kind, title: text(form.get('title'), 150), description: text(form.get('description'), 2000),
    alt: text(form.get('alt'), 250), category: text(form.get('category'), 60),
    organization: kind === 'award' ? text(form.get('organization'), 150) : '',
    recipient: kind === 'award' ? text(form.get('recipient'), 150) : '',
    year: kind === 'award' && yearText ? Number(yearText) : null,
    isPublished: form.get('isPublished') === 'true', isFeatured: form.get('isFeatured') === 'true',
    sortOrder: Number(form.get('sortOrder') || 0),
    image: previous?.image || '', imagePublicId: previous?.imagePublicId || '',
  };
  if (!value.title || !value.description || !value.alt) throw new HttpError(400, 'Add a title, description and image description.');
  if (kind === 'award' && (!value.organization || !value.recipient || !/^\d{4}$/.test(yearText) || value.year < 1900 || value.year > 2200)) throw new HttpError(400, 'Add the awarding organisation, recipient and a valid four-digit year.');
  if (!Number.isInteger(value.sortOrder) || value.sortOrder < 0 || value.sortOrder > 9999) throw new HttpError(400, 'Display order must be between 0 and 9999.');
  const file = form.get('image');
  if (file && typeof file !== 'string' && file.size) {
    if (file.size > 8 * 1024 * 1024) throw new HttpError(413, 'Choose an image smaller than 8 MB.');
    if (!['image/jpeg', 'image/png', 'image/webp', 'image/avif'].includes(file.type)) throw new HttpError(400, 'Upload a JPG, PNG, WebP or AVIF image.');
    if (!process.env.CLOUDINARY_CLOUD_NAME || !process.env.CLOUDINARY_API_KEY || !process.env.CLOUDINARY_API_SECRET) throw new HttpError(503, 'Cloudinary uploads are not configured.');
    let buffer;
    try {
      buffer = await sharp(Buffer.from(await file.arrayBuffer()), { limitInputPixels: 40000000 })
        .rotate().resize({ width: 1920, height: 1920, fit: 'inside', withoutEnlargement: true })
        .webp({ quality: 85 }).toBuffer();
    } catch {
      throw new HttpError(400, 'This image could not be read. Choose another image.');
    }
    try {
      const uploaded = await cloudinary.uploader.upload('data:image/webp;base64,' + buffer.toString('base64'), {
        folder: `techjaguar/${kind === 'award' ? 'awards' : 'gallery'}`, resource_type: 'image', format: 'webp',
      });
      value.image = uploaded.secure_url;
      value.imagePublicId = uploaded.public_id;
    } catch {
      throw new HttpError(502, 'Cloudinary could not upload this image. Please try again.');
    }
  }
  if (!value.image) throw new HttpError(400, 'Upload an image before saving.');
  return value;
}

export async function cleanupShowcaseUpload(value, previous) {
  if (!value?.imagePublicId || value.imagePublicId === previous?.imagePublicId) return;
  try {
    await cloudinary.uploader.destroy(value.imagePublicId, { resource_type: 'image' });
  } catch {
    console.error('Showcase image cleanup failed.');
  }
}
