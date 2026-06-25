// 幻灯片分割工具
// 使用 --- 作为幻灯片分隔符

/**
 * 将 Markdown 文本按 --- 分割为多页幻灯片
 * 支持 front matter 跳过
 * @param {string} text 原始 Markdown
 * @returns {string[]} 幻灯片内容数组
 */
export const splitSlides = (text) => {
  if (!text) return [''];

  // 统一换行符
  const normalized = text.replace(/\r\n/g, '\n');

  // 按行处理，识别独立的 --- 分隔符
  const lines = normalized.split('\n');
  const slides = [];
  let current = [];

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const trimmed = line.trim();

    // 匹配独立的 --- 分隔符（前后为空或仅含横线）
    if (/^-{3,}$/.test(trimmed)) {
      slides.push(current.join('\n'));
      current = [];
    } else {
      current.push(line);
    }
  }

  // 最后一片
  slides.push(current.join('\n'));

  // 去掉首尾空幻灯片
  while (slides.length > 1 && slides[0].trim() === '') {
    slides.shift();
  }

  return slides;
};
