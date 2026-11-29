import test from 'node:test';
import assert from 'node:assert/strict';
import { splitMarkdownTableRow } from '../src/utils/markdownTable.js';

test('Markdown tables retain absolute values and determinants inside math cells', () => {
  assert.deepEqual(splitMarkdownTableRow(String.raw`| $1/x$ | $\ln|x|+C$ | $x\ne0$ |`), [String.raw` $1/x$ `, String.raw` $\ln|x|+C$ `, String.raw` $x\ne0$ `]);
  assert.deepEqual(splitMarkdownTableRow(String.raw`| $|A|$ | $\|v\|$ |`), [' $|A|$ ', String.raw` $\|v\|$ `]);
});
test('Escaped pipes and inline code do not create extra cells', () => {
  assert.deepEqual(splitMarkdownTableRow('| a\\|b | `x|y` | tail |'), [' a|b ', ' `x|y` ', ' tail ']);
  assert.deepEqual(splitMarkdownTableRow('| one | two |'), [' one ', ' two ']);
  assert.deepEqual(splitMarkdownTableRow('one | two'), ['one ', ' two']);
});
