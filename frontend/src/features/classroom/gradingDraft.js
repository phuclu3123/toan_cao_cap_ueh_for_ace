export function gradingWithDefaults(attempt, value = attempt.grading) {
  const grading = structuredClone(value || {scores:{},feedback:{},annotations:[],note:''});
  grading.scores ||= {};
  for(const question of attempt.snapshot.questions.filter(row=>row.type==='ESSAY')) {
    const rubric=grading.rubrics?.[question.id] || question.rubric;
    grading.scores[question.id] ||= {};
    for(const criterion of rubric) {
      const score=grading.scores[question.id][criterion.id];
      if(score===null||score===undefined||score==='')grading.scores[question.id][criterion.id]=0;
    }
  }
  return grading;
}
