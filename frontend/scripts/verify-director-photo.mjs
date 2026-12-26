// Verifies a temporary director photo, then restores the original record and removes uploads.
import assert from 'node:assert/strict';
import nextEnv from '@next/env';
import mongoose from 'mongoose';
import jwt from 'jsonwebtoken';
import sharp from 'sharp';
import { v2 as cloudinary } from 'cloudinary';

nextEnv.loadEnvConfig(process.cwd());
const base = process.env.INTEGRATION_BASE_URL || 'http://localhost:3002';
const images = new Set(), checks = [];
let original, collection, headers, changed = false;
async function request(options = {}, expected = 200) {
  const response = await fetch(base + '/api/director-photo', { ...options, signal: AbortSignal.timeout(45000) });
  const value = await response.json();
  assert.equal(response.status, expected, value?.message || response.status);
  return value;
}
function form(values = {}) {
  const body = new FormData();
  for (const [key, value] of Object.entries({ alt: 'Temporary director photo verification', position: 'top', ...values })) body.set(key, value);
  return body;
}
async function page(path) {
  const response = await fetch(base + path, { signal: AbortSignal.timeout(45000) });
  assert.equal(response.status, 200, path);
  return response.text();
}

try {
  await mongoose.connect(process.env.MONGO_URI, { serverSelectionTimeoutMS: 10000 });
  cloudinary.config({ cloud_name: process.env.CLOUDINARY_CLOUD_NAME, api_key: process.env.CLOUDINARY_API_KEY, api_secret: process.env.CLOUDINARY_API_SECRET });
  collection = mongoose.connection.collection('directorphotos');
  original = await collection.findOne({ _id: 'director' });
  const admin = await mongoose.connection.collection('users').findOne({ role: 'Admin' }, { projection: { _id: 1 } });
  assert.ok(admin);
  headers = { Authorization: 'Bearer ' + jwt.sign({ id: String(admin._id) }, process.env.JWT_SECRET, { algorithm: 'HS256', expiresIn: '10m' }) };
  for (const method of ['GET', 'PUT', 'DELETE']) await request({ method }, 401);
  checks.push('Read, upload and removal require administrator authentication');

  await request({ method: 'PUT', headers, body: form({ alt: '' }) }, 400);
  await request({ method: 'PUT', headers, body: form({ position: 'invalid' }) }, 400);
  if (!original) await request({ method: 'PUT', headers, body: form() }, 400);
  const invalid = form(); invalid.set('image', new Blob(['not an image'], { type: 'image/jpeg' }), 'invalid.jpg');
  await request({ method: 'PUT', headers, body: invalid }, 400);
  const oversized = form(); oversized.set('image', new Blob([Buffer.alloc(3 * 1024 * 1024 + 1)], { type: 'image/png' }), 'oversized.png');
  await request({ method: 'PUT', headers, body: oversized }, 413);
  checks.push('Missing descriptions, invalid alignment, corrupt images and oversized uploads are rejected');

  for (const color of ['#176356', '#143c48']) {
    const image = await sharp({ create: { width: 400, height: 500, channels: 3, background: color } }).png().toBuffer();
    const body = form(); body.set('image', new Blob([image], { type: 'image/png' }), 'temporary-director.png');
    changed = true;
    const result = await request({ method: 'PUT', headers, body });
    const record = await collection.findOne({ _id: 'director' });
    images.add(record.imagePublicId);
    assert.ok(record.imagePublicId.startsWith('techjaguar/director/'));
    assert.ok(result.image.endsWith('.webp'));
    assert.equal((await request({ headers })).image, result.image);
    for (const path of ['/', '/about']) {
      const html = await page(path);
      assert.ok(html.includes(result.image), `${path} must include the saved director image`);
      assert.ok(html.includes('alt="Temporary director photo verification"'));
    }
    const updated = await request({ method: 'PUT', headers, body: form({ position: 'bottom', alt: 'Updated director portrait description' }) });
    assert.equal(updated.image, result.image);
    assert.equal(updated.position, 'bottom');
    assert.ok((await page('/about')).includes('object-position:center bottom'));
  }
  checks.push('Upload and replacement persist Cloudinary WebP photos on homepage and About page');
  checks.push('Description and alignment updates retain the current image and render correctly');

  await request({ method: 'DELETE', headers });
  assert.equal(await request({ headers }), null);
  assert.ok((await page('/about')).includes('director-monogram'));
  checks.push('Removing the photo restores the director initials');
  console.log(JSON.stringify({ passed: true, checks }, null, 2));
} catch (error) {
  console.error('Director photo verification failed:', error.message);
  process.exitCode = 1;
} finally {
  if (changed && collection) {
    const current = await collection.findOne({ _id: 'director' });
    if (!current || images.has(current.imagePublicId)) {
      if (original) await collection.replaceOne({ _id: 'director' }, original, { upsert: true });
      else await collection.deleteOne({ _id: 'director' });
    } else { console.error('Director photo changed during verification; original restoration skipped.'); process.exitCode = 1; }
  }
  for (const id of images) {
    try { await cloudinary.uploader.destroy(id, { resource_type: 'image' }); }
    catch { console.error('Temporary director test upload cleanup required.'); process.exitCode = 1; }
  }
  await mongoose.disconnect();
}
