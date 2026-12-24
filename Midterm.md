---
course: MATH115
title: Differential and Integral Calculus
exam: Midterm (Jan'26 - July'25)
department: Electrical and Electronic Engineering (EEE)
university: University of Science and Technology Chittagong (USTC)
semester: 1st
marks: 60
time: 1:30 Hours
tags:
  - math
  - calculus
  - midterm
  - exam-solution
  - MATH115
---

# MATH115: Differential and Integral Calculus (Midterm Exam)

---

## Question 1

### (a) [CLO 1] [5+10=15 Marks]
**Question:** Define implicit and explicit function with examples. Find the domain and range of the following functions:
- (i) $f(x) = \frac{1}{a}$ *(Note: If printed as $\frac{1}{x}$ due to scan blur, both cases are solved below.)*
- (ii) $f(x) = \sqrt{x - 1}$
- (iii) $f(x) = \frac{x}{x + 1}$

**Solution:**

#### 1. Definitions with Examples
- **Explicit Function:** A function in which the dependent variable $y$ is expressed directly (explicitly) in terms of the independent variable $x$, i.e., in the form $y = f(x)$.
  - **Example:** $y = x^2 + 3x + 2$, $y = \sin x$.
- **Implicit Function:** A function in which the dependent variable $y$ and the independent variable $x$ are mixed together in an equation, usually of the form $F(x, y) = 0$, so $y$ is not isolated on one side.
  - **Example:** $x^2 + y^2 = 25$, $xy + \sin y = 5$.

#### 2. Domain and Range

**(i) $f(x) = \frac{1}{a}$** (where $a \neq 0$ is a constant):
- **Domain:** Since there is no restriction on $x$, $x$ can take any real value.
  $$\text{Domain} = (-\infty, \infty) = \mathbb{R}$$
- **Range:** The output is always the constant $\frac{1}{a}$.
  $$\text{Range} = \left\{ \frac{1}{a} \right\}$$

> *Note (if the question intended $f(x) = \frac{1}{x}$):*
> - Denominator $x \neq 0 \implies \text{Domain} = \mathbb{R} \setminus \{0\}$.
> - Since $y = \frac{1}{x} \implies x = \frac{1}{y}$, $y \neq 0 \implies \text{Range} = \mathbb{R} \setminus \{0\}$.

**(ii) $f(x) = \sqrt{x - 1}$:**
- **Domain:** For $f(x)$ to be a real number, the expression inside the square root must be non-negative:
  $$x - 1 \ge 0 \implies x \ge 1$$
  $$\text{Domain} = [1, \infty)$$
- **Range:** The principal square root is always $\ge 0$:
  $$\text{Range} = [0, \infty)$$

**(iii) $f(x) = \frac{x}{x + 1}$:**
- **Domain:** The denominator cannot be zero:
  $$x + 1 \neq 0 \implies x \neq -1$$
  $$\text{Domain} = \mathbb{R} \setminus \{-1\}$$
- **Range:** Let $y = \frac{x}{x + 1}$. Solving for $x$ in terms of $y$:
  $$y(x + 1) = x \implies xy + y = x \implies x(y - 1) = -y \implies x = \frac{y}{1 - y}$$
  For $x$ to be defined, $1 - y \neq 0 \implies y \neq 1$.
  $$\text{Range} = \mathbb{R} \setminus \{1\}$$

---

### (b) [CLO 1] [07 Marks]
**Question:** Check the existence (of the limit) at $x = 1$ for the following function:
$$f(x) = \begin{cases} 2x - 1; & x < 1 \\ 2; & x = 1 \\ 2x + 1; & x > 1 \end{cases}$$

**Solution:**
To check whether $\lim_{x \to 1} f(x)$ exists, we compare the Left-Hand Limit (LHL) and the Right-Hand Limit (RHL) at $x = 1$:

- **Left-Hand Limit (LHL):**
  $$\lim_{x \to 1^-} f(x) = \lim_{x \to 1^-} (2x - 1) = 2(1) - 1 = 1$$

- **Right-Hand Limit (RHL):**
  $$\lim_{x \to 1^+} f(x) = \lim_{x \to 1^+} (2x + 1) = 2(1) + 1 = 3$$

- **Function Value at $x = 1$:**
  $$f(1) = 2$$

Since $\lim_{x \to 1^-} f(x) \neq \lim_{x \to 1^+} f(x)$ (i.e., $1 \neq 3$), the limit $\lim_{x \to 1} f(x)$ **does not exist**.  
*(Consequently, the function is not continuous at $x = 1$, although $f(1) = 2$ is defined.)*

