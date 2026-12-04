import { useId } from 'react';

// Native SVG stays sharp at any zoom. Highlights indicate the exact row,
// column or entry involved; all formulas remain selectable KaTeX below it.
function Matrix({ x, y, rows, cols, letter = 'a', row, col, cell, values }) {
  const w = cols * 43, h = rows * 35;
  return <g transform={`translate(${x} ${y})`}>
    {row != null && <rect className="formula-svg-highlight" x="8" y={row * 35 + 3} width={w - 16} height="29"/>}
    {col != null && <rect className="formula-svg-highlight" x={col * 43 + 7} y="3" width="29" height={h - 6}/>}
    {cell && <rect className="formula-svg-highlight" x={cell[1] * 43 + 7} y={cell[0] * 35 + 3} width="29" height="29"/>}
    <path className="formula-svg-bracket" d={`M7 0H0V${h}H7 M${w - 7} 0H${w}V${h}H${w - 7}`}/>
    {Array.from({ length: rows }, (_, i) => Array.from({ length: cols }, (_, j) => <text className={`formula-svg-entry${values?.[i]?.[j] === 0 ? ' formula-svg-zero' : ''}`} key={`${i}-${j}`} x={j * 43 + 21.5} y={i * 35 + 22} textAnchor="middle">{values ? values[i][j] : <>{letter}<tspan baselineShift="sub" fontSize="9">{i + 1}{j + 1}</tspan></>}</text>))}
  </g>;
}

export default function FormulaMatrixVisual({ topicId, sectionId }) {
  const id = useId();
  if (topicId !== 'chuyen-de-1' || !['matrix-shape', 'matrix-product', 'matrix-transpose', 'matrix-families'].includes(sectionId)) return null;
  if (sectionId === 'matrix-families') return <figure className="formula-matrix-visual formula-matrix-visual--families">
    <svg viewBox="0 0 460 325" role="img" aria-labelledby={`${id}-title ${id}-desc`}>
      <title id={`${id}-title`}>Tam giác trên, tam giác dưới, đường chéo và bậc thang</title>
      <desc id={`${id}-desc`}>Ba ma trận vuông minh họa vị trí phần tử bằng không. Ma trận bậc thang chữ nhật có hai trụ ở cột một và cột ba, dòng không nằm cuối.</desc>
      <text className="formula-svg-label" x="90" y="20" textAnchor="middle">Tam giác trên</text>
      <Matrix x={25} y={36} rows={3} cols={3} values={[[1,2,3],[0,4,5],[0,0,6]]}/>
      <text className="formula-svg-label" x="340" y="20" textAnchor="middle">Tam giác dưới</text>
      <Matrix x={275} y={36} rows={3} cols={3} values={[[1,0,0],[2,3,0],[4,5,6]]}/>
      <text className="formula-svg-label" x="90" y="182" textAnchor="middle">Đường chéo</text>
      <Matrix x={25} y={198} rows={3} cols={3} values={[[2,0,0],[0,3,0],[0,0,4]]}/>
      <text className="formula-svg-label" x="340" y="182" textAnchor="middle">Bậc thang · hạng 2</text>
      <Matrix x={254} y={198} rows={3} cols={4} values={[[1,2,0,3],[0,0,2,1],[0,0,0,0]]}/>
    </svg>
    <figcaption>Ô bằng 0 làm rõ hình dạng; trụ của dạng bậc thang dịch sang phải qua từng dòng khác 0.</figcaption>
  </figure>;
  const product = sectionId === 'matrix-product', transpose = sectionId === 'matrix-transpose';
  const title = product ? 'Dòng của A nhân với cột của B tạo một phần tử của AB' : transpose ? 'Chuyển vị: dòng thứ nhất thành cột thứ nhất' : 'Địa chỉ phần tử: dòng trước, cột sau';
  return <figure className="formula-matrix-visual">
    <svg viewBox={product ? '0 0 530 150' : transpose ? '0 0 440 165' : '0 0 330 165'} role="img" aria-labelledby={`${id}-title ${id}-desc`}>
      <title id={`${id}-title`}>{title}</title>
      <desc id={`${id}-desc`}>{product ? 'A có hai dòng, ba cột. B có ba dòng, hai cột. Dòng một của A kết hợp cột hai của B tạo phần tử ở dòng một, cột hai của tích hai ma trận.' : transpose ? 'Ma trận hai dòng ba cột có dòng đầu 1, 2, 3. Chuyển vị có ba dòng hai cột và cột đầu là 1, 2, 3.' : 'Trong ma trận ba dòng ba cột, phần tử a hai ba nằm tại giao của dòng hai và cột ba.'}</desc>
      {product ? <>
        <text className="formula-svg-label" x="85" y="18" textAnchor="middle">A · 2 × 3</text><Matrix x={20} y={46} rows={2} cols={3} row={0}/>
        <text className="formula-svg-operator" x="174" y="87">×</text>
        <text className="formula-svg-label" x="246" y="18" textAnchor="middle">B · 3 × 2</text><Matrix x={203} y={28} rows={3} cols={2} letter="b" col={1}/>
        <text className="formula-svg-operator" x="316" y="87">=</text>
        <text className="formula-svg-label" x="407" y="18" textAnchor="middle">AB · 2 × 2</text><Matrix x={364} y={46} rows={2} cols={2} letter="c" cell={[0, 1]}/>
      </> : transpose ? <>
        <text className="formula-svg-label" x="90" y="20" textAnchor="middle">A · 2 × 3</text><Matrix x={25} y={56} rows={2} cols={3} row={0} values={[[1,2,3],[4,5,6]]}/>
        <path className="formula-svg-bracket" d="M195 90H242M235 84L242 90L235 96"/><text className="formula-svg-label" x="217" y="69" textAnchor="middle">T</text>
        <text className="formula-svg-label" x="327" y="20" textAnchor="middle">Aᵀ · 3 × 2</text><Matrix x={284} y={38} rows={3} cols={2} col={0} values={[[1,4],[2,5],[3,6]]}/>
      </> : <>
        <Matrix x={98} y={42} rows={3} cols={3} row={1} col={2}/>
        <text className="formula-svg-label" x="205" y="20" textAnchor="middle">Cột 3</text><path className="formula-svg-guide" d="M205 25V38"/>
        <text className="formula-svg-label" x="28" y="99">Dòng 2</text><path className="formula-svg-guide" d="M73 94H91"/>
      </>}
    </svg>
    <figcaption>{title}</figcaption>
  </figure>;
}
