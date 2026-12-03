import crypto from 'node:crypto';

export const fail = (statusCode, code, message) => Object.assign(new Error(message), { statusCode, code });
export const text = (value, max, required = false) => {
  if (typeof value !== 'string' || value.length > max || (required && !value.trim())) throw fail(422, 'INVALID_CLASSROOM_INPUT', 'Nội dung chưa hợp lệ hoặc vượt giới hạn ký tự.');
  return value.trim();
};
export const identity = user => String(user.id || user.uid || '');
export const emailOf = user => String(user.username || user.email || '').trim().toLowerCase();
export const hashToken = value => crypto.createHash('sha256').update(String(value)).digest('hex');
export const token = () => crypto.randomBytes(32).toString('hex');
export const points = value => {
  if (typeof value !== 'number' || !Number.isFinite(value) || value < 0 || value > 10 || Math.abs(value * 100 - Math.round(value * 100)) > .00001) throw fail(422, 'INVALID_POINTS', 'Điểm phải từ 0 đến 10, tối đa hai chữ số thập phân.');
  return value;
};
export const round = value => Math.round(value * 100) / 100;
export function assessmentAdmission(exam, now = Date.now()) {
  if (exam.deletedAt) return { code: 'DELETED', available: false, title: 'Đề đã được chuyển vào mục Đã xóa', message: 'Đề hiện không nhận lượt mới.', teacherHint: 'Khôi phục trong mục Đã xóa, sau đó chủ động mở lại.' };
  if (exam.status === 'DRAFT') return { code: 'DRAFT', available: false, title: 'Đề chưa phát hành', message: 'Giáo viên đang chuẩn bị đề.', teacherHint: 'Mở trình soạn, kiểm tra và bấm Phát hành đề.' };
  if (exam.solutionsReleased) return { code: 'SOLUTIONS_RELEASED', available: false, title: 'Đợt thi đã kết thúc và công bố đáp án', message: 'Bạn có thể xem bài đã nộp và bài chữa của mình.', teacherHint: 'Nhân bản đề để tổ chức đợt thi mới.' };
  if (exam.status === 'CLOSED') return { code: 'PAUSED', available: false, title: 'Giáo viên đã tạm đóng lượt mới', message: 'Đợi giáo viên mở lại. Lượt đã bắt đầu vẫn tiếp tục theo thời hạn cũ.', teacherHint: 'Bấm Mở lại đề tại danh sách đề hoặc trong trình soạn.' };
  if (exam.closesAt && new Date(exam.closesAt).getTime() <= now) return { code: 'ENDED', available: false, title: 'Đã qua hạn nhận bài', message: 'Thời hạn chung đã kết thúc.', until: exam.closesAt, teacherHint: 'Bấm Đổi lịch nhận bài để đặt hạn mới hoặc bỏ hạn chung.' };
  if (exam.opensAt && new Date(exam.opensAt).getTime() > now) return { code: 'SCHEDULED', available: false, title: 'Chưa tới giờ mở đề', message: 'Trang sẽ tự cập nhật khi đến giờ. Chưa cần bấm bắt đầu hoặc tải lại liên tục.', until: exam.opensAt, teacherHint: 'Bấm Mở ngay / đổi lịch nếu muốn cho học viên bắt đầu sớm hơn.' };
  return { code: 'OPEN', available: true, title: 'Đang nhận lượt làm mới', message: 'Bạn có thể bắt đầu. Đồng hồ tính giờ sau khi lượt làm được tạo.', teacherHint: 'Học viên đã được duyệt trong lớp có thể bắt đầu làm bài.' };
}
const validId = value => typeof value === 'string' && /^[a-zA-Z0-9-]{1,80}$/.test(value);
export const makeQuestions = (essayCount = 3) => [
  ...Array.from({ length: 10 }, () => ({ id: crypto.randomUUID(), type: 'MC', prompt: '', options: ['', '', '', ''], correct: null, points: .5, solution: '' })),
  ...Array.from({ length: essayCount }, (_, i) => {
    const maximum = essayCount === 4 ? 1.25 : i === 1 ? 2 : 1.5;
    return { id: crypto.randomUUID(), type: 'ESSAY', prompt: '', points: maximum, solution: '', rubric: [{ id: crypto.randomUUID(), label: 'Lập luận và kết quả', points: maximum }] };
  })
];

