
## Part 1: Function, Domain & Range
**Date:** 4 Aug 2026 | **Course:** Math 115



### 1. Function, Domain, Co-domain & Range 
Think of a function $y = f(x)$ like a machine:
* **Domain ($D_f$):** The set of all valid real input values ($x$) that keep the function **defined** (i.e., no division by zero like $\frac{1}{0}$ and no negative numbers inside a square root).
* **Range ($R_f$):** The set of all actual output values ($y$) produced after plugging in the domain values.
* **Co-domain:** The set $B$ of all *possible* outputs (Range is always a subset of the Co-domain).

---

### 2. Shortcut to Identify Even & Odd Functions
Replace $x$ with $(-x)$ in the function and check the result:
* **Even Function:** If $f(-x) = f(x)$. *(e.g., $x^2, x^4, \cos x$ — even powers absorb the negative sign).*
* **Odd Function:** If $f(-x) = -f(x)$. *(e.g., $x^3, x^5, \sin x$ — odd powers bring the negative sign to the front).*

---

### 3. Interval Notation Rules
* **Parentheses `( )` or Open Interval:** Endpoints are **excluded**. Example: $1 < x < 2 \implies (1, 2)$.
* **Square Brackets `[ ]` or Closed Interval:** Endpoints are **included**. Example: $1 \le x \le 2 \implies [1, 2]$.
* **Infinity ($\infty$ or $-\infty$):** Always use **parentheses `( )`** next to infinity. Example: $(-\infty, \infty) = \mathbb{R}$.

---

### 4. Four Golden Rules for Solving Problems 1–9

#### Type 1: Rational / Fractional Functions $f(x) = \frac{\text{Numerator}}{\text{Denominator}}$ (Problems 1, 2, 3, 6, 9)
* **Finding Domain:** The denominator can never be zero. Set `Denominator = 0`, solve for $x$, and exclude that value from all real numbers ($\mathbb{R}$).
  * *Example (Problem 1):* $\frac{1}{x - 2} \implies x - 2 = 0 \implies x = 2$. Thus, $D_f = \mathbb{R} - \{2\}$.
* **Finding Range:**
  1. Set $y = f(x)$ and rearrange the equation to express $x$ in terms of $y$ (i.e., $x = \dots$).
  2. Set the new denominator $= 0$, solve for $y$, and exclude that value from $\mathbb{R}$.
  * **Special Case (Problem 6):** If the numerator and denominator cancel out, e.g., $\frac{x^2 - 16}{x - 4} = x + 4$ (where $x \neq 4$), plug the excluded domain value ($x = 4$) into the simplified equation to find the missing output ($y = 4 + 4 = 8$), and exclude it from the range: $R_f = \mathbb{R} - \{8\}$.

#### Type 2: Square Root Functions $f(x) = \sqrt{\text{expression}}$ (Problem 7)
* **Finding Domain:** The expression inside a square root must be zero or positive ($\ge 0$) to yield real numbers.
  * *Formula:* $a^2 - x^2 \ge 0 \implies x^2 \le a^2 \implies -a \le x \le a \implies [-a, a]$.
* **Finding Range:** The output of a principal square root ($\sqrt{\quad}$) is never negative, so start with the condition **$y \ge 0$**. Square both sides ($y^2 = \dots$), solve for $x$ in terms of $y$, find the valid interval for $y$, and combine it with $y \ge 0$.

#### Type 3: Absolute Value / Modulus Function $y = \frac{|x|}{x}$ (Problem 4)
* **Definition of Modulus:**
  $$|x| = \begin{cases} +x, & \text{when } x > 0 \\ -x, & \text{when } x < 0 \end{cases}$$
* Since $x$ is in the denominator, $x \neq 0 \implies D_f = \mathbb{R} - \{0\}$.
* For $x > 0$, $y = \frac{x}{x} = 1$; for $x < 0$, $y = \frac{-x}{x} = -1$. Since only two discrete numbers are produced, use curly braces: $R_f = \{-1, 1\}$.

#### Type 4: Piecewise Functions (Problems 5, 8)
* **Finding Domain:** Take the **Union ($\cup$)** of all the $x$-intervals given in the conditions.
  * *Tip:* If one condition ends with $< a$ and the next starts with $\ge a$, they connect seamlessly (as in Problem 8). If a point is excluded from both sides ($< 1$ and $> 1$), that specific point is left out of the domain (as in Problem 5).
* **Finding Range:** If the function outputs constant numbers without any variables, simply list those numbers inside curly braces `{ }` (e.g., $\{5, 10, 15\}$ in Problem 5, and $\{-4, -1, 3\}$ in Problem 8).


--- 
### 1. Function

