export const vietnamInput = value => value ? new Date(new Date(value).getTime() + 7 * 3600000).toISOString().slice(0, 16) : '';
export const vietnamIso = value => value ? new Date(`${value}:00+07:00`).toISOString() : null;
export function openingPreset(kind, now = Date.now()) {
  if (kind === 'now') return null;
  if (kind === 'today15') return vietnamIso(`${vietnamInput(now).slice(0,10)}T15:00`);
  return new Date(now + Number(kind) * 3600000).toISOString();
}
