import { useEffect, useRef, useState } from 'react';
import { Maximize2, Minus, Pause, Play, Plus, X } from 'lucide-react';
import useGuideDemonstration from './useGuideDemonstration';
import './guide-demonstration.css';

function Photograph({ shot, title, demonstration, onReady }) {
  const source=shot.sourceRevision?`${shot.src}?v=${shot.sourceRevision}`:shot.src;
  const pointing=demonstration?.playing;
  const current=pointing?shot.targets?.[demonstration.target]:null;
  const cursor=current?(current.pointer||{x:current.x+current.width/2,y:current.y+current.height/2}):null;
  return <div className="hc-photo-frame">
    <img src={source} width={shot.width} height={shot.height} alt={title} loading="eager" decoding="async" onLoad={event=>{if(onReady)event.currentTarget.decode().then(onReady,onReady);}}/>
    <svg className="hc-photo-annotations" viewBox={`0 0 ${shot.width} ${shot.height}`} preserveAspectRatio="none" aria-hidden="true">
      {(shot.targets || []).map((target, index) => {
        const x = target.x, y = target.y, markerX = target.marker?.x ?? Math.max(23, Math.min(shot.width - 23, x + 8)), markerY = target.marker?.y ?? Math.max(23, y - 8);
        return <g key={index} className={pointing&&index!==demonstration.target?'hc-demo-muted':undefined}><rect x={x} y={y} width={target.width} height={target.height} rx="5" className="hc-photo-outline"/><circle cx={markerX} cy={markerY} r="20" className="hc-photo-marker"/><text x={markerX} y={markerY} dy=".35em" textAnchor="middle" className="hc-photo-number">{index + 1}</text></g>;
      })}
      {cursor&&<g className="hc-demo-pointer" style={{transform:`translate(${cursor.x}px,${cursor.y}px)`}}>
        {current.click!==false&&<g key={`${demonstration.run}-${demonstration.target}`} className="hc-demo-click"><circle r="30" className="hc-demo-click-ring"/></g>}
        <path className="hc-demo-cursor" d="M0 0 0 47 12 35 22 58 32 53 21 31 39 31Z"/>
      </g>}
    </svg>
  </div>;
}

export default function GuideFigure({ shot, title }) {
  const [ready,setReady]=useState(false);
  const {figureRef,...demonstration}=useGuideDemonstration(shot?.targets?.length||0,ready);
  const [expanded, setExpanded] = useState(false), [zoom, setZoom] = useState(1);
  const ref = useRef(null), trigger = useRef(null), viewport = useRef(null), initialZoom = useRef(1);
  useEffect(() => {
    if (!expanded) return;
    const dialog = ref.current, overflow = document.body.style.overflow;
    dialog.showModal(); document.body.style.overflow = 'hidden';
    return () => { dialog.close(); document.body.style.overflow = overflow; };
  }, [expanded]);
  useEffect(() => {
    if (!expanded) return;
    const frame = requestAnimationFrame(() => {
      if (window.innerWidth >= 700 || !shot.targets?.length) return;
      const target = shot.targets[0], view = viewport.current;
      view?.scrollTo({ left: Math.max(0, (target.x + target.width / 2) * initialZoom.current - view.clientWidth / 2), top: Math.max(0, (target.y + target.height / 2) * initialZoom.current - view.clientHeight / 2) });
    });
    return () => cancelAnimationFrame(frame);
  }, [expanded, shot]);
  if (!shot) return null;
  const open = () => { const fit = Math.max(.5, Math.min(1, (window.innerWidth - 48) / shot.width)); initialZoom.current = fit; setZoom(fit); setExpanded(true); };
  const close = () => { ref.current?.close(); setExpanded(false); setZoom(1); trigger.current?.focus({ preventScroll: true }); };
  return <>
    <figure className="hc-step-photo" ref={figureRef}>
      <button ref={trigger} type="button" className="hc-photo-open" aria-label={`Phóng to ảnh: ${title}`} onClick={open}><Photograph shot={shot} title={title} demonstration={expanded?undefined:demonstration} onReady={()=>setReady(true)}/></button>
      <figcaption><span>{shot.provenance?.kind === 'local-fixture' ? 'Giao diện M4A · Dữ liệu mẫu minh họa' : 'Ảnh chụp giao diện máy tính'}</span><div className="hc-photo-caption-actions">{shot.targets?.length>0&&!demonstration.reduced&&<button type="button" className="hc-text-button hc-demo-control" onClick={demonstration.toggle} aria-pressed={demonstration.playing}>{demonstration.playing?<Pause size={14}/>:<Play size={14}/>} {demonstration.playing?'Dừng minh họa':'Xem thao tác'}</button>}<button type="button" className="hc-text-button" onClick={open}><Maximize2 size={15}/>Xem ảnh rõ hơn</button></div></figcaption>
      {shot.src.includes('payment-demo-qr') && <p className="hc-photo-demo-note">QR minh họa không dùng để thanh toán. Khi mua khóa, chỉ quét QR trên đơn của chính bạn.</p>}
      {shot.targets?.some(target => target.label) && <ol className="hc-photo-legend">{shot.targets.map((target, index) => <li key={index}><span>{index + 1}</span><p>{target.label}</p></li>)}</ol>}
    </figure>
    {expanded && <dialog ref={ref} className="hc-image-dialog" aria-label={`Ảnh hướng dẫn: ${title}`} onCancel={event => { event.preventDefault(); close(); }} onClick={event => { if (event.target === event.currentTarget) close(); }}>
      <header><h2>{title}</h2><div><button className="hc-icon-button" disabled={zoom <= .5} aria-label="Thu nhỏ ảnh" onClick={() => setZoom(value => Math.max(.5, value - .25))}><Minus size={19}/></button><span>{Math.round(zoom * 100)}%</span><button className="hc-icon-button" disabled={zoom >= 2} aria-label="Phóng to ảnh" onClick={() => setZoom(value => Math.min(2, value + .25))}><Plus size={19}/></button><button className="hc-icon-button" aria-label="Đóng ảnh hướng dẫn" onClick={close}><X size={20}/></button></div></header>
      <p className="hc-image-pan-hint">Vuốt ngang để xem toàn bộ ảnh. Dùng + / − để đổi độ phóng to.</p>
      <div ref={viewport} className="hc-image-viewport"><div style={{ width: shot.width * zoom }}><Photograph shot={shot} title={title}/></div></div>
    </dialog>}
  </>;
}
