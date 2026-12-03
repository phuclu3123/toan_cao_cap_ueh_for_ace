import { fail, validateAssessment } from './policy.js';

export const EXAM_IMPORT_SCHEMA = 'm4a.classroom-exam.v1';
export function makeImportTemplate() {
  return {
    schema: EXAM_IMPORT_SCHEMA, title: 'Tên đề thi', durationMinutes: 120,
    instructions: 'Làm trắc nghiệm trên web. Tự luận nộp ảnh hoặc PDF theo từng câu.',
    formatNotes: ['Giữ đủ 10 MC trước, 3 hoặc 4 ESSAY sau. Tổng 10 điểm, mặc định 5 + 5.', 'Dùng $...$ hoặc $$...$$ cho LaTeX. Trong JSON, mỗi dấu gạch chéo ngược viết hai lần: \\dfrac{1}{2}.', 'answer nhận A, B, C, D hoặc null nếu chưa xác định. Không đoán đáp án hoặc chữ không đọc được.', 'solution là lời giải riêng cho giáo viên. rubric là tiêu chí chấm có điểm cộng đúng điểm câu.'],
    questions: [
      ...Array.from({ length: 10 }, () => ({ type: 'MC', prompt: '', options: ['', '', '', ''], answer: null, points: .5, solution: '' })),
      ...Array.from({ length: 4 }, () => ({ type: 'ESSAY', prompt: '', points: 1.25, solution: '', rubric: [{ label: '', points: 1.25 }] }))
    ]
  };
}
export const importAiInstructions = `Hãy chuyển đề trong ảnh/PDF tôi gửi sang JSON theo mẫu m4a.classroom-exam.v1 đính kèm.
Trả về duy nhất JSON hợp lệ, không lời dẫn. Giữ 10 câu MC trước và 3 hoặc 4 câu ESSAY sau; nếu ảnh không đủ cấu trúc này, báo tôi để bổ sung, không tự bịa câu.
Dịch tiếng Việt đúng nghĩa; giữ nguyên giả thiết, số liệu, đơn vị và thứ tự lựa chọn. Dùng LaTeX trong $...$ hoặc $$...$$; ưu tiên \\dfrac, tách hàng ma trận bằng \\\\ trong mã JSON. Mọi dấu gạch chéo ngược của LaTeX cần escape theo JSON.
MC có options là mảng bốn chuỗi theo A B C D, answer là A/B/C/D hoặc null. Không điền answer khi chưa có nguồn hoặc chưa chứng minh được. Chỗ ảnh mờ ghi [CẦN KIỂM TRA ẢNH], không đoán.
Mặc định 120 phút; trắc nghiệm 10 x 0.5 = 5 điểm; tự luận tổng 5. rubric của mỗi câu có label và points, tổng đúng points của câu. Điểm tối đa hai chữ số thập phân.
Chỉ dùng lời giải/rubric có căn cứ tôi cung cấp; nếu phải tự đề xuất, ghi rõ trong solution là đề xuất cần giáo viên duyệt. Chấp nhận cách giải đúng tương đương. Nếu thiếu hướng dẫn chấm, để trống solution và label để hệ thống cảnh báo.
Không đưa tên, email học viên hoặc thông tin tài khoản vào file. Không thêm JavaScript, HTML, đường dẫn ảnh, quyền truy cập hoặc trạng thái phát hành. File chỉ chứa nội dung đề; giáo viên kiểm tra và phát hành sau.`;