---

### (c) [CLO 1] [08 Marks]
**Question:** Sketch the graph and find the domain and range of the following piecewise function:
$$f(x) = \begin{cases} x^2 + 1, & x < 1 \\ x, & 0 \le x \le 1 \\ \frac{1}{x}, & x > 1 \end{cases}$$

**Solution:**

> **Note on the printed intervals:** There is a domain overlap on $[0, 1)$ between the first piece ($x < 1$) and the second piece ($0 \le x \le 1$). In standard exams, the first piece is usually meant to be $x < 0$. Below are the domain, range, and SVG graph based on the clean piecewise split $x < 0$, $0 \le x \le 1$, and $x > 1$.

**1. Analyzing each piece:**
- For $x < 0$: $f(x) = x^2 + 1$ is an upward-opening parabola with an open circle at $(0, 1)$. Values covered: $(1, \infty)$.
- For $0 \le x \le 1$: $f(x) = x$ is a straight line segment joining $(0, 0)$ (solid dot) and $(1, 1)$ (solid dot). Values covered: $[0, 1]$.
- For $x > 1$: $f(x) = \frac{1}{x}$ is a decreasing curve starting from $(1, 1)$ and approaching $0$ as $x \to \infty$ (horizontal asymptote $y = 0$). Values covered: $(0, 1)$.

**2. Domain and Range:**
- **Domain:** $(-\infty, \infty) = \mathbb{R}$
- **Range:** $[0, \infty)$

**3. Graph (Inline SVG):**

<svg viewBox="0 0 430 340" xmlns="http://www.w3.org/2000/svg" style="max-width: 100%; height: auto; background: #ffffff; border: 1px solid #d1d5db; border-radius: 8px;">
  <!-- Grid Lines -->
  <g stroke="#e5e7eb" stroke-width="1">
    <line x1="80" y1="20" x2="80" y2="310"/>
    <line x1="130" y1="20" x2="130" y2="310"/>
    <line x1="230" y1="20" x2="230" y2="310"/>
    <line x1="280" y1="20" x2="280" y2="310"/>
    <line x1="330" y1="20" x2="330" y2="310"/>
    <line x1="40" y1="240" x2="390" y2="240"/>
    <line x1="40" y1="190" x2="390" y2="190"/>
    <line x1="40" y1="140" x2="390" y2="140"/>
    <line x1="40" y1="90" x2="390" y2="90"/>
    <line x1="40" y1="40" x2="390" y2="40"/>
  </g>
  <!-- Axes -->
  <g stroke="#374151" stroke-width="2">
    <line x1="40" y1="290" x2="395" y2="290"/>
    <polygon points="395,286 403,290 395,294" fill="#374151"/>
    <line x1="180" y1="315" x2="180" y2="20"/>
    <polygon points="176,20 180,12 184,20" fill="#374151"/>
  </g>
  <!-- Axis Labels -->
  <g fill="#374151" font-family="sans-serif" font-size="11">
    <text x="408" y="294" font-weight="bold">x</text>
    <text x="187" y="18" font-weight="bold">y</text>
    <text x="74" y="306">-2</text>
    <text x="124" y="306">-1</text>
    <text x="170" y="306">0</text>
    <text x="227" y="306">1</text>
    <text x="277" y="306">2</text>
    <text x="327" y="306">3</text>
    <text x="167" y="244">1</text>
    <text x="167" y="194">2</text>
    <text x="167" y="144">3</text>
    <text x="167" y="94">4</text>
    <text x="167" y="44">5</text>
  </g>
  <!-- Piece 1: y = x^2 + 1 for x < 0 -->
  <path d="M 80 40 Q 130 240 180 240" fill="none" stroke="#2563eb" stroke-width="2.5"/>
  <text x="60" y="32" fill="#2563eb" font-family="sans-serif" font-size="11" font-weight="bold">y = x² + 1 (x &lt; 0)</text>
  <!-- Piece 2: y = x for 0 <= x <= 1 -->
  <line x1="180" y1="290" x2="230" y2="240" stroke="#16a34a" stroke-width="2.5"/>
  <text x="200" y="280" fill="#16a34a" font-family="sans-serif" font-size="11" font-weight="bold">y = x</text>
  <!-- Piece 3: y = 1/x for x > 1 -->
  <path d="M 230 240 L 255 256.7 L 280 265 L 305 270 L 330 273.3 L 355 275.7 L 380 277.5" fill="none" stroke="#dc2626" stroke-width="2.5"/>
  <text x="280" y="254" fill="#dc2626" font-family="sans-serif" font-size="11" font-weight="bold">y = 1/x (x &gt; 1)</text>
  <!-- Points -->
  <circle cx="180" cy="240" r="4.5" fill="#ffffff" stroke="#2563eb" stroke-width="2"/>
  <circle cx="180" cy="290" r="4.5" fill="#16a34a"/>
  <circle cx="230" cy="240" r="4.5" fill="#16a34a"/>
