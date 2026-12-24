---
course: MATH115
title: Differential and Integral Calculus
exam: Final (January–June 2026)
department: Electrical and Electronic Engineering
university: University of Science and Technology Chittagong (USTC)
semester: 1st
marks: 150
time: 2:30 Hours
tags:
  - math
  - calculus
  - exam-solution
  - MATH115
---

# MATH115: Differential and Integral Calculus (Final Exam 2026)

> **Exam Instructions:** You must answer the **first two questions** in both Part-A and Part-B. In Part-A, you can answer either question 3 or 4. In Part-B, you can answer either question 7 or 8.

---

# Part – A

## Question 01

### (a) [18 Marks]
**Question:** Show that
$$f(x) = \begin{cases} x^2 + 2 & ; x \le 1 \\ x + 2 & ; x > 1 \end{cases}$$
is continuous and not differentiable at $x = 1$.

**Solution:**

**1. Continuity at $x = 1$:**
- **Left-Hand Limit (LHL):**
  $$\lim_{x \to 1^-} f(x) = \lim_{x \to 1^-} (x^2 + 2) = 1^2 + 2 = 3$$
- **Right-Hand Limit (RHL):**
  $$\lim_{x \to 1^+} f(x) = \lim_{x \to 1^+} (x + 2) = 1 + 2 = 3$$
- **Function Value at $x = 1$:**
  $$f(1) = 1^2 + 2 = 3$$

Since $\lim_{x \to 1^-} f(x) = \lim_{x \to 1^+} f(x) = f(1) = 3$, the function $f(x)$ is **continuous at $x = 1$**.

**2. Differentiability at $x = 1$:**
- **Left-Hand Derivative (LHD):**
  $$f'(1^-) = \lim_{h \to 0^-} \frac{f(1+h) - f(1)}{h} = \lim_{h \to 0^-} \frac{[(1+h)^2 + 2] - 3}{h}$$
  $$= \lim_{h \to 0^-} \frac{1 + 2h + h^2 + 2 - 3}{h} = \lim_{h \to 0^-} \frac{2h + h^2}{h} = \lim_{h \to 0^-} (2 + h) = 2$$

- **Right-Hand Derivative (RHD):**
  $$f'(1^+) = \lim_{h \to 0^+} \frac{f(1+h) - f(1)}{h} = \lim_{h \to 0^+} \frac{[(1+h) + 2] - 3}{h}$$
  $$= \lim_{h \to 0^+} \frac{h}{h} = 1$$

Since $f'(1^-) \neq f'(1^+)$ (i.e., $2 \neq 1$), the function $f(x)$ is **not differentiable at $x = 1$**. *(Shown)*

---

### (b) [07 Marks]
**Question:** If
$$f(x) = \begin{cases} \frac{|x|}{x}, & x \neq 0 \\ 1, & x = 0 \end{cases}$$
check the continuity of $f(x)$ at $x = 0$.

**Solution:**
Recall that $|x| = \begin{cases} -x, & x < 0 \\ x, & x > 0 \end{cases}$.

- **Left-Hand Limit (LHL):**
  $$\lim_{x \to 0^-} f(x) = \lim_{x \to 0^-} \frac{-x}{x} = \lim_{x \to 0^-} (-1) = -1$$
- **Right-Hand Limit (RHL):**
  $$\lim_{x \to 0^+} f(x) = \lim_{x \to 0^+} \frac{x}{x} = \lim_{x \to 0^+} (1) = 1$$
- **Function Value:**
  $$f(0) = 1$$

Since $\lim_{x \to 0^-} f(x) \neq \lim_{x \to 0^+} f(x)$ (i.e., $-1 \neq 1$), the limit does not exist at $x = 0$.  
Therefore, $f(x)$ is **discontinuous at $x = 0$**.

---

## Question 02

### (a) [10 Marks]
**Question:** Verify Mean Value Theorem for the function $f(x) = 2x - x^2$ in the interval $(0,1)$. *(Note: Standard MVT uses $[0,1]$ closed for continuity and $(0,1)$ open for differentiability.)*

