import { lazy, Suspense } from 'react';
import { Link, Route, Routes } from 'react-router-dom';
import { ClassroomAuth, ClassroomFrame, Loading } from './Shared';
import './classroom.css';

const Home = lazy(() => import('./ClassroomsHome'));
const Detail = lazy(() => import('./ClassroomDetail'));
const Invitation = lazy(() => import('./InvitationPage'));
const Builder = lazy(() => import('./AssessmentBuilder'));
const Start = lazy(() => import('./AssessmentStart'));
const Attempt = lazy(() => import('./AttemptWorkspace'));
const Grading = lazy(() => import('./GradingWorkspace'));
const protectedPage = page => <ClassroomAuth>{page}</ClassroomAuth>;
export default function ClassroomPage() {
  return <Suspense fallback={<div className="cr-workspace"><Loading label="Đang mở không gian lớp học…"/></div>}><Routes>
    <Route index element={protectedPage(<Home/>)}/>
    <Route path="join/:token" element={<Invitation/>}/>
    <Route path="attempts/:attemptId" element={protectedPage(<Attempt/>)}/>
    <Route path=":classroomId/assessments/:assessmentId/edit" element={protectedPage(<Builder/>)}/>
    <Route path=":classroomId/assessments/:assessmentId/grade" element={protectedPage(<Grading/>)}/>
    <Route path=":classroomId/assessments/:assessmentId" element={protectedPage(<Start/>)}/>
    <Route path=":classroomId" element={protectedPage(<Detail/>)}/>
    <Route path="*" element={<ClassroomFrame title="Không tìm thấy trang lớp học"><Link className="cr-button" to="/classroom">Về lớp học của bạn</Link></ClassroomFrame>}/>
  </Routes></Suspense>;
}
