export function textbookCards(topicId, sections) {
  return sections.flatMap(section => [
    ...(section.recalls || []).slice(1).map((recall, i) => ({ id: `${topicId}-${section.id}-recall-extra-${i + 1}`, sectionId: section.id, type: 'concept', ...recall, conditions: section.conditions })),
    { id: `${topicId}-${section.id}-recall`, sectionId: section.id, type: section.definition.includes('$$') ? 'formula' : 'concept', ...section.recall, conditions: section.conditions },
    { id: `${topicId}-${section.id}-error`, sectionId: section.id, type: 'trap', front: `Phân tích lập luận sau: ${section.trap.wrong}`, back: `${section.trap.right}\n\n${section.trap.explanation}`, keyTakeaway: section.recall.back },
    { id: `${topicId}-${section.id}-application`, sectionId: section.id, type: 'quick-calc', front: `Nêu điều kiện và quy tắc cốt lõi của mục: ${section.title}.`, back: `${section.conditions}\n\n${section.definition}`, conditions: section.conditions },
  ]);
}
