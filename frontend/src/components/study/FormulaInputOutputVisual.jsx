import { useId } from 'react';
import { inputOutputExample } from '../../../../shared/studyInputOutput.mjs';

function MathLabel({ symbol, subscript, ...props }) {
  return <text className="formula-flow-math" {...props}>{symbol}<tspan baselineShift="sub" fontSize="11">{subscript}</tspan></text>;
}
function NumericPair({ x, supplier, receiver, coefficient, output, marker }) {
  const flow = Number((coefficient*output).toFixed(8));
  return <g transform={`translate(${x},0)`}>
    <text className="formula-flow-label" x="55" y="27" textAnchor="middle">Cung ({supplier})</text>
    <text className="formula-flow-label" x="155" y="27" textAnchor="middle">Nhận ({receiver})</text>
    <text className="formula-flow-math" x="55" y="68" textAnchor="middle">{coefficient}</text>
    <text className="formula-flow-math" x="155" y="68" textAnchor="middle">1</text>
    <path className="formula-flow-scale" d="M55 83Q37 109 55 137" markerEnd={`url(#${marker}-scale)`}/>
    <path className="formula-flow-scale" d="M155 83Q173 109 155 137" markerEnd={`url(#${marker}-scale)`}/>
    <text className="formula-flow-small" x="31" y="113" textAnchor="end">×{output}</text>
    <text className="formula-flow-small" x="181" y="113">×{output}</text>
    <rect className="formula-flow-box formula-flow-box--supply" x="27" y="147" width="56" height="38"/>
    <rect className="formula-flow-box formula-flow-box--receive" x="127" y="147" width="56" height="38"/>
    <text className="formula-flow-math" x="55" y="173" textAnchor="middle">{flow}</text>
    <text className="formula-flow-math" x="155" y="173" textAnchor="middle">{output}</text>
    <path className="formula-flow-forward" d="M120 166H91" markerEnd={`url(#${marker}-forward)`}/>
  </g>;
}
export default function FormulaInputOutputVisual({ topicId, sectionId }) {
  const marker = useId();
  if (topicId!=='chuyen-de-4' || !['io-unit-scaling','io-supply-scaling','io-input-scaling'].includes(sectionId)) return null;
  const general = sectionId==='io-unit-scaling';
  const outgoing = sectionId==='io-supply-scaling';
  const title = general ? 'Tỷ lệ Cung–Nhận: mức đơn vị và mức thực tế' : outgoing ? 'Ngành 2 cung cả ba ngành: mỗi ngành nhận có quy mô riêng' : 'Ba ngành cung đầu vào ngành 3: cùng quy mô ngành nhận';
  const {outputs} = inputOutputExample;
  const rows = general ? [] : outgoing
    ? inputOutputExample.outgoing.coefficients.map((coefficient,index)=>({supplier:2,receiver:index+1,coefficient,output:outputs[index]}))
    : inputOutputExample.incoming.coefficients.map((coefficient,index)=>({supplier:index+1,receiver:3,coefficient,output:outputs[2]}));
  return <figure className="formula-flow-visual">
    <svg viewBox={general ? '0 0 620 250' : '0 0 660 205'} role="img" aria-labelledby={`${marker}-title ${marker}-desc`}>
      <title id={`${marker}-title`}>{title}</title>
      <desc id={`${marker}-desc`}>{general ? 'Cột Cung i có mức đơn vị a i j, cột Nhận j có mức đơn vị 1. Cùng nhân hai cột với X j để được x i j và X j. Mũi tên từ Nhận về Cung là nhân a i j; chiều ngược lại chia a i j khi khác không.' : rows.map(row=>`Ngành ${row.supplier} cung ngành ${row.receiver}: hệ số ${row.coefficient}, sản lượng ngành nhận ${row.output}, giá trị cung ${Number((row.coefficient*row.output).toFixed(8))}.`).join(' ')}</desc>
      <defs>
        <marker id={`${marker}-scale`} viewBox="0 0 6 6" refX="5" refY="3" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M1 1L5 3L1 5" className="formula-flow-scale"/></marker>
        <marker id={`${marker}-forward`} viewBox="0 0 6 6" refX="5" refY="3" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M1 1L5 3L1 5" className="formula-flow-forward"/></marker>
        <marker id={`${marker}-reverse`} viewBox="0 0 6 6" refX="5" refY="3" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M1 1L5 3L1 5" className="formula-flow-reverse"/></marker>
      </defs>
      {general ? <>
        <text className="formula-flow-label" x="200" y="24" textAnchor="middle">Ngành Cung (i)</text>
        <text className="formula-flow-label" x="420" y="24" textAnchor="middle">Ngành Nhận (j)</text>
        <MathLabel symbol="a" subscript="ij" x="200" y="69" textAnchor="middle"/>
        <text className="formula-flow-math" x="420" y="69" textAnchor="middle">1</text>
        <path className="formula-flow-scale" d="M192 84Q175 113 192 140" markerEnd={`url(#${marker}-scale)`}/>
        <path className="formula-flow-scale" d="M428 84Q445 113 428 140" markerEnd={`url(#${marker}-scale)`}/>
        <MathLabel symbol="× X" subscript="j" x="139" y="116" textAnchor="middle"/>
        <MathLabel symbol="× X" subscript="j" x="481" y="116" textAnchor="middle"/>
        <rect className="formula-flow-box formula-flow-box--supply" x="165" y="151" width="70" height="45"/>
        <rect className="formula-flow-box formula-flow-box--receive" x="385" y="151" width="70" height="45"/>
        <MathLabel symbol="x" subscript="ij" x="200" y="180" textAnchor="middle"/>
        <MathLabel symbol="X" subscript="j" x="420" y="180" textAnchor="middle"/>
        <path className="formula-flow-forward" d="M375 165H245" markerEnd={`url(#${marker}-forward)`}/>
        <path className="formula-flow-reverse" d="M245 186H375" markerEnd={`url(#${marker}-reverse)`}/>
        <MathLabel symbol="× a" subscript="ij" x="310" y="148" textAnchor="middle"/>
        <MathLabel symbol="÷ a" subscript="ij" x="310" y="219" textAnchor="middle"/>
      </> : rows.map((row,index)=><NumericPair key={index} x={index*220} {...row} marker={marker}/>)}
    </svg>
    <figcaption>{general ? 'Hai cột cùng tăng Xⱼ lần: nhận bao nhiêu quy mô, cung tăng đúng bấy nhiêu lần.' : outgoing ? 'Giữ ngành cung 2; cột Nhận lần lượt là 210, 180, 200.' : 'Giữ ngành nhận 3; cả ba cột Nhận đều là 200.'}</figcaption>
  </figure>;
}