#### Definition of Function:
If $A$ and $B$ are two non-empty sets and $f$ is a rule that assigns a unique element $y \in B$ for each $x \in A$, then $f$ is called a function from the set $A$ to the set $B$. It is denoted by:
$$f: A \rightarrow B$$

#### Domain, Co-domain & Range:
Let $f: A \rightarrow B$ be a function. Then $A$ is called the **domain** of $f$, $B$ is called the **co-domain** of $f$, and the subset in $B$ of all $f$-related elements (or images) is called the **range** of the function.

---

### 2. Even Function & Odd Function

* If $f(-x)$ is equal to $-f(x)$, then it is an **odd function**:
  $$f(-x) = -f(x) \rightarrow \text{odd function}$$
* If $f(-x)$ is equal to $f(x)$, then it is an **even function**:
  $$f(-x) = f(x) \rightarrow \text{even function}$$

#### Even Function Example:
A function $f(x)$ is said to be even if $f(-x) = f(x)$.
Such as, $f(x) = x^2$
$$\Rightarrow f(-x) = (-x)^2 = x^2 = f(x)$$
$$\therefore f(-x) = f(x)$$

#### Odd Function Example:
A function $f(x)$ is said to be odd if $f(-x) = -f(x)$.
Such as, $f(x) = x^3$
$$\Rightarrow f(-x) = (-x)^3 = -x^3 = -f(x)$$
$$\therefore f(-x) = -f(x)$$

*(Note: $\text{i.e.} \rightarrow$ that is)*

---

### 3. Problems on Domain & Range
**Date:** 11 Aug 2026

*(Side Note on Intervals:)*
* $1 < x < 2 \rightarrow (1, 2)$
* $1 \le x \le 2 \rightarrow [1, 2]$
* $1 < x \le 2 \rightarrow (1, 2]$
* $1 \le x < 2 \rightarrow [1, 2)$

#### Problem 1:
Find the Domain & Range of the following function:
$$y = f(x) = \frac{1}{x - 2}$$

**Solution:**
Given that, $y = f(x) = \frac{1}{x - 2}$

$f(x)$ is defined for all real values of $x$ except $x - 2 = 0$; i.e., $x = 2$.
Therefore, the Domain of the function is:
$$D_f = \mathbb{R} - \{2\} \quad \text{(Ans)}$$

Now,
$$y = \frac{1}{x - 2} \Rightarrow x - 2 = \frac{1}{y} \Rightarrow x = \frac{1}{y} + 2$$

$x$ is defined for all real values of $y$ except $y = 0$.
Therefore, the Range of the function is:
$$R_f = \mathbb{R} - \{0\} \quad \text{(Ans)}$$

---

#### Problem 2:
Find the Domain & Range of the function:
$$f(x) = \frac{1}{x + 3}$$

**Solution:**
Given that, $f(x) = \frac{1}{x + 3}$

$f(x)$ is defined for all real values of $x$ except $x + 3 = 0$; i.e., $x = -3$.
Therefore, the Domain of the function is:
$$D_f = \mathbb{R} - \{-3\}$$

Now, let's say,
$$y = \frac{1}{x + 3} \Rightarrow x + 3 = \frac{1}{y} \therefore x = \frac{1}{y} - 3$$

$x$ is defined for all real values of $y$ except $y = 0$.
Therefore, the Range of the function is:
$$R_f = \mathbb{R} - \{0\} \quad \text{(Ans)}$$

---

#### Problem 3:
Find the Domain & Range of $f(x) = \frac{1}{2x + 1}$.

**Solution:**
Given that, $f(x) = \frac{1}{2x + 1}$

$f(x)$ is defined for all real values of $x$ except $2x + 1 = 0$; i.e., $x = -\frac{1}{2}$.
Therefore, the Domain of the function is:
$$D_f = \mathbb{R} - \left\{-\frac{1}{2}\right\}$$

Now, let's say,
$$y = \frac{1}{2x + 1} \Rightarrow 2x + 1 = \frac{1}{y} \Rightarrow 2x = \frac{1}{y} - 1 \therefore x = \frac{1}{2y} - \frac{1}{2}$$

$x$ gives real values for all real values of $y$ except $y = 0$.
Therefore, the Range of the function is:
$$R_f = \mathbb{R} - \{0\} \quad \text{(Ans)}$$

---

#### Problem 4:
Find Domain & Range of $y = \frac{|x|}{x}$.

**Solution:**
$y$ is defined for all real values of $x$ except $x = 0$.
Therefore, the Domain of the function is:
$$D_f = \mathbb{R} - \{0\}$$

Again,
$$y = \frac{|x|}{x} = \begin{cases} \frac{+x}{x} = 1 ; & x > 0 \\ \frac{-x}{x} = -1 ; & x < 0 \end{cases}$$

Therefore, the Range of the function is:
$$R_f = \{-1, 1\} \quad \text{(Ans)}$$

