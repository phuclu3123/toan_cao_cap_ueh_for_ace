import { apiFetch, readApiJson } from '../utils/apiClient';

const request = async (path, body, signal) => readApiJson(await apiFetch(`/api/flashcard-access${path}`, {
  signal, ...(body === undefined ? {} : { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
}));
export const loadFlashcardAccess = signal => request('/me', undefined, signal);
export const redeemFlashcardKey = key => request('/redeem', { key });
export const listFlashcardAdmin = (kind, page, search, signal) => request(`/admin/${kind}?page=${page}&search=${encodeURIComponent(search)}`, undefined, signal);
export const grantFlashcardEmails = body => request('/admin/grants', body);
export const createFlashcardKeys = body => request('/admin/keys', body);
export const revokeFlashcardMember = (id, reason) => request(`/admin/members/${encodeURIComponent(id)}/revoke`, { reason });
export const disableFlashcardKey = id => request(`/admin/keys/${encodeURIComponent(id)}/disable`, {});
export const previewFlashcardInvitation = async (token, signal) => readApiJson(await apiFetch(`/api/flashcard-invitations/${encodeURIComponent(token)}`, { signal }));
export const loadFlashcardInvitation = (token, signal) => request(`/join/${encodeURIComponent(token)}`, undefined, signal);
export const joinFlashcardInvitation = token => request(`/join/${encodeURIComponent(token)}`, {});
export const listFlashcardInvitations = (page, signal) => request(`/admin/invitations?page=${page}`, undefined, signal);
export const createFlashcardInvitation = body => request('/admin/invitations', body);
export const disableFlashcardInvitation = id => request(`/admin/invitations/${encodeURIComponent(id)}/disable`, {});
export const listFlashcardRequests = (page, status, signal) => request(`/admin/requests?page=${page}&status=${status}`, undefined, signal);
export const decideFlashcardRequests = body => request('/admin/requests/decision', body);
