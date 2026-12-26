'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Icon from '@/components/Icon';
export default function AdminLogin() {
  const [email, setEmail] = useState(''),
    [password, setPassword] = useState(''),
    [error, setError] = useState(''),
    [busy, setBusy] = useState(false);
  const router = useRouter();
  async function submit(event) {
    event.preventDefault();
    setError('');
    setBusy(true);
    try {
      const response = await fetch('/api/users/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          email,
          password
        })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Unable to sign in.');
      localStorage.setItem('adminToken', data.token);
      router.replace('/admin/dashboard');
    } catch (e) {
      setError(e.message || 'Unable to connect. Please try again.');
    } finally {
      setBusy(false);
    }
  }
  return <div className="contact-form-card admin-login-card"><span className="eyebrow">TechJaguar Academy</span><h1>Welcome back.</h1><p>Sign in to manage courses, fees, offers and enquiries.</p>{error && <p role="alert" className="form-error">{error}</p>}<form onSubmit={submit}><label>Admin email<input type="email" name="email" autoComplete="username" required value={email} onChange={e => setEmail(e.target.value)} /></label><label>Password<input type="password" name="password" autoComplete="current-password" required maxLength={128} value={password} onChange={e => setPassword(e.target.value)} /></label><button className="btn btn-primary" type="submit" disabled={busy}>{busy ? 'Signing in…' : 'Sign in'}<Icon size={18} /></button></form></div>;
}
