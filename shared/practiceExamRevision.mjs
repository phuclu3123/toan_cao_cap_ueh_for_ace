// Small deterministic revision tag shared by browser and API. Not an auth token.
export function practiceExamRevision(exam) {
  let hash=2166136261;
  for(const char of JSON.stringify(exam)) {hash^=char.charCodeAt(0);hash=Math.imul(hash,16777619);}
  return (hash>>>0).toString(16);
}
