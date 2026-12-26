import fs from 'node:fs/promises';
import nextEnv from '@next/env';
import mongoose from 'mongoose';
import { slugifyCourse } from '../src/lib/course-links.js';
nextEnv.loadEnvConfig(process.cwd());
try {
  await mongoose.connect(process.env.MONGO_URI, { serverSelectionTimeoutMS: 10000 });
  const collection = mongoose.connection.collection('courses');
  const records = await collection.find({}).toArray();
  const occupied = new Set(records.map(record => record.slug).filter(Boolean));
  const changes = [];
  for (const record of records) {
    if (record.slug && record.slug !== String(record._id)) continue;
    let slug = slugifyCourse(record.title) || 'course';
    if (occupied.has(slug)) slug += '-' + String(record._id).slice(-6);
    occupied.add(slug); changes.push({ id: record._id, title: record.title, oldSlug: record.slug, slug });
  }
  if (process.argv.includes('--apply') && changes.length) {
    await fs.mkdir('.migration-backups', { recursive: true });
    await fs.writeFile('.migration-backups/course-slugs-' + Date.now() + '.json', JSON.stringify(changes, null, 2));
    for (const change of changes) await collection.updateOne({ _id: change.id, slug: change.oldSlug ?? null }, { $set: { slug: change.slug } });
  }
  console.log(JSON.stringify({ applied: process.argv.includes('--apply'), changes }, null, 2));
} catch (error) { console.error('Course slug update failed:', error.name); process.exitCode = 1; }
finally { await mongoose.disconnect(); }
