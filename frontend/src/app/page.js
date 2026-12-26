import DirectorSection from '@/components/DirectorSection';
import ShowcaseSection from '@/components/ShowcaseSections';
import TechnologyStrip from '@/components/TechnologyStrip';
import { StartingPointSection, ProjectShowcase } from '@/components/ExploreSections';
import Link from 'next/link';
import Icon from '@/components/Icon';
import CourseCatalog from '@/components/CourseCatalog';
import { LearningSection, CampusSection, FAQSection, JoinCTA } from '@/components/HomeSections';
import { site } from '@/lib/preview-data';
export const metadata = {
  alternates: {
    canonical: '/'
  }
};
const schema = {
  '@context': 'https://schema.org',
  '@type': 'EducationalOrganization',
  name: site.name,
  url: site.url,
  telephone: site.phoneLink,
  email: site.email,
  address: {
    '@type': 'PostalAddress',
    streetAddress: site.address,
    addressLocality: 'Rewa',
    addressRegion: 'Madhya Pradesh',
    postalCode: '486001',
    addressCountry: 'IN'
  },
  areaServed: {
    '@type': 'City',
    name: 'Rewa'
  }
};
export default function Home() {
  return <main><script type="application/ld+json" dangerouslySetInnerHTML={{
      __html: JSON.stringify(schema).replace(/</g, '\\u003c')
    }} /><section className="hero"><div className="container hero-grid"><div className="hero-copy"><div className="hero-location"><span className="status-dot" /><span>Your tech journey, right here in Rewa</span><Icon name="pin" size={13} /></div><h1>Big dreams.<br />Real skills.<br /><span>Your tech future.</span></h1><p>Go from <strong>“what if”</strong> to <strong>“I built this.”</strong> Learn coding, AI, and cybersecurity through hands-on projects and personal mentorship at TechJaguar Academy.</p><div className="button-row"><Link href="/courses" className="btn btn-primary">Explore our programs <Icon size={18} /></Link><Link href="/contact" className="btn btn-outline"><Icon name="people" size={18} /> Talk to a mentor</Link></div><div className="hero-assurance"><span><Icon name="check" size={15} /> Beginner friendly</span><span><Icon name="check" size={15} /> In-person learning</span><span><Icon name="check" size={15} /> Project led</span></div></div><div className="hero-workspace"><div className="orbit-label orbit-top"><span className="orbit-icon blue"><Icon name="spark" size={17} /></span>Ideas into intelligence <span className="tiny-spark">✦</span></div><div className="code-window"><div className="window-top"><div className="window-dots"><i /><i /><i /></div><span>your-next-chapter.js</span><Icon name="code" size={14} /></div><div className="editor-tabs"><span className="editor-tab"><span>JS</span> future.js <Icon name="close" size={11} /></span><span>README.md</span></div><div className="editor-body"><div className="line-numbers">1<br />2<br />3<br />4<br />5<br />6<br />7<br />8<br />9<br />10<br />11<br />12</div><pre><span className="syntax-comment">{'// Great things start with curiosity.'}</span>{'\n'}<span className="syntax-purple">const</span> future = {'{'}{'\n'}  you: <span className="syntax-green">&quot;full of potential&quot;</span>,{'\n'}  location: <span className="syntax-green">&quot;Rewa, India&quot;</span>,{'\n'}  skills: [{'\n'}    <span className="syntax-green">&quot;Code&quot;</span>, <span className="syntax-green">&quot;AI&quot;</span>, <span className="syntax-green">&quot;Cybersecurity&quot;</span>{'\n'}  ],{'\n'}  mindset: <span className="syntax-green">&quot;I can build this.&quot;</span>{'\n'}{'}'};{'\n\n'}<span className="syntax-purple">await</span> <span className="syntax-blue">startYourJourney</span>(future);{'\n'}<span className="editor-cursor"> </span></pre></div><div className="editor-terminal"><div><Icon name="terminal" size={14} /> Terminal <span>All systems ready</span><span className="status-dot" /></div><p><span>➜</span> npm run your-future</p><p className="terminal-success">✓ Your next chapter is ready to build.</p></div><div className="editor-status"><span>⌁ main*</span><span>JavaScript <Icon name="check" size={11} /></span></div></div><div className="orbit-label orbit-left"><span className="orbit-icon mint"><Icon name="shield" size={18} /></span><div><strong>Build. Break. Learn.</strong><small>That’s how real skills happen.</small></div></div><div className="orbit-label orbit-bottom"><span className="orbit-icon purple"><Icon name="code" size={20} /></span><div><strong>Your first project.</strong><small>The start of something bigger.</small></div><span className="success-ring"><Icon name="check" size={13} /></span></div><div className="workspace-coordinate">24.53° N &nbsp; 81.30° E &nbsp; / &nbsp; limitless possibilities</div></div></div></section><TechnologyStrip /><section className="section programs-section" id="programs"><div className="container"><div className="section-heading"><div><span className="eyebrow">Find what sparks your curiosity</span><h2>One decision. A whole new direction.</h2><p>Practical programs for the skills you want and the future you’re building.</p></div><Link className="text-link" href="/courses">View all programs <Icon size={18} /></Link></div><CourseCatalog compact /><div className="program-help"><span><Icon name="people" size={18} /> Not sure where to start? We’ll help you figure it out.</span><Link href="/contact">Find my fit <Icon size={15} /></Link></div></div></section><StartingPointSection /><DirectorSection /><ShowcaseSection kind="award" /><LearningSection /><ProjectShowcase /><section className="path-section"><div className="container"><div className="section-heading"><div><span className="eyebrow">Small steps. Meaningful progress.</span><h2>A clear path from curious to capable.</h2></div><p>Bring your ambition.<br />We’ll help you take the next step.</p></div><div className="path-grid">{[['01', 'Find your starting point', 'Tell us what excites you. We’ll help you choose a program that fits your goals.'], ['02', 'Learn it. Practise it. Build it.', 'Work through concepts with guided practice, mentor feedback, and hands-on projects.'], ['03', 'Make your next move', 'Leave with stronger fundamentals, work to show, and a clearer sense of what comes next.']].map(([n, title, desc]) => <div key={n}><span className="step-number">{n}</span><h3>{title}</h3><p>{desc}</p></div>)}</div></div></section><CampusSection /><ShowcaseSection kind="photo" /><FAQSection /><JoinCTA /></main>;
}
