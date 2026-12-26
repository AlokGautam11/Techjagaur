// Exercises real local API handlers against temporary MongoDB/Cloudinary records.
import assert from 'node:assert/strict';
import nextEnv from '@next/env';
import mongoose from 'mongoose';
import jwt from 'jsonwebtoken';
import sharp from 'sharp';
import { v2 as cloudinary } from 'cloudinary';

nextEnv.loadEnvConfig(process.cwd());
const base = process.env.INTEGRATION_BASE_URL || 'http://localhost:3002';
const records = new Set(), images = new Set(), checks = [];
const marker = `Showcase verification ${Date.now()}`;
let headers;

async function request(path, options = {}, expected = 200) {
  const response = await fetch(base + path, { ...options, signal: AbortSignal.timeout(45000) });
  const responseText = await response.text();
  let value;
  try { value = JSON.parse(responseText); }
  catch { throw new Error(`${options.method || 'GET'} ${path}: expected JSON, received HTTP ${response.status}`); }
  assert.equal(response.status, expected, `${options.method || 'GET'} ${path}: ${value.message || response.status}`);
  return value;
}
function form(kind, values = {}) {
  const body = new FormData();
  for (const [key, value] of Object.entries({ kind, title: marker, description: 'Temporary functional verification record. Not an actual achievement or event.', alt: 'Temporary upload validation image', organization: 'Integration test organisation', recipient: 'Integration test recipient', year: '2026', category: 'Workshops', isPublished: 'false', isFeatured: 'true', sortOrder: '9999', ...values })) body.set(key, value);
  return body;
}
async function html(path) {
  const response = await fetch(base + path, { signal: AbortSignal.timeout(45000) });
  assert.equal(response.status, 200, path);
  return response.text();
}

try {
  await mongoose.connect(process.env.MONGO_URI, { serverSelectionTimeoutMS: 10000 });
  cloudinary.config({ cloud_name: process.env.CLOUDINARY_CLOUD_NAME, api_key: process.env.CLOUDINARY_API_KEY, api_secret: process.env.CLOUDINARY_API_SECRET });
  const admin = await mongoose.connection.collection('users').findOne({ role: 'Admin' }, { projection: { _id: 1 } });
  assert.ok(admin, 'An existing administrator is required.');
  headers = { Authorization: 'Bearer ' + jwt.sign({ id: String(admin._id) }, process.env.JWT_SECRET, { algorithm: 'HS256', expiresIn: '10m' }) };
  const dummyId = new mongoose.Types.ObjectId().toString();
  for (const [path, method] of [['/api/showcase?kind=award&admin=1', 'GET'], ['/api/showcase?kind=photo&admin=1', 'GET'], ['/api/showcase', 'POST'], ['/api/showcase/' + dummyId, 'PUT'], ['/api/showcase/' + dummyId, 'DELETE']]) await request(path, { method }, 401);
  await request('/api/showcase?kind=invalid', {}, 400);
  checks.push('Admin reads and all mutations require authentication; invalid section types are rejected');

  const image = await sharp({ create: { width: 600, height: 400, channels: 3, background: '#176356' } }).png().toBuffer();
  for (const kind of ['award', 'photo']) {
    const before = await request('/api/showcase?kind=' + kind);
    const body = form(kind);
    body.set('image', new Blob([image], { type: 'image/png' }), 'temporary-check.png');
    const created = await request('/api/showcase', { method: 'POST', headers, body }, 201);
    records.add(created._id); images.add(created.imagePublicId);
    assert.equal(created.isPublished, false);
    assert.ok(created.image.endsWith('.webp'));
    assert.ok(created.imagePublicId.startsWith('techjaguar/' + (kind === 'award' ? 'awards/' : 'gallery/')));
    assert.ok(!(await request('/api/showcase?kind=' + kind)).some(item => item.id === created._id));
    assert.ok((await request(`/api/showcase?kind=${kind}&admin=1`, { headers })).some(item => item._id === created._id));
    checks.push(`${kind}: upload converts to Cloudinary WebP; drafts stay out of public data`);

    await request('/api/showcase/' + created._id, { method: 'PUT', headers, body: form(kind, { alt: '' }) }, 400);
    const invalid = form(kind); invalid.set('image', new Blob(['invalid'], { type: 'image/png' }), 'invalid.png');
    await request('/api/showcase/' + created._id, { method: 'PUT', headers, body: invalid }, 400);
    await request('/api/showcase/' + created._id, { method: 'PUT', headers, body: form(kind, { sortOrder: '-1' }) }, 400);
    if (kind === 'award') await request('/api/showcase/' + created._id, { method: 'PUT', headers, body: form(kind, { year: '20266' }) }, 400);
    checks.push(`${kind}: missing accessibility text, corrupt images and invalid ordering are rejected`);

    const updated = await request('/api/showcase/' + created._id, { method: 'PUT', headers, body: form(kind, { isPublished: 'true' }) });
    assert.equal(updated.image, created.image);
    const published = await request('/api/showcase?kind=' + kind);
    assert.ok(published.some(item => item.id === created._id));
    const page = await html(kind === 'award' ? '/awards' : '/gallery');
    assert.ok(page.includes(marker));
    assert.ok(page.includes(`rel="canonical" href="https://www.techjaguar.in/${kind === 'award' ? 'awards' : 'gallery'}"`));
    const home = await html('/');
    assert.ok(home.includes(marker));
    checks.push(`${kind}: publishing displays persisted content on homepage and canonical detail listing`);

    await request('/api/showcase/' + created._id, { method: 'PUT', headers, body: form(kind, { isPublished: 'true', isFeatured: 'false' }) });
    assert.ok(!(await html('/')).includes(marker));
    assert.ok((await html(kind === 'award' ? '/awards' : '/gallery')).includes(marker));
    checks.push(`${kind}: removing homepage highlight keeps the published item on its full page`);

    const sitemap = await html('/sitemap.xml');
    assert.ok(sitemap.includes(created.image.replace(/&/g, '&amp;')));
    await request('/api/showcase/' + created._id, { method: 'PUT', headers, body: form(kind) });
    assert.ok(!(await html(kind === 'award' ? '/awards' : '/gallery')).includes(marker));
    await request('/api/showcase/' + created._id, { method: 'DELETE', headers });
    records.delete(created._id);
    assert.equal((await request('/api/showcase?kind=' + kind)).length, before.length);
    checks.push(`${kind}: image sitemap, hiding and deletion work without changing existing records`);
  }
  const sitemap = await html('/sitemap.xml');
  assert.ok(sitemap.includes('/awards</loc>') && sitemap.includes('/gallery</loc>'));
  assert.ok(!sitemap.includes('/admin/'));
  checks.push('Sitemap includes both new public pages and excludes admin routes');
  console.log(JSON.stringify({ passed: true, checks }, null, 2));
} catch (error) {
  console.error('Showcase verification failed:', error.message);
  process.exitCode = 1;
} finally {
  for (const id of records) {
    try { await request('/api/showcase/' + id, { method: 'DELETE', headers }); }
    catch { console.error('Temporary showcase record cleanup required.'); process.exitCode = 1; }
  }
  for (const publicId of images) {
    try { await cloudinary.uploader.destroy(publicId, { resource_type: 'image' }); }
    catch { console.error('Temporary showcase image cleanup required.'); process.exitCode = 1; }
  }
  await mongoose.disconnect();
}
