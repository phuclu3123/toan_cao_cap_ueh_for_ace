import { apiFetch, readApiJson } from '../utils/apiClient';

const request = async (path, body, signal) => readApiJson(await apiFetch(`/api${path}`, {
  signal, ...(body === undefined ? {} : { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
}));

export function courseInvitationClient(courseId) {
  const id = encodeURIComponent(courseId);
  const admin = `/course-access/admin/${id}`;
  const join = token => `/course-access/${id}/join/${encodeURIComponent(token)}`;
  return {
    preview: (token, signal) => request(`/course-invitations/${id}/${encodeURIComponent(token)}`, undefined, signal),
    load: (token, signal) => request(join(token), undefined, signal),
    join: token => request(join(token), {}),
    list: (page, signal) => request(`${admin}/invitations?page=${page}`, undefined, signal),
    create: body => request(`${admin}/invitations`, body),
    disable: inviteId => request(`${admin}/invitations/${encodeURIComponent(inviteId)}/disable`, {}),
    requests: (page, status, signal) => request(`${admin}/requests?${new URLSearchParams({ page, status })}`, undefined, signal),
    decide: body => request(`${admin}/requests/decision`, body)
  };
}
