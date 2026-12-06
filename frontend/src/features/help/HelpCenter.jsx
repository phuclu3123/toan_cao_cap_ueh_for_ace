import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, Navigate, useLocation, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight, BookOpen, ChevronDown, ChevronRight, Copy, Search, X } from 'lucide-react';
import GuideFigure from './GuideFigure';
import { screenshots, shotForStep } from './screenshots';
import { categories, categoryById, guideBySlug, guides, readingMinutes, searchGuides } from './content';
import './help.css';

const guidePath = slug => `/huong-dan/${slug}`;
const firstGuideInTopic = id => guides.find(guide => guide.category === id);
const topicPath = id => guidePath(firstGuideInTopic(id).slug);
const topicNames = {
  'bat-dau': 'Tài khoản & bắt đầu', 'khoa-hoc': 'Khóa học', 'on-tap': 'Flashcard & ôn tập',
  'luyen-de': 'Luyện đề', 'tai-lieu': 'Tài liệu & Góc đọc', 'cong-dong': 'Hỏi đáp', 'ho-tro': 'Thông báo & hỗ trợ',
};
const entryTopics = [
  { id: 'khoa-hoc', title: 'Khóa học', body: 'Kích hoạt, thanh toán và học video.', paper: 'lavender', image: 'courses-catalog-user' },
  { id: 'on-tap', title: 'Flashcard', body: 'Đọc lý thuyết, ôn thẻ và tự kiểm tra.', paper: 'mint', image: 'study-card-front' },
  { id: 'luyen-de', title: 'Luyện đề', body: 'Làm bài, xem điểm và đọc lời giải.', paper: 'sky', image: 'exam-practice-answer-user' },
  { id: 'cong-dong', title: 'Hỏi đáp', body: 'Đặt câu hỏi và trao đổi cách giải.', paper: 'sun', image: 'community-question-detail-user' },
];

function SearchBox(props) { return <SearchBoxForm key={props.initialValue || ''} {...props}/>; }
function SearchBoxForm({ initialValue = '', compact = false, onSubmit }) {
  const [value, setValue] = useState(initialValue);
  const inputRef = useRef(null);
  return <form className={`hc-search ${compact ? 'is-compact' : ''}`} role="search" onSubmit={event => { event.preventDefault(); onSubmit(value.trim()); }}>
    <Search size={17} aria-hidden="true"/><input ref={inputRef} type="search" name="q" aria-label="Tìm hướng dẫn" placeholder="Tìm hướng dẫn…" value={value} onChange={event => setValue(event.target.value)} autoComplete="off"/>
    {value && <button className="hc-search-clear" type="button" aria-label="Xóa từ khóa" onClick={() => { setValue(''); inputRef.current?.focus(); }}><X size={15}/></button>}
    <button className="hc-search-submit" aria-label="Tìm"><ArrowRight size={17}/></button>
  </form>;
}

function FeatureAction({ item }) {
  if (item.login) return <button className="hc-button" onClick={() => window.dispatchEvent(new Event('ueh-tcc-open-login'))}>{item.action}<ArrowRight size={15}/></button>;
  if (item.external) return <a className="hc-button" href={item.href} target="_blank" rel="noopener noreferrer">{item.action}<ArrowUpRight size={15}/></a>;
  return <Link className="hc-button" to={item.href}>{item.action}<ArrowRight size={15}/></Link>;
}

