'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useAcademy } from './AcademyProvider';
import Icon from './Icon';
export default function OfferBanner() {
  const {
    data
  } = useAcademy();
  const [dismissed, setDismissed] = useState(false);
  if (!data.offer?.active || dismissed) return null;
  return <div className="offer-strip"><div className="container offer-inner"><span className="offer-label">Build your future</span><span><strong>{data.offer.title}</strong> <span className="offer-extra">{data.offer.text}</span></span><Link href={data.offer.href || "/courses"}>{data.offer.cta} <Icon size={14} /></Link><button className="offer-dismiss" aria-label="Dismiss announcement" onClick={() => setDismissed(true)}><Icon name="close" size={15} /></button></div></div>;
}
