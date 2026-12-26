import Link from 'next/link';
import { AwardCards, ShowcaseEmpty } from '@/components/ShowcaseSections';
import { getShowcase } from '@/lib/showcase-data';
import { JoinCTA } from '@/components/HomeSections';

export const metadata = {
  title: 'Awards & Recognition',
  description: 'Explore published awards and achievements of TechJaguar Academy and its educators in Rewa, Madhya Pradesh, with photographs, recipients and awarding organisations.',
  alternates: { canonical: '/awards' },
};

export default async function AwardsPage() {
  let items = [], failed = false;
  try { items = await getShowcase('award'); } catch { failed = true; }
  return <main><section className="page-hero"><div className="container"><Link href="/" className="text-link">Home / Awards</Link><h1>Recognition.<br />Responsibility. Progress.</h1><p>Milestones from the academy and the educators helping Rewa build practical technology skills.</p></div></section><section className="section recognition-section"><div className="container">{failed ? <p role="alert">Awards are temporarily unavailable. Please refresh the page shortly.</p> : items.length ? <AwardCards items={items} /> : <ShowcaseEmpty kind="award" />}</div></section><JoinCTA /></main>;
}
