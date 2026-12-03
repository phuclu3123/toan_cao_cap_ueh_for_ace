import { useLayoutEffect, useRef, useState } from 'react';
import { Check, Loader2, Pencil, X } from 'lucide-react';

export default function InlineEdit({ value, label, onSave, multiline = false, maxLength = 180, placeholder = 'Thêm mô tả…' }) {
  const [editing, setEditing] = useState(false), [draft, setDraft] = useState(value || ''), [busy, setBusy] = useState(false), [error, setError] = useState('');
  const input = useRef(null), display = useRef(null), lock = useRef(false);
  useLayoutEffect(() => {
    if (!editing || !multiline || !input.current) return;
    input.current.style.height = 'auto';
    input.current.style.height = `${Math.min(320, Math.max(112, input.current.scrollHeight))}px`;
  }, [editing, draft, multiline]);
  const edit = () => { setDraft(value || ''); setError(''); setEditing(true); };
  const finish = () => { setEditing(false); requestAnimationFrame(() => display.current?.focus({ preventScroll: true })); };
  const save = async () => {
    if(lock.current)return;
    if(!multiline && !draft.trim()){setError('Nội dung không được để trống.');return;}
    lock.current=true;setBusy(true);setError('');
    try { await onSave(draft.trim());finish(); }
    catch(failure){setError(failure.message || 'Chưa lưu được.');}
    finally{lock.current=false;setBusy(false);}
  };
  if (!editing) return <span className={`cr-inline-edit${multiline ? ' cr-inline-description' : ''}`}>
    <span ref={display} className="cr-inline-value" tabIndex={0} role="button" aria-label={`Sửa ${label}`} title="Nhấn đúp để sửa · Enter để sửa" onDoubleClick={edit} onKeyDown={event => { if (event.key === 'Enter') { event.preventDefault(); edit(); } }}>{value || placeholder}</span>
    <button className="cr-inline-pencil" aria-label={`Chỉnh sửa ${label}`} title={`Sửa ${label}`} onClick={edit}><Pencil size={14}/></button>
  </span>;
  const props = {ref:input,autoFocus:true,value:draft,maxLength,disabled:busy,'aria-label':label,'aria-invalid':Boolean(error),onChange:event=>setDraft(event.target.value),onKeyDown:event=>{
    if(busy)return;
    if(event.key==='Escape'){event.preventDefault();finish();}
    else if(event.key==='Enter'&&(!multiline||event.ctrlKey||event.metaKey)){event.preventDefault();save();}
  }};
  return <span className={`cr-inline-form${multiline ? ' is-multiline' : ''}`}>
    <span className="cr-inline-field">{multiline ? <textarea {...props} rows={4}/> : <input {...props}/>}
      {!multiline && <span className="cr-inline-tools"><button disabled={busy} onClick={save} aria-label={`Lưu ${label}`} title="Lưu · Enter">{busy ? <Loader2 size={16} className="cr-spin"/> : <Check size={16}/>}</button><button disabled={busy} onClick={finish} aria-label={`Hủy sửa ${label}`} title="Hủy · Esc"><X size={16}/></button></span>}
    </span>
    {multiline && <span className="cr-inline-footer"><small>Ctrl + Enter để lưu</small><span><button className="cr-button cr-inline-cancel" disabled={busy} onClick={finish}>Hủy</button><button className="cr-button cr-primary" disabled={busy} onClick={save} aria-label={`Lưu ${label}`}>{busy ? 'Đang lưu…' : 'Lưu'}</button></span></span>}
    {error && <small className="cr-inline-error" role="alert">{error}</small>}
  </span>;
}
