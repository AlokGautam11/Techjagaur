'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { adminRequest, academyUpdated } from '@/lib/admin-client';
import { directorProfile } from '@/lib/director-profile';

const defaultAlt = `${directorProfile.name}, Director and Trainer at TechJaguar Academy`;

export default function DirectorPhotoManager() {
  const [photo, setPhoto] = useState(null);
  const [alt, setAlt] = useState(defaultAlt);
  const [position, setPosition] = useState('top');
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [confirmRemove, setConfirmRemove] = useState(false);
  const fileInput = useRef(null);

  useEffect(() => {
    let active = true;
    adminRequest('/api/director-photo').then(value => {
      if (!active) return;
      setPhoto(value); setAlt(value?.alt || defaultAlt); setPosition(value?.position || 'top');
    }).catch(e => { if (active) setError(e.message); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);

  async function save(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const file = form.get('image');
    if (file && file.size > 3 * 1024 * 1024) { setError('Choose a photo smaller than 3 MB.'); return; }
    setBusy(true); setError(''); setMessage(''); setConfirmRemove(false);
    try {
      const value = await adminRequest('/api/director-photo', { method: 'PUT', body: form });
      setPhoto(value); setAlt(value.alt); setPosition(value.position);
      if (fileInput.current) fileInput.current.value = '';
      academyUpdated();
      setMessage('Director photo saved. It now appears on the homepage and About page.');
    } catch (e) { setError(e.message); } finally { setBusy(false); }
  }

  async function remove() {
    setBusy(true); setError(''); setMessage('');
    try {
      await adminRequest('/api/director-photo', { method: 'DELETE' });
      setPhoto(null); setAlt(defaultAlt); setPosition('top'); setConfirmRemove(false);
      if (fileInput.current) fileInput.current.value = '';
      academyUpdated();
      setMessage('Director photo removed. Initials are now displayed on the website.');
    } catch (e) { setError(e.message); } finally { setBusy(false); }
  }

  return <><div className="live-admin-heading"><div><h1>Director photo</h1><p>Upload or replace the portrait of {directorProfile.name}. The same photo appears on the homepage and About page.</p></div><Link href="/about#director" className="text-link">View director section</Link></div>
    {error && <p role="alert" className="admin-error">{error}</p>}{message && <p role="status" className="admin-notification">{message}</p>}
    {loading ? <p role="status">Loading director photo…</p> : <div className="director-admin-grid"><div><div className="director-admin-preview">{photo?.image ? <Image src={photo.image} alt={alt || defaultAlt} fill sizes="(max-width: 600px) 85vw, 320px" style={{ objectFit: 'cover', objectPosition: `center ${position}` }} /> : <span aria-label="No director photo uploaded">PG</span>}</div><p className="showcase-field-help">{photo ? 'Current photo. Change alignment to preview the framing, then save.' : 'No portrait uploaded yet. The website displays the director initials.'}</p></div>
      <form className="admin-panel showcase-form" onSubmit={save}><fieldset disabled={busy}><h2>{photo ? 'Update portrait' : 'Upload portrait'}</h2><label>{photo ? 'Replace photo (optional)' : 'Director photo'}<input ref={fileInput} name="image" type="file" accept="image/jpeg,image/png,image/webp,image/avif" required={!photo} /><span className="showcase-field-help">Recommended: 800 × 1000 pixels, portrait orientation. JPG, PNG, WebP or AVIF, up to 3 MB. Keep the face clear with some space around the head.</span></label><label>Image description<input name="alt" required maxLength={250} value={alt} onChange={event => setAlt(event.target.value)} /></label><label>Photo alignment<select name="position" value={position} onChange={event => setPosition(event.target.value)}><option value="top">Keep the top visible</option><option value="center">Centre the photo</option><option value="bottom">Keep the bottom visible</option></select></label><p className="showcase-field-help">Saving publishes this photo to both director sections. The image is securely stored in Cloudinary.</p><div className="button-row"><button type="submit" className="btn btn-primary">{busy ? 'Saving…' : 'Save director photo'}</button>{photo && !confirmRemove && <button type="button" className="btn danger-action" onClick={() => setConfirmRemove(true)}>Remove photo</button>}</div>{confirmRemove && <div className="director-remove-confirm"><p>Remove the photo from the website and show the director initials instead?</p><div className="button-row"><button type="button" className="btn danger-action" onClick={remove}>Confirm removal</button><button type="button" className="btn btn-secondary" onClick={() => setConfirmRemove(false)}>Cancel</button></div></div>}</fieldset></form>
    </div>}
  </>;
}