</svg>

---

## Question 2

### (a) [CLO 2] [15 Marks]
**Question:** Check the continuity at $x = 0$ and $x = \frac{3}{2}$ for the following function:
$$f(x) = \begin{cases} 3 - 2x; & -\frac{3}{2} \le x < 0 \\ 3 + 2x; & 0 \le x \le \frac{3}{2} \\ -3 - 2x; & x > \frac{3}{2} \end{cases}$$

**Solution:**

#### 1. Continuity at $x = 0$:
- **Left-Hand Limit (LHL):**
  $$\lim_{x \to 0^-} f(x) = \lim_{x \to 0^-} (3 - 2x) = 3 - 2(0) = 3$$
- **Right-Hand Limit (RHL):**
  $$\lim_{x \to 0^+} f(x) = \lim_{x \to 0^+} (3 + 2x) = 3 + 2(0) = 3$$
- **Function Value at $x = 0$:**
  $$f(0) = 3 + 2(0) = 3$$

Since $\lim_{x \to 0^-} f(x) = \lim_{x \to 0^+} f(x) = f(0) = 3$, the function $f(x)$ is **continuous at $x = 0$**.

#### 2. Continuity at $x = \frac{3}{2}$:
- **Left-Hand Limit (LHL):**
  $$\lim_{x \to (3/2)^-} f(x) = \lim_{x \to (3/2)^-} (3 + 2x) = 3 + 2\left(\frac{3}{2}\right) = 3 + 3 = 6$$
- **Right-Hand Limit (RHL):**
  $$\lim_{x \to (3/2)^+} f(x) = \lim_{x \to (3/2)^+} (-3 - 2x) = -3 - 2\left(\frac{3}{2}\right) = -3 - 3 = -6$$
- **Function Value at $x = \frac{3}{2}$:**
  $$f\left(\frac{3}{2}\right) = 3 + 2\left(\frac{3}{2}\right) = 6$$

Since $\lim_{x \to (3/2)^-} f(x) \neq \lim_{x \to (3/2)^+} f(x)$ (i.e., $6 \neq -6$), the function $f(x)$ is **discontinuous at $x = \frac{3}{2}$**.

---

### (b) [CLO 2] [15 Marks]
**Question:** Write down the statement of Mean Value Theorem. Verify Mean Value Theorem for the function $f(x) = 2x - x^2$ in the interval $(0, 1)$.

**Solution:**

#### 1. Statement of Mean Value Theorem (Lagrange's MVT):
If a function $f(x)$ satisfies the following two conditions:
1. $f(x)$ is continuous on the closed interval $[a, b]$,
2. $f(x)$ is differentiable on the open interval $(a, b)$,

then there exists at least one real number $c \in (a, b)$ such that:
$$f'(c) = \frac{f(b) - f(a)}{b - a}$$

#### 2. Verification for $f(x) = 2x - x^2$ on $[0, 1]$:
1. Being a polynomial function, $f(x)$ is **continuous** on $[0, 1]$.
2. Its derivative is $f'(x) = 2 - 2x$, which exists for all $x \in (0, 1)$. Hence, $f(x)$ is **differentiable** on $(0, 1)$.

Therefore, the conditions of the Mean Value Theorem are satisfied. There must exist at least one $c \in (0, 1)$ such that:
$$f'(c) = \frac{f(1) - f(0)}{1 - 0}$$

Evaluating the terms:
- $f(0) = 2(0) - 0^2 = 0$
- $f(1) = 2(1) - 1^2 = 1$
- $f'(c) = 2 - 2c$

Substituting into the equation:
$$2 - 2c = \frac{1 - 0}{1 - 0} \implies 2 - 2c = 1 \implies 2c = 1 \implies c = \frac{1}{2}$$

Since $c = \frac{1}{2} \in (0, 1)$, the **Mean Value Theorem is verified**.