import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

// Exercise the self-contained arithmetic parser without starting the desktop DOM.
const source = fs.readFileSync(new URL('./app.js', import.meta.url), 'utf8');
const start = source.indexOf('function evaluateMath(');
const end = source.indexOf('\nfunction calcInput(', start);
assert.ok(start >= 0 && end > start, 'Arithmetic parser must be present');
const evaluate = vm.runInNewContext('(' + source.slice(start, end) + ')');

for (const [expression, expected] of [
  ['2+3*4', '14'],
  ['(2+3)*4', '20'],
  ['-5*-2', '10'],
  ['200*10%', '20'],
  ['.5+.25', '0.75'],
  ['10/4', '2.5'],
  ['1--2', '3'],
]) {
  test('evaluates ' + expression, () => assert.equal(evaluate(expression), expected));
}

for (const expression of ['1/0', '1+', '(2+3', '2abc', '1;alert(1)', '2**3']) {
  test('rejects ' + expression, () => assert.throws(() => evaluate(expression)));
}
