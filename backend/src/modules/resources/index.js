// Public capability API. Other modules import this entry, never HTTP controllers.
export { createResource, getResources, incrementResourceView } from './application/resourceService.js';
export { isPublishedDocumentLocation } from './application/resourceService.js';