function GuideSidebar(props) { return <GuideSidebarContent key={props.current?.category || props.selectedCategory || 'bat-dau'} {...props}/>; }
function GuideSidebarContent({ current, selectedCategory = '', query = '' }) {
  const navigate = useNavigate();
  const activeCategory = current?.category || selectedCategory;
  const [opened, setOpened] = useState(activeCategory || 'bat-dau');
  return <aside className="hc-sidebar" aria-label="Danh mục hướng dẫn">
    <Link className="hc-sidebar-home" to="/huong-dan"><ArrowLeft size={15}/>Hướng dẫn M4A</Link>
    <SearchBox compact initialValue={query} onSubmit={value => navigate(`/huong-dan${value ? `?q=${encodeURIComponent(value)}` : '?tat-ca=1'}`)}/>
    <nav className="hc-sidebar-nav">{categories.map(category => {
      const expanded = opened === category.id;
      return <div className="hc-nav-group" key={category.id}>
        <div className="hc-nav-group-heading"><Link to={topicPath(category.id)}>{topicNames[category.id]}</Link><button type="button" aria-label={`${expanded ? 'Thu gọn' : 'Mở danh mục'} ${topicNames[category.id]}`} aria-expanded={expanded} aria-controls={`hc-nav-${category.id}`} onClick={() => setOpened(expanded ? '' : category.id)}><ChevronDown size={14}/></button></div>
        <div className="hc-nav-articles" id={`hc-nav-${category.id}`} hidden={!expanded}>{guides.filter(guide => guide.category === category.id).map(guide => <Link key={guide.slug} to={guidePath(guide.slug)} aria-current={current?.slug === guide.slug ? 'page' : undefined}>{guide.title}</Link>)}</div>
      </div>;
    })}</nav>
    <Link className="hc-sidebar-support" to={guidePath('lien-he-ho-tro')}>Liên hệ hỗ trợ<ArrowUpRight size={13}/></Link>
  </aside>;
}

function HelpLanding() {
  const navigate = useNavigate();
  return <div className="hc-landing">
    <header className="hc-landing-intro"><h1>Hướng dẫn sử dụng M4A.</h1><p>Từ bài học đầu tiên đến những thao tác hằng ngày.<br/>Chọn một tính năng và làm theo hướng dẫn từng bước.</p><div className="hc-landing-actions"><Link className="hc-button" to={guidePath('chon-noi-de-hoc')}>Bắt đầu với M4A<ArrowRight size={15}/></Link><SearchBox onSubmit={value => navigate(`/huong-dan${value ? `?q=${encodeURIComponent(value)}` : '?tat-ca=1'}`)}/></div></header>
    <nav className="hc-entry-grid" aria-label="Chọn tính năng cần hướng dẫn">{entryTopics.map(item => <div className="hc-entry-slot" key={item.id}><Link className="hc-entry paper-surface" data-paper={item.paper} to={topicPath(item.id)}><div className="hc-entry-heading"><h2>{item.title}</h2><ArrowUpRight size={20} strokeWidth={1.5}/></div><p>{item.body}</p><div className="hc-entry-photo"><img src={screenshots[item.image].src} width="1829" height="817" alt={`Giao diện ${item.title} trên M4A`} loading="eager"/></div></Link></div>)}</nav>
    <nav className="hc-other-topics" aria-label="Các hướng dẫn khác">{['bat-dau', 'tai-lieu', 'ho-tro'].map(id => <Link key={id} to={topicPath(id)}><span>{topicNames[id]}</span><ArrowRight size={17}/></Link>)}</nav>
    <footer className="hc-landing-footer"><span>Chưa tìm thấy điều bạn cần?</span><Link to={guidePath('lien-he-ho-tro')}>Liên hệ M4A<ArrowUpRight size={14}/></Link></footer>
  </div>;
}

