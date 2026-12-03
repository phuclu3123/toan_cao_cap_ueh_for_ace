import { useEffect, useState } from 'react';
import { dateLabel } from './api';
import { openingPreset, vietnamInput, vietnamIso } from './scheduleTime';

export default function ScheduleFields({ value, onChange, onValidityChange }) {
  const [hours, setHours] = useState(5), [mode, setMode] = useState(value.opensAt ? 'at' : 'now'), [deadline, setDeadline] = useState(Boolean(value.closesAt));
  const valid = (mode !== 'delay' || Number(hours) >= .25 && Number(hours) <= 8760) && (mode !== 'at' || Boolean(value.opensAt)) && (!deadline || Boolean(value.closesAt));
  useEffect(() => { onValidityChange?.(valid); }, [valid, onValidityChange]);
  const choose = next => { setMode(next); onChange({ ...value, opensAt: next === 'now' ? null : next === 'delay' ? openingPreset(Number(hours) || 5) : value.opensAt || openingPreset(1) }); };
  const [today15Passed] = useState(() => new Date(openingPreset('today15')).getTime() <= Date.now());
  return <div className="cr-schedule-fields">
    <div className="cr-schedule-modes" role="group" aria-label="Cách mở đề">{[['now','Mở ngay'],['delay','Sau…'],['at','Chọn ngày giờ']].map(([key,label]) => <button type="button" key={key} aria-pressed={mode === key} onClick={() => choose(key)}>{label}</button>)}</div>
    {mode === 'delay' && <div className="cr-schedule-delay"><label>Mở sau<input aria-label="Số giờ chờ mở đề" type="number" min={.25} max={8760} step={.25} value={hours} onChange={event => { const number=Number(event.target.value); setHours(event.target.value); if(number>=.25&&number<=8760) onChange({ ...value, opensAt: openingPreset(number) }); }}/></label><span>giờ</span></div>}
    {mode === 'at' && <div className="cr-schedule-at"><label>Mở đề lúc<input type="datetime-local" value={vietnamInput(value.opensAt)} onChange={event => onChange({ ...value, opensAt: vietnamIso(event.target.value) })}/></label>{!today15Passed&&<button type="button" className="cr-text-button cr-today-preset" onClick={() => onChange({ ...value, opensAt: openingPreset('today15') })}>15:00 hôm nay</button>}</div>}
    {mode === 'delay' && value.opensAt && <p className="cr-schedule-summary">Dự kiến mở: <strong>{dateLabel(value.opensAt)}</strong></p>}
    <div className="cr-schedule-footer"><label className="cr-deadline-toggle"><input type="checkbox" checked={deadline} onChange={event => { setDeadline(event.target.checked); onChange({ ...value, closesAt: event.target.checked ? value.closesAt : null }); }}/>Đặt hạn nộp chung</label><small className="cr-schedule-zone">GMT+7</small></div>
    {deadline && <label>Hạn nộp chung<input type="datetime-local" value={vietnamInput(value.closesAt)} onChange={event => onChange({ ...value, closesAt: vietnamIso(event.target.value) })}/></label>}
  </div>;
}
