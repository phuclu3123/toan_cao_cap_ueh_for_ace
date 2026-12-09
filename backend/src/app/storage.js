import mongoose from 'mongoose';
import { connectDB, getDatabaseStatus } from '../platform/database/db.js';
import { reportPasswordResetReadiness } from '../modules/identity/index.js';
import { runAutoMigration } from '../modules/community/index.js';
import { initializeFlashcardAccess, initializeCourseAccess } from '../modules/access/index.js';
import { initializeCourseCommerce, initializeSupportPayments, startCommerceMaintenance, commerceReady } from '../modules/commerce/index.js';
import { seedStudyContent, initializeLessonInteraction,initializeStudyProgress } from '../modules/learning/index.js';
import { initializeNotificationDelivery, startNotificationDelivery } from '../modules/notifications/index.js';
import { notificationSources, expandNotificationCampaigns, generateStudyReminders, initializeNotificationSources, validateNotificationDelivery } from './notification-sources.js';
import { createStorageLifecycle } from './storageLifecycle.js';

let maintenanceStop, notificationStop, reported = false;
function stopWorkers() {
  maintenanceStop?.(); maintenanceStop = undefined;
  notificationStop?.(); notificationStop = undefined;
}
const storage = createStorageLifecycle({
  connect: connectDB,
  configured: () => getDatabaseStatus().configured,
  connection: () => ({ ...getDatabaseStatus(), database: mongoose.connection.db }),
  steps: [
    ['community migration', runAutoMigration],
    ['notification delivery', initializeNotificationDelivery],
    ['notification sources', initializeNotificationSources],
    ['support payments', initializeSupportPayments],
    ['flashcard access', initializeFlashcardAccess],
    ['study content', seedStudyContent],
    ['course access', initializeCourseAccess],
    ['lesson interactions', initializeLessonInteraction],
    ['study progress', initializeStudyProgress],
    ['course commerce', initializeCourseCommerce]
  ],
  onReady() {
    if (!notificationStop) notificationStop = startNotificationDelivery({ sources: notificationSources, expandCampaigns: expandNotificationCampaigns, reminders: generateStudyReminders, prepareSources: initializeNotificationSources, validateDelivery: validateNotificationDelivery });
    if (!maintenanceStop && commerceReady()) maintenanceStop = startCommerceMaintenance();
    console.log('[Storage] Database and application stores ready.');
  },
  onUnavailable: stopWorkers
});

// Importing this module never connects, seeds, schedules jobs, or sends email.
export function initializeStorage() {
  if (!reported) { reportPasswordResetReadiness(); reported = true; }
  return storage.initialize();
}
export const startBackgroundWork = () => storage.start();
export const stopBackgroundWork = () => storage.stop();
