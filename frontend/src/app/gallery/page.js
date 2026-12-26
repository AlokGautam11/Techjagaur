import Link from 'next/link';
import GalleryGrid from '@/components/GalleryGrid';
import { ShowcaseEmpty } from '@/components/ShowcaseSections';
import { getShowcase } from '@/lib/showcase-data';
import { JoinCTA } from '@/components/HomeSections';

export const metadata = {
  title: 'Photo Gallery | Workshops, Projects & Academy Life',
  description: 'See photos from TechJaguar Academy in Rewa: technology workshops, classroom learning, student projects, campus events and celebrations.',
  alternates: { canonical: '/gallery' },
};

export default async function GalleryPage() {
  let items = [], failed = false;
  try { items = await getShowcase('photo'); } catch { failed = true; }
  return <main><section className="page-hero"><div className="container"><Link href="/" className="text-link">Home / Gallery</Link><h1>Real people.<br />Shared possibilities.</h1><p>A window into learning, building and finding your people at TechJaguar Academy, Rewa.</p></div></section><section className="section gallery-section"><div className="container">{failed ? <p role="alert">Photos are temporarily unavailable. Please refresh the page shortly.</p> : items.length ? <GalleryGrid items={items} filterable /> : <ShowcaseEmpty kind="photo" />}</div></section><JoinCTA /></main>;
}
