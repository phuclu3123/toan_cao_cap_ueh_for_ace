import { useLocation, useOutlet } from 'react-router-dom';
import { routeVisualSpace } from '../../utils/routeVisualSpace';
import '../../assets/styles/LearningNightScenes.css';

export default function PageTransition() {
  const outlet = useOutlet();
  const { pathname } = useLocation();
  const space = routeVisualSpace(pathname);
  const marginScenes = { courses: 'course-workshop', resources: 'library-night', exams: 'exam-clockwork', blog: 'journal-press' };
  const scene = marginScenes[space];

  return (
    <div className="route-stage" data-space={space}>
      {scene && <div className={`route-margin-scene route-margin-scene--${space}`} style={{ backgroundImage: `url('/images/brand/${scene}.svg')` }} aria-hidden="true" />}
      <div className="route-stage-content">{outlet}</div>
    </div>
  );
}
