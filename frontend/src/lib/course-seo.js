import { site } from './preview-data';
import { coursePath } from './course-links';
export function courseSchema(course) {
  return { '@type': 'Course', '@id': site.url + coursePath(course) + '#course', name: course.title,
    description: course.description, url: site.url + coursePath(course), image: course.thumbnail,
    courseCode: course.slug, educationalLevel: course.level,
    provider: { '@type': 'EducationalOrganization', name: site.name, url: site.url,
      address: { '@type': 'PostalAddress', streetAddress: site.address, addressLocality: 'Rewa', addressRegion: 'Madhya Pradesh', postalCode: '486001', addressCountry: 'IN' } },
  };
}
export const jsonLD = value => JSON.stringify(value).replace(/</g, '\\u003c');
