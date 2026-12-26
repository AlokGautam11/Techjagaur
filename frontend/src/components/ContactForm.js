'use client';

import { useState } from 'react';
import { useAcademy } from './AcademyProvider';
import Icon from './Icon';
export default function ContactForm({
  initialCourse = "Help me choose"
}) {
  const {
    data
  } = useAcademy();
  const [busy, setBusy] = useState(false);
  const [success, setSuccess] = useState(false);
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    courseInterested: data.courses.some(c => c.title === initialCourse) ? initialCourse : 'Help me choose',
    message: ''
  });
  const [error, setError] = useState('');
  async function submit(e) {
    e.preventDefault();
    if (!/^[6-9]\d{9}$/.test(form.phone.replace(/[\s-]/g, ''))) {
      setError('Enter a valid 10-digit Indian mobile number.');
      return;
    }
    const website = new FormData(e.currentTarget).get('website');
    setBusy(true);
    setError('');
    try {
      const response = await fetch('/api/enquiries', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          ...form,
          website
        })
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.message || 'Your enquiry could not be saved. Please try again.');
      setSuccess(true);
    } catch (error) {
      setError(error.message || 'Unable to connect. Please try again or call the academy.');
    } finally {
      setBusy(false);
    }
  }
  return <div className="contact-form-card">{success ? <div className="form-success" role="status"><span className="success-icon"><Icon name="check" size={28} /></span><h2>Your enquiry has been received.</h2><p>Your details have been sent to the academy. Our team can now review your enquiry. You can also call us directly.</p><a className="btn btn-primary" href={'tel:' + data.settings.phone.replace(/\s/g, '')}>Call {data.settings.phone}</a><button className="text-link" onClick={() => {
        setSuccess(false);
        setForm({
          name: '',
          phone: '',
          email: '',
          courseInterested: 'Help me choose',
          message: ''
        });
      }}>Start another enquiry</button></div> : <><span className="eyebrow">Let’s find your starting point</span><h2>Tell us a little about you.</h2><p>No pressure. Just a conversation about your future.</p><form onSubmit={submit}><label className="form-honeypot" aria-hidden="true">Website<input name="website" type="text" tabIndex={-1} autoComplete="off" /></label><div className="form-row"><label>Your name <span>*</span><input name="name" autoComplete="name" placeholder="Your full name" required maxLength={100} value={form.name} onChange={e => setForm({
              ...form,
              name: e.target.value
            })} /></label><label>Mobile number <span>*</span><input name="phone" type="tel" autoComplete="tel-national" inputMode="tel" placeholder="10-digit mobile number" required aria-describedby={error ? 'phone-error' : undefined} aria-invalid={!!error} value={form.phone} onChange={e => setForm({
              ...form,
              phone: e.target.value
            })} /></label></div>{error && <p className="form-error" id="phone-error" role="alert">{error}</p>}<label>Email address <span className="optional">(optional)</span><input name="email" type="email" autoComplete="email" placeholder="you@example.com" value={form.email} onChange={e => setForm({
            ...form,
            email: e.target.value
          })} /></label><label>What would you like to learn?<select name="course" value={form.courseInterested} onChange={e => setForm({
            ...form,
            courseInterested: e.target.value
          })}><option>Help me choose</option>{![...data.courses.map(c => c.title), 'Help me choose'].includes(form.courseInterested) && <option>{form.courseInterested}</option>}{data.courses.map(c => <option key={c.id}>{c.title}</option>)}</select></label><label>Anything you’d like us to know? <span className="optional">(optional)</span><textarea name="message" rows={3} maxLength={2000} placeholder="Your goals, questions, or a good time to talk…" value={form.message} onChange={e => setForm({
            ...form,
            message: e.target.value
          })} /></label><p className="preview-form-note">By sending this enquiry, you agree that the academy may contact you about your learning interests.</p><button className="btn btn-primary" type="submit" disabled={busy}>{busy ? "Sending enquiry?" : "Send enquiry"} <Icon size={18} /></button></form></>}</div>;
}
