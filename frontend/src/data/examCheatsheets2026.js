import { differentialEquationSheets } from './studyCheatsheets/differentialEquations.js';
import { optimizationSheets } from './studyCheatsheets/optimization.js';
import { calculusSheets } from './studyCheatsheets/calculus.js';
import { algebraSheets } from './studyCheatsheets/algebra.js';
import { cheatsheetLabels } from './studyCheatsheets/labels.js';

export const examCheatsheets = {
  ...differentialEquationSheets, ...optimizationSheets, ...calculusSheets, ...algebraSheets,
};

const R = String.raw;
// Study order follows the lookup task. IDs (and therefore personal progress)
// stay unchanged even when neighboring topics are brought together.
const readingOrder = {
  6: ['section-1','section-2','section-3','implicit-elasticity','economic-marginals','economic-average','demand-revenue','consumption-saving','marginal-product-revenue'],
  7: ['multivariable-domain','section-1','second-partials','section-2','second-total-differential','partial-elasticity','section-3','cross-demand','input-compensation'],
  8: ['one-variable-extrema','higher-order-extrema','section-1','section-2','degenerate-extrema','section-3','convex-global','monopoly-tax','two-market-profit'],
  10: ['ode-model','section-2','section-3','section-4','bounded-growth','logistic','exchange-adjustment','ppp-intervention','section-5','solow-initial-value','linear-fund','section-1','ode-parts','rational-integration'],
};
const modelComparison = R`### Chọn đúng mô hình
| Dữ kiện nhận dạng | Phương trình | Mục cần tra |
|---|---|---|
| Tốc độ tỷ lệ quy mô hiện có | $N'=rN$ | Tăng trưởng mũ (Malthus) |
| Tốc độ tỷ lệ khoảng cách tới mục tiêu | $N'=a(M-N)$ | Tăng trưởng giới hạn |
| Có cả quy mô và phần sức chứa còn lại | $N'=rN(1-N/M)$ | Logistic |
| Điều chỉnh log tỷ giá theo sai lệch PPP | $s'=-\gamma(s-s^e)+U$ | PPP, có/không can thiệp |
| Vốn bình quân, tiết kiệm và khấu hao | $k'=sf(k)-(n+\delta)k$ | Solow |
| Số dư quỹ sinh lãi, có dòng gửi/rút | $F'=rF+a(t)$ | Quỹ tuyến tính |

Không chọn mô hình chỉ theo tên “tăng trưởng”: đọc đại lượng mà **tốc độ** tỷ lệ với.
`;

export function applyExamCheatsheets2026(topic) {
  const sheets = examCheatsheets[topic.order];
  if (!sheets) throw new Error(`Missing exam sheet chapter: ${topic.id}`);
  const ordered = readingOrder[topic.order]
    ? readingOrder[topic.order].map(id => topic.lesson.sections.find(section => section.id === id))
    : topic.lesson.sections;
  if (ordered.some(section => !section) || ordered.length !== topic.lesson.sections.length || new Set(ordered.map(s=>s.id)).size !== ordered.length) throw new Error(`Invalid reading order: ${topic.id}`);
  const sections = ordered.map(section => {
    const sheet = sheets[section.id];
    if (!sheet || sheet.length !== 4 || sheet.some(part => !part.trim())) {
      throw new Error(`Incomplete exam sheet: ${topic.id}/${section.id}`);
    }
    const [recognize, formula, procedure, check] = sheet;
    return {
      ...section,
      ...cheatsheetLabels[topic.order]?.[section.id],
      recognition: `${recognize.trim()}${topic.order === 10 && section.id === 'ode-model' ? '\n\n' + modelComparison : ''}`,
      definition: formula.trim(),
      content: `### Cách xử lý\n${procedure.trim()}\n\n### Kiểm tra trước khi kết luận\n${check.trim()}`,
      // Keep the reviewed conceptual derivations, but out of the scanning path.
      explanation: `${section.definition.trim()}\n\n${section.content.trim()}`,
    };
  });
  if (sections.length !== Object.keys(sheets).length) throw new Error(`Exam sheet ID mismatch: ${topic.id}`);
  return { ...topic, lesson: { ...topic.lesson, sections } };
}
