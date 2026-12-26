'use client';

import Link from 'next/link';
import { Brand } from './Navbar';
import { useAcademy } from './AcademyProvider';
import { site } from '@/lib/preview-data';
import Icon from './Icon';
export default function Footer() {
  const {
    data
  } = useAcademy();
  return <footer className="footer"><div className="container footer-grid"><div className="footer-brand"><Brand /><p>Big ambitions. Real skills. Right here in Rewa.<br />Let’s build what comes next, together.</p><span className="location-line"><Icon name="pin" size={15} /> For the next generation of builders.</span></div><div><h3>Find your path</h3><Link href="/courses?category=Development">Web development</Link><Link href="/courses?category=AI%20%26%20Data">AI & data science</Link><Link href="/courses?category=Cybersecurity">Cybersecurity</Link><Link href="/courses?category=Programming">Programming</Link></div><div><h3>The academy</h3><Link href="/about">Our story</Link><Link href="/awards">Awards & recognition</Link><Link href="/gallery">Photo gallery</Link><Link href="/about#learning">How you’ll learn</Link><Link href="/contact">Visit our campus</Link><Link href="/admin/login">Admin login</Link></div><div><h3>Come say hello</h3><p>{data.settings.address}<br />{site.city}</p><a href={'tel:' + data.settings.phone.replace(/\s/g, '')}>{data.settings.phone}</a><a href={'mailto:' + data.settings.email}>{data.settings.email}</a></div></div><div className="container footer-bottom"><span>© {new Date().getFullYear()} TechJaguar Academy. All rights reserved.</span><span>Learn locally. Build for the world.</span><a href={site.maps} target="_blank" rel="noreferrer">Rewa, MP <Icon name="pin" size={13} /></a></div></footer>;
}