function HelpDirectory() {
  const [params] = useSearchParams();
  const query = params.get('q') || '';
  const category = categoryById(params.get('muc'));
  const results = useMemo(() => searchGuides(query, category?.id), [query, category?.id]);
  return <div className="hc-doc-layout is-directory"><GuideSidebar selectedCategory={category?.id} query={query}/><main className="hc-directory" id="hc-main" tabIndex="-1"><div className="hc-breadcrumb"><Link to="/huong-dan">Hướng dẫn</Link><ChevronRight size={13}/><span>{query ? 'Tìm kiếm' : category?.title || 'Tất cả hướng dẫn'}</span></div><h1>{query ? `Kết quả cho “${query}”` : category?.title || 'Tất cả hướng dẫn'}</h1><p className="hc-directory-description">{query ? `${results.length} hướng dẫn phù hợp.` : category?.description || 'Chọn thao tác bạn cần tìm hiểu.'}</p><div className="hc-directory-list">{results.map(item => <Link className="hc-directory-link" to={guidePath(item.slug)} key={item.slug}><div><h2>{item.title}</h2><p>{item.summary}</p><span>{readingMinutes(item)} phút đọc</span></div><ArrowRight size={18}/></Link>)}</div>{!results.length && <div className="hc-empty"><p>Thử từ khóa ngắn hơn, như “thẻ”, “video” hoặc “thanh toán”.</p><Link to="/huong-dan?tat-ca=1">Xem tất cả hướng dẫn<ArrowRight size={15}/></Link></div>}</main></div>;
}

function HelpArticle({ item }) {
  const location = useLocation();
  const initialStep = Math.max(0, Math.min(item.steps.length - 1, Number(location.hash.match(/buoc-(\d+)/)?.[1] || 1) - 1));
  const [activeStep, setActiveStep] = useState(initialStep);
  const [copied, setCopied] = useState('');
  const timer = useRef(null);
  const category = categoryById(item.category);
  const topicGuides = guides.filter(guide => guide.category === item.category);
  const topicIndex = topicGuides.findIndex(guide => guide.slug === item.slug);
  const previousGuide = topicGuides[topicIndex - 1];
  const nextGuide = topicGuides[topicIndex + 1];
  const relatedGuides = (item.related || []).map(guideBySlug).filter(guide => guide && guide !== previousGuide && guide !== nextGuide);
  const prerequisites = [...(item.needs || []), ...(item.category === 'on-tap' && item.slug !== 'mo-quyen-on-tap' ? ['Đăng nhập và có quyền Flashcard còn hiệu lực.'] : [])];
  useEffect(() => {
    const observer = new IntersectionObserver(entries => { const visible = entries.filter(entry => entry.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top); if (visible[0]) setActiveStep(Number(visible[0].target.dataset.step)); }, { rootMargin: '-140px 0px -55% 0px' });
    document.querySelectorAll('.hc-reading-step').forEach(section => observer.observe(section));
    const anchor = location.hash ? document.getElementById(`buoc-${initialStep + 1}`) : null;
    const frame = requestAnimationFrame(() => anchor?.scrollIntoView({ block: 'start' }));
    return () => { observer.disconnect(); cancelAnimationFrame(frame); clearTimeout(timer.current); };
  }, [item.slug, initialStep, location.hash]);
  const copy = async () => { clearTimeout(timer.current); try { await navigator.clipboard.writeText(window.location.origin + guidePath(item.slug)); setCopied('Đã sao chép liên kết.'); } catch { setCopied('Bạn có thể sao chép đường dẫn trên thanh địa chỉ.'); } timer.current = setTimeout(() => setCopied(''), 4000); };
  return <div className="hc-doc-layout"><GuideSidebar current={item}/><article className="hc-article" id="hc-main" tabIndex="-1">
    <nav className="hc-breadcrumb" aria-label="Đường dẫn"><Link to="/huong-dan">Hướng dẫn</Link><ChevronRight size={13}/><Link to={`/huong-dan?muc=${category.id}`}>{category.title}</Link></nav>
    <header className="hc-article-heading"><h1>{item.title}</h1><p>{item.summary}</p><div className="hc-article-actions"><FeatureAction item={item}/><button className="hc-text-button" onClick={copy}><Copy size={14}/>Sao chép liên kết</button><span>{readingMinutes(item)} phút đọc</span></div>{copied && <p className="hc-copy-status" role="status">{copied}</p>}</header>
    {prerequisites.length > 0 && <aside className="hc-before-start"><strong>Trước khi bắt đầu</strong>{prerequisites.map(note => <p key={note}>{note}</p>)}{item.category === 'on-tap' && item.slug !== 'mo-quyen-on-tap' && <Link to={guidePath('mo-quyen-on-tap')}>Cách mở quyền Flashcard<ArrowRight size={14}/></Link>}</aside>}
    <div className="hc-reading">{item.steps.map((step, index) => <section className="hc-reading-step" data-step={index} id={`buoc-${index + 1}`} key={step.title} aria-labelledby={`hc-heading-${index}`}><h2 id={`hc-heading-${index}`}><span>{String(index + 1).padStart(2, '0')}</span>{step.title}</h2><p>{step.body}</p>{step.note && <p className="hc-step-note">{step.note}</p>}<GuideFigure shot={shotForStep(item.slug, index)} title={step.title}/></section>)}</div>
    {item.notes?.length > 0 && <aside className="hc-article-notes"><strong>Lưu ý</strong>{item.notes.map(note => <p key={note}>{note}</p>)}</aside>}
    {item.issues?.length > 0 && <section className="hc-issues"><h2>Khi gặp vướng mắc</h2>{item.issues.map(issue => <details key={issue.question}><summary>{issue.question}<ChevronDown size={15}/></summary><p>{issue.answer}</p></details>)}</section>}
    {(previousGuide || nextGuide) && <nav className="hc-article-pagination" aria-label="Chuyển bài trong chủ đề"><div>{previousGuide && <Link to={guidePath(previousGuide.slug)}><span><ArrowLeft size={14}/>Bài trước</span><strong>{previousGuide.title}</strong></Link>}</div><div>{nextGuide && <Link to={guidePath(nextGuide.slug)}><span>Bài tiếp theo<ArrowRight size={14}/></span><strong>{nextGuide.title}</strong></Link>}</div></nav>}
    {relatedGuides.length > 0 && <section className="hc-related" id="hc-related"><h2>Hướng dẫn liên quan</h2>{relatedGuides.map(guide => <Link to={guidePath(guide.slug)} key={guide.slug}>{guide.title}<ArrowRight size={16}/></Link>)}</section>}
    </article><aside className="hc-page-toc" aria-label="Các bước trong hướng dẫn"><strong>Trong hướng dẫn này</strong><nav>{item.steps.map((step, index) => <a href={`#buoc-${index + 1}`} key={step.title} aria-current={activeStep === index ? 'location' : undefined} onClick={() => setActiveStep(index)}>{step.title}</a>)}</nav><Link className="hc-toc-support" to={guidePath('lien-he-ho-tro')}>Cần hỗ trợ?<ArrowUpRight size={13}/></Link></aside></div>;
}

