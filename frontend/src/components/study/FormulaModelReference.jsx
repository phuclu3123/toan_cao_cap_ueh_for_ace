import MathRenderer from '../MathRenderer';

export default function FormulaModelReference({ model }) {
  return <div className="formula-model-reference">
    <section className="formula-model-notation" aria-label="Ký hiệu trong mô hình">
      <h4>Ký hiệu trong mô hình</h4>
      <dl>{model.notation.map(([symbol,meaning])=><div key={symbol}>
        <dt><MathRenderer text={`$${symbol}$`} emoticons={false}/></dt>
        <dd><MathRenderer text={meaning} emoticons={false}/></dd>
      </div>)}</dl>
    </section>
    <ol className="formula-model-steps">{model.steps.map((step,index)=><li key={step.title}>
      <div className="formula-model-step-heading"><span aria-hidden="true">{String(index+1).padStart(2,'0')}</span><h4>{step.title}</h4></div>
      <div className={`formula-model-step-content${step.result?' is-result':''}`}>
        {step.formulas.map(formula=><MathRenderer key={formula} text={`$$${formula}$$`} className="formula-model-equation" emoticons={false}/>)}
        {step.note&&<MathRenderer text={step.note} className="formula-model-note" emoticons={false}/>}
      </div>
    </li>)}</ol>
  </div>;
}
