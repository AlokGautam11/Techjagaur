export const categories = ['Development', 'AI & Data', 'Cybersecurity', 'Programming', 'Robotics & IoT'];
export function courseView(record) {
  return {
    id: String(record._id),
    _id: String(record._id),
    slug: record.slug || String(record._id),
    title: record.title,
    description: record.description,
    instructor: record.instructor || '',
    duration: record.duration,
    thumbnail: record.thumbnail || '/images/course-thumbnail.jpg',
    thumbnailPublicId: record.thumbnailPublicId || '',
    price: record.price ?? null,
    offeredPrice: record.offeredPrice > 0 ? record.offeredPrice : null,
    category: record.category || 'Programming',
    level: record.level || 'Ask about entry requirements',
    tags: record.tags || [],
    syllabus: record.syllabus || [],
    color: record.color || 'purple',
    icon: record.icon || 'code',
    project: record.project || '',
    audience: record.audience || '',
    preparation: record.preparation || '',
    outcomes: record.outcomes || [],
    isPublished: record.isPublished !== false,
    isFeatured: record.isFeatured === true,
    sortOrder: record.sortOrder || 0
  };
}
export function coursePricing(course) {
  const price = Number(course.price);
  const offer = Number(course.offeredPrice);
  if (!Number.isFinite(price) || price <= 0) return {
    label: 'Contact for fees',
    original: null
  };
  const format = value => new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(value);
  return {
    label: format(offer > 0 && offer < price ? offer : price),
    original: offer > 0 && offer < price ? format(price) : null
  };
}
