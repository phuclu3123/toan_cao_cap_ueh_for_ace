export function exportExamFile(draft) {
  return { schema: 'm4a.classroom-exam.v1', title: draft.title, durationMinutes: draft.durationMinutes, instructions: draft.instructions,
    questions: draft.questions.map(({ type, prompt, points, solution, options, correct, rubric }) => ({ type, prompt, points, solution, ...(type === 'MC' ? { options, answer: correct == null ? null : 'ABCD'[correct] } : { rubric: rubric.map(({ label, points }) => ({ label, points })) }) })) };
}
export function downloadExamText(name, value, mime = 'application/json') {
  const url = URL.createObjectURL(new Blob([typeof value === 'string' ? value : JSON.stringify(value, null, 2)], { type: `${mime};charset=utf-8` }));
  const link = document.createElement('a'); link.href = url; link.download = name; link.click(); setTimeout(() => URL.revokeObjectURL(url), 1000);
}
