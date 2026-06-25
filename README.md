# Slidey 🎢

> 用 Markdown 滑出幻灯片 —— 一个为教学而生的演示文稿工具

Slidey 是一个基于 Markdown 的轻量级 PPT 工具，让你像写文档一样写幻灯片，实时预览，原生支持 LaTeX 数学公式与代码高亮。专为教师、讲师、技术分享者设计。

## ✨ 特性

- **📝 Markdown 编写** — 标准 Markdown 语法，`---` 分隔幻灯片
- **🔢 数学公式** — 行内 `$...$` 与块级 `$$...$$`，基于 KaTeX 极速渲染
- **💻 代码高亮** — highlight.js 支持百余种语言
- **👀 实时预览** — 左右分屏，边写边看，缩略图快速跳转
- **🎬 演示模式** — 浏览器原生全屏，键盘翻页，沉浸式授课
- **📤 一键导出** — 导出独立 HTML 文件，随时随地分享
- **🎓 教学主题** — 16:9 比例，清晰排版，蓝色强调色，大字体后排无忧

## 🚀 快速开始

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build

# 预览构建产物
npm run preview
```

启动后浏览器自动打开 `http://localhost:5173`，默认载入「向量与矩阵运算」教学示例。

## 📖 Markdown 语法

### 基础语法

```markdown
# 幻灯片标题

- 列表项一
- 列表项二

> 引用：重要观点

\`\`\`python
print("Hello, Slidey!")
\`\`\`
```

### 幻灯片分隔

用三个及以上的短横线 `---` 分隔每一页：

```markdown
第一页内容

---

第二页内容
```

### 数学公式

**行内公式**用 `$...$`：

```markdown
向量 $a \in \mathbb{R}^n$ 的范数为 $\|a\| = \sqrt{\sum a_i^2}$
```

**块级公式**用 `$$...$$`：

```markdown
$$
c = a + b = \begin{pmatrix} a_1 + b_1 \\ a_2 + b_2 \end{pmatrix}
$$
```

### 完整示例

```markdown
# 点积与正交

---

## 点积定义

两个向量的点积：

$$a \cdot b = \sum_{i=1}^{n} a_i b_i$$

当 $a \cdot b = 0$ 时，两向量**正交**。

---

## 代码实现

\`\`\`python
import numpy as np
a = np.array([1, 2, 3])
b = np.array([4, 5, 6])
print(np.dot(a, b))  # 32
\`\`\`
```

## ⌨️ 键盘快捷键

| 快捷键 | 功能 |
|--------|------|
| `→` / `Space` / `PgDn` | 下一页 |
| `←` / `PgUp` | 上一页 |
| `F` | 进入 / 退出演示模式 |
| `Esc` | 退出演示模式 |

## 🛠️ 技术栈

| 模块 | 技术 |
|------|------|
| 框架 | Vue 3 + Vite |
| Markdown 解析 | markdown-it |
| 数学渲染 | KaTeX |
| 代码高亮 | highlight.js |

### 为什么选 KaTeX？

KaTeX 同步渲染，比 MathJax 快约 100 倍，包体积仅约 200KB（MathJax ~1MB），覆盖 95% 常用 LaTeX 命令，完美匹配实时预览场景。

## 📁 项目结构

```
Slidey/
├── src/
│   ├── components/
│   │   ├── Editor/Editor.vue       # Markdown 编辑器
│   │   ├── Preview/Preview.vue     # 预览区（大图 + 缩略图）
│   │   ├── Preview/Slide.vue       # 单页幻灯片
│   │   └── Toolbar/Toolbar.vue     # 顶部工具栏
│   ├── utils/
│   │   ├── markdownParser.js       # Markdown 解析（含公式提取）
│   │   ├── mathRenderer.js         # KaTeX 渲染
│   │   ├── slideSplitter.js        # 幻灯片分割
│   │   └── sampleContent.js        # 示例内容
│   ├── styles/global.css
│   ├── App.vue
│   └── main.js
├── TECH_ANALYSIS.md                # 技术实现分析
├── index.html
├── vite.config.js
└── package.json
```

### 核心设计：公式混合解析

Markdown 解析器可能将 `$...$` 误解析为普通文本。Slidey 采用「占位符策略」：

1. **提取** — 解析前先把 `$$...$$` 和 `$...$` 替换为 `@@MATH{n}@@` 占位符
2. **解析** — 对剩余文本执行标准 Markdown 解析
3. **回填** — 将占位符替换为 KaTeX 渲染后的 HTML

详见 [markdownParser.js](src/utils/markdownParser.js)。

## 📄 许可证

MIT
