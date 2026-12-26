'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Icon from '@/components/Icon';
import { adminRequest } from '@/lib/admin-client';
export default function AdminDashboard() {
  const [stats, setStats] = useState(null),
    [error, setError] = useState('');
  useEffect(() => {
    let active = true;
    Promise.all([adminRequest('/api/courses?admin=1'), adminRequest('/api/enquiries'), adminRequest('/api/offers?admin=1')]).then(([courses, enquiries, offers]) => {
      if (active) setStats({
        courses: courses.length,
        published: courses.filter(c => c.isPublished !== false).length,
        enquiries: enquiries.length,
        pending: enquiries.filter(e => e.status === 'Pending').length,
        offers: offers.filter(o => o.isActive).length
      });
    }).catch(e => {
      if (active) setError(e.message);
    });
    return () => {
      active = false;
    };
  }, []);
  return <><div className="live-admin-heading"><div><span className="eyebrow">TechJaguar Academy · Rewa</span><h1>Your academy, at a glance.</h1><p>Course details and enquiries are read from MongoDB. Course images are stored in Cloudinary.</p></div><Link href="/" className="btn btn-secondary">View website <Icon size={18} /></Link></div>{error && <p className="admin-error" role="alert">{error}</p>}{!stats && !error ? <p role="status">Loading your academy overview…</p> : stats && <div className="admin-stats">{[[stats.courses, 'Total courses', stats.published + ' published', 'book'], [stats.enquiries, 'Student enquiries', stats.pending + ' awaiting contact', 'people'], [stats.offers, 'Active offers', 'Latest active offer appears in the banner', 'spark']].map(([value, label, note, icon]) => <div key={label}><Icon name={icon} size={25} /><strong>{value}</strong><span>{label}</span><p>{note}</p></div>)}</div>}<div className="admin-panel"><h2>What would you like to update?</h2><div className="admin-actions">{[['/admin/courses', 'Courses, images & fees', 'Update descriptions, syllabus, pricing and Cloudinary images.', 'book'], ['/admin/offers', 'Offers & banner', 'Publish, hide or remove academy announcements.', 'spark'], ['/admin/enquiries', 'Student enquiries', 'Review new enquiries and track your follow-up.', 'people']].map(([href, title, text, icon]) => <Link href={href} key={href} className="dashboard-action"><span className="feature-icon"><Icon name={icon} /></span><div><h3>{title}</h3><p>{text}</p></div><Icon size={18} /></Link>)}</div></div></>;
}
