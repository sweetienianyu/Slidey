// 示例 PPT 内容 - 演示教学用法
export const SAMPLE_CONTENT = `# 向量与矩阵运算

一份用于教学的 Markdown 幻灯片示例

---

## 什么是向量？

向量是按顺序排列的数字集合：

- 行向量：$a = \\begin{pmatrix} 1 & 2 & 3 \\end{pmatrix}$
- 列向量：$b = \\begin{pmatrix} 4 \\\\ 5 \\\\ 6 \\end{pmatrix}$

向量维度记为 $n$，则 $a \\in \\mathbb{R}^n$

---

## 向量加法

给定两个同维向量 $a, b \\in \\mathbb{R}^n$：

$$c = a + b = \\begin{pmatrix} a_1 + b_1 \\\\ a_2 + b_2 \\\\ \\vdots \\\\ a_n + b_n \\end{pmatrix}$$

> 性质：满足交换律 $a + b = b + a$ 和结合律 $(a+b)+c = a+(b+c)$

---

## 点积（内积）

两个向量的点积定义为：

$$a \\cdot b = \\sum_{i=1}^{n} a_i b_i = a_1 b_1 + a_2 b_2 + \\cdots + a_n b_n$$

当 $a \\cdot b = 0$ 时，两向量**正交**

---

## Python 代码示例

\`\`\`python
import numpy as np

# 定义向量
a = np.array([1, 2, 3])
b = np.array([4, 5, 6])

# 向量加法
c = a + b          # [5, 7, 9]

# 点积
dot = np.dot(a, b) # 32

# 向量长度（范数）
norm = np.linalg.norm(a)
print(f"||a|| = {norm}")
\`\`\`

---

## 矩阵乘法

若 $A$ 是 $m \\times n$ 矩阵，$B$ 是 $n \\times p$ 矩阵：

$$C = AB, \\quad C_{ij} = \\sum_{k=1}^{n} A_{ik} B_{kj}$$

矩阵乘法**不满足交换律**：$AB \\neq BA$（一般情况）

---

## 总结

| 运算 | 符号 | 维度要求 |
|------|------|----------|
| 加法 | $a + b$ | 同维 |
| 点积 | $a \\cdot b$ | 同维 |
| 矩阵乘法 | $AB$ | $A$ 的列 = $B$ 的行 |

> 提示：使用 --- 分隔幻灯片，用 $...$ 写行内公式，$$...$$ 写块级公式
`;
