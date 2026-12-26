import fs from 'node:fs/promises';
import path from 'node:path';
import { createRequire } from 'node:module';
import nextEnv from '@next/env';
import mongoose from 'mongoose';
import { courses } from '../src/lib/preview-data.js';
import { programGuidance } from '../src/lib/program-guidance.js';

nextEnv.loadEnvConfig(process.cwd());
const require = createRequire(import.meta.url);
const Course = require('../src/models/Course.js');
const aliases = {
  'full-stack': ['Full Stack Web Development'],
  'ai-data': ['AI & Data Science', 'Python & Data Science'],
  cybersecurity: ['Cybersecurity & Ethical Hacking', 'Cybersecurity Basics'],
  java: ['Java & Data Structures', 'Java Masterclass'],
  python: ['Python Programming'],
  frontend: ['Frontend Development'],
};
const apply = process.argv.includes('--apply');

try {
  if (!process.env.MONGO_URI) throw new Error('MONGO_URI is not configured.');
  await mongoose.connect(process.env.MONGO_URI, { serverSelectionTimeoutMS: 10000 });
  const existing = await Course.collection.find({}).toArray();
  const image = existing.find(course => String(course.thumbnail).startsWith('https://res.cloudinary.com/'))?.thumbnail;
  if (!image) throw new Error('No existing Cloudinary course image found. Add an image through the admin editor first.');
  const report = [];
  if (apply) {
    const directory = path.resolve('.migration-backups');
    await fs.mkdir(directory, { recursive: true });
    await fs.writeFile(path.join(directory, `courses-${Date.now()}.json`), JSON.stringify(existing, null, 2), { flag: 'wx' });
  }
  const matched = new Set();
  for (const [index, item] of courses.entries()) {
    const current = existing.find(record => record.slug === item.id || aliases[item.id].some(title => title.toLowerCase() === record.title?.toLowerCase()));
    const { id, ...content } = item;
    const proposed = {
      ...content, ...programGuidance[id], slug: id, thumbnail: image, thumbnailPublicId: '',
      instructor: 'TechJaguar Academy', price: null, offeredPrice: null,
      isPublished: true, isFeatured: index < 3, sortOrder: index,
    };
    if (current) {
      matched.add(String(current._id));
      const additions = Object.fromEntries(Object.entries(proposed).filter(([field]) => !Object.hasOwn(current, field)));
      await new Course({ ...current, ...additions }).validate();
      if (apply && Object.keys(additions).length) await Course.collection.updateOne({ _id: current._id }, { $set: additions });
      report.push({ title: current.title, action: Object.keys(additions).length ? 'Add missing design fields; retain existing content, prices and image' : 'Already up to date' });
    } else {
      await new Course(proposed).validate();
      if (apply) await Course.create(proposed);
      report.push({ title: item.title, action: 'Add course; price left unset for the admin' });
    }
  }
  for (const [index, current] of existing.filter(record => !matched.has(String(record._id))).entries()) {
    const title = current.title || '';
    const proposed = {
      category: /robot|iot/i.test(title) ? 'Robotics & IoT' : 'Programming',
      level: 'Beginner friendly', tags: [], color: 'purple', icon: 'code',
      project: '', audience: '', preparation: '', outcomes: [], isPublished: true, isFeatured: false, sortOrder: courses.length + index,
    };
    const additions = Object.fromEntries(Object.entries(proposed).filter(([field]) => !Object.hasOwn(current, field)));
    await new Course({ ...current, ...additions }).validate();
    if (apply && Object.keys(additions).length) await Course.collection.updateOne({ _id: current._id }, { $set: additions });
    report.push({ title, action: 'Retain existing course; add missing display fields' });
  }
  console.log(JSON.stringify({ mode: apply ? 'applied' : 'dry run', report, existingCoursesPreserved: existing.length }, null, 2));
} catch (error) {
  console.error('Course migration failed:', error.name, error.name === 'ValidationError' ? error.message : 'Check configuration and connectivity.');
  process.exitCode = 1;
} finally { await mongoose.disconnect(); }
