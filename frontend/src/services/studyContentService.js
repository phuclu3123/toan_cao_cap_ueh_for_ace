import { apiFetch, readApiJson } from '../utils/apiClient.js';
import { applyModelSheet } from '../../../shared/studyModelSheets.mjs';
export const loadStudyTopics = async signal => readApiJson(await apiFetch('/api/flashcards/topics', { signal }));
export const loadStudyFormulas = async signal => {
  const data=await readApiJson(await apiFetch('/api/flashcards/formulas', { signal }));
  // Keep the current reference layout even during a staggered API deployment.
  return {...data,topics:data.topics.map(topic=>({...topic,sections:topic.sections.map(section=>applyModelSheet(section,topic.id))}))};
};
export const loadStudyTopic = async (id, signal) => readApiJson(await apiFetch(`/api/flashcards/topics/${encodeURIComponent(id)}`, { signal }));
export const saveStudyTopic = async (topic, version) => readApiJson(await apiFetch(`/api/flashcards/topics/${encodeURIComponent(topic.id)}`, {
  method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ topic, version }),
}));