---

#### Problem 5:
Find the Domain & Range of:
$$f(x) = \begin{cases} 5 ; & 0 < x < 1 \\ 10 ; & 1 < x \le 2 \\ 15 ; & 2 < x \le 3 \end{cases}$$

**Solution:**
* **Domain:**
  $$(0 < x < 1) \cup (1 < x \le 2) \cup (2 < x \le 3) = (0, 1) \cup (1, 2] \cup (2, 3] = (0, 1) \cup (1, 3]$$
* **Range:**
  $$R_f = \{5, 10, 15\}$$

---

#### Problem 6:
Find Domain & Range of the given function:
$$y = f(x) = \frac{x^2 - 16}{x - 4}$$

**Solution:**
Given that, $y = f(x) = \frac{x^2 - 16}{x - 4}$

$y$ is defined for all real values of $x$ except $x - 4 = 0$; i.e., $x = 4$.
Therefore, the Domain of the function is:
$$D_f = \mathbb{R} - \{4\}$$

Again,
$$\begin{aligned}
y &= \frac{x^2 - 16}{x - 4} = \frac{x^2 - 4^2}{x - 4} = \frac{(x + 4)(x - 4)}{x - 4} = x + 4 \quad (x \neq 4)
\end{aligned}$$

When $x = 4$, $y = 4 + 4 = 8$. Since $x \neq 4$, $y$ cannot be $8$.
Therefore, the Range of the function is:
$$R_f = \mathbb{R} - \{8\}$$

---

#### Problem 7:
Find the Domain & Range of $y = f(x) = \sqrt{4 - x^2}$.

**Solution:**
$y$ is defined for all real values of $x$, if:
$$4 - x^2 \ge 0 \Rightarrow x^2 \le 4 \Rightarrow -2 \le x \le 2$$

Therefore, the Domain of the function is:
$$D_f = [-2, 2]$$

Again,
$$y = f(x) = \sqrt{4 - x^2} \quad \text{--- (i)}$$

In equation (i), the value of $y$ cannot be negative ($y \ge 0$).
Now, from (i):
$$\Rightarrow y^2 = 4 - x^2 ; \quad y \ge 0$$
$$\Rightarrow x^2 = 4 - y^2 ; \quad y \ge 0$$
$$\Rightarrow x = \pm\sqrt{4 - y^2} ; \quad y \ge 0$$

Here, the real value of $x$ will exist if:
$$4 - y^2 \ge 0 \quad \text{and} \quad y \ge 0$$
$$\Rightarrow -2 \le y \le 2 \quad \text{and} \quad y \ge 0 \Rightarrow 0 \le y \le 2$$

Therefore, the Range of the function is:
$$R_f = [0, 2] \quad \text{(Ans)}$$

---

#### Problem 8:
Find the Domain & Range of:
$$f(x) = \begin{cases} -4 ; & x < -2 \\ -1 ; & -2 \le x \le 2 \\ 3 ; & x > 2 \end{cases}$$

**Solution:**
* For $y = -4 ; \quad x < -2 \implies x \in (-\infty, -2)$
* For $y = -1 ; \quad -2 \le x \le 2 \implies x \in [-2, 2]$
* For $y = 3 ; \quad x > 2 \implies x \in (2, \infty)$

Therefore, the Domain of the function is:
$$D_f = (-\infty, -2) \cup [-2, 2] \cup (2, \infty) = (-\infty, \infty) = \mathbb{R}$$

And the Range is:
$$R_f = \{-4, -1, 3\}$$

---

#### Problem 9 (Also noted on Date: 22/09/26):
Find the Domain & Range of the function:
$$y = f(x) = \frac{x - 3}{2x + 1}$$

**Solution:**
Given that, $y = f(x) = \frac{x - 3}{2x + 1}$

$y$ is defined for all real values of $x$ except $2x + 1 = 0$; i.e., $x = -\frac{1}{2}$.
Therefore, the Domain of the function is:
$$D_f = \mathbb{R} - \left\{-\frac{1}{2}\right\} \quad \text{(Ans)}$$

Now,
$$\begin{aligned}
y &= \frac{x - 3}{2x + 1} \\
\Rightarrow y(2x + 1) &= x - 3 \\
\Rightarrow 2xy + y &= x - 3 \\
\Rightarrow 2xy - x &= -3 - y \\
\Rightarrow x(2y - 1) &= -3 - y \\
\therefore x &= \frac{-3 - y}{2y - 1} = \frac{y + 3}{1 - 2y}
\end{aligned}$$

$x$ is defined for all real values of $y$ except $2y - 1 = 0 \implies y = \frac{1}{2}$.
Therefore, the Range of the function is:
$$R_f = \mathbb{R} - \left\{\frac{1}{2}\right\} \quad \text{(Ans)}$$

---
