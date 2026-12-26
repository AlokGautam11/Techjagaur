// Creates only temporary test records and one temporary Cloudinary image; cleans them up in finally.
import assert from 'node:assert/strict';
import nextEnv from '@next/env';
import mongoose from 'mongoose';
import jwt from 'jsonwebtoken';
import sharp from 'sharp';
import { v2 as cloudinary } from 'cloudinary';

nextEnv.loadEnvConfig(process.cwd());
const base = process.env.INTEGRATION_BASE_URL || 'http://127.0.0.1:3002';
const checks = [];
let courseId, enquiryId, offerId, imageId, headers;
const marker = `Integration verification ${Date.now()}`;
async function request(url, options = {}, expected = 200) {
  const response = await fetch(base + url, { ...options, signal: AbortSignal.timeout(45000) });
  const body = await response.json();
  assert.equal(response.status, expected, `${options.method || 'GET'} ${url}: ${body.message || response.status}`);
  return body;
}
function form(values = {}) {
  const result = new FormData();
  const defaults = { title: marker, description: 'Temporary course for verifying the live integration.', instructor: 'Integration test', duration: '1 week', category: 'Development', level: 'Beginner friendly', tags: '[]', syllabus: '["Functional check"]', outcomes: '[]', color: 'purple', icon: 'code', isPublished: 'false', isFeatured: 'false', sortOrder: '9999', price: '12000', offeredPrice: '' };
  for (const [key, value] of Object.entries({ ...defaults, ...values })) result.set(key, value);
  return result;
}
try {
  await mongoose.connect(process.env.MONGO_URI, { serverSelectionTimeoutMS: 10000 });
  const admin = await mongoose.connection.collection('users').findOne({ role: 'Admin' }, { projection: { _id: 1 } });
  assert.ok(admin, 'An existing admin is required.');
  const token = jwt.sign({ id: String(admin._id) }, process.env.JWT_SECRET, { algorithm: 'HS256', expiresIn: '5m' });
  headers = { Authorization: `Bearer ${token}` };
  cloudinary.config({ cloud_name: process.env.CLOUDINARY_CLOUD_NAME, api_key: process.env.CLOUDINARY_API_KEY, api_secret: process.env.CLOUDINARY_API_SECRET });

  const initial = await request('/api/academy');
  assert.ok(initial.courses.length > 0);
  assert.ok(initial.courses.every(course => course.thumbnail.startsWith('https://res.cloudinary.com/')));
  checks.push('Public courses and Cloudinary URLs load from MongoDB');

  for (const [url, method] of [['/api/courses', 'POST'], ['/api/offers', 'POST'], ['/api/enquiries', 'GET'], ['/api/courses?admin=1', 'GET'], ['/api/offers?admin=1', 'GET']]) await request(url, { method }, 401);
  checks.push('Unauthenticated administration requests are rejected');

  const image = await sharp({ create: { width: 600, height: 340, channels: 3, background: '#6534d1' } }).png().toBuffer();
  const createForm = form();
  createForm.set('image', new Blob([image], { type: 'image/png' }), 'integration-test.png');
  const created = await request('/api/courses', { method: 'POST', headers, body: createForm }, 201);
  courseId = created._id; imageId = created.thumbnailPublicId;
  assert.ok(imageId?.startsWith('techjaguar/courses/'));
  assert.ok(created.thumbnail.startsWith('https://res.cloudinary.com/'));
  assert.ok(created.thumbnail.endsWith('.webp'));
  assert.equal(created.isPublished, false);
  let published = await request('/api/courses');
  assert.ok(!published.some(course => course._id === courseId));
  const all = await request('/api/courses?admin=1', { headers });
  assert.ok(all.some(course => course._id === courseId));
  checks.push('Authenticated creation uploads WebP to Cloudinary; hidden courses stay private');

  const updated = await request('/api/courses/' + courseId, { method: 'PUT', headers, body: form({ price: '12345', offeredPrice: '9999', isPublished: 'true', thumbnail: created.thumbnail }) });
  assert.equal(updated.price, 12345); assert.equal(updated.offeredPrice, 9999); assert.equal(updated.thumbnail, created.thumbnail);
  published = await request('/api/courses');
  assert.ok(published.some(course => course._id === courseId && course.offeredPrice === 9999));
  checks.push('Price, discount, image retention and publication updates persist');

  await request('/api/courses/' + courseId, { method: 'PUT', headers, body: form({ price: '-1' }) }, 400);
  const badImage = form(); badImage.set('image', new Blob(['not an image'], { type: 'image/jpeg' }), 'invalid.jpg');
  await request('/api/courses/' + courseId, { method: 'PUT', headers, body: badImage }, 400);
  const discount = form({ price: '100', offeredPrice: '200' });
  await request('/api/courses/' + courseId, { method: 'PUT', headers, body: discount }, 400);
  checks.push('Negative prices, invalid discounts and corrupt image uploads are rejected');

  const offer = await request('/api/offers', { method: 'POST', headers: { ...headers, 'Content-Type': 'application/json' }, body: JSON.stringify({ title: marker, description: 'Temporary integration test offer.', isActive: false, ctaLabel: 'View programs', ctaHref: '/courses' }) }, 201);
  offerId = offer._id;
  assert.ok(!(await request('/api/offers')).some(item => item._id === offerId));
  await request('/api/offers/' + offerId, { method: 'PUT', headers: { ...headers, 'Content-Type': 'application/json' }, body: JSON.stringify({ title: marker, description: 'Temporary integration test offer.', isActive: true, ctaLabel: 'View programs', ctaHref: '/courses' }) });
  assert.equal((await request('/api/academy')).offer.id, offerId);
  await request('/api/offers/' + offerId, { method: 'DELETE', headers }); offerId = null;
  checks.push('Offer activation and removal update the public banner data');

  const enquiry = await request('/api/enquiries', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name: marker, phone: '9876543210', email: '', courseInterested: initial.courses[0].title, message: 'Temporary integration check. No contact is required.' }) }, 201);
  enquiryId = enquiry.id;
  const enquiries = await request('/api/enquiries', { headers });
  assert.ok(enquiries.some(item => item._id === enquiryId && item.status === 'Pending'));
  const followed = await request('/api/enquiries/' + enquiryId, { method: 'PUT', headers: { ...headers, 'Content-Type': 'application/json' }, body: JSON.stringify({ status: 'Contacted' }) });
  assert.equal(followed.status, 'Contacted');
  await request('/api/enquiries/' + enquiryId, { method: 'DELETE', headers }); enquiryId = null;
  checks.push('Real enquiry submission, optional email and admin follow-up work');

  await request('/api/courses/' + courseId, { method: 'DELETE', headers }); courseId = null;
  const final = await request('/api/academy');
  assert.equal(final.courses.length, initial.courses.length);
  for (const original of initial.courses) {
    const current = final.courses.find(course => course.id === original.id);
    assert.equal(current?.price, original.price); assert.equal(current?.thumbnail, original.thumbnail);
  }
  checks.push('All existing course prices and images remain unchanged');
  console.log(JSON.stringify({ passed: true, checks }, null, 2));
} catch (error) {
  console.error('Integration verification failed:', error.message);
  process.exitCode = 1;
} finally {
  for (const [url, id] of [['/api/courses/', courseId], ['/api/enquiries/', enquiryId], ['/api/offers/', offerId]]) {
    if (id) try { await request(url + id, { method: 'DELETE', headers }); } catch { console.error('Cleanup required for a temporary integration record.'); process.exitCode = 1; }
  }
  if (imageId) try { await cloudinary.uploader.destroy(imageId, { resource_type: 'image' }); } catch { console.error('Cleanup required for the temporary Cloudinary test image.'); process.exitCode = 1; }
  await mongoose.disconnect();
}
