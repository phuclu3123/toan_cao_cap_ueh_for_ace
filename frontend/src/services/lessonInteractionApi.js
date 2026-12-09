import { apiFetch, readApiJson } from '../utils/apiClient';

export async function lessonInteractionRequest(courseId, lessonId, path, { method = 'GET', body, signal } = {}) {
  const response = await apiFetch(`/api/courses/${encodeURIComponent(courseId)}/lessons/${encodeURIComponent(lessonId)}${path}`, {
    method, signal, ...(body !== undefined ? { headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) } : {})
  });
  return (await readApiJson(response)).data;
}
