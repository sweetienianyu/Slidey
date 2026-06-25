// 数学公式渲染工具 - 使用 KaTeX
import katex from 'katex';

/**
 * 渲染行内公式
 * @param {string} formula LaTeX 公式
 * @returns {string} HTML 字符串
 */
export const renderInlineMath = (formula) => {
  try {
    return katex.renderToString(formula, {
      throwOnError: false,
      displayMode: false
    });
  } catch (e) {
    return `<span class="math-error">${formula}</span>`;
  }
};

/**
 * 渲染块级公式
 * @param {string} formula LaTeX 公式
 * @returns {string} HTML 字符串
 */
export const renderBlockMath = (formula) => {
  try {
    return katex.renderToString(formula, {
      throwOnError: false,
      displayMode: true
    });
  } catch (e) {
    return `<div class="math-error">${formula}</div>`;
  }
};
