import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import nextEnv from '@next/env';
import mongoose from 'mongoose';
import { v2 as cloudinary } from 'cloudinary';

nextEnv.loadEnvConfig(process.cwd());
const apply = process.argv.includes('--apply');
const knownSlugs = new Set(['full-stack', 'ai-data', 'cybersecurity', 'python', 'java', 'frontend']);
function imageKey(course) {
  if (knownSlugs.has(course.slug)) return course.slug;
  if (/robot|\biot\b/i.test(course.title)) return 'robotics-iot';
  if (/c\+\+|c\s*&\s*c/i.test(course.title)) return 'c-cpp';
  return null;
}
function content(course) {
  const { thumbnail, thumbnailPublicId, updatedAt, ...rest } = course;
  void thumbnail; void thumbnailPublicId; void updatedAt;
  return JSON.stringify(rest);
}

try {
  if (!process.env.MONGO_URI) throw new Error('MONGO_URI is not configured.');
  await mongoose.connect(process.env.MONGO_URI, { serverSelectionTimeoutMS: 10000 });
  const collection = mongoose.connection.collection('courses');
  const records = await collection.find({}).toArray();
  const changes = [];
  for (const course of records) {
    const key = imageKey(course);
    if (!key) continue;
    const file = path.resolve('public/images/courses', `${key}-cover-v1.webp`);
    await fs.access(file);
    changes.push({ course, key, file, publicId: `techjaguar/courses/${key}-course-cover-v1` });
  }
  if (!changes.length) throw new Error('No matching course records were found.');
  if (apply) {
    if (!process.env.CLOUDINARY_CLOUD_NAME || !process.env.CLOUDINARY_API_KEY || !process.env.CLOUDINARY_API_SECRET) throw new Error('Cloudinary is not configured.');
    cloudinary.config({ cloud_name: process.env.CLOUDINARY_CLOUD_NAME, api_key: process.env.CLOUDINARY_API_KEY, api_secret: process.env.CLOUDINARY_API_SECRET });
    await fs.mkdir(path.resolve('.migration-backups'), { recursive: true });
    await fs.writeFile(path.resolve('.migration-backups', `course-images-${Date.now()}.json`), JSON.stringify(records, null, 2), { flag: 'wx' });
    // Upload every image before changing any database record. Never overwrite or delete existing media.
    for (const change of changes) {
      if (change.course.thumbnailPublicId === change.publicId) continue;
      const asset = await cloudinary.uploader.upload(change.file, {
        public_id: change.publicId, resource_type: 'image', format: 'webp', overwrite: false,
        context: { course: change.course.title, academy: 'TechJaguar Academy Rewa' },
      });
      assert.ok(asset.secure_url?.startsWith('https://res.cloudinary.com/'));
      change.url = asset.secure_url;
    }
    for (const change of changes) {
      if (!change.url) continue;
      const result = await collection.updateOne({ _id: change.course._id, thumbnail: change.course.thumbnail }, {
        $set: { thumbnail: change.url, thumbnailPublicId: change.publicId, updatedAt: new Date() },
      });
      assert.equal(result.matchedCount, 1, `Course image changed concurrently: ${change.course.title}. Rerun after reviewing.`);
    }
    const updated = await collection.find({ _id: { $in: changes.map(change => change.course._id) } }).toArray();
    for (const change of changes) {
      const current = updated.find(course => course._id.equals(change.course._id));
      assert.equal(content(current), content(change.course), `Non-image content changed: ${change.course.title}`);
      assert.equal(current.thumbnailPublicId, change.publicId);
    }
    assert.equal(new Set(updated.map(course => course.thumbnail)).size, changes.length);
  }
  console.log(JSON.stringify({ mode: apply ? 'applied' : 'dry run', courses: changes.map(change => ({ title: change.course.title, image: change.publicId })), existingImagesRetained: true, nonImageContentPreserved: true }, null, 2));
} catch (error) {
  console.error('Course image update failed:', error.name, error instanceof assert.AssertionError ? error.message : 'Check the configuration, assets and connectivity.');
  process.exitCode = 1;
} finally { await mongoose.disconnect(); }
