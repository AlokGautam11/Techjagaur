'use client';

import { useEffect, useState, useRef } from 'react';
import Icon from '@/components/Icon';
import CourseImage from '@/components/CourseImage';
import CoursePrice from '@/components/CoursePrice';
import { categories } from '@/lib/course-data';
import { adminRequest, academyUpdated } from '@/lib/admin-client';
const blank = {
  title: '',
  slug: '',
  instructor: '',
  duration: '',
  description: '',
  thumbnail: '',
  price: '',
  offeredPrice: '',
  category: 'Development',
  level: 'Beginner friendly',
  tags: [],
  syllabus: [],
  outcomes: [],
  project: '',
  audience: '',
  preparation: '',
  isPublished: true,
  isFeatured: false,
  sortOrder: 0,
  color: 'purple',
  icon: 'code'
};
export default function CoursesManager() {
  const [courses, setCourses] = useState([]),
    [loading, setLoading] = useState(true),
    [error, setError] = useState(''),
    [message, setMessage] = useState(''),
    [editing, setEditing] = useState(null),
    [busy, setBusy] = useState(false),
    [deleting, setDeleting] = useState(null);
  const formRef = useRef(null);
  async function load() {
    try {
      const records = await adminRequest('/api/courses?admin=1');
      setCourses(records);
      setError('');
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }
  useEffect(() => {
    let active = true;
    adminRequest('/api/courses?admin=1').then(records => {
      if (active) setCourses(records);
    }).catch(e => {
      if (active) setError(e.message);
    }).finally(() => {
      if (active) setLoading(false);
    });
    return () => {
      active = false;
    };
  }, []);
  function edit(course) {
    setEditing(course ? {
      ...blank,
      ...course,
      price: course.price ?? '',
      offeredPrice: course.offeredPrice > 0 ? course.offeredPrice : ''
    } : {
      ...blank
    });
    setError('');
    setMessage('');
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  }
  async function save(event) {
    event.preventDefault();
    setBusy(true);
    setError('');
    setMessage('');
    const form = new FormData(formRef.current);
    for (const field of ['syllabus', 'outcomes']) form.set(field, JSON.stringify(String(form.get(field) || '').split(/\r?\n/).map(x => x.trim()).filter(Boolean)));
    form.set('tags', JSON.stringify(String(form.get('tags') || '').split(',').map(x => x.trim()).filter(Boolean)));
    for (const field of ['isPublished', 'isFeatured']) form.set(field, String(form.has(field)));
    try {
      await adminRequest(editing._id ? '/api/courses/' + editing._id : '/api/courses', {
        method: editing._id ? 'PUT' : 'POST',
        body: form
      });
      setEditing(null);
      await load();
      academyUpdated();
      setMessage('Course saved. The public website now uses these details.');
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  }
  async function remove(id) {
    setBusy(true);
    setError('');
    try {
      await adminRequest('/api/courses/' + id, {
        method: 'DELETE'
      });
      setDeleting(null);
      await load();
      academyUpdated();
      setMessage('Course removed. Its image has been retained safely in Cloudinary.');
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  }
  return <><div className="live-admin-heading"><div><span className="eyebrow">Your learning catalog</span><h1>Manage courses</h1><p>Set prices, upload images, and control what students see.</p></div><button className="btn btn-primary" onClick={() => edit(null)} disabled={busy}><Icon name="plus" size={18} />Add course</button></div>
 {error && <p role="alert" className="admin-error">{error}</p>}{message && <p role="status" className="admin-notification">{message}</p>}
 {editing && <form key={editing._id || 'new'} ref={formRef} className="admin-panel course-editor" onSubmit={save}><h2>{editing._id ? 'Edit course' : 'Add a new course'}</h2><div className="form-row"><label>Course title<input name="title" defaultValue={editing.title} required maxLength={150} /></label><label>URL slug<input name="slug" defaultValue={editing.slug || ''} placeholder="Optional: full-stack-development" pattern="[a-z0-9]+(-[a-z0-9]+)*" /></label></div><div className="form-row"><label>Instructor<input name="instructor" defaultValue={editing.instructor} required maxLength={150} /></label><label>Duration<input name="duration" defaultValue={editing.duration} placeholder="e.g. 6 months" required maxLength={100} /></label></div><div className="form-row"><label>Category<select name="category" defaultValue={editing.category}>{categories.map(c => <option key={c}>{c}</option>)}</select></label><label>Experience level<input name="level" defaultValue={editing.level} maxLength={150} /></label></div><label>Description<textarea name="description" defaultValue={editing.description} required rows={5} maxLength={5000} /></label><div className="course-pricing-editor"><h3>Course fees</h3><p>Amounts are in INR. Leave the regular price empty to show “Contact for fees”. Existing prices remain until you change them.</p><div className="form-row"><label>Regular price (₹)<input type="number" name="price" min="0" max="10000000" step="0.01" defaultValue={editing.price} /></label><label>Discounted price (₹)<input type="number" name="offeredPrice" min="0" max="10000000" step="0.01" defaultValue={editing.offeredPrice} /></label></div></div><div className="course-image-editor"><h3>Course image</h3>{editing.thumbnail && <div className="admin-image-preview"><CourseImage src={editing.thumbnail} alt="Current course image" /></div>}<label>Upload a new image to Cloudinary<input type="file" name="image" accept="image/jpeg,image/png,image/webp,image/avif" /></label><p className="small-note">JPG, PNG, WebP or AVIF up to 8 MB. Images are optimised to WebP and stored in Cloudinary. Leave empty to keep the current image.</p><label>Or use an existing Cloudinary image URL<input type="url" name="thumbnail" defaultValue={editing.thumbnail.startsWith('https://') ? editing.thumbnail : ''} placeholder="https://res.cloudinary.com/…" /></label></div><label>Skills / tags (comma separated)<input name="tags" defaultValue={editing.tags.join(', ')} placeholder="React, Node.js, MongoDB" /></label><label>Syllabus (one topic per line)<textarea name="syllabus" rows={6} defaultValue={editing.syllabus.join('\n')} /></label><label>Who this course is for<textarea name="audience" rows={3} defaultValue={editing.audience} maxLength={2000} /></label><label>Preparation / prerequisites<textarea name="preparation" rows={3} defaultValue={editing.preparation} maxLength={2000} /></label><label>Learning outcomes (one per line)<textarea name="outcomes" rows={4} defaultValue={editing.outcomes.join('\n')} /></label><label>Portfolio project<input name="project" defaultValue={editing.project} maxLength={500} /></label><label>Display order<input name="sortOrder" type="number" min="0" max="9999" defaultValue={editing.sortOrder} /></label><input type="hidden" name="color" value={editing.color} /><input type="hidden" name="icon" value={editing.icon} /><label className="checkbox-label"><input type="checkbox" name="isPublished" defaultChecked={editing.isPublished !== false} />Publish this course on the website</label><label className="checkbox-label"><input type="checkbox" name="isFeatured" defaultChecked={editing.isFeatured} />Feature this course on the homepage</label><div className="button-row"><button className="btn btn-primary" type="submit" disabled={busy}>{busy ? 'Saving course…' : 'Save course'}</button><button className="btn btn-secondary" type="button" disabled={busy} onClick={() => setEditing(null)}>Cancel</button></div></form>}
 {loading ? <p role="status">Loading courses from the database…</p> : <div className="admin-course-grid">{courses.map(course => <article className="program-card" key={course._id}><div className="program-photo"><CourseImage src={course.thumbnail} alt={course.title} /><span className="program-photo-category">{course.isPublished === false ? 'Hidden' : 'Published'}</span></div><div className="program-body"><h2>{course.title}</h2><p>{course.instructor} · {course.duration}</p><CoursePrice course={course} /><div className="button-row admin-card-actions"><button className="btn btn-secondary" onClick={() => edit(course)} disabled={busy}>Edit course</button>{deleting === course._id ? <><button className="btn danger-action" onClick={() => remove(course._id)} disabled={busy}>Confirm deletion</button><button className="text-link" onClick={() => setDeleting(null)} disabled={busy}>Cancel</button></> : <button className="btn danger-action" onClick={() => setDeleting(course._id)} disabled={busy}>Delete</button>}</div></div></article>)}</div>}
 {!loading && !courses.length && <div className="empty-state"><h2>No courses yet.</h2><p>Add your first course to publish it on the website.</p></div>}</>;
}
