import { slugifyCourse } from './course-links';
import sharp from 'sharp';
import cloudinary from './cloudinary';
import { HttpError, text } from './api-errors';
import { categories } from './course-data';
const colors = ['purple', 'blue', 'mint', 'amber', 'rose'];
const icons = ['code', 'spark', 'shield', 'terminal', 'layers'];
function list(value, max = 40) {
  if (!value) return [];
  let values;
  try {
    values = JSON.parse(value);
  } catch {
    values = value.split(/\r?\n/);
  }
  if (!Array.isArray(values) || values.length > max || values.some(v => typeof v !== 'string')) throw new HttpError(400, 'Use a list of text values for course topics.');
  return [...new Set(values.map(v => text(v, 500)).filter(Boolean))];
}
function money(value, label) {
  if (value === null || String(value).trim() === '') return null;
  const amount = Number(value);
  if (!Number.isFinite(amount) || amount < 0 || amount > 10000000) throw new HttpError(400, label + ' must be a valid amount of zero or more.');
  return Math.round(amount * 100) / 100;
}
export async function readCourse(request, existing = null) {
  if (Number(request.headers.get('content-length')) > 9 * 1024 * 1024) throw new HttpError(413, 'Choose an image smaller than 8 MB.');
  const form = await request.formData();
  const value = {
    title: text(form.get('title'), 150),
    description: text(form.get('description'), 5000),
    instructor: text(form.get('instructor'), 150),
    duration: text(form.get('duration'), 100),
    slug: text(form.get('slug'), 180).toLowerCase() || existing?.slug || slugifyCourse(form.get('title') || ''),
    category: text(form.get('category'), 100) || existing?.category || 'Programming',
    level: text(form.get('level'), 150),
    tags: list(form.get('tags'), 15),
    syllabus: list(form.get('syllabus')),
    outcomes: list(form.get('outcomes')),
    project: text(form.get('project'), 500),
    audience: text(form.get('audience'), 2000),
    preparation: text(form.get('preparation'), 2000),
    color: form.get('color') || 'purple',
    icon: form.get('icon') || 'code',
    price: money(form.get('price'), 'Course price'),
    offeredPrice: money(form.get('offeredPrice'), 'Discounted price'),
    isPublished: form.get('isPublished') === 'true',
    isFeatured: form.get('isFeatured') === 'true',
    sortOrder: Number(form.get('sortOrder') || 0),
    thumbnail: existing?.thumbnail || '/images/course-thumbnail.jpg',
    thumbnailPublicId: existing?.thumbnailPublicId || ''
  };
  if (!value.title || !value.description || !value.instructor || !value.duration) throw new HttpError(400, 'Add the title, description, instructor and duration.');
  if (value.slug && !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value.slug)) throw new HttpError(400, 'Use lowercase letters, numbers and hyphens for the slug.');
  if (!categories.includes(value.category) || !colors.includes(value.color) || !icons.includes(value.icon)) throw new HttpError(400, 'Choose a valid category and course style.');
  if (!Number.isInteger(value.sortOrder) || value.sortOrder < 0 || value.sortOrder > 9999) throw new HttpError(400, 'Sort order must be between 0 and 9999.');
  if (value.offeredPrice !== null && value.offeredPrice > 0 && (!value.price || value.offeredPrice >= value.price)) throw new HttpError(400, 'Discounted price must be lower than the regular price.');
  const url = text(form.get('thumbnail'), 2000);
  if (url && url !== existing?.thumbnail) {
    let parsed;
    try {
      parsed = new URL(url);
    } catch {
      throw new HttpError(400, 'Use a valid Cloudinary HTTPS image URL.');
    }
    if (parsed.protocol !== 'https:' || parsed.hostname !== 'res.cloudinary.com' || !parsed.pathname.startsWith('/' + process.env.CLOUDINARY_CLOUD_NAME + '/image/upload/')) throw new HttpError(400, 'Use an image uploaded to this academy Cloudinary account.');
    value.thumbnail = url;
    value.thumbnailPublicId = '';
  }
  const file = form.get('image');
  if (file && typeof file !== 'string' && file.size > 0) {
    if (file.size > 8 * 1024 * 1024) throw new HttpError(413, 'Choose an image smaller than 8 MB.');
    if (!['image/jpeg', 'image/png', 'image/webp', 'image/avif'].includes(file.type)) throw new HttpError(400, 'Upload a JPG, PNG, WebP or AVIF image.');
    if (!process.env.CLOUDINARY_CLOUD_NAME || !process.env.CLOUDINARY_API_KEY || !process.env.CLOUDINARY_API_SECRET) throw new HttpError(503, 'Cloudinary uploads are not configured.');
    let buffer;
    try {
      buffer = await sharp(Buffer.from(await file.arrayBuffer()), {
        limitInputPixels: 40000000
      }).rotate().resize({
        width: 1600,
        height: 1000,
        fit: 'inside',
        withoutEnlargement: true
      }).webp({
        quality: 85
      }).toBuffer();
    } catch {
      throw new HttpError(400, 'This image could not be read. Choose a valid image file.');
    }
    let uploaded;
    try {
      uploaded = await cloudinary.uploader.upload('data:image/webp;base64,' + buffer.toString('base64'), {
        folder: 'techjaguar/courses',
        resource_type: 'image',
        format: 'webp'
      });
    } catch {
      throw new HttpError(502, 'Cloudinary could not upload the image. Please try again.');
    }
    value.thumbnail = uploaded.secure_url;
    value.thumbnailPublicId = uploaded.public_id;
  }
  if (!existing && !value.thumbnail.startsWith('https://res.cloudinary.com/')) throw new HttpError(400, 'Upload a course image or enter an existing Cloudinary image URL.');
  return value;
}
export async function cleanupNewImage(value, previous) {
  if (value?.thumbnailPublicId && value.thumbnailPublicId !== previous?.thumbnailPublicId) {
    try {
      await cloudinary.uploader.destroy(value.thumbnailPublicId, {
        resource_type: 'image'
      });
    } catch {
      console.error('New course image cleanup failed.');
    }
  }
}
