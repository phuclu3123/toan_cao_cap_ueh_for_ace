import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { BookOpen, Download, FileText, Loader2, LockKeyhole } from 'lucide-react';
import { apiFetch, readApiJson } from '../../utils/apiClient';

const CoursePdfPreview = lazy(() => import('./CoursePdfPreview'));

export default function CourseResources({ course, allowed, onUnlock }) {
  const [busy, setBusy] = useState('');
  const [error, setError] = useState('');
  const urls = useRef([]);
  const request = useRef(null);
  const [previewResource, setPreviewResource] = useState(null);
  useEffect(() => () => {
    request.current?.abort();
    urls.current.forEach(url => URL.revokeObjectURL(url));
  }, []);
  if (!course.resources?.length) return null;
  const download = async resource => {
    if (request.current) return;
    const controller = new AbortController();
    request.current = controller;
    setBusy(resource.id); setError('');
    try {
      const response = await apiFetch(`/api/courses/${encodeURIComponent(course.id)}/resources/${encodeURIComponent(resource.id)}`, { signal: AbortSignal.any([controller.signal, AbortSignal.timeout(20000)]) });
      if (!response.ok) await readApiJson(response);
      if (!response.headers.get('Content-Type')?.includes('application/pdf')) throw new Error('Tài liệu chưa sẵn sàng. Vui lòng thử lại.');
      const url = URL.createObjectURL(await response.blob());
      urls.current.push(url);
      const link = document.createElement('a');
      link.href = url; link.download = `${resource.id}.pdf`;
      document.body.append(link); link.click(); link.remove();
    } catch (failure) {
      if (!controller.signal.aborted) setError(failure.message || 'Chưa mở được tài liệu. Vui lòng thử lại.');
    } finally { request.current = null; if (!controller.signal.aborted) setBusy(''); }
  };
  return <section className="cd-course-resources" aria-labelledby="course-resources-title">
    <header><div><span className="cd-eyebrow">Đọc cùng bài giảng</span><h2 id="course-resources-title">Tài liệu khóa học</h2></div><span>{course.resources.length} file PDF</span></header>
    <p className="cd-resources-intro">Đọc ngay tại đây, lật từng trang hoặc tải bản PDF để học cùng video.</p>
    {!allowed && <p className="cd-resources-lock"><LockKeyhole size={16}/>Tài liệu được mở cùng quyền học của khóa này.</p>}
    <div className="cd-resource-list">{course.resources.map((resource, index) => <article key={resource.id}>
      <span className="cd-resource-number">{String(index + 1).padStart(2, '0')}</span><FileText size={23} strokeWidth={1.4} aria-hidden="true"/>
      <div className="cd-resource-copy"><h3>{resource.title}</h3><p>{resource.description}</p><small>PDF · {resource.pages} trang · {resource.size}</small></div>
      <div className="cd-resource-actions">{allowed ? <><button type="button" onClick={() => setPreviewResource(resource)} aria-label={`Mở ${resource.title}`}><BookOpen size={16}/>Mở đọc</button><button type="button" disabled={Boolean(busy)} onClick={() => download(resource)} aria-label={`Tải ${resource.title}`}>{busy === resource.id ? <Loader2 size={16} className="spinner"/> : <Download size={16}/>}Tải về</button></> : <button type="button" onClick={onUnlock}><LockKeyhole size={15}/>Mở quyền học</button>}</div>
    </article>)}</div>
    {error && <p className="cd-notice" role="alert">{error}</p>}
    {allowed && previewResource && <Suspense fallback={<p role="status">Đang mở trình đọc…</p>}><CoursePdfPreview course={course} resource={previewResource} onResourceChange={setPreviewResource} onClose={() => setPreviewResource(null)}/></Suspense>}
  </section>;
}