function MissingGuide() { return <section className="hc-missing"><BookOpen size={28}/><h1>Chưa tìm thấy hướng dẫn</h1><Link className="hc-button" to="/huong-dan">Về trang hướng dẫn<ArrowRight size={15}/></Link></section>; }

export default function HelpCenter() {
  const { slug } = useParams();
  const [params] = useSearchParams();
  const current = guideBySlug(slug);
  const firstInTopic = !slug && !params.get('q') && firstGuideInTopic(params.get('muc'));
  const directory = !slug && Boolean(params.get('q') || params.get('muc') || params.get('tat-ca'));
  useEffect(() => { const previous = document.title; document.title = `${current?.title || 'Hướng dẫn sử dụng'} | M4A`; return () => { document.title = previous; }; }, [current]);
  if (firstInTopic) return <Navigate to={guidePath(firstInTopic.slug)} replace/>;
  return <div className={`hc-workspace ${slug || directory ? 'is-docs' : 'is-landing'}`} data-help-center><a className="hc-skip-link" href="#hc-main">Đến nội dung hướng dẫn</a>{slug ? current ? <HelpArticle key={slug} item={current}/> : <MissingGuide/> : directory ? <HelpDirectory/> : <main id="hc-main"><HelpLanding/></main>}</div>;
}
