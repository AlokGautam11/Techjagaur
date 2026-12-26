import Link from 'next/link';
import Image from 'next/image';
import GalleryGrid from './GalleryGrid';
import AwardCarousel from './AwardCarousel';
import { getShowcase } from '@/lib/showcase-data';

export function AwardCards({ items }) {
  return <div className="awards-grid">{items.map((item, index) => <article className={`award-card${index === 0 ? ' award-feature' : ''}`} key={item.id}>
    <div className="award-image"><Image src={item.image} alt={item.alt} fill sizes="(max-width: 700px) 100vw, 50vw" /></div>
    <div className="award-copy"><div className="award-meta"><span>{item.organization}</span><span>{item.year}</span></div><h3>{item.title}</h3><p className="award-recipient">Awarded to {item.recipient}</p><p>{item.description}</p></div>
  </article>)}</div>;
}

export default async function ShowcaseSection({ kind }) {
  let items;
  try { items = await getShowcase(kind); } catch { return null; }
  const isAward = kind === 'award';
  const highlights = items.filter(item => item.isFeatured);
  const featured = isAward ? highlights : highlights.slice(0, 6);
  // Editors can keep published items only on the full page by clearing homepage highlights.
  if (!featured.length && items.length) return null;
  return <section className={`section showcase-section ${isAward ? 'recognition-section' : 'gallery-section'}`} id={isAward ? 'awards' : 'gallery'}>
    <div className="container"><div className="showcase-heading"><div><span className="showcase-kicker">{isAward ? 'Recognition & milestones' : 'Learning, beyond the screen'}</span><h2>{isAward ? 'Recognition that inspires us.' : 'Inside TechJaguar.'}</h2><p>{isAward ? 'Meet the achievements behind our commitment to practical technology education.' : 'A closer look at the people, projects and shared moments at our Rewa academy.'}</p></div><Link className="text-link" href={isAward ? '/awards' : '/gallery'}>{isAward ? 'View all achievements' : 'Explore our gallery'} <span aria-hidden="true">↗</span></Link></div>
      {featured.length ? isAward ? <AwardCarousel count={featured.length}><AwardCards items={featured} /></AwardCarousel> : <GalleryGrid items={featured} /> : <ShowcaseEmpty kind={kind} />}
    </div>
  </section>;
}

export function ShowcaseEmpty({ kind }) {
  return <div className="showcase-empty"><div className="showcase-empty-symbol" aria-hidden="true">{kind === 'award' ? '✧' : '▧'}</div><div><h3>{kind === 'award' ? 'Every milestone has a story.' : 'Get to know your next classroom.'}</h3><p>{kind === 'award' ? 'Award details and photographs will appear here as they are published.' : 'Our photo collection is being curated. You can also visit the academy and experience the learning environment in person.'}</p><Link className="text-link" href="/contact">Meet us in Rewa <span aria-hidden="true">↗</span></Link></div></div>;
}
