// Provider-neutral seam for future OCR, LLM and retrieval integrations.
import { rubricFor } from '../application/policy.js';
// No inferred transcription or suggested mark is fabricated in manual mode.
export const classroomAiReadiness = () => ({
  mode: 'MANUAL', ocr: false, llm: false, rag: false,
  message: 'Chấm tay đang hoạt động. OCR, mô hình ngôn ngữ và kho lời giải sẽ được kết nối sau.'
});
export function buildGradingContext(attempt, questionId) {
  const question = attempt.snapshot.questions.find(row => row.id === questionId && row.type === 'ESSAY');
  if (!question) return null;
  return {
    version: 1, classroomId: attempt.classroomId, assessmentId: attempt.assessmentId, questionId, prompt: question.prompt,
    teacherReference: question.solution, rubric: rubricFor(question, attempt.grading),
    attachments: attempt.files.filter(file => file.questionId === questionId).map(file => ({ id: file.id, mime: file.mime })),
    transcription: null, suggestedScores: null, retrievedReferences: [],
    requirements: ['Preserve the original submission', 'Flag unreadable symbols', 'Accept equivalent methods', 'Teacher approval before publication']
  };
}
