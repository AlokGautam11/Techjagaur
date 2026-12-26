import DirectorSection from '@/components/DirectorSection';
import { LearningExperience } from '@/components/ExploreSections';
import Link from 'next/link';
import { LearningSection, CampusSection, JoinCTA } from '@/components/HomeSections';
export const metadata = {
  title: 'About Our Coding & Technology Academy',
  description: 'Meet TechJaguar Academy in Azad Nagar, Rewa. Discover a practical approach to coding, AI and cybersecurity with projects and personal guidance.',
  alternates: {
    canonical: '/about'
  }
};
export default function AboutPage() {
  return <main><section className="page-hero"><div className="container"><span className="eyebrow">Built for the builders of tomorrow</span><h1>Big potential.<br />A local beginning.</h1><p>Talent is everywhere. Opportunity should be, too.<br />We’re building a place for Rewa’s curious minds to grow.</p></div><span className="page-hero-code" aria-hidden="true">{'{ }'}</span></section><section className="section"><div className="container story-grid"><h2>A tech education that<br />feels within reach.</h2><div><p>At TechJaguar Academy, we believe the distance between an idea and a working project gets smaller when you have the right guidance.</p><p>Our academy in Azad Nagar, Rewa brings together programming, artificial intelligence, and cybersecurity learning with a simple focus: understand the fundamentals, practise deliberately, and build something of your own.</p><Link className="text-link" href="/contact">Come meet the team</Link></div></div></section><DirectorSection /><LearningSection /><LearningExperience /><CampusSection /><JoinCTA /></main>;
}
