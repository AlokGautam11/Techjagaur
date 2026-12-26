export function slugifyCourse(title) {
  return String(title).toLowerCase().replace(/\+/g, 'plus').replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 150);
}
export function coursePath(course) { return '/courses/' + encodeURIComponent(course.slug || course.id || String(course._id)); }
