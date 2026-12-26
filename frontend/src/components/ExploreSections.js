import Link from 'next/link';
import Icon from './Icon';

const startingPoints = [
  { icon: 'terminal', title: 'New to coding?', text: 'Start with programming logic, Python, or frontend development. Learn how to break a problem into smaller steps before moving on to a bigger application.', link: '/courses?category=Programming', label: 'Explore beginner programs' },
  { icon: 'code', title: 'Studying for a tech career?', text: 'Connect your classroom knowledge with practical development. Explore full stack projects, Java, data structures, and the fundamentals behind modern software.', link: '/courses?category=Development', label: 'Explore development programs' },
  { icon: 'spark', title: 'Curious about AI or security?', text: 'Understand the foundations behind the headlines. Explore data, machine learning, networking, Linux, and responsible technology use with a clear learning path.', link: '/courses', label: 'Compare all programs' },
];

export function StartingPointSection() {
  return (
    <section className="section starting-section">
      <div className="container">
        <div className="section-heading">
          <div><span className="eyebrow">A starting point for every ambition</span><h2>You bring the curiosity.<br />Find the path that fits.</h2></div>
          <p>School student, college learner, or exploring a new direction?<br />Choose a starting point based on your experience and goals.</p>
        </div>
        <div className="starting-grid">
          {startingPoints.map(item => <article key={item.title}><span className="feature-icon"><Icon name={item.icon} size={25} /></span><h3>{item.title}</h3><p>{item.text}</p><Link className="text-link" href={item.link}>{item.label}<Icon size={17} /></Link></article>)}
        </div>
      </div>
    </section>
  );
}

const projects = [
  { icon: 'code', track: 'Web development', title: 'A working website. From idea to launch.', text: 'Plan a student portal or local business website. Design its pages, build reusable components, connect a database, and learn how an application goes live.', skills: ['Responsive interfaces', 'APIs & databases', 'Deployment'], result: 'Explain your design decisions and demonstrate a complete user journey.', link: '/contact?course=Full%20Stack%20Web%20Development' },
  { icon: 'spark', track: 'AI & data science', title: 'Turn a dataset into a useful insight.', text: 'Work with a sample dataset, clean the information, explore patterns, and communicate what you find. Progress towards a simple predictive model as your foundations grow.', skills: ['Python & Pandas', 'Data visualisation', 'Model evaluation'], result: 'Present your findings and explain the limits of your analysis.', link: '/courses?category=AI%20%26%20Data' },
  { icon: 'shield', track: 'Cybersecurity', title: 'Think like a defender. Build a safer system.', text: 'Document a practice network, review access settings, recognise suspicious activity, and prepare a response checklist in a guided learning environment.', skills: ['Linux & networking', 'Access controls', 'Incident reporting'], result: 'Produce a clear security report with practical recommendations.', link: '/courses?category=Cybersecurity' },
];

export function ProjectShowcase() {
  return (
    <section className="section showcase-section">
      <div className="container">
        <div className="section-heading"><div><span className="eyebrow">Make your learning tangible</span><h2>More than notes.<br />Something you can show.</h2></div><p>Example project directions for your learning journey.<br />Final scope depends on your program and experience.</p></div>
        <div className="showcase-grid">{projects.map(project => <article key={project.track}><div className="showcase-track"><Icon name={project.icon} size={24}/><span>{project.track}</span></div><h3>{project.title}</h3><p>{project.text}</p><ul>{project.skills.map(skill => <li key={skill}><Icon name="check" size={17}/>{skill}</li>)}</ul><div className="project-outcome"><strong>What you can demonstrate</strong><p>{project.result}</p></div><Link className="text-link" href={project.link}>Discuss this learning path <Icon size={17}/></Link></article>)}</div>
      </div>
    </section>
  );
}

export function LearningExperience() {
  const stages = [
    ['book', 'Understand the concept', 'Start with an explanation and a worked example. Learn what the tool does, why it matters, and where you would use it.'],
    ['terminal', 'Practise with a purpose', 'Try focused exercises, test your understanding, and learn to read errors. Build confidence by solving one clear problem at a time.'],
    ['people', 'Review and improve', 'Discuss your approach, ask questions, and use feedback to improve your work. Understanding your choices matters as much as getting an answer.'],
    ['briefcase', 'Connect it to a project', 'Apply the concept to a larger piece of work. Keep track of what you built so you can demonstrate it and explain your contribution.'],
  ];
  return <section className="section experience-section"><div className="container experience-grid"><div><span className="eyebrow">A closer look at the learning experience</span><h2>Understand it clearly.<br />Use it confidently.</h2><p>Our learning approach connects explanations, practice, feedback, and projects. Each part has a purpose: helping you understand what you are doing and why it works.</p><p>Before enrolling, discuss your current level, available study time, and preferred program with the team. Ask to see the final syllabus and confirm the upcoming batch schedule.</p><Link href="/contact" className="btn btn-primary">Discuss your study plan <Icon size={18}/></Link></div><div className="experience-stages">{stages.map(([icon,title,text]) => <article key={title}><span className="feature-icon"><Icon name={icon}/></span><div><h3>{title}</h3><p>{text}</p></div></article>)}</div></div></section>;
}
