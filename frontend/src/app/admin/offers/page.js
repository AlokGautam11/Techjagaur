'use client';

import { useEffect, useState } from 'react';
import { adminRequest, academyUpdated } from '@/lib/admin-client';
import Icon from '@/components/Icon';
const blank = {
  title: '',
  description: '',
  isActive: true,
  ctaLabel: 'Explore programs',
  ctaHref: '/courses'
};
export default function OffersManager() {
  const [offers, setOffers] = useState([]),
    [editing, setEditing] = useState(null),
    [error, setError] = useState(''),
    [message, setMessage] = useState(''),
    [loading, setLoading] = useState(true),
    [busy, setBusy] = useState(false),
    [deleting, setDeleting] = useState(null);
  async function load() {
    try {
      const records = await adminRequest('/api/offers?admin=1');
      setOffers(records);
      setError('');
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }
  useEffect(() => {
    let active = true;
    adminRequest('/api/offers?admin=1').then(records => {
      if (active) setOffers(records);
    }).catch(e => {
      if (active) setError(e.message);
    }).finally(() => {
      if (active) setLoading(false);
    });
    return () => {
      active = false;
    };
  }, []);
  async function save(event) {
    event.preventDefault();
    setBusy(true);
    setError('');
    try {
      await adminRequest(editing._id ? '/api/offers/' + editing._id : '/api/offers', {
        method: editing._id ? 'PUT' : 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(editing)
      });
      setEditing(null);
      await load();
      academyUpdated();
      setMessage('Offer saved. The most recently updated active offer appears in the website banner.');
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
      await adminRequest('/api/offers/' + id, {
        method: 'DELETE'
      });
      setDeleting(null);
      await load();
      academyUpdated();
      setMessage('Offer removed.');
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  }
  return <><div className="live-admin-heading"><div><span className="eyebrow">Give your announcement a place</span><h1>Offers & banners</h1><p>The latest active offer is shown at the top of the website. Deactivate every offer to hide the banner.</p></div><button className="btn btn-primary" onClick={() => {
        setEditing({
          ...blank
        });
        setMessage('');
      }}><Icon name="plus" size={18} />Add offer</button></div>{error && <p role="alert" className="admin-error">{error}</p>}{message && <p role="status" className="admin-notification">{message}</p>}{editing && <form className="admin-panel" onSubmit={save}><h2>{editing._id ? 'Edit offer' : 'New offer'}</h2><label>Offer headline<input required maxLength={150} value={editing.title} onChange={e => setEditing({
          ...editing,
          title: e.target.value
        })} /></label><label>Banner description<textarea required maxLength={500} rows={3} value={editing.description} onChange={e => setEditing({
          ...editing,
          description: e.target.value
        })} /></label><div className="form-row"><label>Button label<input maxLength={60} required value={editing.ctaLabel || ''} onChange={e => setEditing({
            ...editing,
            ctaLabel: e.target.value
          })} /></label><label>Button link<input maxLength={500} required placeholder="/courses" value={editing.ctaHref || ''} onChange={e => setEditing({
            ...editing,
            ctaHref: e.target.value
          })} /></label></div><label className="checkbox-label"><input type="checkbox" checked={editing.isActive} onChange={e => setEditing({
          ...editing,
          isActive: e.target.checked
        })} />Active on the website</label><div className="button-row"><button className="btn btn-primary" type="submit" disabled={busy}>{busy ? 'Saving…' : 'Save offer'}</button><button type="button" className="btn btn-secondary" onClick={() => setEditing(null)} disabled={busy}>Cancel</button></div></form>}{loading ? <p role="status">Loading offers…</p> : offers.map(offer => <article className="admin-panel" key={offer._id}><div className="panel-heading"><h2>{offer.title}</h2><span className="publication-state">{offer.isActive ? 'Active' : 'Hidden'}</span></div><p>{offer.description}</p><div className="button-row"><button className="btn btn-secondary" disabled={busy} onClick={() => setEditing({
          ...blank,
          ...offer
        })}>Edit offer</button>{deleting === offer._id ? <><button className="btn danger-action" disabled={busy} onClick={() => remove(offer._id)}>Confirm deletion</button><button className="text-link" onClick={() => setDeleting(null)}>Cancel</button></> : <button className="btn danger-action" onClick={() => setDeleting(offer._id)}>Delete</button>}</div></article>)}{!loading && !offers.length && <div className="empty-state"><h2>No offers yet.</h2><p>Add an active offer to display an announcement on the website.</p></div>}</>;
}
