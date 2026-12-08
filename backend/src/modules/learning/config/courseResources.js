// Files are served only after the same enrollment check as video lessons.
const resources = {
  'mo-hinh-solow': {
    'phuong-trinh-vi-phan': 'solow/phuong-trinh-vi-phan.pdf',
    'mo-hinh-solow': 'solow/Solow_noi_bo_update.pdf',
    'giai-thich-tich-luy-von': 'solow/giai_thich.pdf'
  }
};

export function findCourseResource(courseId, resourceId) {
  if (!Object.hasOwn(resources, courseId) || !Object.hasOwn(resources[courseId], resourceId)) return null;
  return new URL(`../assets/${resources[courseId][resourceId]}`, import.meta.url);
}
