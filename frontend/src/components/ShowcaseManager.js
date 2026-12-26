'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import { adminRequest, academyUpdated } from '@/lib/admin-client';

export default function ShowcaseManager({ kind }) {
  const isAward = kind === 'award';
  const label = isAward ? 'award' : 'photo';
  const [items, setItems] = useState([]);
  const [editing, setEditing] = useState(null);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [deleting, setDeleting] = useState(null);
  const endpoint = `/api/showcase?kind=${kind}&admin=1`;

  useEffect(() => {
    let active = true;
    adminRequest(endpoint).then(records => { if (active) setItems(records); })
      .catch(e => { if (active) setError(e.message); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [endpoint]);

  async function reload() { setItems(await adminRequest(endpoint)); }

  function edit(item = {}) {
    setEditing({ title: '', description: '', alt: '', category: '', organization: '', recipient: '', year: '', sortOrder: 0, isPublished: false, isFeatured: true, ...item });
    setError(''); setMessage(''); setDeleting(null);
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  async function save(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    form.set('kind', kind);
    for (const field of ['isPublished', 'isFeatured']) form.set(field, String(form.has(field)));
    setBusy(true); setError(''); setMessage('');
    try {
      await adminRequest(editing._id ? '/api/showcase/' + editing._id : '/api/showcase', { method: editing._id ? 'PUT' : 'POST', body: form });
      setEditing(null); academyUpdated();
      await reload();
      setMessage(`${isAward ? 'Award' : 'Photo'} saved. Published homepage highlights appear automatically on the homepage.`);
    } catch (e) { setError(e.message); } finally { setBusy(false); }
  }

  async function remove(id) {
    setBusy(true); setError(''); setMessage('');
    try {
      await adminRequest('/api/showcase/' + id, { method: 'DELETE' });
      setDeleting(null); academyUpdated(); await reload();
      setMessage('Item removed. Its uploaded image remains in Cloudinary.');
    } catch (e) { setError(e.message); } finally { setBusy(false); }
  }

  return <><div className="live-admin-heading"><div><h1>{isAward ? 'Awards & recognition' : 'Photo gallery'}</h1><p>{isAward ? 'Add real awards with the awarding organisation, year and recipient. Keep personal achievements attributed to the recipient.' : 'Share classroom activities, workshops, projects and events. Upload photos you have permission to publish.'} Lower display order numbers appear first.</p></div><button type="button" className="btn btn-primary" disabled={busy} onClick={() => edit()}>Add {label}</button></div>
    {error && <p className="admin-error" role="alert">{error}</p>}{message && <p className="admin-notification" role="status">{message}</p>}
    {editing && <form className="admin-panel showcase-form" key={editing._id || 'new'} onSubmit={save}><h2>{editing._id ? 'Edit' : 'New'} {label}</h2><fieldset disabled={busy}><label>Title<input name="title" required maxLength={150} defaultValue={editing.title} /></label><label>{isAward ? 'Achievement and its significance' : 'Caption / description'}<textarea name="description" rows={3} required maxLength={2000} defaultValue={editing.description} /></label>
      {isAward ? <><div className="form-row"><label>Awarding organisation<input name="organization" required maxLength={150} defaultValue={editing.organization} /></label><label>Year<input name="year" type="number" required min="1900" max="2200" defaultValue={editing.year || ''} /></label></div><label>Award recipient<input name="recipient" required maxLength={150} placeholder="TechJaguar Academy or the name of the individual" defaultValue={editing.recipient} /></label></> : <label>Category<input name="category" list="gallery-category-options" maxLength={60} placeholder="For example: Workshops" defaultValue={editing.category} /><datalist id="gallery-category-options">{['Workshops', 'Classroom learning', 'Student projects', 'Campus events', 'Celebrations'].map(value => <option value={value} key={value} />)}</datalist></label>}
      <label>{editing._id ? 'Replace image (optional)' : 'Upload image'}<input name="image" type="file" accept="image/jpeg,image/png,image/webp,image/avif" required={!editing._id} /><span className="showcase-field-help">JPG, PNG, WebP or AVIF, up to 8 MB. Stored in Cloudinary as an optimised WebP.</span></label>{editing.image && <div className="showcase-admin-image"><Image src={editing.image} alt={editing.alt} fill sizes="240px" /></div>}
      <label>Image description for accessibility<input name="alt" required maxLength={250} placeholder="Describe what is visible in this photograph" defaultValue={editing.alt} /></label><label>Display order<input name="sortOrder" type="number" min="0" max="9999" step="1" required defaultValue={editing.sortOrder} /></label><label className="checkbox-label"><input type="checkbox" name="isPublished" defaultChecked={editing.isPublished} />Published on the website</label><label className="checkbox-label"><input type="checkbox" name="isFeatured" defaultChecked={editing.isFeatured} />Homepage highlight</label><p className="showcase-field-help">{isAward ? 'The homepage carousel shows all published award highlights.' : 'The homepage shows the first six published photo highlights.'} All published items appear on the {isAward ? 'awards' : 'gallery'} page.</p><div className="button-row"><button className="btn btn-primary" type="submit">{busy ? 'Saving…' : `Save ${label}`}</button><button type="button" className="btn btn-secondary" onClick={() => setEditing(null)}>Cancel</button></div></fieldset></form>}
    {loading ? <p role="status">Loading {isAward ? 'awards' : 'photos'}…</p> : items.length ? <div className="showcase-admin-list">{items.map(item => <article className="admin-panel showcase-admin-card" key={item._id}><div className="showcase-admin-image"><Image src={item.image} alt={item.alt} fill sizes="240px" /></div><div><div className="panel-heading"><h2>{item.title}</h2><span className="publication-state">{item.isPublished ? 'Published' : 'Draft'}</span></div><p>{item.description}</p>{isAward && <p>{item.organization} · {item.year} · {item.recipient}</p>}<p>Order: {item.sortOrder} · {item.isFeatured ? 'Homepage highlight' : 'Full page only'}</p><div className="button-row"><button type="button" className="btn btn-secondary" disabled={busy} onClick={() => edit(item)}>Edit {label}</button>{deleting === item._id ? <><button type="button" className="btn danger-action" disabled={busy} onClick={() => remove(item._id)}>Confirm deletion</button><button type="button" className="text-link" disabled={busy} onClick={() => setDeleting(null)}>Cancel</button></> : <button type="button" className="btn danger-action" disabled={busy} onClick={() => setDeleting(item._id)}>Delete</button>}</div></div></article>)}</div> : <div className="empty-state"><h2>No {isAward ? 'awards' : 'photos'} yet.</h2><p>Add your first {label}, review its details, then publish it when ready.</p></div>}
  </>;
}
