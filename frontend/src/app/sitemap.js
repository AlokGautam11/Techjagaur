import { site } from '@/lib/preview-data';
import { getPublishedCourses } from '@/lib/public-courses';
import { coursePath } from '@/lib/course-links';
export const dynamic = 'force-dynamic';

// Keep administrative routes and course filter URLs out of the public sitemap.
const publicPages = ['', '/courses', '/about', '/contact'];

export default async function sitemap() {
  const courses = await getPublishedCourses();
  return [
    ...publicPages.map(path => ({
      url: site.url + path,
      changeFrequency: path === '/courses' ? 'weekly' : 'monthly',
      priority: path === '' ? 1 : 0.8,
    })),
    ...courses.map(course => ({
      url: site.url + coursePath(course),
      ...(course.updatedAt ? { lastModified: course.updatedAt } : {}),
      images: [new URL(course.thumbnail, site.url).href],
      changeFrequency: 'monthly',
      priority: 0.8,
    })),
  ];
}
