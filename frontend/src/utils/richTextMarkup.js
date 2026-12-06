// Mathematical inequalities and code can contain strings that look like tags,
// e.g. $-1<b<0$ followed much later by a > sign. They are not rich HTML.
const richTag = /<\/?(?:a|abbr|article|b|blockquote|br|code|dd|del|div|dl|dt|em|figcaption|figure|h[1-6]|hr|i|img|li|main|ol|p|pre|s|section|small|span|strong|sub|sup|svg|table|tbody|td|th|thead|tr|u|ul)(?:\s[^<>]*|\s*\/?)>/i;

export function hasRichTextMarkup(text) {
  if (typeof text !== 'string') return false;
  const prose = text.replace(/```[\s\S]*?```|`[^`\n]*`|\$\$[\s\S]*?\$\$|\$[^$\n\r]+?\$/g, '');
  return richTag.test(prose);
}
