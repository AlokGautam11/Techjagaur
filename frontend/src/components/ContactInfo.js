'use client';

import Icon from './Icon';
import { useAcademy } from './AcademyProvider';
import { site } from '@/lib/preview-data';
export default function ContactInfo() {
  const {
    data
  } = useAcademy();
  return <div className="contact-info"><span className="eyebrow">Real people. Right here in Rewa.</span><h2>Come for a conversation.<br />Leave with a direction.</h2><p>Ask about programs, explore your interests, or arrange a visit. Bring a parent or a friend if you like.</p>{[['pin', 'Visit our campus', data.settings.address + ', ' + site.city, site.maps], ['phone', 'Give us a call', data.settings.phone, 'tel:' + data.settings.phone.replace(/\s/g, '')], ['mail', 'Write to us', data.settings.email, 'mailto:' + data.settings.email]].map(([icon, title, text, url]) => <a key={title} href={url} className="contact-method" {...icon === 'pin' ? {
      target: '_blank',
      rel: 'noreferrer'
    } : {}}><span className="feature-icon"><Icon name={icon} /></span><div><h3>{title}</h3><p>{text}</p></div><Icon size={17} /></a>)}<div className="visit-note"><Icon name="people" size={24} /><p><strong>Your goals are a good place to start.</strong><br />Call ahead to arrange your visit and confirm current batch timings.</p></div></div>;
}
