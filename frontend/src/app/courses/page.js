import { getPublishedCourses } from '@/lib/public-courses';
import { courseSchema, jsonLD } from '@/lib/course-seo';
import { StartingPointSection, LearningExperience } from '@/components/ExploreSections';
import CourseCatalog from '@/components/CourseCatalog';
import { JoinCTA } from '@/components/HomeSections';
export const metadata = {
  title: 'Coding, AI, Python & Cybersecurity Courses',
  description: 'Explore practical full stack development, Python, AI, data science and cybersecurity courses in Rewa, Madhya Pradesh 486001.',
  alternates: {
    canonical: '/courses'
  }
};
export default async function CoursesPage({
  searchParams
}) {
  const query = await searchParams;
  const courses = await getPublishedCourses();
  return <main><script type="application/ld+json" dangerouslySetInnerHTML={{__html: jsonLD({"@context":"https://schema.org","@type":"ItemList",itemListElement:courses.map((course,index)=>({"@type":"ListItem",position:index+1,item:courseSchema(course)}))})}}/><section className="page-hero"><div className="container"><span className="eyebrow">Learn something that moves you forward</span><h1>Find your next<br />“I can do this.”</h1><p>From your first line of code to your next big project.<br />Explore hands-on tech programs at our Rewa campus.</p></div><span className="page-hero-code" aria-hidden="true">&lt;/&gt;</span></section><section className="section"><div className="container"><CourseCatalog key={query.category || "all"} initialCategory={typeof query.category === "string" ? query.category : "All programs"} /><p className="small-note catalog-note">Explore our current programs and syllabus. Contact the academy to confirm upcoming batches and enrolment details.</p></div></section><StartingPointSection /><LearningExperience /><JoinCTA /></main>;
}
