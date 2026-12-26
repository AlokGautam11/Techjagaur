import Link from 'next/link';
export default function CourseNotFound() { return <main className="container section"><h1>Course not found</h1><p>This program may have moved or is no longer published. Explore our current courses or contact the academy.</p><Link className="btn btn-primary" href="/courses">Browse current courses</Link></main>; }
