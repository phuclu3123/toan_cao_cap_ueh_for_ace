export default function AdmissionNotice({ admission, teacher = false }) {
  if (!teacher || !admission || admission.available) return null;
  return <p className="cr-admission-hint">{admission.teacherHint}</p>;
}