**Solution:**
Given, $f(x) = 2x - x^2$ on $[a, b] = [0, 1]$.

1. Being a polynomial function, $f(x)$ is **continuous** on the closed interval $[0, 1]$.
2. Its derivative is $f'(x) = 2 - 2x$, which exists for all $x \in (0, 1)$. So $f(x)$ is **differentiable** on the open interval $(0, 1)$.

Thus, all conditions of the Mean Value Theorem are satisfied. There must exist at least one $c \in (0, 1)$ such that:
$$f'(c) = \frac{f(b) - f(a)}{b - a}$$

Now,
- $f(0) = 2(0) - 0^2 = 0$
- $f(1) = 2(1) - 1^2 = 1$
- $f'(c) = 2 - 2c$

Substituting these into the formula:
$$2 - 2c = \frac{1 - 0}{1 - 0} \implies 2 - 2c = 1 \implies 2c = 1 \implies c = \frac{1}{2}$$

Since $c = \frac{1}{2} \in (0, 1)$, the **Mean Value Theorem is verified**.

---

### (b) [5+5=10 Marks]
**Question:** Write down the statement of Rolle's and Mean Value Theorem.

**Solution:**

**1. Rolle's Theorem:**
If a function $f(x)$ satisfies the following three conditions:
1. $f(x)$ is continuous on the closed interval $[a, b]$,
2. $f(x)$ is differentiable on the open interval $(a, b)$,
3. $f(a) = f(b)$,

then there exists at least one real number $c \in (a, b)$ such that:
$$f'(c) = 0$$

**2. Lagrange's Mean Value Theorem (MVT):**
If a function $f(x)$ satisfies the following two conditions:
1. $f(x)$ is continuous on the closed interval $[a, b]$,
2. $f(x)$ is differentiable on the open interval $(a, b)$,

then there exists at least one real number $c \in (a, b)$ such that:
$$f'(c) = \frac{f(b) - f(a)}{b - a}$$

---

### (c) [05 Marks]
**Question:** What is the physical meaning of Mean Value Theorem?

**Solution:**
In physics (kinematics), if $f(t)$ represents the position (displacement) of a moving object at time $t$, then:
- $\frac{f(b) - f(a)}{b - a}$ is the **average velocity** over the time interval $[a, b]$.
- $f'(c)$ is the **instantaneous velocity** at time $t = c$.

So, the Mean Value Theorem states that **at some instant $c$ during the time interval $(a, b)$, the instantaneous velocity of the object must be equal to its average velocity over the entire interval.**

*(Geometrically, it means there is at least one point on the curve where the tangent line is parallel to the secant line joining the endpoints $(a, f(a))$ and $(b, f(b))$.)*

---

## Question 03

### (a) [15 Marks]
**Question:** If $\ln y = \tan^{-1} x$, show that:
$$(1 + x^2) y_{n+2} + (2nx + 2x - 1) y_{n+1} + n(n+1) y_n = 0$$

**Solution:**
Given,
$$\ln y = \tan^{-1} x$$

Differentiating both sides with respect to $x$:
$$\frac{1}{y} y_1 = \frac{1}{1 + x^2} \implies (1 + x^2) y_1 = y$$

Differentiating again with respect to $x$:
$$(1 + x^2) y_2 + y_1(2x) = y_1$$
$$(1 + x^2) y_2 + (2x - 1) y_1 = 0$$

Now, applying **Leibniz's Theorem** to differentiate the equation $n$ times with respect to $x$:
$$D^n \left[ (1 + x^2) y_2 \right] + D^n \left[ (2x - 1) y_1 \right] = 0$$

Using Leibniz's formula $D^n(uv) = u v_n + n u_1 v_{n-1} + \frac{n(n-1)}{2!} u_2 v_{n-2} + \cdots$:
$$\left[ (1+x^2) y_{n+2} + n(2x) y_{n+1} + \frac{n(n-1)}{2}(2) y_n \right] + \left[ (2x - 1) y_{n+1} + n(2) y_n \right] = 0$$

