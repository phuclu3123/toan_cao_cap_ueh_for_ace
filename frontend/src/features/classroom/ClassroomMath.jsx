import MathRenderer from '../../components/MathRenderer';

// Display-size fractions also improve old saved exams and immutable attempts.
// This changes presentation only, never answer keys, marks or saved snapshots.
export default function ClassroomMath({ text, ...props }) {
  return <MathRenderer {...props} text={typeof text === 'string' ? text.replace(/\\frac\b/g, '\\dfrac') : text}/>;
}
