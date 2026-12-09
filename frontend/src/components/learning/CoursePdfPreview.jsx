import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { getDocument } from 'pdfjs-dist';
import { ChevronLeft, ChevronRight, Download, Expand, Loader2, Maximize2, Minus, Plus, X } from 'lucide-react';
import { PdfSheet } from '../documents/PdfReader';
import { apiFetch, readApiJson } from '../../utils/apiClient';
import { useStudyActivity } from '../../contexts/StudyActivityContext';
import StudySessionStatus from './StudySessionStatus';
import useExclusiveOverlay,{lockOverlayScroll} from '../../hooks/useExclusiveOverlay';
import '../../assets/styles/Document.css';
import '../../assets/styles/CoursePdfPreview.css';

export default function CoursePdfPreview({ course, resource, onResourceChange, onClose }) {
  useExclusiveOverlay(true,onClose,{kind:'modal'});
  const dialogRef = useRef(null);
  useEffect(() => {
    const dialog = dialogRef.current, trigger = document.activeElement;
    const releaseScroll=lockOverlayScroll();
    dialog.showModal();
    return () => {
      dialog.close(); releaseScroll();
      if (trigger?.isConnected) trigger.focus({ preventScroll: true });
    };
  }, []);
  return createPortal(<dialog className="course-pdf-preview" data-overlay-scope="course-pdf" ref={dialogRef} aria-labelledby="course-pdf-title" onCancel={event => { event.preventDefault(); onClose(); }}>
    <header className="course-pdf-heading">
      <div><span>{course.title} · Tài liệu học tập</span><h2 id="course-pdf-title">{resource.title}</h2></div>
      <label className="course-pdf-file-picker"><span className="sr-only">Chọn tài liệu</span><select value={resource.id} onChange={event => onResourceChange(course.resources.find(item => item.id === event.target.value))}>{course.resources.map(item => <option key={item.id} value={item.id}>{item.title}</option>)}</select></label>
      <StudySessionStatus/>
      <button type="button" className="course-pdf-glass course-pdf-close" aria-label="Đóng tài liệu" title="Đóng · Esc" onClick={onClose}><X size={22}/></button>
    </header>
    <PdfDocument key={resource.id} courseId={course.id} resource={resource} dialogRef={dialogRef}/>
  </dialog>, document.body);
}