Simplifying:
$$(1 + x^2) y_{n+2} + (2nx + 2x - 1) y_{n+1} + (n^2 - n + 2n) y_n = 0$$
$$(1 + x^2) y_{n+2} + (2nx + 2x - 1) y_{n+1} + n(n + 1) y_n = 0 \quad \text{(Showed)}$$

---

### (b) [5+5=10 Marks]
**Question:** Write down the statement of Euler's and Leibniz Theorem.

**Solution:**

**1. Euler's Theorem on Homogeneous Functions:**
If $u = f(x, y)$ is a homogeneous function of degree $n$ in the variables $x$ and $y$, then:
$$x \frac{\partial u}{\partial x} + y \frac{\partial u}{\partial y} = n u$$

**2. Leibniz's Theorem:**
If $u$ and $v$ are two functions of $x$ possessing derivatives up to the $n$-th order, then the $n$-th derivative of their product $(uv)$ is given by:
$$(uv)_n = u_n v + \binom{n}{1} u_{n-1} v_1 + \binom{n}{2} u_{n-2} v_2 + \cdots + \binom{n}{r} u_{n-r} v_r + \cdots + u v_n$$
where $\binom{n}{r} = \frac{n!}{r!(n-r)!}$.

---

## Or — Question 04

### (a) [05 Marks]
**Question:** Write down the following formula:
- i) $\frac{d}{dx}(x^n) = n x^{n-1}$
- ii) $\frac{d}{dx}(\log x) = \frac{1}{x}$ *(for natural log $\ln x$; for base 10, $\frac{1}{x \ln 10}$)*
- iii) $\frac{d}{dx}(x) = 1$
- iv) $\frac{d}{dx}\left(\frac{u}{v}\right) = \frac{v \frac{du}{dx} - u \frac{dv}{dx}}{v^2}$
- v) $\frac{d}{dx}(\tan x) = \sec^2 x$

---

### (b) [10 Marks]
**Question:** If $u = \sin^{-1}\left(\frac{x^2 + y^2}{x + y}\right)$, show that $x \frac{\partial u}{\partial x} + y \frac{\partial u}{\partial y} = \tan u$.

**Solution:**
Let
$$z = \sin u = \frac{x^2 + y^2}{x + y}$$

Check homogeneity of $z$:
$$z(tx, ty) = \frac{t^2 x^2 + t^2 y^2}{tx + ty} = \frac{t^2(x^2 + y^2)}{t(x + y)} = t^1 z(x, y)$$

So $z$ is a homogeneous function of degree $n = 1$. By **Euler's Theorem**:
$$x \frac{\partial z}{\partial x} + y \frac{\partial z}{\partial y} = 1 \cdot z = z$$

Now substitute $z = \sin u$:
$$x \frac{\partial (\sin u)}{\partial x} + y \frac{\partial (\sin u)}{\partial y} = \sin u$$
$$x \cos u \frac{\partial u}{\partial x} + y \cos u \frac{\partial u}{\partial y} = \sin u$$

Dividing both sides by $\cos u$:
$$x \frac{\partial u}{\partial x} + y \frac{\partial u}{\partial y} = \frac{\sin u}{\cos u} = \tan u \quad \text{(Showed)}$$

---

### (c) [10 Marks]
**Question:** If $u = \tan^{-1}\left(\frac{x^3 + y^3}{x - y}\right)$, prove that $x \frac{\partial u}{\partial x} + y \frac{\partial u}{\partial y} = \sin 2u$. *(Corrected with $\tan^{-1}$ as noted on the question paper.)*

**Solution:**
Let
$$z = \tan u = \frac{x^3 + y^3}{x - y}$$

Check homogeneity of $z$:
$$z(tx, ty) = \frac{t^3(x^3 + y^3)}{t(x - y)} = t^2 z(x, y)$$