export function validateAssessment(input, publishing = false) {
  const title = text(input.title, 180, true), instructions = text(input.instructions || '', 6000);
  const durationMinutes = Number(input.durationMinutes);
  if (!Number.isInteger(durationMinutes) || durationMinutes < 75 || durationMinutes > 120) throw fail(422, 'INVALID_DURATION', 'Thời gian làm bài phải từ 75 đến 120 phút.');
  const date = value => {
    if (!value) return null;
    const result = new Date(value);
    if (!Number.isFinite(result.getTime())) throw fail(422, 'INVALID_SCHEDULE', 'Mốc thời gian không hợp lệ.');
    return result;
  };
  const opensAt = date(input.opensAt), closesAt = date(input.closesAt);
  if (opensAt && closesAt && closesAt <= opensAt) throw fail(422, 'INVALID_SCHEDULE', 'Hạn nộp phải sau thời gian mở đề.');
  if (!Array.isArray(input.questions) || ![13, 14].includes(input.questions.length)) throw fail(422, 'INVALID_QUESTIONS', 'Đề cần 10 câu trắc nghiệm và 3 hoặc 4 câu tự luận.');
  const ids = new Set();
  const questions = input.questions.map(question => {
    if (!validId(question.id) || ids.has(question.id) || !['MC', 'ESSAY'].includes(question.type)) throw fail(422, 'INVALID_QUESTIONS', 'Mã câu hỏi hoặc loại câu hỏi không hợp lệ.');
    ids.add(question.id);
    const row = { id: question.id, type: question.type, prompt: text(question.prompt || '', 10000, publishing), points: points(question.points), solution: text(question.solution || '', 12000) };
    if (publishing && row.points <= 0) throw fail(422, 'INVALID_POINTS', 'Mỗi câu cần có điểm lớn hơn 0 trước khi phát hành.');
    if (row.type === 'MC') {
      if (!Array.isArray(question.options) || question.options.length !== 4) throw fail(422, 'INVALID_OPTIONS', 'Mỗi câu trắc nghiệm cần đủ bốn lựa chọn.');
      row.options = question.options.map(option => text(option, 4000, publishing));
      row.correct = question.correct === null || question.correct === '' ? null : question.correct;
      if (row.correct !== null && (!Number.isInteger(row.correct) || row.correct < 0 || row.correct > 3)) throw fail(422, 'INVALID_ANSWER_KEY', 'Đáp án trắc nghiệm không hợp lệ.');
      if (publishing && row.correct === null) throw fail(422, 'MISSING_ANSWER_KEY', 'Chọn đáp án đúng cho đủ 10 câu trắc nghiệm.');
    } else {
      if (!Array.isArray(question.rubric) || !question.rubric.length || question.rubric.length > 12) throw fail(422, 'INVALID_RUBRIC', 'Mỗi câu tự luận cần từ 1 đến 12 tiêu chí chấm.');
      const rubricIds = new Set();
      row.rubric = question.rubric.map(item => {
        if (!validId(item.id) || rubricIds.has(item.id)) throw fail(422, 'INVALID_RUBRIC', 'Mã tiêu chí chấm không hợp lệ.');
        rubricIds.add(item.id);
        return { id: item.id, label: text(item.label || '', 500, publishing), points: points(item.points) };
      });
      if (publishing && Math.round(row.rubric.reduce((sum, item) => sum + item.points, 0) * 100) !== Math.round(row.points * 100)) throw fail(422, 'INVALID_RUBRIC_TOTAL', 'Tổng điểm các tiêu chí phải bằng điểm của câu tự luận.');
    }
    return row;
  });
  const mc = questions.filter(row => row.type === 'MC').length;
  if (mc !== 10) throw fail(422, 'INVALID_QUESTIONS', 'Đề cần đúng 10 câu trắc nghiệm.');
  if (questions.slice(0, 10).some(row => row.type !== 'MC') || questions.slice(10).some(row => row.type !== 'ESSAY')) throw fail(422, 'INVALID_QUESTION_ORDER', 'Đặt 10 câu trắc nghiệm trước phần tự luận để số câu nhất quán.');
  if (publishing && Math.round(questions.reduce((sum, row) => sum + row.points, 0) * 100) !== 1000) throw fail(422, 'INVALID_TOTAL', 'Tổng điểm toàn đề phải bằng 10.');
  return { title, instructions, durationMinutes, opensAt, closesAt, questions };
}

export function sanitizeAnswers(answers, questions) {
  if (!answers || typeof answers !== 'object' || Array.isArray(answers)) throw fail(422, 'INVALID_ANSWERS', 'Câu trả lời không hợp lệ.');
  const result = {};
  for (const [id, answer] of Object.entries(answers)) {
    if (!questions.some(question => question.id === id && question.type === 'MC') || !Number.isInteger(answer) || answer < 0 || answer > 3) throw fail(422, 'INVALID_ANSWERS', 'Câu trả lời trắc nghiệm không hợp lệ.');
    result[id] = answer;
  }
  return result;
}
export const scoreMultipleChoice = (questions, answers = {}) => round(questions.filter(row => row.type === 'MC').reduce((sum, row) => sum + (answers?.[row.id] === row.correct ? row.points : 0), 0));
export const multipleChoiceReview = (questions, answers = {}) => questions.filter(row => row.type === 'MC').map(row => ({ questionId: row.id, selected: answers?.[row.id] ?? null, isCorrect: answers?.[row.id] === row.correct, points: answers?.[row.id] === row.correct ? row.points : 0 }));
export const rubricFor = (question, grading) => Object.hasOwn(grading?.rubrics || {}, question.id) ? grading.rubrics[question.id] : question.rubric;
export function studentQuestions(questions, showRubric = false) {
  return questions.map(({ correct, solution, rubric, ...question }) => ({ ...question, ...(showRubric && rubric ? { rubric } : {}) }));
}

