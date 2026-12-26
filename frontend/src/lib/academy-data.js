import connectDB from './db';
import { getPublishedCourses } from './public-courses';
import Offer from '@/models/Offer';
import { site } from './preview-data';
export async function getAcademyData() {
  await connectDB();
  const [courses, offer] = await Promise.all([getPublishedCourses(), Offer.findOne({
    isActive: true
  }).sort({
    updatedAt: -1,
    createdAt: -1
  }).lean()]);
  return {
    courses,
    offer: offer ? {
      id: String(offer._id),
      title: offer.title,
      text: offer.description,
      active: true,
      cta: offer.ctaLabel || 'Explore programs',
      href: offer.ctaHref || '/courses'
    } : null,
    settings: {
      phone: site.phone,
      email: site.email,
      address: site.address
    },
    error: ''
  };
}
