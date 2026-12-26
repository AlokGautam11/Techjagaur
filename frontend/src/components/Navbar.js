'use client';

import { useState } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import Icon from './Icon';
export function Brand() {
  return <Link href="/" className="brand" aria-label="TechJaguar Academy home"><Image src="/images/techjaguar-logo.webp" alt="TechJaguar logo" width={56} height={56} className="brand-logo" priority /><span>tech<span className="brand-accent">jaguar</span><small>Academy</small></span></Link>;
}
export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  return <header className="navbar"><div className="container nav-inner"><Brand /><nav aria-label="Main navigation" id="main-navigation" className={open ? 'nav-links is-open' : 'nav-links'}>{[['/', 'Home'], ['/courses', 'Our programs'], ['/about', 'Why TechJaguar'], ['/contact', 'Contact us']].map(([url, label]) => <Link key={url} className={pathname === url ? 'active' : ''} href={url} onClick={() => setOpen(false)}>{label}{url === '/courses' && <Icon name="chevron" size={13} />}</Link>)}</nav><Link href="/contact" className="btn btn-primary nav-cta">Let’s talk <Icon size={17} /></Link><button className="menu-toggle icon-button" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-controls="main-navigation" aria-expanded={open} onClick={() => setOpen(!open)}><Icon name={open ? 'close' : 'menu'} /></button></div></header>;
}