export function validateGrading(grading, attempt) {
  const scores = {}, feedback = {}, rubrics = {};
  if (grading.rubrics != null && (typeof grading.rubrics !== 'object' || Array.isArray(grading.rubrics))) throw fail(422, 'INVALID_GRADING_RUBRIC', 'Tiêu chí chỉnh sửa chưa hợp lệ.');
  for (const [questionId, items] of Object.entries(grading.rubrics || {})) {
    const question = attempt.snapshot.questions.find(row => row.id === questionId && row.type === 'ESSAY');
    if (!question || !Array.isArray(items) || !items.length || items.length > 12) throw fail(422, 'INVALID_GRADING_RUBRIC', 'Mỗi câu tự luận cần từ 1 đến 12 tiêu chí.');
    const ids = new Set();
    rubrics[questionId] = items.map(item => {
      if (!validId(item?.id) || ids.has(item.id)) throw fail(422, 'INVALID_GRADING_RUBRIC', 'Mã tiêu chí thiếu hoặc trùng nhau.');
      ids.add(item.id);
      return { id: item.id, label: text(item.label, 500, true), points: points(item.points) };
    });
    if (Math.round(rubrics[questionId].reduce((sum,item) => sum + item.points,0)*100) !== Math.round(question.points*100)) throw fail(422, 'INVALID_RUBRIC_TOTAL', 'Tổng điểm tiêu chí phải bằng điểm tối đa của câu.');
  }
  for (const question of attempt.snapshot.questions.filter(row => row.type === 'ESSAY')) {
    scores[question.id] = {};
    for (const criterion of rubricFor(question, { rubrics })) {
      const value = grading.scores?.[question.id]?.[criterion.id];
      if (value === null || value === undefined || value === '') { scores[question.id][criterion.id] = null; continue; }
      if (points(value) > criterion.points) throw fail(422, 'INVALID_GRADE', 'Điểm được chấm vượt mức điểm của tiêu chí.');
      scores[question.id][criterion.id] = value;
    }
    feedback[question.id] = text(grading.feedback?.[question.id] || '', 4000);
  }
  if (!Array.isArray(grading.annotations || []) || (grading.annotations || []).length > 300) throw fail(422, 'INVALID_ANNOTATIONS', 'Bài nộp có quá nhiều dấu chữa.');
  const annotations = (grading.annotations || []).map(item => {
    if (!validId(item.id) || !attempt.files.some(file => file.id === item.fileId) || !['pen', 'box', 'note'].includes(item.type) || !Number.isInteger(item.page) || item.page < 1 || item.page > 100) throw fail(422, 'INVALID_ANNOTATIONS', 'Dấu chữa không khớp tệp bài nộp.');
    if (!Array.isArray(item.points) || !item.points.length || item.points.length > 2000 || item.points.some(point => !Array.isArray(point) || point.length !== 2 || point.some(coordinate => !Number.isFinite(coordinate) || coordinate < 0 || coordinate > 1))) throw fail(422, 'INVALID_ANNOTATIONS', 'Vị trí dấu chữa không hợp lệ.');
    if (item.type === 'box' && item.points.length !== 2 || item.type === 'note' && item.points.length !== 1) throw fail(422, 'INVALID_ANNOTATIONS', 'Số điểm đánh dấu không phù hợp công cụ chữa bài.');
    return { id: item.id, fileId: item.fileId, page: item.page, type: item.type, points: item.points, text: text(item.text || '', 1500) };
  });
  return { scores, feedback, rubrics, annotations, note: text(grading.note || '', 4000) };
}
export function gradingSummary(attempt) {
  let essayScore = 0, completed = 0;
  const questions = attempt.snapshot.questions.filter(row => row.type === 'ESSAY');
  for (const question of questions) {
    const rubric = rubricFor(question, attempt.grading);
    if (rubric.every(item => typeof attempt.grading?.scores?.[question.id]?.[item.id] === 'number')) completed++;
    for (const criterion of rubric) essayScore += attempt.grading?.scores?.[question.id]?.[criterion.id] ?? 0;
  }
  return { essayScore: round(essayScore), completed, total: questions.length, complete: completed === questions.length, totalScore: round((attempt.mcScore || 0) + essayScore) };
}
