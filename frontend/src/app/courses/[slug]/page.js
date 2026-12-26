import Link from 'next/link';
import Image from 'next/image';
import { notFound, permanentRedirect } from 'next/navigation';
import { getPublishedCourses } from '@/lib/public-courses';
import { coursePath } from '@/lib/course-links';
import { courseSchema, jsonLD } from '@/lib/course-seo';
import { site } from '@/lib/preview-data';
import Icon from '@/components/Icon';

async function resolveCourse(params) {
  const { slug } = await params;
  const courses = await getPublishedCourses();
  const course = courses.find(item => item.slug === slug || item.id === slug);
  if (!course) notFound();
  if (slug !== course.slug) permanentRedirect(coursePath(course));
  return { course, courses };
}

export async function generateMetadata({ params }) {
  const { course } = await resolveCourse(params);
  const title = `${course.title} Course in Rewa`;
  const description = `Learn ${course.title} at TechJaguar Academy, Rewa, MP 486001. ${course.duration}. Explore the syllabus, entry requirements and practical learning.`;
  return { title, description, alternates: { canonical: coursePath(course) },
    openGraph: { title, description, url: coursePath(course), siteName: site.name, locale: 'en_IN', type: 'website', images: [{ url: course.thumbnail, width: 1280, height: 720, alt: course.title }] },
    twitter: { card: 'summary_large_image', title, description, images: [course.thumbnail] },
  };
}

export default async function CoursePage({ params }) {
  const { course, courses } = await resolveCourse(params);
  const enquiry = '/contact?course=' + encodeURIComponent(course.title);
  const related = courses.filter(item => item.id !== course.id).sort((a, b) => Number(b.category === course.category) - Number(a.category === course.category)).slice(0, 3);
  const breadcrumbs = [{ name: 'Home', item: site.url }, { name: 'Courses', item: site.url + '/courses' }, { name: course.title, item: site.url + coursePath(course) }];
  const faqs = [
    [`Where can I study ${course.title} in Rewa?`, `This course is offered at TechJaguar Academy, ${site.address}, ${site.city}. Contact our team to arrange a campus visit.`],
    ['What experience do I need?', course.preparation || `The listed level is ${course.level}. Speak to our team about your current experience so we can help you choose a suitable starting point.`],
    ['How long is the course?', `The listed duration is ${course.duration}. Contact the academy to confirm the upcoming batch schedule and weekly study commitment.`],
    ['How can I enquire about this program?', 'Use the course enquiry button to contact our team. Your selected program will be included in the enquiry form so we can help with the right syllabus and batch details.'],
  ];
  return <main>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLD({ '@context': 'https://schema.org', '@graph': [courseSchema(course), { '@type': 'BreadcrumbList', itemListElement: breadcrumbs.map((item, index) => ({ '@type': 'ListItem', position: index + 1, ...item })) }] }) }} />
    <section className="page-hero course-page-hero"><div className="container">
      <nav aria-label="Breadcrumb"><ol className="course-breadcrumbs"><li><Link href="/">Home</Link></li><li><Link href="/courses">Courses</Link></li><li aria-current="page">{course.title}</li></ol></nav>
      <span className="eyebrow">{course.category} · In-person learning</span>
      <h1>{course.title}<span> in Rewa</span></h1><p>{course.description}</p>
      <div className="button-row"><Link href={enquiry} className="btn btn-primary">Enquire about this course<Icon size={18}/></Link><a className="text-link" href="#course-syllabus">Explore the syllabus<Icon size={17}/></a></div>
    </div></section>
    <section className="section"><div className="container course-page-grid"><article className="course-page-content">
      <div className="course-page-cover"><Image src={course.thumbnail} alt={course.title + ' training at TechJaguar Academy in Rewa'} fill sizes="(max-width:800px) 100vw, 850px" priority /></div>
      <section><h2>About this course</h2><p>Explore {course.title} at our Azad Nagar campus in Rewa, Madhya Pradesh. Review the program details below and talk to our team about the right batch for your goals.</p>{course.tags.length > 0 && <div className="skill-tags">{course.tags.map(tag => <span key={tag}>{tag}</span>)}</div>}</section>
      {course.audience && <section><h2>Who this course is for</h2><p>{course.audience}</p></section>}
      {course.preparation && <section><h2>Before you start</h2><p>{course.preparation}</p></section>}
      <section id="course-syllabus"><h2>Course syllabus</h2>{course.syllabus.length ? <ol className="course-syllabus-list">{course.syllabus.map((topic, index) => <li key={topic}><span>{String(index + 1).padStart(2, '0')}</span><h3>{topic}</h3></li>)}</ol> : <p>Contact our team for the current detailed syllabus and program outline.</p>}</section>
      {course.outcomes.length > 0 && <section><h2>Skills to work towards</h2><ul className="check-list">{course.outcomes.map(outcome => <li key={outcome}><Icon name="check" size={19}/>{outcome}</li>)}</ul></section>}
      {course.project && <section className="course-project"><span className="eyebrow">Put your learning into practice</span><h2>Your portfolio project</h2><p>{course.project}</p></section>}
      <section><h2>Your questions, answered</h2><div className="faq-list">{faqs.map(([question, answer]) => <details key={question}><summary>{question}<Icon name="plus" size={18}/></summary><p>{answer}</p></details>)}</div></section>
    </article><aside className="course-page-sidebar"><div className="course-summary"><span className="eyebrow">Your next step starts here</span><h2>Program at a glance</h2><dl>{[['Duration', course.duration], ['Experience level', course.level], ['Learning format', 'In person, Rewa campus'], ['Instructor', course.instructor]].filter(([, value]) => value).map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl><Link className="btn btn-primary" href={enquiry}>Enquire about this course<Icon size={17}/></Link><a href={'tel:' + site.phoneLink} className="btn btn-secondary"><Icon name="phone" size={17}/>{site.phone}</a><p>{site.address}<br/>{site.city}</p></div></aside></div></section>
    {related.length > 0 && <section className="section related-section"><div className="container"><div className="section-heading"><h2>Explore more learning paths</h2><Link href="/courses" className="text-link">All courses<Icon size={17}/></Link></div><div className="related-course-grid">{related.map(item => <Link key={item.id} href={coursePath(item)}><span className="eyebrow">{item.category}</span><h3>{item.title}</h3><p>{item.duration} · {item.level}</p><span className="text-link">Explore course<Icon size={17}/></span></Link>)}</div></div></section>}
  </main>;
}
