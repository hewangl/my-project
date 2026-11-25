/**
 * 示例模块：用于演示 CI 能真正跑测试。
 */

/**
 * 生成问候语。
 * @param {string} [name] 名字
 * @returns {string}
 */
export function greet(name) {
  const who = String(name ?? '').trim();
  return who ? `你好，${who}！` : '你好！';
}

/**
 * 求和，忽略非数字项。
 * @param {number[]} numbers
 * @returns {number}
 */
export function sum(numbers) {
  if (!Array.isArray(numbers)) {
    throw new TypeError('sum() 需要数组');
  }
  return numbers.filter((n) => typeof n === 'number' && Number.isFinite(n))
    .reduce((a, b) => a + b, 0);
}
