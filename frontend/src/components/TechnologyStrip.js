import Image from 'next/image';
import Icon from './Icon';

const technologies = [
  ['Python', 'terminal', ['python']],
  ['React', 'code', ['react']],
  ['JavaScript', 'code', ['javascript']],
  ['Cybersecurity', 'shield'],
  ['Ethical Hacking', 'shield'],
  ['Generative AI', 'spark'],
  ['Full Stack Development', 'layers'],
  ['Java', 'code', ['java']],
  ['Data Structures', 'layers'],
  ['Linux', 'terminal', ['linux']],
  ['MongoDB', 'layers', ['mongodb']],
  ['Machine Learning', 'spark'],
  ['HTML & CSS', 'code', ['html5', 'css3']],
  ['Node.js', 'terminal', ['nodejs']],
  ['Data Science', 'spark'],
  ['Networking', 'shield'],
];

export default function TechnologyStrip() {
  return (
    <section className="technology-strip" aria-label="Technologies and learning topics">
      <div className="technology-intro">
        <span>Learn the tools.</span>
        <strong>Build the possibilities.</strong>
      </div>
      <div className="technology-viewport" tabIndex={0} aria-label="Technology list. Focus or hover to pause scrolling.">
        <div className="technology-track">
          {[0, 1].map(copy => (
            <ul className="technology-group" key={copy} aria-hidden={copy === 1 ? true : undefined}>
              {technologies.map(([name, icon, logos]) => (
                <li key={name}>
                  {logos ? (
                    <span className="technology-logos" aria-hidden="true">
                      {logos.map(logo => (
                        <Image
                          key={logo}
                          src={`/images/technologies/${logo}.svg`}
                          alt=""
                          width={32}
                          height={32}
                          className="technology-logo"
                          unoptimized
                        />
                      ))}
                    </span>
                  ) : <Icon name={icon} size={25} />}
                  <span>{name}</span>
                  <span className="technology-separator" aria-hidden="true" />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
