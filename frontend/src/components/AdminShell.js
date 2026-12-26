'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import Icon from '@/components/Icon';
import { adminRequest } from '@/lib/admin-client';
const links = [['/admin/dashboard', 'Overview', 'grid'], ['/admin/courses', 'Manage courses', 'book'], ['/admin/offers', 'Offers & banners', 'spark'], ['/admin/awards', 'Awards & recognition', 'spark'], ['/admin/gallery', 'Photo gallery', 'grid'], ['/admin/director', 'Director photo', 'people'], ['/admin/enquiries', 'Student enquiries', 'people'], ['/admin/settings', 'Account settings', 'settings']];
export default function AdminLayout({
  children
}) {
  const pathname = usePathname(),
    router = useRouter();
  const [user, setUser] = useState(null);
  const [error, setError] = useState('');
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    if (pathname === '/admin/login') return;
    let active = true;
    const expired = () => {
      setUser(null);
      router.replace('/admin/login');
    };
    window.addEventListener('academy-session-expired', expired);
    if (!localStorage.getItem('adminToken')) router.replace('/admin/login');else adminRequest('/api/admin/session').then(data => {
      if (active) {
        setUser(data);
        setError('');
      }
    }).catch(e => {
      if (active) setError(e.message);
    });
    return () => {
      active = false;
      window.removeEventListener('academy-session-expired', expired);
    };
  }, [pathname, router, attempt]);
  function logout() {
    localStorage.removeItem('adminToken');
    setUser(null);
    router.replace('/admin/login');
  }
  if (pathname === '/admin/login') return <main className="admin-login-wrap">{children}</main>;
  if (!user) return <main className="container section"><h1>Academy workspace</h1>{error ? <><p className="form-error" role="alert">{error}</p><button className="btn btn-secondary" onClick={() => setAttempt(x => x + 1)}>Try again</button></> : <p role="status">Checking your administrator session…</p>}</main>;
  return <div className="live-admin"><aside className="live-admin-sidebar"><span className="eyebrow">TechJaguar Academy · Rewa</span><h2>Academy workspace</h2><nav aria-label="Administration">{links.map(([href, label, icon]) => <Link key={href} href={href} className={pathname === href ? 'active' : ''}><Icon name={icon} size={20} />{label}</Link>)}</nav><div className="live-admin-account"><p>Signed in as {user.name}</p><button onClick={logout} className="btn btn-secondary">Sign out</button></div></aside><main className="live-admin-main">{children}</main></div>;
}
