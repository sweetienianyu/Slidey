// Markdown 解析工具
// 支持：标准 Markdown + 数学公式（$...$ / $$...$$）+ 代码高亮
import MarkdownIt from 'markdown-it';
import hljs from 'highlight.js';
import { renderInlineMath, renderBlockMath } from './mathRenderer.js';

// 创建 markdown-it 实例，配置代码高亮
const md = new MarkdownIt({
  html: true,
  breaks: false,
  linkify: true,
  highlight(code, lang) {
    if (lang && hljs.getLanguage(lang)) {
      try {
        return `<pre class="hljs"><code>${
          hljs.highlight(code, { language: lang }).value
        }</code></pre>`;
      } catch (e) {
        // 忽略高亮错误，降级为普通代码块
      }
    }
    return `<pre class="hljs"><code>${md.utils.escapeHtml(code)}</code></pre>`;
  }
});

/**
 * 提取并替换数学公式，避免被 markdown-it 误解析
 * 策略：先提取公式为占位符，解析 Markdown 后再回填渲染结果
 */
const extractMath = (text) => {
  const mathBlocks = [];
  let processed = text;

  // 1. 提取块级公式 $$...$$ （优先，避免被行内规则误匹配）
  processed = processed.replace(/\$\$([\s\S]+?)\$\$/g, (_, formula) => {
    const idx = mathBlocks.length;
    mathBlocks.push({ type: 'block', formula: formula.trim() });
    return `\n\n@@MATH${idx}@@\n\n`;
  });

  // 2. 提取行内公式 $...$ （排除被反引号包裹的代码）
  processed = processed.replace(/\$([^\$\n]+?)\$/g, (_, formula) => {
    const idx = mathBlocks.length;
    mathBlocks.push({ type: 'inline', formula: formula.trim() });
    return `@@MATH${idx}@@`;
  });

  return { processed, mathBlocks };
};

/**
 * 将占位符替换回渲染后的公式 HTML
 */
const restoreMath = (html, mathBlocks) => {
  return html.replace(/@@MATH(\d+)@@/g, (_, idxStr) => {
    const idx = parseInt(idxStr, 10);
    const block = mathBlocks[idx];
    if (!block) return '';
    return block.type === 'block'
      ? `<div class="math-block">${renderBlockMath(block.formula)}</div>`
      : `<span class="math-inline">${renderInlineMath(block.formula)}</span>`;
  });
};

/**
 * 解析单页幻灯片 Markdown 为 HTML
 * @param {string} text 单页 Markdown 文本
 * @returns {string} HTML
 */
export const renderSlide = (text) => {
  if (!text || !text.trim()) return '<p class="empty-slide">（空幻灯片）</p>';

  const { processed, mathBlocks } = extractMath(text);
  const html = md.render(processed);
  return restoreMath(html, mathBlocks);
};

/**
 * 批量解析所有幻灯片
 * @param {string[]} slides 幻灯片文本数组
 * @returns {string[]} HTML 数组
 */
export const renderAllSlides = (slides) => {
  return slides.map(renderSlide);
};
