import { coursePricing } from '@/lib/course-data';
export default function CoursePrice({
  course
}) {
  const pricing = coursePricing(course);
  return <div className="course-price"><strong>{pricing.label}</strong>{pricing.original && <del aria-label={'Regular price ' + pricing.original}>{pricing.original}</del>}</div>;
}
