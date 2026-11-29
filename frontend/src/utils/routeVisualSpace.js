/** Visual families share their material without changing actual route behavior. */
export function routeVisualSpace(pathname) {
  const section = pathname.split('/').filter(Boolean)[0] || 'home';
  const families = { course: 'courses', document: 'resources', doc: 'resources', exam: 'exams' };
  return Object.hasOwn(families, section) ? families[section] : section;
}
