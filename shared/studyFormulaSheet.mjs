// A compact reference from the published definitions. Keep the wording around
// each formula: it identifies quantities, alternatives and applicable cases.
// Full explanations, worked examples and quiz answers stay in the study reader.
import { derivativeTable, matrixPowers, matrixPowerPatterns, matrixProductProperties, determinantProperties, systemCompatibility, systemEconomicFeasibility, rankReference, calculusReference, limitTransformations, continuityReference, oneVariableGlobal, formulaOverrides, bernoulliReference, secondOrderReference } from './studyFormulaEditorial.mjs';
import { matrixFamilies, casioSystems, casioSystemExample, integralFamilies, integrationSubstitution, practiceOverrides } from './studyFormulaPractice.mjs';
import { inputOutputScaling, inputOutputOutgoing, inputOutputIncoming } from './studyInputOutput.mjs';
import { solowSections } from './studySolow.mjs';
import { applyModelSheet } from './studyModelSheets.mjs';
// Keep second differentials; the excluded material is second-order ODEs.
const excludedFormulaSections = new Set(secondOrderReference.map(section => `chuyen-de-10/${section.id}`));
export function extractStudyFormulas(value) {
  const result = [], seen = new Set();
  const pattern = /\$\$([\s\S]+?)\$\$|\\\[([\s\S]+?)\\\]|\$([^$\n]+?)\$|\\\(([\s\S]+?)\\\)/g;
  for (const match of String(value || '').matchAll(pattern)) {
    const latex = (match[1] ?? match[2] ?? match[3] ?? match[4]).trim();
    const display = match[1] !== undefined || match[2] !== undefined;
    // Keep relations and actual expressions, not isolated variable mentions.
    if (!display && !/[=<>≤≥≈∈^_]|\\(?:frac|int|sum|lim|det|operatorname|begin|nabla|partial|sqrt|implies|iff|ne|le|ge|to|cdot|times|Delta|mathbb)/.test(latex)) continue;
    const key = latex.replace(/\s+/g, '');
    if (!latex || seen.has(key)) continue;
    seen.add(key); result.push(latex);
  }
  return result;
}
export function studyFormulaSheet(content) {
  let sections = (content.lesson?.sections || []).filter(section => !excludedFormulaSections.has(`${content.id}/${section.id}`));
  const addAfter = (reference, anchor) => {
    if (sections.some(section => section.id === reference.id)) return;
    const index = sections.findIndex(section => section.id === anchor);
    sections.splice(index < 0 ? sections.length : index + 1, 0, reference);
  };
  if (content.id === 'chuyen-de-1') addAfter(matrixFamilies, 'matrix-shape');
  if (content.id === 'chuyen-de-3') {
    addAfter(casioSystems, 'exam-methods');
    addAfter(casioSystemExample, casioSystems.id);
  }
  if (content.id === 'chuyen-de-4') {
    addAfter(inputOutputScaling, 'section-1');
    addAfter(inputOutputOutgoing, 'io-flows');
    addAfter(inputOutputIncoming, inputOutputOutgoing.id);
  }
  if (content.id === 'chuyen-de-1' && !sections.some(section => section.id === matrixPowers.id)) {
    const index = sections.findIndex(section => section.id === 'matrix-transpose');
    sections.splice(index < 0 ? sections.length : index + 1, 0, matrixPowers);
  }
  if (content.id === 'chuyen-de-1') {
    if (!sections.some(section => section.id === matrixProductProperties.id)) {
      const index = sections.findIndex(section => section.id === 'matrix-product');
      sections.splice(index < 0 ? sections.length : index + 1, 0, matrixProductProperties);
    }
    const index = sections.findIndex(section => section.id === matrixPowers.id);
    if (!sections.some(section => section.id === matrixPowerPatterns.id)) sections.splice(index < 0 ? sections.length : index + 1, 0, matrixPowerPatterns);
    if (!sections.some(section => section.id === determinantProperties.id)) sections.push(determinantProperties);
  }
  if (content.id === 'chuyen-de-2') {
    const additions = rankReference.filter(reference => !sections.some(section => section.id === reference.id));
    const index = sections.findIndex(section => section.id === 'rank-parameter');
    sections.splice(index < 0 ? sections.length : index, 0, ...additions);
  }
  if (content.id === 'chuyen-de-3' && !sections.some(section => section.id === systemCompatibility.id)) {
    const index = sections.findIndex(section => section.id === 'section-3');
    sections.splice(index < 0 ? sections.length : index + 1, 0, systemCompatibility);
  }
  if (content.id === 'chuyen-de-3' && !sections.some(section => section.id === systemEconomicFeasibility.id)) sections.push(systemEconomicFeasibility);
  if (content.id === 'chuyen-de-5') {
    if (!sections.some(section => section.id === continuityReference.id)) {
      const index = sections.findIndex(section => section.id === 'continuity-piecewise');
      sections.splice(index < 0 ? sections.length : index + 1, 0, continuityReference);
    }
    for (const reference of calculusReference) {
      if (sections.some(section => section.id === reference.id)) continue;
      const anchor = reference.id === 'limits-infinity' ? 'special-limits' : 'higher-derivatives';
      const index = sections.findIndex(section => section.id === anchor);
      sections.splice(index < 0 ? sections.length : index + 1, 0, reference);
    }
    if (!sections.some(section => section.id === limitTransformations.id)) {
      const index = sections.findIndex(section => section.id === 'limits-infinity');
      sections.splice(index < 0 ? sections.length : index + 1, 0, limitTransformations);
    }
  }
  if (content.id === 'chuyen-de-8' && !sections.some(section => section.id === oneVariableGlobal.id)) {
    const index = sections.findIndex(section => section.id === 'higher-order-extrema');
    sections.splice(index < 0 ? sections.length : index + 1, 0, oneVariableGlobal);
  }
  if (content.id === 'chuyen-de-10') {
    for (const reference of solowSections) {
      const current = sections.findIndex(section => section.id === reference.id);
      if (current >= 0) sections[current] = { ...sections[current], ...reference };
      else addAfter(reference, reference.id === 'solow-technology' ? 'solow-initial-value' : 'solow-technology');
    }
    addAfter(integralFamilies, 'section-1');
    addAfter(integrationSubstitution, 'section-1');
    const first = ['integration-function-families', 'section-1', 'integration-substitution', 'ode-parts', 'rational-integration'];
    sections = [...first.flatMap(id => sections.filter(section => section.id === id)), ...sections.filter(section => !first.includes(section.id))];
    if (!sections.some(section => section.id === bernoulliReference.id)) {
      const index = sections.findIndex(section => section.id === 'section-3');
      sections.splice(index < 0 ? sections.length : index + 1, 0, bernoulliReference);
    }
  }
  return { id: content.id, order: content.order, title: content.id === 'chuyen-de-10' ? 'Tích phân & Phương trình vi phân' : content.shortTitle || content.title, category: content.category,
    sections: sections.map(sourceSection => {
      const key = `${content.id}/${sourceSection.id}`;
      const section = applyModelSheet({ ...sourceSection, ...formulaOverrides[key], ...practiceOverrides[key] },content.id);
      let definition = String(section.definition || '').trim();
      if (content.id === 'chuyen-de-5' && section.id === 'derivative-formulas') definition = derivativeTable;
      // This closed-form allocation is specific to positive Cobb–Douglas
      // utility. The full lesson states the model in its explanation; the
      // standalone reference must state it beside the formula as well.
      if (content.id === 'chuyen-de-9' && section.id === 'utility-budget' && definition && !/U\(x,y\)/.test(definition)) {
        definition = 'Với lợi ích Cobb–Douglas $U(x,y)=Ax^ay^b$, $A,a,b>0$:\n' + definition;
      }
      return {
        id: section.id,
        title: section.title,
        description: section.model?.description || String(section.recognition || '').trim().split(/\n\s*\n|\n(?=\s*(?:#{1,6}\s|\|))/)[0].trim(),
        definition,
        ...(section.model?{model:section.model}:{}),
        formulas: extractStudyFormulas(definition),
        conditions: String(section.conditions || '').trim(),
      };
    }).filter(section => section.definition),
  };
}