function PdfDocument({ courseId, resource, dialogRef }) {
  const stageRef = useRef(null), swipeRef = useRef(null);
  const [source, setSource] = useState(null), [error, setError] = useState(''), [retry, setRetry] = useState(0);
  const [page, setPage] = useState(1), [pageInput, setPageInput] = useState('1'), [zoom, setZoom] = useState(1);
  const [layout, setLayout] = useState(3), [fitPage, setFitPage] = useState(true);
  const [size, setSize] = useState({ width: 800, height: 600 }), [aspect, setAspect] = useState(1.414);
  const [notice, setNotice] = useState('');
  const pdf = source?.pdf;
  useStudyActivity({kind:'document',courseId,resourceId:resource.id,active:Boolean(pdf) && !error});
  const columns = Math.min(layout, Math.max(1, Math.floor((size.width - 40) / 300)));
  const gap = size.width < 700 ? 12 : 24;
  const baseWidth = Math.max(120, (size.width - (size.width > 700 ? 112 : 24) - gap * (columns - 1)) / columns);
  const scale = fitPage ? Math.min(1, Math.max(.1, (size.height - 32) / (baseWidth * aspect))) : zoom;
  const end = pdf ? Math.min(pdf.numPages, page + columns - 1) : page;
  const visiblePages = pdf ? Array.from({ length: end - page + 1 }, (_, index) => page + index) : [];
  useEffect(() => {
    const controller = new AbortController();
    let active = true, task, url;
    (async () => {
      try {
        const response = await apiFetch(`/api/courses/${encodeURIComponent(courseId)}/resources/${encodeURIComponent(resource.id)}`, { signal: AbortSignal.any([controller.signal, AbortSignal.timeout(20000)]) });
        if (!response.ok) await readApiJson(response);
        if (!response.headers.get('Content-Type')?.includes('application/pdf')) throw new Error('Tài liệu chưa sẵn sàng. Vui lòng thử lại.');
        const blob = await response.blob();
        const bytes = new Uint8Array(await blob.arrayBuffer());
        if (!active) return;
        task = getDocument({ data: bytes, isEvalSupported: false });
        const document = await task.promise;
        if (!active) return;
        url = URL.createObjectURL(blob);
        setSource({ pdf: document, url });
      } catch (failure) { if (active) setError(failure.name === 'PasswordException' ? 'PDF này cần mật khẩu để mở.' : failure.message || 'Chưa mở được tài liệu. Vui lòng thử lại.'); }
    })();
    return () => { active = false; controller.abort(); void task?.destroy().catch(() => {}); if (url) URL.revokeObjectURL(url); };
  }, [courseId, resource.id, retry]);
  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => setSize({ width: entry.contentRect.width, height: entry.contentRect.height }));
    observer.observe(stageRef.current);
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    if (!pdf) return;
    let active = true;
    stageRef.current?.focus({ preventScroll: true });
    Promise.all(Array.from({ length: end - page + 1 }, (_, index) => pdf.getPage(page + index))).then(sheets => {
      if (!active) return;
      setAspect(Math.max(...sheets.map(sheet => { const viewport = sheet.getViewport({ scale: 1 }); return viewport.height / viewport.width; })));
    }).catch(() => { if (active) setNotice('Chưa đọc được trang này. Hãy thử chuyển lại trang.'); });
    return () => { active = false; };
  }, [pdf, page, end]);
  const go = next => {
    if (!pdf) return;
    const value = Math.min(pdf.numPages, Math.max(1, Math.floor(Number(next)) || 1));
    setPage(value); setPageInput(String(value)); setNotice('');
    stageRef.current.scrollTo({ top: 0, left: 0 });
  };
  const destination = async value => {
    try {
      const target = typeof value === 'string' ? await pdf.getDestination(value) : value;
      if (!Array.isArray(target) || !target.length) return;
      go((typeof target[0] === 'number' ? target[0] : await pdf.getPageIndex(target[0])) + 1);
    } catch { setNotice('Chưa tìm được trang liên kết. Bạn có thể nhập số trang bên dưới.'); }
  };
  const full = async () => {
    try { if (document.fullscreenElement) await document.exitFullscreen(); else await dialogRef.current.requestFullscreen(); }
    catch { setNotice('Bạn vẫn có thể đọc và phóng to trong cửa sổ này.'); }
  };
  return <div className="course-pdf-document" onKeyDown={event => {
    if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.target.closest('input, select, textarea, a')) return;
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') { event.preventDefault(); go(page + (event.key === 'ArrowRight' ? columns : -columns)); }
  }}>
    <div className="course-pdf-stage" ref={stageRef} tabIndex={0} style={{ touchAction: zoom === 1 ? 'pan-y pinch-zoom' : 'auto' }} aria-label="Trang tài liệu. Dùng phím trái, phải hoặc vuốt ngang để chuyển trang." onPointerDown={event => { if (event.pointerType === 'touch' && zoom === 1 && !event.target.closest('a,button')) swipeRef.current = { x: event.clientX, y: event.clientY }; }} onPointerCancel={() => { swipeRef.current = null; }} onPointerUp={event => {
      const start = swipeRef.current; swipeRef.current = null;
      if (!start || zoom !== 1) return;
      const dx = event.clientX - start.x, dy = event.clientY - start.y;
      if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5 && !window.getSelection()?.toString()) go(page + (dx < 0 ? columns : -columns));
    }}>
      {!source && !error && <div className="course-pdf-state" role="status"><Loader2 size={28} className="spinner"/><p>Đang mở tài liệu…</p></div>}
      {error && <div className="course-pdf-state" role="alert"><p>{error}</p><button type="button" className="course-pdf-glass" onClick={() => { setError(''); setRetry(value => value + 1); }}>Thử lại</button></div>}
      {pdf && <div className="course-pdf-spread" style={{ gridTemplateColumns: `repeat(${visiblePages.length}, ${baseWidth * scale}px)`, gap, width: visiblePages.length * baseWidth * scale + gap * (visiblePages.length - 1) }}>{visiblePages.map(number => <PdfSheet key={`${number}:${baseWidth}:${scale}`} pdf={pdf} number={number} width={baseWidth} zoom={scale} rotation={0} onNavigate={destination} onReadPage={() => setFitPage(true)}/>)}</div>}
    </div>
    {pdf && <><button type="button" className="course-pdf-glass course-pdf-side is-prev" disabled={page <= 1} aria-label="Trang trước" onClick={() => go(page - columns)}><ChevronLeft size={25}/></button><button type="button" className="course-pdf-glass course-pdf-side is-next" disabled={end >= pdf.numPages} aria-label="Trang sau" onClick={() => go(page + columns)}><ChevronRight size={25}/></button></>}
    <footer className="course-pdf-footer">
      <div className="course-pdf-glass course-pdf-tools">
        <div className="course-pdf-page-nav"><button type="button" disabled={!pdf || page <= 1} aria-label="Trang trước" onClick={() => go(page - columns)}><ChevronLeft size={19}/></button><form onSubmit={event => { event.preventDefault(); go(pageInput); }}><label className="sr-only" htmlFor="course-pdf-page">Đến trang</label><input id="course-pdf-page" type="number" min={1} max={pdf?.numPages || 1} value={pageInput} disabled={!pdf} onChange={event => setPageInput(event.target.value)} onBlur={() => go(pageInput)}/><span aria-live="polite">{end > page ? `– ${end}` : ''} / {pdf?.numPages || '—'}</span></form><button type="button" disabled={!pdf || end >= pdf.numPages} aria-label="Trang sau" onClick={() => go(page + columns)}><ChevronRight size={19}/></button></div>
        <div className="course-pdf-layout"><label><span className="sr-only">Số trang hiển thị</span><select value={layout} onChange={event => { setLayout(Number(event.target.value)); setZoom(1); setFitPage(true); }}><option value={3}>3 trang</option><option value={2}>2 trang</option><option value={1}>1 trang</option></select></label></div>
        <div className="course-pdf-zoom"><button type="button" disabled={!pdf || scale <= .5} aria-label="Thu nhỏ" onClick={() => { setFitPage(false); setZoom(Math.max(.5, scale - .25)); }}><Minus size={18}/></button><button type="button" disabled={!pdf} className="course-pdf-fit" aria-label="Vừa trang" title={fitPage ? 'Trải hết chiều ngang' : 'Vừa toàn trang'} onClick={() => { setFitPage(value => !value); setZoom(1); }}><Expand size={18}/></button><button type="button" disabled={!pdf || scale >= 3} aria-label="Phóng to" onClick={() => { setFitPage(false); setZoom(Math.min(3, scale + .25)); }}><Plus size={18}/></button></div>
        <div className="course-pdf-actions">{source && <a href={source.url} download={`${resource.id}.pdf`} title="Tải PDF gốc"><Download size={18}/><span>PDF gốc</span></a>}<button type="button" aria-label="Toàn màn hình" title="Toàn màn hình" onClick={full}><Maximize2 size={18}/></button></div>
      </div>
      <p role="status">{notice || '← → chuyển trang · Vuốt ngang trên điện thoại · Esc để đóng'}</p>
    </footer>
  </div>;
}
