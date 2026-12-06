import { useRef, useState } from 'react';

// One real input keeps paste, password-manager autofill and keyboard selection
// native. The six visual cells are hidden from assistive technology.
export default function OtpCodeInput({ id, value, onChange, disabled, invalid, describedBy }) {
  const input = useRef(null);
  const [focused, setFocused] = useState(false);
  const [caret, setCaret] = useState(0);
  const clean = text => text.replace(/\D/g, '').slice(0, 6);
  return <div className={`auth-otp-code${focused ? ' is-focused' : ''}${invalid ? ' is-invalid' : ''}`}>
    <div className="auth-otp-cells" aria-hidden="true">{Array.from({length:6}, (_, index) => <span key={index} className={focused && index === Math.min(caret, 5) ? 'is-current' : ''}>{value[index] || ''}</span>)}</div>
    <input ref={input} id={id} type="text" value={value} disabled={disabled}
      onChange={event => { const next = clean(event.target.value);onChange(next);setCaret(Math.min(event.target.selectionStart ?? next.length, next.length)); }}
      onFocus={() => {setFocused(true);setCaret(input.current?.selectionStart ?? value.length);}} onBlur={() => setFocused(false)}
      onSelect={event => setCaret(event.currentTarget.selectionStart ?? value.length)}
      onPaste={event => {event.preventDefault();const next = clean(event.clipboardData.getData('text'));onChange(next);setCaret(next.length);requestAnimationFrame(() => input.current?.setSelectionRange(next.length, next.length));}}
      inputMode="numeric" autoComplete="one-time-code" pattern="[0-9]{6}" maxLength={6}
      aria-invalid={invalid || undefined} aria-describedby={describedBy} data-auth-autofocus required />
  </div>;
}