export function parseExamImport(raw) {
  if (typeof raw !== 'string' || Buffer.byteLength(raw, 'utf8') > 1024 * 1024) throw fail(422, 'INVALID_IMPORT_SIZE', 'Nội dung nhập phải là văn bản JSON, tối đa 1 MB.');
  const source = raw.replace(/^\uFEFF/, '').trim().replace(/^```(?:json)?\s*\n([\s\S]*?)\n```$/i, '$1');
  let file;
  try { file = JSON.parse(source); }
  catch { throw fail(422, 'INVALID_IMPORT_JSON', 'JSON chưa hợp lệ. Kiểm tra dấu phẩy, dấu ngoặc kép và viết hai dấu \\ cho mỗi dấu gạch chéo ngược trong LaTeX. Hãy gửi lỗi này cùng file cho AI sửa theo mẫu.'); }
  if (!file || typeof file !== 'object' || Array.isArray(file) || file.schema !== EXAM_IMPORT_SCHEMA) throw fail(422, 'INVALID_IMPORT_SCHEMA', `File cần có schema: "${EXAM_IMPORT_SCHEMA}". Tải mẫu JSON để dùng đúng định dạng.`);
  if (!Array.isArray(file.questions) || ![13,14].includes(file.questions.length)) throw fail(422, 'INVALID_QUESTIONS', 'Nhập đủ 10 trắc nghiệm và 3 hoặc 4 tự luận trong mảng questions.');
  const fraction = value => {
    if (typeof value !== 'string') return value;
    if (/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/.test(value)) throw fail(422, 'INVALID_LATEX_ESCAPE', 'Có ký tự điều khiển trong công thức. Yêu cầu AI escape dấu gạch chéo ngược theo chuẩn JSON, ví dụ \\\\dfrac{1}{2}.');
    return value.replace(/\\frac\b/g, '\\dfrac');
  };
  const questions = file.questions.map((question, index) => {
    if (!question || typeof question !== 'object' || Array.isArray(question)) throw fail(422, 'INVALID_IMPORT_QUESTION', `Câu ${index + 1} chưa phải một đối tượng JSON.`);
    const row = { id: `import-question-${index + 1}`, type: question.type, prompt: fraction(question.prompt ?? ''), points: question.points, solution: fraction(question.solution ?? '') };
    if (question.type === 'MC') {
      if (question.answer != null && !['A','B','C','D'].includes(question.answer)) throw fail(422, 'INVALID_ANSWER_KEY', `Câu ${index + 1}: answer phải là A, B, C, D hoặc null.`);
      row.options = Array.isArray(question.options) ? question.options.map(fraction) : question.options;
      row.correct = question.answer == null ? null : 'ABCD'.indexOf(question.answer);
    } else if (question.type === 'ESSAY') row.rubric = Array.isArray(question.rubric) ? question.rubric.map((item, i) => ({ id: `import-criterion-${index + 1}-${i + 1}`, label: fraction(item?.label ?? ''), points: item?.points })) : question.rubric;
    return row;
  });
  // A strict allowlist: imported IDs, role, status, dates and grading are ignored.
  const assessment = validateAssessment({ title: file.title, instructions: file.instructions ?? '', durationMinutes: file.durationMinutes, questions });
  const issues = [];
  for (const [i, question] of assessment.questions.entries()) {
    if (!question.prompt) issues.push(`Câu ${i + 1}: chưa có nội dung.`);
    if (JSON.stringify(question).includes('[CẦN KIỂM TRA ẢNH]')) issues.push(`Câu ${i + 1}: có chỗ ảnh chưa đọc rõ, cần đối chiếu.`);
    if (question.type === 'MC' && (question.correct === null || question.options.some(option => !option))) issues.push(`Câu ${i + 1}: thiếu đáp án đúng hoặc lựa chọn.`);
    if (!question.solution) issues.push(`Câu ${i + 1}: chưa có lời giải/hướng dẫn chấm.`);
    if (question.type === 'ESSAY' && (question.rubric.some(item => !item.label) || Math.round(question.rubric.reduce((sum,item) => sum + item.points,0)*100) !== Math.round(question.points*100))) issues.push(`Câu ${i + 1}: tiêu chí còn trống hoặc tổng điểm tiêu chí chưa khớp.`);
  }
  let readyToPublish = true;
  try { validateAssessment(assessment, true); } catch (error) { readyToPublish = false; if (!issues.includes(error.message)) issues.push(error.message); }
  const sum = type => Math.round(assessment.questions.filter(q=>q.type===type).reduce((n,q)=>n+q.points,0)*100)/100;
  if (sum('MC') !== 5 || sum('ESSAY') !== 5) issues.push('Phân bổ điểm khác mẫu 5đ trắc nghiệm + 5đ tự luận. Kiểm tra trước khi áp dụng.');
  if (issues.length) readyToPublish = false;
  return { assessment, readyToPublish, issues, summary: { mcCount: 10, essayCount: questions.length - 10, mcPoints: sum('MC'), essayPoints: sum('ESSAY'), durationMinutes: assessment.durationMinutes } };
}
