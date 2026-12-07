const test = require('node:test');
const assert = require('node:assert');
const { tasks, countDone } = require('../src/tasks');
test('đếm số việc đã xong (done === true)', () => {
  assert.strictEqual(countDone(tasks), 1);
  assert.strictEqual(countDone([]), 0);
  const sample = [
    { id: 'A', done: true },
    { id: 'B', done: false },
    { id: 'C', done: true },
  ];
  assert.strictEqual(countDone(sample), 2);
});