So $z$ is a homogeneous function of degree $n = 2$. By **Euler's Theorem**:
$$x \frac{\partial z}{\partial x} + y \frac{\partial z}{\partial y} = 2z$$

Substituting $z = \tan u$:
$$x \sec^2 u \frac{\partial u}{\partial x} + y \sec^2 u \frac{\partial u}{\partial y} = 2 \tan u$$

Dividing both sides by $\sec^2 u$:
$$x \frac{\partial u}{\partial x} + y \frac{\partial u}{\partial y} = \frac{2 \tan u}{\sec^2 u} = 2 \cdot \frac{\sin u}{\cos u} \cdot \cos^2 u = 2 \sin u \cos u = \sin 2u \quad \text{(Proved)}$$

---

# Part – B

## Question 05

### (a) [5+5=10 Marks]
**Question:** Write down the First and 2nd Fundamental Theorem of Calculus.

**Solution:**

**1. First Fundamental Theorem of Calculus:**
If $f$ is continuous on the closed interval $[a, b]$ and the function $F$ is defined by
$$F(x) = \int_a^x f(t) \, dt \quad \text{for } a \le x \le b,$$
then $F$ is continuous on $[a, b]$, differentiable on $(a, b)$, and:
$$F'(x) = \frac{d}{dx} \int_a^x f(t) \, dt = f(x)$$

