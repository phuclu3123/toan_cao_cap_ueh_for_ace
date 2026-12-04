// Real M4A interface photographs; fixture data is labeled in captions.
import capturedScreenshots from './screenshots.json';
import {guides} from './content';
export const screenshots=capturedScreenshots;
export const guideScreenshots=Object.fromEntries(guides.map(guide=>[guide.slug,guide.steps.map(step=>step.image)]));
export const shotForStep=(slug,index)=>screenshots[guideScreenshots[slug]?.[index]] || null;
