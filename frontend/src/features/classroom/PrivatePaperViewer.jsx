import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Hand, MessageSquare, PenLine, RotateCw, Square, Undo2, ZoomIn, ZoomOut, Trash2 } from 'lucide-react';
import { paperBlob } from './api';
import { Loading, Notice } from './Shared';

// Documents are fetched with the account session; no public storage URL is exposed.
export default function PrivatePaperViewer({ attemptId, file, annotations = [], onAnnotationsChange, readOnly = false }) {
  return <Paper key={`${attemptId}:${file.id}`} {...{ attemptId, file, annotations, onAnnotationsChange, readOnly }}/>;
}
function Paper({ attemptId, file, annotations, onAnnotationsChange, readOnly }) {
  const [source, setSource] = useState(null), [error, setError] = useState(''), [loading, setLoading] = useState(true), [retry, setRetry] = useState(0);
  const [page, setPage] = useState(1), [pages, setPages] = useState(1), [size, setSize] = useState({ width: 800, height: 1100 });
  const [zoom, setZoom] = useState(1), [rotation, setRotation] = useState(0), [width, setWidth] = useState(600);
  const [tool, setTool] = useState('hand'), [stroke, setStroke] = useState(null), [selected, setSelected] = useState(null);
  const canvas = useRef(null), stage = useRef(null), pdf = useRef(null), liveStroke = useRef(null);
  const editable = !readOnly && Boolean(onAnnotationsChange);
  useEffect(() => {
    const controller = new AbortController(); let url, task, disposed = false;
    (async () => {
      try {
        const blob = await paperBlob(attemptId, file.id, controller.signal);
        if (disposed) return;
        if (file.mime === 'application/pdf') {
          const [{ getDocument, GlobalWorkerOptions }, worker] = await Promise.all([import('pdfjs-dist'), import('pdfjs-dist/build/pdf.worker.min.mjs?url')]);
          if (disposed) return;
          GlobalWorkerOptions.workerSrc = worker.default;
          task = getDocument({ data: new Uint8Array(await blob.arrayBuffer()), isEvalSupported: false });
          const document = await task.promise;
          if (disposed) { await document.destroy(); return; }
          if (document.numPages > 100) throw new Error('PDF vượt quá 100 trang. Hãy tách tài liệu thành tệp nhỏ hơn.');
          pdf.current = document; setPages(document.numPages); setSource('pdf');
        } else {
          url = URL.createObjectURL(blob); setSource(url);
        }
      } catch (failure) { if (!disposed) { setError(failure.message || 'Không mở được tệp bài làm.'); setLoading(false); } }
    })();
    return () => { disposed = true; controller.abort(); if (url) URL.revokeObjectURL(url); pdf.current = null; task?.destroy().catch(() => {}); };
  }, [attemptId, file.id, file.mime, retry]);
  useEffect(() => {
    if (source !== 'pdf' || !pdf.current) return;
    let cancelled = false, render;
    setLoading(true); setError('');
    (async () => {
      try {
        const sheet = await pdf.current.getPage(page);
        if (cancelled) return;
        const original = sheet.getViewport({ scale: 1 });
        const viewport = sheet.getViewport({ scale: Math.min(2, 1800 / Math.max(original.width, original.height)) });
        const node = canvas.current;
        if (!node) return;
        node.width = Math.ceil(viewport.width); node.height = Math.ceil(viewport.height);
        render = sheet.render({ canvasContext: node.getContext('2d'), viewport });
        await render.promise;
        if (!cancelled) { setSize({ width: original.width, height: original.height }); setLoading(false); }
      } catch (failure) { if (!cancelled) { setError(failure.message || 'Không đọc được trang PDF.'); setLoading(false); } }
    })();
    return () => { cancelled = true; render?.cancel(); };
  }, [page, source]);
  useEffect(() => {
    const observer = new ResizeObserver(entries => setWidth(Math.max(180, entries[0].contentRect.width - 48)));
    if (stage.current) observer.observe(stage.current);
    return () => observer.disconnect();
  }, []);
  const quarterTurn = rotation % 180 !== 0, scale = width / (quarterTurn ? size.height : size.width) * zoom;
  const paperWidth = size.width * scale, paperHeight = size.height * scale;
  const notes = annotations.filter(mark => mark.fileId === file.id && mark.type === 'note');
  const pageMarks = annotations.filter(mark => mark.fileId === file.id && mark.page === page);
  const selectedMark = annotations.find(mark => mark.id === selected);
  const replace = next => onAnnotationsChange?.(next);
  const point = event => {
    const matrix = event.currentTarget.getScreenCTM();
    if (!matrix) return [0, 0];
    const position = new DOMPoint(event.clientX, event.clientY).matrixTransform(matrix.inverse());
    return [Math.max(0, Math.min(1, position.x / size.width)), Math.max(0, Math.min(1, position.y / size.height))];
  };
  const down = event => {
    if (!editable || tool === 'hand' || event.button !== 0 || annotations.length >= 300) return;
    event.preventDefault(); event.currentTarget.setPointerCapture(event.pointerId);
    const position = point(event), mark = { id: crypto.randomUUID(), fileId: file.id, page, type: tool, points: tool === 'box' ? [position, position] : [position], text: tool === 'note' ? 'Nhận xét' : '' };
    liveStroke.current = mark; setStroke(mark);
  };
  const move = event => {
    const mark = liveStroke.current;
    if (!mark) return;
    const position = point(event);
    if (mark.type === 'box') mark.points = [mark.points[0], position];
    else if (mark.type === 'pen' && mark.points.length < 2000) {
      const last = mark.points.at(-1);
      if (Math.hypot(position[0] - last[0], position[1] - last[1]) < .002) return;
      mark.points.push(position);
    }
    setStroke({ ...mark, points: [...mark.points] });
  };
  const up = () => {
    const mark = liveStroke.current;
    if (!mark) return;
    liveStroke.current = null; setStroke(null);
    if (mark.type === 'pen' && mark.points.length < 2) return;
    replace([...annotations, mark]); setSelected(mark.id);
    if (mark.type === 'note') setTool('hand');
  };
  const tools = [{ id: 'hand', label: 'Xem bài', Icon: Hand }, { id: 'pen', label: 'Bút chữa', Icon: PenLine }, { id: 'box', label: 'Khoanh vùng', Icon: Square }, { id: 'note', label: 'Ghi chú', Icon: MessageSquare }];
  return <div className="cr-paper-viewer"><div className="cr-document-toolbar"><div className="cr-tool-group">{pages > 1 && <><button className="cr-icon-button" disabled={page === 1} aria-label="Trang trước" onClick={() => { setPage(page - 1); setSelected(null); }}><ChevronLeft size={16}/></button><span>{page} / {pages}</span><button className="cr-icon-button" disabled={page === pages} aria-label="Trang sau" onClick={() => { setPage(page + 1); setSelected(null); }}><ChevronRight size={16}/></button></>}<button className="cr-icon-button" aria-label="Thu nhỏ" disabled={zoom <= .6} onClick={() => setZoom(value => Math.max(.6, value - .2))}><ZoomOut size={16}/></button><button className="cr-zoom" onClick={() => setZoom(1)} title="Vừa chiều ngang">{Math.round(zoom * 100)}%</button><button className="cr-icon-button" aria-label="Phóng to" disabled={zoom >= 2.8} onClick={() => setZoom(value => Math.min(2.8, value + .2))}><ZoomIn size={16}/></button><button className="cr-icon-button" aria-label="Xoay bài 90 độ" onClick={() => setRotation(value => (value + 90) % 360)}><RotateCw size={16}/></button></div>{editable && <div className="cr-tool-group" role="group" aria-label="Công cụ chữa bài">{tools.map(({ id, label, Icon }) => <button key={id} className={`cr-icon-button ${tool === id ? 'is-active' : ''}`} aria-label={label} title={label} aria-pressed={tool === id} onClick={() => setTool(id)}><Icon size={17}/></button>)}<button className="cr-icon-button" title="Bỏ dấu chữa cuối cùng trên trang này" aria-label="Hoàn tác dấu chữa" disabled={!pageMarks.length} onClick={() => replace(annotations.filter(mark => mark.id !== pageMarks.at(-1).id))}><Undo2 size={17}/></button></div>}</div>
    {editable && <div className="cr-annotation-caption">{tool === 'hand' ? 'Chọn bút, khoanh vùng hoặc ghi chú để chữa trực tiếp trên bài.' : tool === 'pen' ? 'Viết bằng chuột, bút cảm ứng hoặc ngón tay.' : tool === 'box' ? 'Kéo để đánh dấu một vùng bài làm.' : 'Chạm vị trí cần nhận xét, sau đó sửa nội dung ghi chú.'}<span>{pageMarks.length} dấu chữa</span></div>}
    <Notice error={error} retry={() => { setError(''); setSource(null); setLoading(true); setRetry(value => value + 1); }}/><div className="cr-document-stage" ref={stage}>{loading && <Loading label="Đang mở bài làm…"/>}{source && !error && <div className="cr-rotated-page" style={{ width: quarterTurn ? paperHeight : paperWidth, height: quarterTurn ? paperWidth : paperHeight, visibility: loading ? 'hidden' : 'visible' }}><div className="cr-canonical-page" style={{ width: paperWidth, height: paperHeight, transform: `translate(-50%, -50%) rotate(${rotation}deg)` }}>{source === 'pdf' ? <canvas ref={canvas}/> : <img src={source} alt={`Bài làm ${file.name}`} draggable={false} onLoad={event => { setSize({ width: event.currentTarget.naturalWidth, height: event.currentTarget.naturalHeight }); setLoading(false); }} onError={() => { setError('Ảnh không đọc được. Hãy kiểm tra lại tệp.'); setLoading(false); }}/>}<svg className={`cr-annotation-layer ${editable && tool !== 'hand' ? 'is-drawing' : ''}`} viewBox={`0 0 ${size.width} ${size.height}`} preserveAspectRatio="none" onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={() => { liveStroke.current = null; setStroke(null); }}>{[...pageMarks, ...(stroke ? [stroke] : [])].map(mark => <g key={mark.id} role={mark.type === 'note' ? 'button' : undefined} tabIndex={mark.type === 'note' ? 0 : undefined} aria-label={mark.type === 'note' ? `Ghi ch\u00fa ${notes.findIndex(note => note.id === mark.id) + 1}: ${mark.text}` : undefined} onKeyDown={event => { if (mark.type === 'note' && (event.key === 'Enter' || event.key === ' ')) { event.preventDefault(); setSelected(mark.id); } }} className={selected === mark.id ? 'is-selected' : ''} onPointerDown={event => { if (tool === 'hand' || !editable) { event.stopPropagation(); setSelected(mark.id); } }}><Mark mark={mark} width={size.width} height={size.height} scale={scale} number={Math.max(1, notes.findIndex(note => note.id === mark.id) + 1)}/></g>)}</svg></div></div>}</div>
    {editable && selectedMark && <div className="cr-note-editor">{selectedMark.type === 'note' ? <label>Ghi chú trên bài<input autoFocus maxLength={1500} value={selectedMark.text} onChange={event => replace(annotations.map(mark => mark.id === selected ? { ...mark, text: event.target.value } : mark))}/></label> : <span>Dấu chữa đang chọn</span>}<button className="cr-icon-button" aria-label="Xóa dấu chữa đang chọn" onClick={() => { replace(annotations.filter(mark => mark.id !== selected)); setSelected(null); }}><Trash2 size={16}/></button></div>}
    {notes.length > 0 && <section className="cr-paper-comments" aria-label="Ghi chú của giảng viên trên bài"><h3><MessageSquare size={17}/>Ghi chú trên bài <span>{notes.length}</span></h3><ol>{notes.map((note, index) => <li key={note.id} className={note.id === selected ? 'is-selected' : ''}><button onClick={() => { setPage(note.page); setSelected(note.id); }} aria-pressed={note.id === selected}><span className="cr-comment-number">{index + 1}</span><span><strong>Trang {note.page}</strong><span>{note.text || 'Chưa nhập nội dung ghi chú.'}</span></span></button></li>)}</ol></section>}
    <footer className="cr-document-footer"><span>{file.name}</span><span>{(file.size / 1024 / 1024).toFixed(1)} MB · Tệp riêng tư</span></footer>
  </div>;
}
function Mark({ mark, width, height, scale, number }) {
  const first = mark.points[0], last = mark.points.at(-1);
  if (!first) return null;
  if (mark.type === 'pen') return <polyline points={mark.points.map(([x, y]) => `${x * width},${y * height}`).join(' ')} fill="none" stroke="currentColor" strokeWidth="2" vectorEffect="non-scaling-stroke" strokeLinecap="round" strokeLinejoin="round"/>;
  if (mark.type === 'box') return <rect x={Math.min(first[0], last[0]) * width} y={Math.min(first[1], last[1]) * height} width={Math.abs(first[0] - last[0]) * width} height={Math.abs(first[1] - last[1]) * height} fill="none" stroke="currentColor" strokeWidth="2" vectorEffect="non-scaling-stroke"/>;
  const unit = 1 / Math.max(scale, .05), x = first[0] * width, y = first[1] * height;
  const pinX = Math.min(width - 16 * unit, Math.max(16 * unit, x + 26 * unit));
  const pinY = Math.min(height - 16 * unit, Math.max(16 * unit, y - 26 * unit));
  return <g><path d={`M ${x} ${y} L ${pinX} ${pinY}`} fill="none" stroke="currentColor" strokeWidth="1.5" vectorEffect="non-scaling-stroke"/><circle cx={x} cy={y} r={3 * unit} fill="currentColor"/><circle cx={pinX} cy={pinY} r={13 * unit} fill="currentColor"/><text x={pinX} y={pinY} dy=".35em" textAnchor="middle" fill="#fff" fontSize={12 * unit} fontWeight="700">{number}</text></g>;
}
