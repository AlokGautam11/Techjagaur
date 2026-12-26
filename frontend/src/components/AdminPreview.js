'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePreview } from './PreviewProvider';
import Icon from './Icon';
const tabs = [['Overview', 'grid'], ['Programs', 'book'], ['Offers & banner', 'spark'], ['Enquiries', 'people'], ['Academy settings', 'settings']];
const emptyCourse = {
  title: '',
  category: 'Development',
  duration: '3 months',
  description: '',
  level: 'Beginner friendly',
  tags: [],
  syllabus: [],
  project: '',
  color: 'purple',
  icon: 'code'
};
export default function AdminPreview() {
  const {
    data,
    setData,
    storageError
  } = usePreview();
  const [tab, setTab] = useState('Overview');
  const [notice, setNotice] = useState('');
  const [editing, setEditing] = useState(null);
  const [offer, setOffer] = useState(data.offer);
  const [settings, setSettings] = useState(data.settings);
  const [deleteId, setDeleteId] = useState(null);
  function notify(t) {
    setNotice(t);
  }
  function saveCourse(e) {
    e.preventDefault();
    const value = {
      ...editing,
      tags: [...new Set(editing.tags.map(t => t.trim()).filter(Boolean))],
      syllabus: [...new Set(editing.syllabus.map(t => t.trim()).filter(Boolean))],
      id: editing.id || crypto.randomUUID()
    };
    setData(d => ({
      ...d,
      courses: d.courses.some(c => c.id === value.id) ? d.courses.map(c => c.id === value.id ? value : c) : [...d.courses, value]
    }));
    setEditing(null);
    notify('Program saved in this browser.');
  }
  function exportCSV() {
    const rows = [['Name', 'Phone', 'Email', 'Course', 'Message', 'Status', 'Date'], ...data.enquiries.map(e => [e.name, e.phone, e.email, e.courseInterested, e.message, e.status, e.createdAt])];
    const csv = rows.map(r => r.map(v => '"' + String(v || '').replace(/^[=+@\-]/, "'$&").replaceAll('"', '""') + '"').join(',')).join('\r\n');
    const url = URL.createObjectURL(new Blob(['\uFEFF' + csv], {
      type: 'text/csv;charset=utf-8;'
    }));
    const a = document.createElement('a');
    a.href = url;
    a.download = 'techjaguar-preview-enquiries.csv';
    a.click();
    URL.revokeObjectURL(url);
  }
  return <main className="admin-preview"><div className="container"><div className="preview-notice"><Icon name="layers" size={19} /><span><strong>Interactive design preview</strong> · Changes are stored in this browser only. Uses sample content; no production access or database writes.</span><Link href="/">View website <Icon size={15} /></Link></div><div className="admin-shell"><aside className="admin-sidebar"><span className="eyebrow">Your academy workspace</span><h2>Make it happen.</h2><nav aria-label="Preview administration">{tabs.map(([label, icon]) => <button key={label} className={tab === label ? 'active' : ''} onClick={() => {
              setTab(label);
              setNotice('');
              setEditing(null);
              setDeleteId(null);
              if (label === 'Offers & banner') setOffer(data.offer);
              if (label === 'Academy settings') setSettings(data.settings);
            }}><Icon name={icon} size={19} />{label}{label === 'Enquiries' && <span className="count-badge">{data.enquiries.length}</span>}</button>)}</nav><div className="admin-sidebar-note"><span className="status-dot" /><strong>Design review mode</strong><p>Explore the controls and preview changes on the public website.</p></div></aside><div className="admin-content"><div className="admin-page-title"><div><span className="eyebrow">TechJaguar Academy · Rewa</span><h1>{tab === 'Overview' ? 'A little overview. A lot of potential.' : tab}</h1></div><span className="preview-pill">Design preview</span></div>{notice && <div className="admin-notification" role="status"><Icon name="check" size={17} />{notice}<button className="icon-button" aria-label="Dismiss notification" onClick={() => setNotice('')}><Icon name="close" size={15} /></button></div>}{storageError && <p role="alert" className="form-error">{storageError}</p>}
 {tab === 'Overview' && <><div className="admin-stats">{[[data.courses.length, 'Programs to explore', 'book'], [data.offer.active ? 'Visible' : 'Hidden', 'Announcement banner', 'spark'], [data.enquiries.length, 'Preview enquiries', 'people']].map(([value, label, icon]) => <div key={label}><Icon name={icon} size={23} /><strong>{value}</strong><span>{label}</span></div>)}</div><div className="admin-panel"><div className="panel-heading"><h2>Your next move</h2><span>Everything starts here</span></div><div className="admin-actions">{[['Programs', 'Shape a learning path', 'Add a course or update its curriculum.', 'book'], ['Offers & banner', 'Put your announcement up front', 'Write, publish, hide or remove your banner.', 'spark'], ['Enquiries', 'Meet your future learners', 'Review and organise preview enquiries.', 'people']].map(([target, title, desc, icon]) => <button key={target} onClick={() => {
                  setTab(target);
                  if (target === 'Offers & banner') setOffer(data.offer);
                }}><span className="feature-icon"><Icon name={icon} /></span><span><strong>{title}</strong><small>{desc}</small></span><Icon size={17} /></button>)}</div></div><div className="admin-panel"><h2>Ready for your design review</h2><p>The public website, course explorer, enquiry flow, and these controls share one browser preview. After design approval, these actions can be connected to authenticated backend services.</p><Link href="/" className="text-link">Explore the student experience <Icon size={16} /></Link></div></>}
 {tab === 'Programs' && <><div className="panel-heading"><p>{data.courses.length} programs in your preview</p><button className="btn btn-primary" onClick={() => setEditing({
                ...emptyCourse
              })}><Icon name="plus" size={17} />Add program</button></div>{editing ? <form className="admin-panel admin-edit-form" onSubmit={saveCourse}><h2>{editing.id ? 'Edit program' : 'A new learning path'}</h2><label>Program name<input required maxLength={100} value={editing.title} onChange={e => setEditing({
                  ...editing,
                  title: e.target.value
                })} /></label><div className="form-row"><label>Category<select value={editing.category} onChange={e => setEditing({
                    ...editing,
                    category: e.target.value
                  })}>{['Development', 'AI & Data', 'Cybersecurity', 'Programming'].map(c => <option key={c}>{c}</option>)}</select></label><label>Duration<input required value={editing.duration} onChange={e => setEditing({
                    ...editing,
                    duration: e.target.value
                  })} /></label></div><label>Description<textarea required rows={3} value={editing.description} onChange={e => setEditing({
                  ...editing,
                  description: e.target.value
                })} /></label><label>Experience level<input required value={editing.level} onChange={e => setEditing({
                  ...editing,
                  level: e.target.value
                })} /></label><label>Skills (comma separated)<input value={editing.tags.join(',')} onChange={e => setEditing({
                  ...editing,
                  tags: e.target.value.split(',')
                })} /></label><label>Syllabus (one topic per line)<textarea required rows={4} value={editing.syllabus.join('\n')} onChange={e => setEditing({
                  ...editing,
                  syllabus: e.target.value.split('\n')
                })} /></label><label>Portfolio project<input required value={editing.project} onChange={e => setEditing({
                  ...editing,
                  project: e.target.value
                })} /></label><div className="form-row"><label>Card colour<select value={editing.color} onChange={e => setEditing({
                    ...editing,
                    color: e.target.value
                  })}>{['purple', 'blue', 'mint', 'amber', 'rose'].map(c => <option key={c}>{c}</option>)}</select></label><label>Card icon<select value={editing.icon} onChange={e => setEditing({
                    ...editing,
                    icon: e.target.value
                  })}>{['code', 'spark', 'shield', 'terminal', 'layers'].map(c => <option key={c}>{c}</option>)}</select></label></div><div className="button-row"><button className="btn btn-primary" type="submit">Save program <Icon name="check" size={17} /></button><button type="button" className="btn btn-secondary" onClick={() => setEditing(null)}>Cancel</button></div></form> : <div className="admin-panel program-admin-list">{data.courses.map(c => <div key={c.id}><span className={'course-admin-icon ' + c.color}><Icon name={c.icon} /></span><div><strong>{c.title}</strong><small>{c.category} · {c.duration}</small></div>{deleteId === c.id ? <div className="delete-confirm"><span>Remove?</span><button className="danger-button" onClick={() => {
                    setData(d => ({
                      ...d,
                      courses: d.courses.filter(x => x.id !== c.id)
                    }));
                    setDeleteId(null);
                    notify('Program removed from preview.');
                  }}>Yes, remove</button><button className="text-link" onClick={() => setDeleteId(null)}>Cancel</button></div> : <><button className="btn btn-secondary btn-small" onClick={() => setEditing({
                    ...c
                  })}>Edit</button><button className="icon-button danger-button" aria-label={'Remove ' + c.title} onClick={() => setDeleteId(c.id)}><Icon name="trash" size={18} /></button></>}</div>)}{!data.courses.length && <p>No programs yet. Add your first learning path.</p>}</div>}</>}
 {tab === 'Offers & banner' && <><form className="admin-panel admin-edit-form" onSubmit={e => {
              e.preventDefault();
              setData(d => ({
                ...d,
                offer
              }));
              notify('Announcement saved. Open the website to see the change.');
            }}><h2>A message worth noticing.</h2><p>Control the announcement at the top of the website.</p><label>Headline<input required maxLength={100} value={offer.title} onChange={e => setOffer({
                  ...offer,
                  title: e.target.value
                })} /></label><label>Supporting message<input maxLength={120} value={offer.text} onChange={e => setOffer({
                  ...offer,
                  text: e.target.value
                })} /></label><label>Button label<input required maxLength={30} value={offer.cta} onChange={e => setOffer({
                  ...offer,
                  cta: e.target.value
                })} /></label><label className="checkbox-label"><input type="checkbox" checked={offer.active} onChange={e => setOffer({
                  ...offer,
                  active: e.target.checked
                })} />Show announcement on the website</label><div className="banner-mini-preview"><span>Banner preview</span><strong>{offer.title || 'Your headline goes here'}</strong><p>{offer.text}</p><span>{offer.cta} →</span></div><div className="button-row"><button type="submit" className="btn btn-primary">Save announcement <Icon name="check" size={17} /></button><button type="button" className="btn btn-secondary" onClick={() => {
                  const cleared = {
                    title: '',
                    text: '',
                    cta: 'Explore programs',
                    active: false
                  };
                  setOffer(cleared);
                  setData(d => ({
                    ...d,
                    offer: cleared
                  }));
                  notify('Announcement removed from the preview website.');
                }}>Remove banner</button></div></form></>}
 {tab === 'Enquiries' && <div className="admin-panel"><div className="panel-heading"><h2>Start a good conversation.</h2><button className="btn btn-secondary btn-small" disabled={!data.enquiries.length} onClick={exportCSV}>Export CSV</button></div>{!data.enquiries.length ? <div className="empty-state"><Icon name="people" size={36} /><h3>Your next learner could be one hello away.</h3><p>Save a preview enquiry on the contact page to see it here.</p><Link className="btn btn-primary" href="/contact">Try the enquiry form <Icon size={16} /></Link></div> : <div className="enquiry-list">{data.enquiries.map(e => <article key={e.id}><div className="enquiry-head"><div><h3>{e.name}</h3><p>{e.courseInterested}</p></div><label>Status for {e.name}<select value={e.status} onChange={event => setData(d => ({
                      ...d,
                      enquiries: d.enquiries.map(x => x.id === e.id ? {
                        ...x,
                        status: event.target.value
                      } : x)
                    }))}>{['New', 'Contacted', 'Follow up', 'Closed'].map(s => <option key={s}>{s}</option>)}</select></label></div><div className="enquiry-contact"><a href={'tel:' + e.phone}>{e.phone}</a>{e.email && <a href={'mailto:' + e.email}>{e.email}</a>}<span>{new Date(e.createdAt).toLocaleDateString('en-IN')}</span></div>{e.message && <p className="enquiry-message">{e.message}</p>}{deleteId === e.id ? <div className="delete-confirm"><span>Remove this preview enquiry?</span><button className="danger-button" onClick={() => {
                    setData(d => ({
                      ...d,
                      enquiries: d.enquiries.filter(x => x.id !== e.id)
                    }));
                    setDeleteId(null);
                  }}>Yes, remove</button><button className="text-link" onClick={() => setDeleteId(null)}>Cancel</button></div> : <button className="danger-button" onClick={() => setDeleteId(e.id)}>Remove enquiry</button>}</article>)}</div>}</div>}
 {tab === 'Academy settings' && <form className="admin-panel admin-edit-form" onSubmit={e => {
            e.preventDefault();
            setData(d => ({
              ...d,
              settings
            }));
            notify('Contact details updated in the preview website.');
          }}><h2>A place to connect.</h2><p>Update the contact details shown in the footer and on the contact page. Search metadata will be connected after design approval.</p><label>Phone number<input required type="tel" pattern="[+0-9 ()-]{10,20}" value={settings.phone} onChange={e => setSettings({
                ...settings,
                phone: e.target.value
              })} /></label><label>Email address<input required type="email" value={settings.email} onChange={e => setSettings({
                ...settings,
                email: e.target.value
              })} /></label><label>Campus street address<input required value={settings.address} onChange={e => setSettings({
                ...settings,
                address: e.target.value
              })} /></label><p className="small-note">City: Rewa, Madhya Pradesh 486001</p><button className="btn btn-primary" type="submit">Save contact details <Icon name="check" size={17} /></button></form>}
 </div></div></div></main>;
}
