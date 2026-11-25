import test from 'node:test';
import assert from 'node:assert/strict';
import { greet, sum } from '../src/greeting.js';

test('greet 带名字时返回问候', () => {
  assert.equal(greet('鹤望蘭'), '你好，鹤望蘭！');
});

test('greet 空值/空白时降级为通用问候', () => {
  assert.equal(greet(), '你好！');
  assert.equal(greet('   '), '你好！');
});

test('greet 去除首尾空格', () => {
  assert.equal(greet('  小明  '), '你好，小明！');
});

test('sum 正确求和', () => {
  assert.equal(sum([1, 2, 3]), 6);
  assert.equal(sum([]), 0);
});

test('sum 忽略非数字项', () => {
  assert.equal(sum([1, 'x', null, 2, NaN, Infinity]), 3);
});

test('sum 对非数组抛错', () => {
  assert.throws(() => sum('123'), TypeError);
});