**2. Second Fundamental Theorem of Calculus (Evaluation Theorem):**
If $f$ is continuous on the closed interval $[a, b]$ and $F$ is any antiderivative of $f$ (i.e., $F'(x) = f(x)$), then:
$$\int_a^b f(x) \, dx = F(b) - F(a)$$

---

### (b) [8+7=15 Marks]
**Question:** Solve the integration:

#### i) $\int \frac{1}{\sqrt{2x+5} + \sqrt{2x-3}} \, dx$

**Solution:**
Rationalizing the denominator by multiplying numerator and denominator by $(\sqrt{2x+5} - \sqrt{2x-3})$:
$$I = \int \frac{\sqrt{2x+5} - \sqrt{2x-3}}{(\sqrt{2x+5})^2 - (\sqrt{2x-3})^2} \, dx$$
$$= \int \frac{\sqrt{2x+5} - \sqrt{2x-3}}{(2x+5) - (2x-3)} \, dx = \frac{1}{8} \int \left[ (2x+5)^{1/2} - (2x-3)^{1/2} \right] dx$$

Integrating term by term:
$$= \frac{1}{8} \left[ \frac{(2x+5)^{3/2}}{\frac{3}{2} \cdot 2} - \frac{(2x-3)^{3/2}}{\frac{3}{2} \cdot 2} \right] + C$$
$$= \frac{1}{24} \left[ (2x+5)^{3/2} - (2x-3)^{3/2} \right] + C$$

---

#### ii) $\int \frac{\cos^3 x + \sin^3 x}{\cos x + \sin x} \, dx$

**Solution:**
Using the algebraic identity $a^3 + b^3 = (a + b)(a^2 - ab + b^2)$:
$$I = \int \frac{(\cos x + \sin x)(\cos^2 x - \cos x \sin x + \sin^2 x)}{\cos x + \sin x} \, dx$$
$$= \int \left( \cos^2 x + \sin^2 x - \sin x \cos x \right) dx$$
$$= \int \left( 1 - \frac{1}{2} \sin 2x \right) dx$$
$$= x - \frac{1}{2} \left( -\frac{\cos 2x}{2} \right) + C = x + \frac{1}{4} \cos 2x + C$$

---

## Question 06

### (a) [2×2=4 Marks]
**Question:** Define integration and integral calculus.

**Solution:**
- **Integration:** The reverse process of differentiation. Given a derivative $f(x)$, finding the original function (antiderivative) $F(x)$ such that $F'(x) = f(x)$ is called integration.
- **Integral Calculus:** The branch of calculus that deals with the theory and applications of integrals, including finding antiderivatives (indefinite integrals) and computing areas, volumes, and accumulated quantities (definite integrals).

---

### (b) [3×7=21 Marks]
**Question:** Solve the following integration by method of substitution:

#### (i) $\int \frac{\cos^2 x}{\sin^4 x} \, dx$

**Solution:**
Rewrite the integrand:
$$I = \int \frac{\cos^2 x}{\sin^2 x} \cdot \frac{1}{\sin^2 x} \, dx = \int \cot^2 x \csc^2 x \, dx$$

Let $u = \cot x \implies du = -\csc^2 x \, dx \implies \csc^2 x \, dx = -du$:
$$I = \int u^2 (-du) = -\frac{u^3}{3} + C = -\frac{\cot^3 x}{3} + C$$

---

#### (ii) $\int \frac{\cos x}{(a + b\sin x)^2} \, dx$

**Solution:**
Let $u = a + b \sin x \implies du = b \cos x \, dx \implies \cos x \, dx = \frac{du}{b}$:
$$I = \frac{1}{b} \int \frac{du}{u^2} = \frac{1}{b} \int u^{-2} \, du = \frac{1}{b} \left( \frac{u^{-1}}{-1} \right) + C = -\frac{1}{b(a + b\sin x)} + C$$

---

#### (iii) $\int \frac{e^{2x}}{e^x + 1} \, dx$

**Solution:**
Let $u = e^x + 1 \implies e^x = u - 1$ and $du = e^x \, dx$:
$$I = \int \frac{e^x \cdot e^x}{e^x + 1} \, dx = \int \frac{u - 1}{u} \, du = \int \left( 1 - \frac{1}{u} \right) du$$
$$= u - \ln|u| + C = (e^x + 1) - \ln(e^x + 1) + C = e^x - \ln(e^x + 1) + C_1$$
*(where $C_1 = C + 1$ is an arbitrary constant).*

---

## Question 07

### (a) [07 Marks]
**Question:** Solve the integration:
$$\int_0^1 \frac{\ln(1-x)}{x} \, dx$$

**Solution:**
Recall the Maclaurin series expansion for $\ln(1 - x)$ (valid for $|x| < 1$):
$$\ln(1 - x) = -\left( x + \frac{x^2}{2} + \frac{x^3}{3} + \frac{x^4}{4} + \cdots \right) = -\sum_{n=1}^{\infty} \frac{x^n}{n}$$

Dividing by $x$:
$$\frac{\ln(1 - x)}{x} = -\left( 1 + \frac{x}{2} + \frac{x^2}{3} + \frac{x^3}{4} + \cdots \right) = -\sum_{n=1}^{\infty} \frac{x^{n-1}}{n}$$

Integrating term by term from $0$ to $1$:
$$I = -\int_0^1 \sum_{n=1}^{\infty} \frac{x^{n-1}}{n} \, dx = -\sum_{n=1}^{\infty} \left[ \frac{x^n}{n^2} \right]_0^1 = -\sum_{n=1}^{\infty} \frac{1}{n^2}$$

Since $\sum_{n=1}^{\infty} \frac{1}{n^2} = \frac{\pi^2}{6}$ (the Basel problem):
$$I = -\frac{\pi^2}{6}$$

---

### (b) [18 Marks]
**Question:** Establish a reduction formula for $\int x^n e^{ax} \, dx$, and from that find the value of $\int x^2 e^{ax} \, dx$.

**Solution:**
Let
$$I_n = \int x^n e^{ax} \, dx$$

Applying **integration by parts** with $u = x^n$ ($du = n x^{n-1} \, dx$) and $dv = e^{ax} \, dx$ ($v = \frac{e^{ax}}{a}$):
$$I_n = x^n \left( \frac{e^{ax}}{a} \right) - \int \frac{e^{ax}}{a} \cdot n x^{n-1} \, dx$$
$$I_n = \frac{x^n e^{ax}}{a} - \frac{n}{a} \int x^{n-1} e^{ax} \, dx$$

Thus, the **reduction formula** is:
$$\boxed{I_n = \frac{x^n e^{ax}}{a} - \frac{n}{a} I_{n-1}}$$

**Finding $\int x^2 e^{ax} \, dx$ (set $n = 2$):**
$$I_2 = \frac{x^2 e^{ax}}{a} - \frac{2}{a} I_1$$

For $n = 1$:
$$I_1 = \frac{x e^{ax}}{a} - \frac{1}{a} I_0$$

For $n = 0$:
$$I_0 = \int e^{ax} \, dx = \frac{e^{ax}}{a} + C_0$$

Substituting back:
$$I_2 = \frac{x^2 e^{ax}}{a} - \frac{2}{a} \left[ \frac{x e^{ax}}{a} - \frac{1}{a} \left( \frac{e^{ax}}{a} \right) \right] + C$$
$$I_2 = e^{ax} \left( \frac{x^2}{a} - \frac{2x}{a^2} + \frac{2}{a^3} \right) + C$$

---

## Or — Question 08

### (a) [5+5=10 Marks]
**Question:** What is Gamma and Beta function?

**Solution:**
- **Gamma Function ($\Gamma$):** For $n > 0$, the Gamma function is an improper integral defined as:
  $$\Gamma(n) = \int_0^{\infty} x^{n-1} e^{-x} \, dx$$
  It generalizes the factorial function, satisfying $\Gamma(n+1) = n\Gamma(n)$ and $\Gamma(n+1) = n!$ for positive integers.

- **Beta Function ($B$):** For $m > 0$ and $n > 0$, the Beta function is defined as:
  $$B(m, n) = \int_0^1 x^{m-1} (1 - x)^{n-1} \, dx$$
  It is symmetric, i.e., $B(m, n) = B(n, m)$, and is related to the Gamma function by $B(m, n) = \frac{\Gamma(m)\Gamma(n)}{\Gamma(m+n)}$.

---

### (b) [10 Marks]
**Question:** Find the value of
$$\int_2^5 x e^{2x} \, dx$$

**Solution:**
Applying integration by parts with $u = x$ ($du = dx$) and $dv = e^{2x} \, dx$ ($v = \frac{e^{2x}}{2}$):
$$\int_2^5 x e^{2x} \, dx = \left[ \frac{x e^{2x}}{2} \right]_2^5 - \int_2^5 \frac{e^{2x}}{2} \, dx$$
$$= \left[ \frac{x e^{2x}}{2} - \frac{e^{2x}}{4} \right]_2^5$$
$$= \left( \frac{5 e^{10}}{2} - \frac{e^{10}}{4} \right) - \left( \frac{2 e^4}{2} - \frac{e^4}{4} \right)$$
$$= \left( \frac{10 e^{10} - e^{10}}{4} \right) - \left( \frac{4 e^4 - e^4}{4} \right)$$
$$= \frac{9 e^{10}}{4} - \frac{3 e^4}{4} = \frac{3}{4} \left( 3 e^{10} - e^4 \right)$$

---

### (c) [05 Marks]
**Question:** What is the difference between Gamma and Beta function?

**Solution:**

| Feature | Gamma Function $\Gamma(n)$ | Beta Function $B(m, n)$ |
| :--- | :--- | :--- |
| **Number of variables** | Function of **one** variable ($n$). | Function of **two** variables ($m, n$). |
| **Definition** | $\Gamma(n) = \int_0^{\infty} x^{n-1} e^{-x} \, dx$ | $B(m, n) = \int_0^1 x^{m-1}(1-x)^{n-1} \, dx$ |
| **Limits of integration** | $0$ to $\infty$ (unbounded/improper). | $0$ to $1$ (bounded). |
| **Type** | Generalization of the factorial ($n!$). | Represents a ratio of factorials/Gamma functions. |
| **Relation** | Independent definition. | $B(m, n) = \frac{\Gamma(m)\Gamma(n)}{\Gamma(m+n)}$ |