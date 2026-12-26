import Image from 'next/image';
import Link from 'next/link';
import Icon from './Icon';
import { directorProfile as profile } from '@/lib/director-profile';
import { site } from '@/lib/preview-data';
import { getDirectorPhoto } from '@/lib/director-photo';

export default async function DirectorSection() {
  let photo = null;
  try { photo = await getDirectorPhoto(); } catch { /* Keep the director biography available during a temporary database outage. */ }
  const portraitUrl = photo?.image || profile.portraitUrl;
  const portraitAlt = photo?.alt || profile.name + ', Director and Trainer at TechJaguar Academy';
  return (
    <section className="section director-section" id="director" aria-labelledby="director-heading">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Person',
        name: profile.name,
        jobTitle: profile.role,
        url: `${site.url}/about#director`,
        knowsAbout: profile.expertise,
        ...(portraitUrl ? { image: portraitUrl } : {}),
        worksFor: { '@type': 'EducationalOrganization', name: site.name, url: site.url },
      }).replace(/</g, '\\u003c') }} />
      <div className="container">
        <div className="section-heading director-heading">
          <div>
            <span className="eyebrow">The person behind the academy</span>
            <h2 id="director-heading">Meet our Director &amp; Trainer.</h2>
          </div>
          <p>Technical expertise. Practical learning. Guidance for your next step.</p>
        </div>
        <div className="director-grid">
          <div className={`director-profile-card${portraitUrl ? ' has-portrait' : ''}`}>
            {portraitUrl ? (
              <Image src={portraitUrl} alt={portraitAlt} fill sizes="(max-width: 700px) 100vw, 430px" className="director-portrait" style={{ objectPosition: `center ${photo?.position || 'top'}` }} />
            ) : (
              <div className="director-monogram" aria-hidden="true">
                <span className="director-bracket">{'{'}</span>
                <span>{profile.initials}</span>
                <span className="director-bracket">{'}'}</span>
              </div>
            )}
            <span className="director-card-label"><Icon name="people" size={17} />Leadership &amp; learning</span>
            <div className="director-card-caption">
              <span>{profile.role}</span>
              <strong>{profile.name}</strong>
              <span><Icon name="pin" size={15} />Rewa, Madhya Pradesh</span>
            </div>
          </div>
          <div className="director-biography">
            <span className="director-role">{profile.affiliation}</span>
            <h3>{profile.name}</h3>
            <p className="director-specialism">{profile.designation}</p>
            {profile.biography.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
            <dl className="director-facts">
              {profile.facts.map(fact => (
                <div key={fact.label}>
                  <span className="director-fact-icon"><Icon name={fact.icon} size={21} /></span>
                  <div><dt>{fact.label}</dt><dd>{fact.value}</dd></div>
                </div>
              ))}
            </dl>
            <div className="director-actions">
              <Link href="/contact" className="btn btn-primary">Meet us at the academy<Icon size={18} /></Link>
              <Link href="/courses" className="text-link director-source">Explore our programs<Icon size={16} /></Link>
            </div>
          </div>
        </div>
        <div className="director-expectations" aria-labelledby="director-expectations-heading">
          <h3 id="director-expectations-heading">What you can expect at TechJaguar Academy</h3>
          <div className="director-expectations-grid">
            {profile.studentExpectations.map(expectation => (
              <article key={expectation.title}>
                <span className="feature-icon"><Icon name={expectation.icon} size={22} /></span>
                <div><h4>{expectation.title}</h4><p>{expectation.text}</p></div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
