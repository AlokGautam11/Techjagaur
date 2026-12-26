'use client';

import { useEffect, useState } from 'react';
import { adminRequest } from '@/lib/admin-client';
export default function EnquiriesManager() {
  const [items, setItems] = useState([]),
    [loading, setLoading] = useState(true),
    [error, setError] = useState(''),
    [status, setStatus] = useState('All'),
    [busy, setBusy] = useState(null),
    [deleting, setDeleting] = useState(null);
  async function load() {
    try {
      const records = await adminRequest('/api/enquiries');
      setItems(records);
      setError('');
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }
  useEffect(() => {
    let active = true;
    adminRequest('/api/enquiries').then(records => {
      if (active) setItems(records);
    }).catch(e => {
      if (active) setError(e.message);
    }).finally(() => {
      if (active) setLoading(false);
    });
    return () => {
      active = false;
    };
  }, []);
  async function update(item, next) {
    setBusy(item._id);
    setError('');
    try {
      const saved = await adminRequest('/api/enquiries/' + item._id, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          status: next
        })
      });
      setItems(previous => previous.map(e => e._id === saved._id ? saved : e));
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(null);
    }
  }
  async function remove(id) {
    setBusy(id);
    try {
      await adminRequest('/api/enquiries/' + id, {
        method: 'DELETE'
      });
      setItems(previous => previous.filter(e => e._id !== id));
      setDeleting(null);
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(null);
    }
  }
  return <><div className="live-admin-heading"><div><span className="eyebrow">Start a helpful conversation</span><h1>Student enquiries</h1><p>New website enquiries appear here after they are saved successfully.</p></div><button className="btn btn-secondary" onClick={() => void load()}>Refresh enquiries</button></div>{error && <p role="alert" className="admin-error">{error}</p>}<label className="admin-status-filter">Filter by status<select value={status} onChange={e => setStatus(e.target.value)}>{['All', 'Pending', 'Contacted', 'Resolved'].map(value => <option key={value}>{value}</option>)}</select></label>{loading ? <p role="status">Loading enquiries…</p> : <div className="enquiry-list">{items.filter(e => status === 'All' || e.status === status).map(item => <article className="admin-panel" key={item._id}><div className="enquiry-head"><div><h2>{item.name}</h2><p>{item.courseInterested}</p></div><label>Status for {item.name}<select value={item.status} disabled={busy === item._id} onChange={e => update(item, e.target.value)}>{['Pending', 'Contacted', 'Resolved'].map(value => <option key={value}>{value}</option>)}</select></label></div><div className="enquiry-contact"><a href={'tel:' + item.phone}>{item.phone}</a>{item.email && <a href={'mailto:' + item.email}>{item.email}</a>}<span>{new Date(item.createdAt).toLocaleString('en-IN')}</span></div>{item.message && <p className="enquiry-message">{item.message}</p>}{deleting === item._id ? <div className="button-row"><button className="btn danger-action" disabled={busy === item._id} onClick={() => remove(item._id)}>Confirm deletion</button><button className="text-link" onClick={() => setDeleting(null)}>Cancel</button></div> : <button className="text-link danger-action" onClick={() => setDeleting(item._id)}>Delete enquiry</button>}</article>)}{!items.filter(e => status === 'All' || e.status === status).length && <div className="empty-state"><h2>No enquiries in this view.</h2><p>New enquiries will appear here when students contact the academy.</p></div>}</div>}</>;
}
