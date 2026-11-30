// Read-only acceptance checks: never authenticate, update prices or send mail.
const base = (process.argv[2] || 'https://toancaocapueh.id.vn').replace(/\/+$/, '');
const expectedCommit = process.argv[3];
const endpoint = async path => {
  const response = await fetch(`${base}${path}`, { headers: { 'Cache-Control': 'no-cache' }, signal: AbortSignal.timeout(30000) });
  return { status: response.status, body: await response.json() };
};
try {
  const [health, catalog, admin, settings] = await Promise.all([
    endpoint('/api/health'), endpoint('/api/course-commerce/catalog'),
    endpoint('/api/notification-admin'), endpoint('/api/notification-settings')
  ]);
  const features = health.body.release?.capabilities;
  const checks = {
    databaseReady: health.body.status === 'ok' && health.body.courseCommerce?.ready === true,
    currentCapabilities: features?.notificationAdmin === true && features?.notificationSettings === true && features?.freeCourseEnrollment === true,
    freeCourseCatalog: catalog.status === 200 && Array.isArray(catalog.body.data) && catalog.body.data.length > 0
      && catalog.body.data.every(offer => ['PAID', 'FREE'].includes(offer.accessMode) && typeof offer.isFree === 'boolean'),
    protectedNotificationAdmin: admin.status === 401 && admin.body.code === 'AUTH_REQUIRED',
    protectedNotificationSettings: settings.status === 401 && settings.body.code === 'AUTH_REQUIRED',
    expectedCommit: !expectedCommit || health.body.release?.commit === expectedCommit
  };
  console.log(JSON.stringify({ base, commit: health.body.release?.commit || null, checks, passed: Object.values(checks).every(Boolean) }, null, 2));
  if (!Object.values(checks).every(Boolean)) process.exitCode = 1;
} catch (error) {
  console.error('Deployment check failed:', error.message);
  process.exitCode = 1;
}
