import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowLeft, ArrowUp, Check, Copy, Search, X } from 'lucide-react';
import MathRenderer from '../components/MathRenderer';
import FlashcardGate from '../components/study/FlashcardGate';
import BrandLoader from '../components/ui/BrandLoader';
import FormulaMatrixVisual from '../components/study/FormulaMatrixVisual';
import FormulaInputOutputVisual from '../components/study/FormulaInputOutputVisual';
import FormulaModelReference from '../components/study/FormulaModelReference';
import { loadStudyFormulas } from '../services/studyContentService';
import { cleanStudyTitle } from '../utils/studyLabels';
import '../assets/styles/StudyCheatsheet.css';

const fold = value => String(value || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[đĐ]/g, 'd').toLowerCase();
export default function StudyCheatsheet() {
  return <FlashcardGate backTo="/flashcards" backLabel="Về khu ôn tập"><FormulaDocument/></FlashcardGate>;
}
function FormulaDocument() {
  const location = useLocation();
  const documentRef = useRef(null), searchRef = useRef(null);
  const [topics, setTopics] = useState(null), [query, setQuery] = useState(''), [error, setError] = useState(''), [retry, setRetry] = useState(0), [active, setActive] = useState('');
  useEffect(() => {
    const controller = new AbortController();
    loadStudyFormulas(controller.signal).then(data => { if (!controller.signal.aborted) setTopics(data.topics); })
      .catch(failure => { if (!controller.signal.aborted) { setError(failure.message); if ([401, 403].includes(failure.status)) window.dispatchEvent(new Event('ueh-tcc-flashcard-access-changed')); } });
    return () => controller.abort();
  }, [retry]);
  const filtered = useMemo(() => {
    const needle = fold(query.trim());
    return (topics || []).map(topic => ({ ...topic, sections: topic.sections.filter(section => !needle || fold([topic.title, topic.category, section.title, section.description, section.definition, section.conditions].join(' ')).includes(needle)) })).filter(topic => topic.sections.length);
  }, [topics, query]);
  useEffect(() => {
    const sections = [...(documentRef.current?.querySelectorAll('.formula-topic') || [])];
    let frame;
    const update = () => { frame = null; const current = sections.filter(section => section.getBoundingClientRect().top <= 140).at(-1) || sections[0]; setActive(current?.id || ''); };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    update(); window.addEventListener('scroll', onScroll, { passive: true }); window.addEventListener('resize', onScroll);
    return () => { cancelAnimationFrame(frame); window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); };
  }, [filtered]);
  useEffect(() => {
    if (!topics || !location.hash) return;
    let id; try { id = decodeURIComponent(location.hash.slice(1)); } catch { return; }
    const target = document.getElementById(id);
    if (target && documentRef.current?.contains(target)) target.scrollIntoView({ block: 'start' });
  }, [topics, location.hash]);
  const returnTo = typeof location.state?.returnTo === 'string' && location.state.returnTo.startsWith('/flashcards?') ? location.state.returnTo : '/flashcards';
  const count = filtered.reduce((total, topic) => total + topic.sections.length, 0);
  return <div className="formula-document" ref={documentRef}>
    <header className="formula-document-bar"><Link to={returnTo}><ArrowLeft size={16}/>Về khu ôn tập</Link><span>M4A / Sổ công thức</span><a href="#formula-top" aria-label="Về đầu sổ công thức"><ArrowUp size={17}/></a></header>
    <div className="formula-document-layout"><aside className="formula-index" aria-label="Danh mục công thức"><p>TRONG SỔ NÀY</p><nav>{filtered.map(topic => <a key={topic.id} href={`#${topic.id}`} aria-current={active === topic.id ? 'location' : undefined}><span>{String(topic.order).padStart(2, '0')}</span>{topic.title}</a>)}</nav><a className="formula-index-return" href="#formula-top">Tìm công thức<Search size={14}/></a></aside>
      <article className="formula-document-body" id="formula-top"><header className="formula-document-intro"><p className="formula-eyebrow">TOÁN CAO CẤP / M4A</p><h1>Sổ công thức.</h1><p className="formula-document-lead">Công thức, ký hiệu và điều kiện cần nhớ.<br/>Tra nhanh theo từng chuyên đề trong chương trình học.</p><div className="formula-document-tools"><label className="formula-search"><Search size={18}/><input ref={searchRef} type="search" aria-label="Tìm công thức" placeholder="Tìm ma trận, đạo hàm, Lagrange…" value={query} onChange={event => setQuery(event.target.value)}/>{query && <button type="button" aria-label="Xóa tìm kiếm" onClick={() => { setQuery(''); searchRef.current?.focus(); }}><X size={16}/></button>}</label>{topics && <span role="status">{count} mục tra cứu · {filtered.length} chuyên đề</span>}</div></header>
        {error ? <div className="formula-load-state" role="alert"><p>{error}</p><button type="button" onClick={() => {setError('');setRetry(value => value + 1);}}>Tải lại công thức</button></div> : !topics ? <BrandLoader label="Đang tải sổ công thức…" phase="content"/> : !filtered.length ? <div className="formula-load-state"><p>Chưa tìm thấy mục phù hợp với “{query}”. Thử tên chuyên đề hoặc ký hiệu khác.</p><button type="button" onClick={() => setQuery('')}>Xem toàn bộ công thức</button></div> : filtered.map(topic => <section className="formula-topic" id={topic.id} key={topic.id} aria-labelledby={`${topic.id}-heading`}><header><span>{String(topic.order).padStart(2, '0')}</span><div><p>{topic.category}</p><h2 id={`${topic.id}-heading`}>{topic.title}</h2></div><a href={`#${topic.id}`} aria-label={`Liên kết đến ${topic.title}`}>#</a></header><div className="formula-topic-content">{topic.sections.map(section => <FormulaSection key={section.id} section={section} topicId={topic.id}/>)}</div></section>)}
        {topics && !error && <footer className="formula-document-end"><span>Học kỹ hơn từng phần trong khu ôn tập.</span><Link to={returnTo}>Về thẻ ôn tập<ArrowLeft size={15}/></Link></footer>}
      </article>
    </div>
  </div>;
}
function FormulaSection({ section, topicId }) {
  const [copied, setCopied] = useState(false), [message, setMessage] = useState('');
  const timer = useRef(null);
  useEffect(() => () => clearTimeout(timer.current), []);
  const copy = async () => {
    try { await navigator.clipboard.writeText(section.model ? section.definition : section.formulas.length ? section.formulas.join('\n\n') : section.definition); setCopied(true); setMessage(section.model ? 'Đã sao chép mô hình và ký hiệu.' : section.formulas.length ? 'Đã sao chép công thức LaTeX.' : 'Đã sao chép nội dung.'); }
    catch { setMessage('Chưa sao chép được. Bạn có thể chọn nội dung trực tiếp.'); }
    clearTimeout(timer.current); timer.current = setTimeout(() => { setCopied(false); setMessage(''); }, 2500);
  };
  const id = `${topicId}--${section.id}`;
  return <section className={`formula-section${section.model?' is-model':''}${topicId==='chuyen-de-10'&&section.id==='ode-model'?' is-model-index':''}`} id={id} aria-labelledby={`${id}-title`}>
    <div className="formula-section-heading"><h3 id={`${id}-title`}><a href={`#${id}`}>{cleanStudyTitle(section.title)}</a></h3>{section.description&&<MathRenderer text={section.description} className="formula-description" emoticons={false}/>}</div>
    <div className="formula-section-body">
      <button type="button" className="formula-copy" aria-label={`Sao chép: ${cleanStudyTitle(section.title)}`} title={section.model?'Sao chép mô hình và ký hiệu':section.formulas.length?'Sao chép công thức LaTeX':'Sao chép nội dung'} onClick={copy}>{copied?<Check size={15}/>:<Copy size={15}/>}</button>
      {section.model?<FormulaModelReference model={section.model}/>:<><FormulaInputOutputVisual topicId={topicId} sectionId={section.id}/><MathRenderer text={section.definition} className="formula-definition" emoticons={false}/><FormulaMatrixVisual topicId={topicId} sectionId={section.id}/></>}
      {section.conditions&&<div className="formula-conditions"><span>Áp dụng</span><MathRenderer text={section.conditions} emoticons={false}/></div>}
      <span className="formula-copy-status" role="status">{message}</span>
    </div>
  </section>;
}
