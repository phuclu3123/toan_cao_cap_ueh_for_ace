import { useCallback, useEffect, useRef, useState } from 'react';
import { apiFetch, readApiJson } from '../../utils/apiClient';

export async function classroomRequest(path = '', body, method = 'POST', signal) {
  try {
    const response = await apiFetch(`/api/classrooms${path}`, {
      signal: signal || AbortSignal.timeout(30000),
      ...(body === undefined ? {} : { method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
    });
    return (await readApiJson(response)).data;
  } catch (error) {
    if (error.code === 'API_NOT_FOUND') error.message = 'Backend chưa có khu lớp học riêng. Cập nhật bản backend mới rồi thử lại.';
    if (error.name === 'TimeoutError' || error.name === 'TypeError') error.message = 'Chưa kết nối được máy chủ. Dữ liệu đã lưu vẫn được giữ nguyên; hãy thử lại.';
    throw error;
  }
}
export const invitationRequest = async (token, accept = false) => (await readApiJson(await apiFetch(`/api/classroom-invitations/${encodeURIComponent(token)}${accept ? '/accept' : ''}`, accept ? { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{}' } : {}))).data;
export async function uploadPaper(attemptId, questionId, file) {
  if (!['image/jpeg', 'image/png', 'image/webp', 'application/pdf'].includes(file.type)) throw new Error('Chọn ảnh JPG, PNG, WebP hoặc PDF. Ảnh HEIC cần chuyển sang JPG.');
  if (!file.size || file.size > 20 * 1024 * 1024) throw new Error('Mỗi tệp cần có nội dung và không vượt quá 20 MB.');
  return (await readApiJson(await apiFetch(`/api/classrooms/attempts/${attemptId}/files/${questionId}`, { method: 'POST', headers: { 'Content-Type': file.type, 'X-File-Name': encodeURIComponent(file.name) }, body: file, signal: AbortSignal.timeout(120000) }))).data;
}
export async function paperBlob(attemptId, fileId, signal) {
  const response = await apiFetch(`/api/classrooms/attempts/${attemptId}/files/${fileId}`, { signal });
  if (!response.ok) await readApiJson(response);
  return response.blob();
}
export function useClassroomResource(path) {
  const [state, setState] = useState({ data: null, loading: true, error: null });
  const active = useRef(true), requestId = useRef(0);
  const reload = useCallback(async () => {
    if (path === null) return null;
    const id = ++requestId.current;
    setState(previous => ({ ...previous, loading: true, error: null }));
    try {
      const data = await classroomRequest(path);
      if (active.current && requestId.current === id) setState({ data, loading: false, error: null });
      return data;
    } catch (error) {
      if (active.current && requestId.current === id) setState(previous => ({ ...previous, loading: false, error }));
      return null;
    }
  }, [path]);
  useEffect(() => { active.current = true; reload(); return () => { active.current = false; }; }, [reload]);
  return { ...state, reload, setData: data => setState(previous => ({ ...previous, data })) };
}
export function useClassroomAction() {
  const [busy, setBusy] = useState(false), [error, setError] = useState(''), [message, setMessage] = useState('');
  const lock = useRef(false);
  const run = async (work, success = '') => {
    if (lock.current) return undefined;
    lock.current = true; setBusy(true); setError(''); setMessage('');
    try { const data = await work(); setMessage(success); return data; }
    catch (failure) { setError(failure.message || 'Chưa hoàn tất được thao tác. Vui lòng thử lại.'); return undefined; }
    finally { lock.current = false; setBusy(false); }
  };
  return { busy, error, message, run, setError, setMessage };
}
export const dateLabel = value => value ? new Date(value).toLocaleString('vi-VN', { timeZone: 'Asia/Ho_Chi_Minh', day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit', hour12: false }) : 'Không giới hạn';
export const scoreLabel = value => typeof value === 'number' ? value.toLocaleString('vi-VN', { maximumFractionDigits: 2 }) : '—';
export const examStatus = value => ({ DRAFT: 'Bản nháp', OPEN: 'Đang nhận bài', CLOSED: 'Đã đóng lượt mới' })[value] || value;
export const memberStatus = value => ({ ACTIVE: 'Đang học', PENDING: 'Chờ duyệt', REVOKED: 'Đã thu hồi', INVITED: 'Được mời' })[value] || value;
