// Real M4A interface photographs; fixture data is labeled in captions.
import capturedScreenshots from './screenshots.json';
import {guides} from './content';
import {withGuideAnnotations} from './annotations';
// The old overview captured an empty loading page. Reuse the complete catalog
// capture, and show actual filtered results after the navigation search.
const readableScreenshots={...capturedScreenshots,
  'exams-overview-user':{src:'/images/help/steps/practice-list.png',width:1920,height:1080,source:'/exams',captureMethod:'existing-interface-capture'},
  'navigation-search-results':capturedScreenshots['resources-search-user'],
};
export const screenshots=Object.fromEntries(Object.entries(readableScreenshots).map(([id,shot])=>[id,withGuideAnnotations(id,shot)]));
export const guideScreenshots=Object.fromEntries(guides.map(guide=>[guide.slug,guide.steps.map(step=>step.image)]));
export const shotForStep=(slug,index)=>screenshots[guideScreenshots[slug]?.[index]] || null;
