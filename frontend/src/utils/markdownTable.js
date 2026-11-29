// Pipes inside formulas or inline code belong to the cell. Splitting every
// pipe breaks common formulas such as ln|x| and determinants in study tables.
export function splitMarkdownTableRow(row) {
  const source = row.trim(), cells = [];
  let cell = '', math = 0, code = false;
  for (let index = 0; index < source.length; index++) {
    const char = source[index], next = source[index + 1];
    if (char === '\\' && next !== undefined) {
      cell += next === '|' && !math && !code ? '|' : char + next;
      index++;
    } else if (char === '`' && !math) {
      code = !code;
      cell += char;
    } else if (char === '$' && !code) {
      const length = next === '$' ? 2 : 1;
      math = math === length ? 0 : math || length;
      cell += '$'.repeat(length);
      index += length - 1;
    } else if (char === '|' && !math && !code) {
      cells.push(cell);
      cell = '';
    } else cell += char;
  }
  cells.push(cell);
  if (cells[0] === '' && source.startsWith('|')) cells.shift();
  if (cells.at(-1) === '' && source.endsWith('|')) cells.pop();
  return cells;
}
