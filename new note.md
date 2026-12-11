## Page 1
Given that  ,  $$f(x) = 1 - x$$
$$
\begin{aligned}

R f'\left(\frac{1}{2}\right) &= \lim_{h \to 0} \frac{f\left(\frac{1}{2} + h\right) - f\left(\frac{1}{2}\right)}{h} \\
&= \lim_{h \to 0} \frac{1 - \left(\frac{1}{2} + h\right) - \left(1 - \frac{1}{2}\right)}{h} \\
&= \lim_{h \to 0} \frac{1 - \frac{1}{2} - h - 1 + \frac{1}{2}}{h} \\
&= \lim_{h \to 0} \frac{-h}{h} \\
&= \lim_{h \to 0} (-1) \\
&= -1
\end{aligned}
$$

---

## Page 2

### Odd Function
A function $f(x)$ is said to be odd if $f(-x) = -f(x)$.

Such as,
$$f(x) = x^3$$
$$\Rightarrow f(-x) = (-x)^3$$
$$\Rightarrow f(-x) = -x^3 = -f(x)$$
$$\therefore f(-x) = -f(x)$$

*(Note: $\text{i.e.} \rightarrow$ that is)*

---

### Problem 1:
Find the Domain & Range of the following function:
$$y = f(x) = \frac{1}{x - 2}$$

#### Solution:
Given that,
$$y = f(x) = \frac{1}{x - 2}$$

$f(x)$ is defined for all real values of $x$ except $x - 2 = 0$; i.e., $x = 2$.

Therefore, the Domain of the function is:
$$D_f = \mathbb{R} - \{2\} \quad \text{(Ans)}$$

---

## Page 3

### Problem 7:
Find the Domain & Range of $y = f(x) = \sqrt{4 - x^2}$.

#### Solution:
$y$ is defined for all real values of $x$, if:
$$4 - x^2 \ge 0$$
$$\Rightarrow 4 \ge x^2$$
$$\Rightarrow x^2 \le 4$$
$$\Rightarrow -2 \le x \le 2$$

Therefore, the Domain of the function is:
$$D_f = [-2, 2]$$

Again,
$$y = f(x) = \sqrt{4 - x^2} \quad \text{--- (i)}$$

In equation (i), the value of $y$ cannot be negative; i.e., the value of $y$ will be zero or positive ($y \ge 0$).

Now, from (i):
$$\Rightarrow y^2 = 4 - x^2 ; \quad \text{when } y \ge 0$$
$$\Rightarrow x^2 = 4 - y^2 ; \quad y \ge 0$$
$$\Rightarrow x = \pm\sqrt{4 - y^2} ; \quad y \ge 0$$

Here, the real value of $x$ will exist if:
$$4 - y^2 \ge 0 \quad \text{and} \quad y \ge 0$$
$$\Rightarrow y^2 \le 4 ; \quad y \ge 0$$
$$\Rightarrow -2 \le y \le 2 \quad \text{and} \quad y \ge 0$$
$$\Rightarrow 0 \le y \le 2$$

Therefore, the Range of the function is:
$$R_f = [0, 2] \quad \text{(Ans)}$$

---

## Page 4

$$\Rightarrow (1 - x^2)y_{n+2} - x y_{n+1}(2n + 1) - n^2 y_n = 0 \quad \text{[Proved]}$$

---

**Date:** 8 Sep 26  
### Maximum and Minimum Values of a Function

#### Increasing Function:
Example: $y = f(x) = x^2$ (for $x > 0$), $y = x^3$

For every increasing value of $x$, the value of $y$ is increased.

#### Decreasing Function:
Example: $y = f(x) = \frac{1}{x}$ (for $x > 0$)

For every increasing value of $x$, the value of $y$ is decreased.

---

## Page 5

Again,
$$\frac{\partial u}{\partial y} = \frac{1}{\sqrt{1 - \frac{x^2}{y^2}}} \cdot \left(-\frac{x^2}{y^2}\right) + \frac{1}{1 + \frac{y^2}{x^2}} \cdot \left(\frac{1}{x}\right)$$
$$\Rightarrow \frac{\partial u}{\partial y} = \frac{1}{\sqrt{\frac{y^2 - x^2}{y^2}}} \cdot \left(-\frac{x^2}{y^2}\right) + \frac{1}{\frac{x^2 + y^2}{x^2}} \cdot \left(\frac{1}{x}\right)$$
$$\Rightarrow \frac{\partial u}{\partial y} = -\frac{x^2}{y\sqrt{y^2 - x^2}} + \frac{x}{x^2 + y^2}$$
$$\Rightarrow y \frac{\partial u}{\partial y} = \frac{xy}{x^2 + y^2} - \frac{xy}{y\sqrt{y^2 - x^2}} \quad \text{--- (ii)}$$

Now, $(i) + (ii) \Rightarrow$
$$x \frac{\partial u}{\partial x} + y \frac{\partial u}{\partial y} = 0 \quad \text{(Ans)}$$

---

## Page 6

Since,
$$f\left(\frac{1}{2}\right) = 1 - \frac{1}{2} = \frac{1}{2}$$

Since, $\text{L.H.L.} = \text{R.H.L.} = f\left(\frac{1}{2}\right)$,  
Hence, the function is continuous at $x = \frac{1}{2}$.

### Alternative Solution:

**L.H.L.:**
$$\lim_{h \to 0} f\left(\frac{1}{2} - h\right) = \lim_{h \to 0} \left(\frac{1}{2} - h\right) = \frac{1}{2} \quad (h > 0)$$

**R.H.L.:**
$$\lim_{h \to 0} f\left(\frac{1}{2} + h\right) = \lim_{h \to 0} \left(1 - \frac{1}{2} + h\right) = 1 - \frac{1}{2} = \frac{1}{2} \quad (h > 0)$$

---

## Page 7

$$\Rightarrow \left\{ (1 - x^2)y_{n+2} - 2nx y_{n+1} + \frac{n(n-1)}{2}(-2)y_n \right\} - \left\{ x y_{n+1} + n y_n \right\} - m^2 y_n = 0$$
$$\Rightarrow (1 - x^2)y_{n+2} - 2nx y_{n+1} - n(n-1)y_n - x y_{n+1} - n y_n - m^2 y_n = 0$$
$$\Rightarrow (1 - x^2)y_{n+2} - 2nx y_{n+1} - n^2 y_n + n y_n - x y_{n+1} - n y_n - m^2 y_n = 0$$
$$\therefore (1 - x^2)y_{n+2} - (2n + 1)x y_{n+1} - (n^2 + m^2)y_n = 0 \quad \text{[Proved]}$$

---

## Page 8

Now, let's say,
$$y = f(x) = \frac{1}{x + 3}$$
$$\Rightarrow y = \frac{1}{x + 3}$$
$$\Rightarrow x + 3 = \frac{1}{y}$$
$$\therefore x = \frac{1}{y} - 3$$

$x$ is defined for all real values of $y$ except $y = 0$.

Therefore, the Range of the function is:
$$R_f = \mathbb{R} - \{0\} \quad \text{(Ans)}$$

---

### Problem 3:
Find the Domain & Range of $f(x) = \frac{1}{2x + 1}$.

#### Solution:
Given that,
$$f(x) = \frac{1}{2x + 1}$$

$f(x)$ is defined for all real values of $x$ except $2x + 1 = 0$; i.e., $x = -\frac{1}{2}$.

Therefore, the Domain of the function is:
$$D_f = \mathbb{R} - \left\{-\frac{1}{2}\right\}$$

---

## Page 9

$$\Rightarrow (1 - x^2)y_2 - x y_1 = 0 \quad \text{--- (i)}$$

Now, differentiating eq. (i) $n$ times with respect to $x$ by Leibniz's Theorem:
$$\left\{ (1 - x^2)y_{n+2} + {}^nC_1(-2x)y_{n+1} + {}^nC_2(-2)y_n \right\} - \left\{ x y_{n+1} + {}^nC_1(1)y_n \right\} = 0$$
$$\Rightarrow \left\{ (1 - x^2)y_{n+2} - 2nx y_{n+1} - n(n-1)y_n \right\} - \left\{ x y_{n+1} + n y_n \right\} = 0$$
$$\Rightarrow (1 - x^2)y_{n+2} - 2nx y_{n+1} - n(n-1)y_n - x y_{n+1} - n y_n = 0$$
$$\Rightarrow (1 - x^2)y_{n+2} - x y_{n+1}(2n + 1) - n^2 y_n = 0$$

---

## Page 10

**Date:** 1 Sep 26  
### Successive Differentiation

If $y = f(x)$, then:
* $\frac{dy}{dx}$ or $f'(x)$ or $y_1$ or $Df(x) \rightarrow$ 1st Differentiation
* $\frac{d^2y}{dx^2}$ or $f''(x)$ or $y_2$ or $D^2f(x) \rightarrow$ 2nd Differentiation
* $\frac{d^3y}{dx^3}$ or $f'''(x)$ or $y_3$ or $D^3f(x) \rightarrow$ 3rd Differentiation

### Leibniz's Theorem:
If $u$ and $v$ be two functions of $x$, then:
$$(uv)_n = u_n v + {}^nC_1 u_{n-1} v_1 + {}^nC_2 u_{n-2} v_2 + \dots + {}^nC_r u_{n-r} v_r + \dots + u v_n$$




## Page 11

### C.W (Class Work)

1. If $u = \sin^{-1}\left(\frac{x^2 + y^2}{x + y}\right)$, show that:
   $$x\frac{\partial u}{\partial x} + y\frac{\partial u}{\partial y} = \tan u$$

2. If $u = \frac{x^3 + y^3}{x - y}$, prove that:
   $$x\frac{\partial u}{\partial x} + y\frac{\partial u}{\partial y} = 2u$$
   *(Note: If $u = \sin^{-1}\left(\frac{x^3+y^3}{x-y}\right)$, then the right-hand side is $\tan 2u$; as written in the note, $u$ is a homogeneous function of degree $2$, so by Euler's theorem the result is $2u$.)*

---

## Page 12

### Differentiation Formulas

1. $\frac{d}{dx}(x^n) = nx^{n-1}$
2. $\frac{d}{dx}(c) = 0$
3. $\frac{d}{dx}(x) = 1$
4. $\frac{d}{dx}(\ln x) = \frac{1}{x}$
5. $\frac{d}{dx}(e^x) = e^x$
6. $\frac{d}{dx}(\sin x) = \cos x$
7. $\frac{d}{dx}(\cos x) = -\sin x$
8. $\frac{d}{dx}(\tan x) = \sec^2 x$
9. $\frac{d}{dx}(\cot x) = -\csc^2 x$
10. $\frac{d}{dx}(\sec x) = \sec x \tan x$
11. $\frac{d}{dx}(\csc x) = -\csc x \cot x$
12. $\frac{d}{dx}(\sin^{-1} x) = \frac{1}{\sqrt{1 - x^2}}$
13. $\frac{d}{dx}(\cos^{-1} x) = \frac{-1}{\sqrt{1 - x^2}}$
14. $\frac{d}{dx}(\tan^{-1} x) = \frac{1}{1 + x^2}$
15. $\frac{d}{dx}(\cot^{-1} x) = \frac{-1}{1 + x^2}$
16. $\frac{d}{dx}(\sec^{-1} x) = \frac{1}{x\sqrt{x^2 - 1}}$
17. $\frac{d}{dx}(\csc^{-1} x) = \frac{-1}{x\sqrt{x^2 - 1}}$

---

## Page 13

And the Range is:
$$R_f = \{-4, -1, 3\}$$

---

### Problem 9:
Find the Domain & Range of the function:
$$y = f(x) = \frac{x - 3}{2x + 1}$$

#### Solution:
Given that,
$$y = f(x) = \frac{x - 3}{2x + 1}$$

$y$ is defined for all real values of $x$ except $2x + 1 = 0$; i.e., $x = -\frac{1}{2}$.

Therefore, the domain of the function is:
$$D_f = \mathbb{R} - \left\{-\frac{1}{2}\right\} \quad \text{(Ans)}$$

Now,
$$y = \frac{x - 3}{2x + 1}$$
$$\Rightarrow y(2x + 1) = x - 3$$
$$\Rightarrow 2xy + y = x - 3$$
$$\Rightarrow 2xy - x = -3 - y$$
$$\Rightarrow x(2y - 1) = -3 - y$$
$$\therefore x = \frac{-3 - y}{2y - 1}$$

---

## Page 14

$$f\left(\frac{\pi}{2}\right) = 2 + \left(\frac{\pi}{2} - \frac{\pi}{2}\right)^2 = 2 + 0 = 2$$

Since,
$$\lim_{x \to \frac{\pi}{2}} f(x) = f\left(\frac{\pi}{2}\right)$$

Thus, the given function is continuous at $x = \frac{\pi}{2}$. $\quad \text{(Ans)}$

---

## Page 15

Again,
$$f''(x) = 12x - 18$$
$$f''(2) = 24 - 18 = 6$$

As $f''(2) > 0$,  
Therefore, the function is minimum at $x = 2$.

The minimum value is:
$$f(2) = 2(2)^3 - 9(2)^2 + 12(2) - 3$$
$$= 16 - 36 + 24 - 3$$
$$= 1$$

---

## Page 16

**Date:** 11 Aug 2026 | **Course:** Math 115

### Problem 8:
Find the Domain & Range of:
$$f(x) = \begin{cases} -4 ; & x < -2 \\ -1 ; & -2 \le x \le 2 \\ 3 ; & x > 2 \end{cases}$$

*(Side Note on Intervals:)*
* $1 < x < 2 \rightarrow (1, 2)$
* $1 \le x \le 2 \rightarrow [1, 2]$
* $1 < x \le 2 \rightarrow (1, 2]$
* $1 \le x < 2 \rightarrow [1, 2)$

#### Solution:
Here, for $y = -4 ; \quad x < -2$  
$\therefore y = -4$ when the value of $x$ will be in $(-\infty, -2)$.

Again, $y = -1 ; \quad -2 \le x \le 2$  
$\therefore y = -1$ when the value of $x$ will be in $[-2, 2]$.

Again, $y = 3 ; \quad x > 2$  
$\therefore y = 3$ when the value of $x$ will be in $(2, \infty)$.

Therefore, the domain of the function is:
$$D_f = (-\infty, -2) \cup [-2, 2] \cup (2, \infty) = (-\infty, \infty) = \mathbb{R}$$

---

## Page 17

### Problem 8:
Find $\frac{dy}{dx}$, where $y = \tan^{-1}\left(\frac{1}{\sqrt{x^2 - 1}}\right)$.

#### Solution:
Let, $x = \csc\theta \implies \theta = \csc^{-1} x$

Now,
$$y = \tan^{-1}\left(\frac{1}{\sqrt{x^2 - 1}}\right)$$
$$= \tan^{-1}\left(\frac{1}{\sqrt{\csc^2\theta - 1}}\right)$$
$$= \tan^{-1}\left(\frac{1}{\cot\theta}\right)$$
$$= \tan^{-1}(\tan\theta)$$
$$= \theta$$
$$= \csc^{-1} x$$

Differentiating with respect to $x$:
$$\therefore \frac{dy}{dx} = \frac{d}{dx}(\csc^{-1} x) = \frac{-1}{x\sqrt{x^2 - 1}} \quad \text{(Ans)}$$

---

## Page 18

### Problem 3:
If $u = (1 - 2xy + y^2)^{-1/2}$, prove that:
$$x\frac{\partial u}{\partial x} - y\frac{\partial u}{\partial y} = y^2 u^3$$

#### Solution:
Given that,
$$u = (1 - 2xy + y^2)^{-1/2}$$

Differentiating partially with respect to $x$:
$$\frac{\partial u}{\partial x} = -\frac{1}{2}(1 - 2xy + y^2)^{-3/2} \cdot (0 - 2 \cdot 1 \cdot y + 0)$$
$$= -\frac{1}{2}(1 - 2xy + y^2)^{-3/2} (-2y)$$
$$= y(1 - 2xy + y^2)^{-3/2}$$
$$\therefore x\frac{\partial u}{\partial x} = xy(1 - 2xy + y^2)^{-3/2} \quad \text{--- (i)}$$

Differentiating partially with respect to $y$:
$$\frac{\partial u}{\partial y} = -\frac{1}{2}(1 - 2xy + y^2)^{-3/2} \cdot (0 - 2x + 2y)$$
$$= -\frac{1}{2}(1 - 2xy + y^2)^{-3/2} \cdot 2(y - x)$$
$$= -(y - x)(1 - 2xy + y^2)^{-3/2} = (x - y)(1 - 2xy + y^2)^{-3/2}$$
$$\therefore y\frac{\partial u}{\partial y} = y(x - y)(1 - 2xy + y^2)^{-3/2} \quad \text{--- (ii)}$$

*(Rough Notes on Side:)*
* $\frac{d}{dx}(x^n) = nx^{n-1} \implies \frac{d}{dx}(x^{-1/2}) = -\frac{1}{2}x^{-\frac{1}{2}-1} = -\frac{1}{2}x^{-3/2}$
* $xy u^3 - y(x - y)u^3 = u^3 y (x - x + y) = u^3 y^2$

---

## Page 19

Since,
$$R f'\left(\frac{\pi}{2}\right) = L f'\left(\frac{\pi}{2}\right)$$

Hence, the given function is differentiable at $x = \frac{\pi}{2}$.

---

### Problem 2:
If $f(x) = \begin{cases} x ; & 0 \le x < \frac{1}{2} \\ 1 - x ; & \frac{1}{2} \le x < 1 \end{cases}$, is the function differentiable at $x = \frac{1}{2}$?

#### Solution:
Given that,
$$f(x) = \begin{cases} x ; & 0 \le x < \frac{1}{2} \\ 1 - x ; & \frac{1}{2} \le x < 1 \end{cases}$$

---

## Page 20

### Problem 2:
Show that the function $f(x) = x^3 - x^2 - 2x$ decreases at $x = 1$.

#### Solution:
Given that,
$$f(x) = x^3 - x^2 - 2x$$
$$f'(x) = 3x^2 - 2x - 2$$
$$f'(1) = 3(1)^2 - 2(1) - 2$$
$$= 3 - 2 - 2$$
$$= -1$$

As $f'(1) < 0$,  
Therefore, the function is decreasing at $x = 1$. $\quad \text{(Ans)}$


## Page 21

Also,
$$f\left(\frac{1}{2}\right) = 1 - \frac{1}{2} = \frac{1}{2}$$

Since,
$$\lim_{x \to \frac{1}{2}} f(x) = f\left(\frac{1}{2}\right)$$

Therefore, the function is continuous at $x = \frac{1}{2}$.

---

### Problem 1's Alternative Solution:

**L.H.L.:**
$$\begin{aligned}
\lim_{h \to 0} f\left(\frac{3}{2} - h\right) &= \lim_{h \to 0} \left\{ 3 - 2\left(\frac{3}{2} - h\right) \right\} \quad (h > 0) \\
&= \lim_{h \to 0} (3 - 3 + 2h) \\
&= 0
\end{aligned}$$

---

## Page 22

$$\begin{aligned}
L f'\left(\frac{1}{2}\right) &= \lim_{h \to 0} \frac{f\left(\frac{1}{2} - h\right) - f\left(\frac{1}{2}\right)}{-h} \quad (h > 0) \\
&= \lim_{h \to 0} \frac{\left(\frac{1}{2} - h\right) - \left(1 - \frac{1}{2}\right)}{-h} \\
&= \lim_{h \to 0} \frac{\frac{1}{2} - h - \frac{1}{2}}{-h} \\
&= \lim_{h \to 0} \frac{-h}{-h} \\
&= \lim_{h \to 0} (1) \\
&= 1
\end{aligned}$$

---

## Page 23

Now,
$$y = f(x) = \frac{1}{x - 2}$$
$$\Rightarrow y = \frac{1}{x - 2}$$
$$\Rightarrow x - 2 = \frac{1}{y}$$
$$\Rightarrow x = \frac{1}{y} + 2$$

$x$ is defined for all real values of $y$ except $y = 0$.

Therefore, the Range of the function is:
$$R_f = \mathbb{R} - \{0\} \quad \text{(Ans)}$$

---

### Problem 2:
Find the Domain & Range of the function:
$$f(x) = \frac{1}{x + 3}$$

#### Solution:
Given that,
$$f(x) = \frac{1}{x + 3}$$

$f(x)$ is defined for all real values of $x$ except $x + 3 = 0$; i.e., $x = -3$.

Therefore, the Domain of the function is:
$$D_f = \mathbb{R} - \{-3\}$$

---

## Page 24

### Differentiability

Condition for differentiability:
$$R f'(x) = L f'(x)$$
$$f'(x) = \lim_{h \to 0} \frac{f(x + h) - f(x)}{h}$$

### Problem 1:
If
$$f(x) = \begin{cases} 1 ; & x < 0 \\ 1 + \sin x ; & 0 \le x < \frac{\pi}{2} \\ 2 + \left(x - \frac{\pi}{2}\right)^2 ; & x \ge \frac{\pi}{2} \end{cases}$$
Discuss the differentiability of the function at $x = \frac{\pi}{2}$.

#### Solution:
Given that,
$$f(x) = \begin{cases} 1 ; & x < 0 \\ 1 + \sin x ; & 0 \le x < \frac{\pi}{2} \\ 2 + \left(x - \frac{\pi}{2}\right)^2 ; & x \ge \frac{\pi}{2} \end{cases}$$

**R.H.D. (Right-Hand Derivative):**
$$R f'\left(\frac{\pi}{2}\right) = \lim_{h \to 0} \frac{f\left(\frac{\pi}{2} + h\right) - f\left(\frac{\pi}{2}\right)}{h} \quad (h > 0)$$

---

## Page 25

$$\begin{aligned}
\Rightarrow \frac{1}{y}\frac{dy}{dx} &= \frac{d}{dx} \{ \tan x \ln(\sec x) \} \\
&= \tan x \frac{d}{dx}\{\ln(\sec x)\} + \ln(\sec x) \frac{d}{dx}(\tan x) \\
&= \tan x \cdot \frac{1}{\sec x} \cdot \sec x \tan x + \ln(\sec x)\sec^2 x \\
\Rightarrow \frac{1}{y}\frac{dy}{dx} &= \tan^2 x + \sec^2 x \ln(\sec x) \\
\Rightarrow \frac{dy}{dx} &= y \left[ \tan^2 x + \sec^2 x \ln(\sec x) \right] \\
&= (\sec x)^{\tan x} \left[ \tan^2 x + \sec^2 x \ln(\sec x) \right]
\end{aligned}$$

---

## Page 26

**Date:** 20 Aug 26  
### Continuity (অবিচ্ছিন্নতা)

#### Definition:
A function $f(x)$ is continuous at $x = a$ if the following conditions are satisfied:
1. $f$ is defined at $x = a$ (i.e., $f(a)$ exists).
2. $\lim_{x \to a} f(x) = f(a)$ (i.e., $\text{L.H.L.} = \text{R.H.L.} = f(a)$).

### Problem 1:
Examine the continuity of the function $f(x)$ at $x = \frac{3}{2}$, where:
$$f(x) = \begin{cases} 3 - 2x ; & 0 \le x < \frac{3}{2} \\ -3 - 2x ; & x \ge \frac{3}{2} \end{cases}$$

---

## Page 27

Now, $(i) - (ii) \Rightarrow$
$$\begin{aligned}
x\frac{\partial u}{\partial x} - y\frac{\partial u}{\partial y} &= xy(1 - 2xy + y^2)^{-3/2} - y(x - y)(1 - 2xy + y^2)^{-3/2} \\
&= y(1 - 2xy + y^2)^{-3/2} (x - x + y) \\
&= y^2 (1 - 2xy + y^2)^{-3/2} \\
&= y^2 \left\{ (1 - 2xy + y^2)^{-1/2} \right\}^3 \\
&= y^2 u^3 \quad \text{[Proved]}
\end{aligned}$$

---

## Page 28

$$\Rightarrow y_1 \sqrt{1 - x^2} = -my$$
$$\Rightarrow y_1^2 (1 - x^2) = m^2 y^2$$

Again differentiating with respect to $x$:
$$(1 - x^2) \cdot 2y_1 y_2 - 2x y_1^2 = m^2 \cdot 2y y_1$$
$$\Rightarrow (1 - x^2)y_2 - x y_1 = m^2 y \quad \text{[Dividing by } 2y_1\text{]}$$
$$\Rightarrow (1 - x^2)y_2 - x y_1 - m^2 y = 0 \quad \text{--- (i)}$$

Now, differentiate eq. (i) $n$ times by Leibniz's Theorem:
$$\left\{ (1 - x^2)y_{n+2} + {}^nC_1(-2x)y_{n+1} + {}^nC_2(-2)y_n \right\} - \left\{ x y_{n+1} + {}^nC_1(1)y_n \right\} - m^2 y_n = 0$$

*(Side Note on Combinations:)*
* ${}^nC_r = \frac{n!}{r!(n-r)!}$
* ${}^nC_1 = \frac{n!}{1!(n-1)!} = \frac{n(n-1)!}{1(n-1)!} = n$

---

## Page 29

### Concavity and Second Derivative Test (Graphs & Steps)

* **Graph 1 (Concave Up):** A U-shaped curve $y = f(x)$ opening upwards; slope changes from negative ($\frac{dy}{dx} < 0$) to positive ($\frac{dy}{dx} > 0$) around the minimum point.
* **Graph 2 (Concave Down):** An inverted U-shaped curve $y = f(x)$ opening downwards; slope changes from positive ($\frac{dy}{dx} > 0$) to negative ($\frac{dy}{dx} < 0$) around the maximum point.
* **Graph 3:** A continuous wave-like curve illustrating multiple local maxima and minima along the x-axis.

**Steps to find Maximum and Minimum values:**
1. Find $\frac{dy}{dx}$
2. Set $\frac{dy}{dx} = 0$
3. Solve for critical points: $x = a, b, c$
4. Evaluate the second derivative at critical points:
   * If $\left.\frac{d^2y}{dx^2}\right|_{x=a,b,c} > 0 \implies$ function has a **minimum** value.
   * If $\left.\frac{d^2y}{dx^2}\right|_{x=a,b,c} < 0 \implies$ function has a **maximum** value.

---

## Page 30

*(Continuation of R.H.D. from Page 24:)*
$$\begin{aligned}
R f'\left(\frac{\pi}{2}\right) &= \lim_{h \to 0} \frac{2 + \left(\frac{\pi}{2} + h - \frac{\pi}{2}\right)^2 - \left\{2 + \left(\frac{\pi}{2} - \frac{\pi}{2}\right)^2\right\}}{h} \\
&= \lim_{h \to 0} \frac{h^2}{h} \\
&= \lim_{h \to 0} h \\
&= 0
\end{aligned}$$

**L.H.D. (Left-Hand Derivative):**
$$\begin{aligned}
L f'\left(\frac{\pi}{2}\right) &= \lim_{h \to 0} \frac{f\left(\frac{\pi}{2} - h\right) - f\left(\frac{\pi}{2}\right)}{-h} \quad (h > 0) \\
&= \lim_{h \to 0} \frac{1 + \sin\left(\frac{\pi}{2} - h\right) - \left\{2 + \left(\frac{\pi}{2} - \frac{\pi}{2}\right)^2\right\}}{-h} \\
&= \lim_{h \to 0} \frac{1 + \cos h - 2}{-h}
\end{aligned}$$


## Page 31

$x$ is defined for all real numbers of $y$ except $2y - 1 = 0$; i.e., $y = \frac{1}{2}$.

Therefore, the range is:
$$R_f = \mathbb{R} - \left\{\frac{1}{2}\right\}$$

---

### Problem:
Find the Domain & Range of $y = \frac{|x|}{x}$.

#### Solution:
$y$ is defined for all real values of $x$ except $x = 0$.

Therefore, the domain is:
$$D_f = \mathbb{R} - \{0\}$$

Again,
$$y = \frac{|x|}{x} = \begin{cases} 1 ; & x > 0 \\ -1 ; & x < 0 \end{cases}$$

Therefore, the range is:
$$R_f = \{1, -1\} \quad \text{(Ans)}$$

---

## Page 32

*(Continuation of L.H.D. from Page 30:)*
$$\begin{aligned}
L f'\left(\frac{\pi}{2}\right) &= \lim_{h \to 0} \frac{-1 + \cos h}{-h} \\
&= \lim_{h \to 0} \frac{1 - \cos h}{h} \qquad \left[\because 1 - \cos\theta = 2\sin^2\frac{\theta}{2}\right] \\
&= \lim_{h \to 0} \frac{2\sin^2\frac{h}{2}}{h} \\
&= \lim_{h \to 0} \left\{ \left(\frac{\sin\frac{h}{2}}{\frac{h}{2}}\right)^2 \times \frac{h}{2} \right\} \\
&= \lim_{h \to 0} \left(\frac{\sin\frac{h}{2}}{\frac{h}{2}}\right)^2 \times \lim_{h \to 0} \frac{h}{2} \\
&= 1^2 \times 0 \\
&= 0
\end{aligned}$$

---

## Page 33

### Euler's Theorem on Homogeneous Function

#### Statement:
If $u$ is a homogeneous function of $x, y$ of order (degree) $n$, then:
$$x\frac{\partial u}{\partial x} + y\frac{\partial u}{\partial y} = nu$$

#### Proof:
Since $u$ is a homogeneous function of $x, y$ of order $n$, $u$ can be written in the form:
$$u = x^n f\left(\frac{y}{x}\right) \quad \text{--- (i)}$$

Differentiating (i) partially with respect to $x$, we get:
$$\frac{\partial u}{\partial x} = n x^{n-1} f\left(\frac{y}{x}\right) + x^n f'\left(\frac{y}{x}\right)\left(-\frac{y}{x^2}\right)$$
$$\Rightarrow \frac{\partial u}{\partial x} = n x^{n-1} f\left(\frac{y}{x}\right) - x^{n-2} y f'\left(\frac{y}{x}\right)$$
$$\Rightarrow x\frac{\partial u}{\partial x} = n x^n f\left(\frac{y}{x}\right) - x^{n-1} y f'\left(\frac{y}{x}\right) \quad \text{--- (ii)}$$

---

## Page 34

*(Continuation from Page 35:)*
$$\begin{aligned}
\therefore \frac{dy}{dx} &= \frac{d}{dx}\left(\tan^{-1}\sqrt{\frac{1 - x}{1 + x}}\right) \\
&= \frac{d}{dx}\left(\frac{1}{2}\cos^{-1} x\right) \\
&= \frac{1}{2} \frac{d}{dx}(\cos^{-1} x) \\
&= \frac{1}{2} \times \left(\frac{-1}{\sqrt{1 - x^2}}\right) \quad \text{(Ans)}
\end{aligned}$$

---

### Problem 6:
Find $\frac{dy}{dx}$ when $x = a(\theta + \sin\theta)$, $y = a(1 - \cos\theta)$.

#### Solution:
$$x = a(\theta + \sin\theta)$$
$$\Rightarrow \frac{dx}{d\theta} = a(1 + \cos\theta)$$

$$y = a(1 - \cos\theta)$$
$$\Rightarrow \frac{dy}{d\theta} = a(\sin\theta)$$

---

## Page 35

### Problem 5:
If $y = \tan^{-1}\sqrt{\frac{1 - x}{1 + x}}$, then find $\frac{dy}{dx}$.

*(Trigonometric Identities Noted at Top & Side:)*
* $2\sin^2\theta = 1 - \cos 2\theta \implies 2\sin^2\frac{\theta}{2} = 1 - \cos\theta$
* $2\cos^2\theta = 1 + \cos 2\theta \implies 2\cos^2\frac{\theta}{2} = 1 + \cos\theta$

#### Solution:
Let, $x = \cos\theta$

Then,
$$y = \tan^{-1}\sqrt{\frac{1 - \cos\theta}{1 + \cos\theta}}$$
$$= \tan^{-1}\sqrt{\frac{2\sin^2\frac{\theta}{2}}{2\cos^2\frac{\theta}{2}}}$$
$$= \tan^{-1}\left(\tan\frac{\theta}{2}\right)$$
$$= \frac{\theta}{2}$$

Now, since $x = \cos\theta \implies \theta = \cos^{-1} x$,
$$y = \frac{\theta}{2} = \frac{1}{2}\cos^{-1} x$$

---

## Page 36

*(Partial Derivative Definition at Top:)*
$$\frac{\partial z}{\partial y} = \lim_{\delta y \to 0} \frac{f(x, y + \delta y) - f(x, y)}{\delta y}$$

### Problem 1:
If $u = \sin^{-1}\left(\frac{x}{y}\right) + \tan^{-1}\left(\frac{y}{x}\right)$, then find the value of $x\frac{\partial u}{\partial x} + y\frac{\partial u}{\partial y}$.

#### Solution:
Given that,
$$u = \sin^{-1}\left(\frac{x}{y}\right) + \tan^{-1}\left(\frac{y}{x}\right)$$

Differentiating partially with respect to $x$:
$$\frac{\partial u}{\partial x} = \frac{1}{\sqrt{1 - \frac{x^2}{y^2}}} \cdot \frac{1}{y} + \frac{1}{1 + \frac{y^2}{x^2}} \cdot \left(-\frac{y}{x^2}\right)$$
$$\Rightarrow \frac{\partial u}{\partial x} = \frac{1}{\sqrt{\frac{y^2 - x^2}{y^2}}} \cdot \frac{1}{y} + \frac{1}{\frac{x^2 + y^2}{x^2}} \cdot \left(-\frac{y}{x^2}\right)$$
$$\Rightarrow \frac{\partial u}{\partial x} = \frac{1}{\sqrt{y^2 - x^2}} - \frac{y}{x^2 + y^2}$$
$$\Rightarrow x\frac{\partial u}{\partial x} = \frac{x}{\sqrt{y^2 - x^2}} - \frac{xy}{x^2 + y^2} \quad \text{--- (i)}$$

---

## Page 37

Since,
$$\text{L.H.L.} \neq \text{R.H.L.}$$

Hence, the function $f(x)$ is not continuous at $x = \frac{3}{2}$. $\quad \text{(Ans)}$

---

### Problem 2:
Consider the function:
$$f(x) = \begin{cases} x ; & 0 \le x < \frac{1}{2} \\ 1 - x ; & \frac{1}{2} \le x < 1 \end{cases}$$
Is the function continuous at $x = \frac{1}{2}$?

#### Solution:
From the question, clearly $\frac{1}{2} \in D_f$.

**L.H.L.:**
$$\lim_{x \to \frac{1}{2}^-} f(x) = \lim_{x \to \frac{1}{2}^-} x = \frac{1}{2}$$

**R.H.L.:**
$$\lim_{x \to \frac{1}{2}^+} f(x) = \lim_{x \to \frac{1}{2}^+} (1 - x) = 1 - \frac{1}{2} = \frac{1}{2}$$

---

## Page 38

### Problem 1:
If $y = \tan^{-1}\left(\frac{\sqrt{1 + x^2} - 1}{x}\right)$, find $\frac{dy}{dx}$.

#### Solution:
Let, $x = \tan\theta \implies \theta = \tan^{-1} x$

Now,
$$\begin{aligned}
\frac{\sqrt{1 + x^2} - 1}{x} &= \frac{\sqrt{1 + \tan^2\theta} - 1}{\tan\theta} \\
&= \frac{\sqrt{\sec^2\theta} - 1}{\tan\theta} \\
&= \frac{\sec\theta - 1}{\tan\theta} \\
&= \frac{\frac{1}{\cos\theta} - 1}{\frac{\sin\theta}{\cos\theta}} \\
&= \frac{\frac{1 - \cos\theta}{\cos\theta}}{\frac{\sin\theta}{\cos\theta}} \\
&= \frac{1 - \cos\theta}{\sin\theta} \\
&= \frac{2\sin^2\frac{\theta}{2}}{2\sin\frac{\theta}{2}\cos\frac{\theta}{2}} \\
&= \frac{\sin\frac{\theta}{2}}{\cos\frac{\theta}{2}} \\
&= \tan\frac{\theta}{2}
\end{aligned}$$

$$\therefore y = \tan^{-1}\left(\tan\frac{\theta}{2}\right)$$
$$\Rightarrow y = \frac{\theta}{2}$$
$$\Rightarrow y = \frac{1}{2}\tan^{-1} x$$

$$\therefore \frac{dy}{dx} = \frac{1}{2}\left(\frac{1}{1 + x^2}\right) \quad \text{(Ans)}$$

---

## Page 39

### Limit

#### Definition:
The number $l$ is said to be the limit of $f(x)$ at $x = a$ if for an arbitrarily (randomly) chosen positive number $\epsilon$, however small, there exists another positive number $\delta$ ($\delta > 0$) such that:
$$|f(x) - l| < \epsilon$$
for all values of $x$ satisfying $0 < |x - a| < \delta$; i.e., whenever $a - \delta < x < a + \delta$ with $x \neq a$. In such a case, we say that $f(x)$ tends to $l$ as $x$ tends to $a$ and write:
$$f(x) \to l \quad \text{as} \quad x \to a \quad \text{or} \quad \lim_{x \to a} f(x) = l$$

---

## Page 40

**Date:** 20 Aug 26

### Problem 2:
If
$$f(x) = \begin{cases} 1 + 2x ; & -\frac{1}{2} \le x < 0 \\ 1 - 2x ; & 0 < x \le \frac{1}{2} \\ -1 + 2x ; & x > \frac{1}{2} \end{cases}$$
Does the limit exist at $x = \frac{1}{2}$?

#### Solution:

**L.H.L.:**
$$\begin{aligned}
\lim_{x \to \frac{1}{2}^-} f(x) &= \lim_{x \to \frac{1}{2}^-} (1 - 2x) \\
&= \lim_{h \to 0} \left\{ 1 - 2\left(\frac{1}{2} - h\right) \right\} \quad (h > 0) \\
&= \lim_{h \to 0} (1 - 1 + 2h) \\
&= 0
\end{aligned}$$

**R.H.L.:**
$$\begin{aligned}
\lim_{x \to \frac{1}{2}^+} f(x) &= \lim_{x \to \frac{1}{2}^+} (-1 + 2x) \\
&= \lim_{h \to 0} \left\{ -1 + 2\left(\frac{1}{2} + h\right) \right\} \quad (h > 0) \\
&= \lim_{h \to 0} (-1 + 1 + 2h) \\
&= 0
\end{aligned}$$

$$\therefore \text{L.H.L.} = \text{R.H.L.}$$

Hence, the limit exists at $x = \frac{1}{2}$. $\quad \text{(Ans)}$

## Page 41

### Problem 1:
Find $\frac{dy}{dx}$ of $\sin x$ with respect to first principle.

*(Formulas Noted on Side:)*
* $f'(x) = \lim_{h \to 0} \frac{f(x + h) - f(x)}{h}$
* $\sin C - \sin D = 2\cos\frac{C + D}{2}\sin\frac{C - D}{2}$

#### Solution:
Here, $y = \sin x$

$$\begin{aligned}
\frac{d}{dx}(\sin x) &= \lim_{h \to 0} \frac{\sin(x + h) - \sin x}{h} \\
&= \lim_{h \to 0} \frac{2\cos\frac{x + h + x}{2} \cdot \sin\frac{x + h - x}{2}}{h} \\
&= \lim_{h \to 0} \frac{2\cos\frac{2x + h}{2} \cdot \sin\frac{h}{2}}{h} \\
&= \lim_{h \to 0} \cos\left(\frac{2x + h}{2}\right) \cdot \lim_{h \to 0} \frac{\sin\frac{h}{2}}{\frac{h}{2}} \\
&= \cos x \cdot 1 \qquad \left[\because \lim_{\theta \to 0} \frac{\sin\theta}{\theta} = 1\right] \\
&= \cos x
\end{aligned}$$

---

## Page 42

#### Solution:
Clearly, $\frac{\pi}{2} \in D_f$.

**L.H.L.:**
$$\lim_{x \to \frac{\pi}{2}^-} f(x) = \lim_{x \to \frac{\pi}{2}^-} (1 + \sin x) = 1 + \sin\frac{\pi}{2} = 1 + 1 = 2$$

**R.H.L.:**
$$\lim_{x \to \frac{\pi}{2}^+} f(x) = \lim_{x \to \frac{\pi}{2}^+} \left\{2 + \left(x - \frac{\pi}{2}\right)^2\right\} = 2 + \left(\frac{\pi}{2} - \frac{\pi}{2}\right)^2 = 2$$

Also,
$$f\left(\frac{\pi}{2}\right) = 2 + \left(\frac{\pi}{2} - \frac{\pi}{2}\right)^2 = 2$$

Hence, the function is continuous at $x = \frac{\pi}{2}$.

---

## Page 43

### Problem 9:
Differentiate $y = \sin\left(2\tan^{-1}\sqrt{\frac{1 - x}{1 + x}}\right)$ with respect to $x$.

#### Solution:
Let, $x = \cos\theta \implies \theta = \cos^{-1} x$

$$\begin{aligned}
y &= \sin\left(2\tan^{-1}\sqrt{\frac{1 - \cos\theta}{1 + \cos\theta}}\right) \\
\Rightarrow y &= \sin\left(2\tan^{-1}\sqrt{\frac{2\sin^2\frac{\theta}{2}}{2\cos^2\frac{\theta}{2}}}\right) \\
\Rightarrow y &= \sin\left(2\tan^{-1}\left(\tan\frac{\theta}{2}\right)\right) \\
\Rightarrow y &= \sin\theta \\
\Rightarrow y &= \sin(\cos^{-1} x)
\end{aligned}$$

Differentiating with respect to $x$:
$$\begin{aligned}
\therefore \frac{dy}{dx} &= \cos(\cos^{-1} x) \cdot \left(\frac{-1}{\sqrt{1 - x^2}}\right) \\
&= \frac{-x}{\sqrt{1 - x^2}} \quad \text{(Ans)}
\end{aligned}$$

---

## Page 44

### Problem 2:
Find $\frac{dy}{dx}$ of $\cos x$ with respect to first principle.

*(Formula Noted at Top:)*
* $\cos C - \cos D = 2\sin\frac{C + D}{2}\sin\frac{D - C}{2}$

#### Solution:
Here, $y = \cos x$

$$\begin{aligned}
\frac{d}{dx}(\cos x) &= \lim_{h \to 0} \frac{\cos(x + h) - \cos x}{h} \\
&= \lim_{h \to 0} \frac{2\sin\frac{x + h + x}{2} \sin\frac{x - (x + h)}{2}}{h} \\
&= \lim_{h \to 0} \frac{2\sin\left(\frac{2x + h}{2}\right) \sin\left(-\frac{h}{2}\right)}{h} \\
&= \lim_{h \to 0} \sin\left(\frac{2x + h}{2}\right) \times (-1) \lim_{h \to 0} \frac{\sin\frac{h}{2}}{\frac{h}{2}} \\
&= \sin x \times (-1) \cdot 1 \\
&= -\sin x
\end{aligned}$$

---

## Page 45

$$\begin{aligned}
\frac{\partial u}{\partial y} &= \frac{1}{x^2 + y^2} \cdot (2y) \\
\Rightarrow \frac{\partial u}{\partial y} &= \frac{2y}{x^2 + y^2} \\
\Rightarrow \frac{\partial^2 u}{\partial y^2} &= \frac{(x^2 + y^2)(2) - 2y(2y)}{(x^2 + y^2)^2} \\
\Rightarrow \frac{\partial^2 u}{\partial y^2} &= \frac{2x^2 + 2y^2 - 4y^2}{(x^2 + y^2)^2} \\
&= \frac{2x^2 - 2y^2}{(x^2 + y^2)^2} \quad \text{--- (ii)}
\end{aligned}$$

Now, $(i) + (ii) \Rightarrow$
$$\frac{\partial^2 u}{\partial x^2} + \frac{\partial^2 u}{\partial y^2} = \frac{2y^2 - 2x^2 + 2x^2 - 2y^2}{(x^2 + y^2)^2}$$
$$\therefore \frac{\partial^2 u}{\partial x^2} + \frac{\partial^2 u}{\partial y^2} = 0 \quad \text{(Ans)}$$

---

## Page 46

### Problem 6:
Find Domain & Range of the given function:
$$y = f(x) = \frac{x^2 - 16}{x - 4}$$

#### Solution:
Given that, $y = f(x) = \frac{x^2 - 16}{x - 4}$

$y$ is defined for all real values of $x$ except $x - 4 = 0$; i.e., $x = 4$.

Therefore, the domain of the function is:
$$D_f = \mathbb{R} - \{4\}$$

Again,
$$\begin{aligned}
y &= \frac{x^2 - 16}{x - 4} \\
\Rightarrow y &= \frac{x^2 - 4^2}{x - 4} \\
\Rightarrow y &= \frac{(x + 4)(x - 4)}{x - 4} \\
\Rightarrow y &= x + 4 \quad (x \neq 4)
\end{aligned}$$

When $x = 4$, $y = 4 + 4 = 8$. Since $x \neq 4$, $y$ cannot be $8$.

Therefore, the Range of the function is:
$$R_f = \mathbb{R} - \{8\}$$

---

## Page 47

For $x = 0$, $y = f(0) = 0$.  
The origin of the axis is $O(0, 0)$, a single point.

For $x > 0$, $y = f(x) = x + 2$:

| $x$ | $0$ | $1$ | $2$ | $3$ | $\dots$ |
| :--- | :---: | :---: | :---: | :---: | :---: |
| $y$ | $2$ | $3$ | $4$ | $5$ | $\dots$ |

The Domain for this branch is $(0, \infty)$ and the Range is $(2, \infty)$.  
Therefore, we get a straight line $CD$ where $C(0, 2)$ is excluded.

---

## Page 48

Again,
$$\sin x = \frac{2t}{1 + t^2}$$
$$\Rightarrow x = \sin^{-1}\left(\frac{2t}{1 + t^2}\right)$$
$$\Rightarrow x = 2\tan^{-1} t$$
$$\Rightarrow \frac{dx}{dt} = \frac{2}{1 + t^2}$$

Now,
$$\frac{dy}{dx} = \frac{dy/dt}{dx/dt} = \frac{\frac{2}{1 + t^2}}{\frac{2}{1 + t^2}} = 1 \quad \text{(Ans)}$$

---

## Page 49

Again,
$$f''(x) = 12x - 18$$
$$f''(1) = 12(1) - 18 = -6$$

As $f''(1) < 0$,  
Therefore, the function is maximum at $x = 1$.

The maximum value is:
$$f(1) = 2(1)^3 - 9(1)^2 + 12(1) - 3$$
$$= 2 - 9 + 12 - 3$$
$$= 2$$

---

## Page 50

### Differentiation Formulas (Continued)

18. $\frac{d}{dx}(uv) = u\frac{dv}{dx} + v\frac{du}{dx}$
19. $\frac{d}{dx}\left(\frac{u}{v}\right) = \frac{v\frac{du}{dx} - u\frac{dv}{dx}}{v^2}$
20. $\frac{d}{dx}(a^x) = a^x \ln a$

---

### Problem 3:
Differentiate $(\sec x)^{\tan x}$ with respect to $x$.

#### Solution:
Let, $y = (\sec x)^{\tan x}$

Taking $\ln$ on both sides:
$$\Rightarrow \ln y = \ln (\sec x)^{\tan x}$$
$$\Rightarrow \ln y = \tan x \ln(\sec x)$$


## Page 51

### Problem 2:
If $u = \log(x^2 + y^2)$, then show that:
$$\frac{\partial^2 u}{\partial x^2} + \frac{\partial^2 u}{\partial y^2} = 0$$

#### Solution:
Given that,
$$u = \log(x^2 + y^2)$$

Differentiating partially with respect to $x$:
$$\frac{\partial u}{\partial x} = \frac{1}{x^2 + y^2} \cdot (2x)$$
$$\Rightarrow \frac{\partial u}{\partial x} = \frac{2x}{x^2 + y^2}$$
$$\Rightarrow \frac{\partial^2 u}{\partial x^2} = \frac{(x^2 + y^2) \cdot (2) - 2x(2x)}{(x^2 + y^2)^2}$$
$$= \frac{2x^2 + 2y^2 - 4x^2}{(x^2 + y^2)^2}$$
$$= \frac{2y^2 - 2x^2}{(x^2 + y^2)^2} \quad \text{--- (i)}$$

*(Rough Notes on Side:)*
* $\frac{d}{dx}\left(\frac{u}{v}\right) = \frac{v\frac{du}{dx} - u\frac{dv}{dx}}{v^2}$
* $\frac{\partial}{\partial x}(x + y) = 1 + 0$

---

## Page 52

### Problem 2:
Verify Rolle's Theorem for the function $f(x) = x^2 + 5x - 6$ in the interval $[-6, 1]$.

#### Solution:
$$f(-6) = (-6)^2 + 5(-6) - 6$$
$$= 36 - 30 - 6$$
$$= 0$$

$$f(1) = (1)^2 + 5(1) - 6$$
$$= 1 + 5 - 6$$
$$= 0$$

$$\therefore f(-6) = f(1)$$

---

## Page 53

### Problem 1:
Distinction between $\lim_{x \to a} f(x)$ and $f(a)$.

#### Solution:
The statement $\lim_{x \to a} f(x)$ is a statement about the value of $f(x)$ when $x$ has any value arbitrarily near to $a$, except $a$ itself.

But $f(a)$ stands for the value of $f(x)$ when $x$ is exactly equal to $a$, obtained either by the definition of the function at $a$, or else by substitution of $a$ for $x$ in the expression $f(x)$ when it exists.

---

## Page 54

### Alternate Solution

**L.H.L.:**
$$\begin{aligned}
\lim_{h \to 0} f\left(\frac{\pi}{2} - h\right) &= \lim_{h \to 0} \left[ 1 + \sin\left(\frac{\pi}{2} - h\right) \right] \quad (h > 0) \\
&= \lim_{h \to 0} (1 + \cos h) \\
&= 1 + 1 \\
&= 2
\end{aligned}$$

**R.H.L.:**
$$\begin{aligned}
\lim_{h \to 0} f\left(\frac{\pi}{2} + h\right) &= \lim_{h \to 0} \left[ 2 + \left(\frac{\pi}{2} + h - \frac{\pi}{2}\right)^2 \right] \quad (h > 0) \\
&= \lim_{h \to 0} (2 + h^2) \\
&= 2
\end{aligned}$$

---

## Page 55

*(Continuation of Proof from Page 33:)*
Again, differentiating (i) partially with respect to $y$:
$$\frac{\partial u}{\partial y} = x^n f'\left(\frac{y}{x}\right)\left(\frac{1}{x}\right)$$
$$\Rightarrow \frac{\partial u}{\partial y} = x^{n-1} f'\left(\frac{y}{x}\right)$$
$$\therefore y\frac{\partial u}{\partial y} = x^{n-1} y f'\left(\frac{y}{x}\right) \quad \text{--- (iii)}$$

Now, $(ii) + (iii) \Rightarrow$
$$x\frac{\partial u}{\partial x} + y\frac{\partial u}{\partial y} = n x^n f\left(\frac{y}{x}\right)$$
$$= nu \quad \text{[Proved]}$$

---

## Page 56

### Even Function & Odd Function

If $f(-x)$ is equal to $-f(x)$, then it is an **odd function**. It is denoted by:
$$f(-x) = -f(x) \rightarrow \text{odd function}$$

Again, if $f(-x)$ is equal to $f(x)$, then it is an **even function**. It is denoted by:
$$f(-x) = f(x) \rightarrow \text{even function}$$

#### Even Function:
A function $f(x)$ is said to be even if $f(-x) = f(x)$.

Such as,
$$f(x) = x^2$$
$$\Rightarrow f(-x) = (-x)^2$$
$$\Rightarrow f(-x) = x^2 = f(x)$$
$$\therefore f(-x) = f(x)$$

---

## Page 57

$$y = x^3 + 6x^2 - 15x + 5$$
$$f'(x) = 3x^2 + 12x - 15 + 0 = 3x^2 + 12x - 15$$

Now,
$$3x^2 + 12x - 15 = 0$$
$$\Rightarrow 3(x^2 + 4x - 5) = 0$$
$$\Rightarrow x^2 + 5x - x - 5 = 0$$
$$\Rightarrow x(x + 5) - 1(x + 5) = 0$$
$$\therefore (x + 5)(x - 1) = 0$$

Either,
$$x + 5 = 0 \implies x = -5$$
Or,
$$x - 1 = 0 \implies x = 1$$

Now,
$$f''(x) = 6x + 12$$
$$f''(-5) = -30 + 12 = -18$$

As $f''(-5) < 0$,  
$\therefore x = -5$ is the maximum point.

$\therefore$ The maximum value is:
$$f(-5) = (-5)^3 + 6(-5)^2 - 15(-5) + 5$$
$$= -125 + 150 + 75 + 5$$
$$= 105$$

---

## Page 58

#### Solution:
From the question, clearly $\frac{3}{2} \in D_f$.  
*(Domain: $D_f = \left[0, \frac{3}{2}\right) \cup \left[\frac{3}{2}, \infty\right) = [0, \infty)$)*

**L.H.L.:**
$$\lim_{x \to \frac{3}{2}^-} f(x) = \lim_{x \to \frac{3}{2}^-} (3 - 2x) = 3 - 2\left(\frac{3}{2}\right) = 0$$

**R.H.L.:**
$$\lim_{x \to \frac{3}{2}^+} f(x) = \lim_{x \to \frac{3}{2}^+} (-3 - 2x) = -3 - 2\left(\frac{3}{2}\right) = -6$$

Also,
$$f\left(\frac{3}{2}\right) = -3 - 2\left(\frac{3}{2}\right) = -6$$

---

## Page 59

### Leibniz's Theorem:
If $u$ and $v$ be functions of $x$, then:
$$(uv)_n = u_n v + {}^nC_1 u_{n-1} v_1 + {}^nC_2 u_{n-2} v_2 + \dots + {}^nC_r u_{n-r} v_r + \dots + u v_n$$

---

### Problem 1:
If $y = e^{m\cos^{-1} x}$, then prove that:
$$(1 - x^2)y_{n+2} - (2n + 1)x y_{n+1} - (n^2 + m^2)y_n = 0$$

#### Solution:
Given that,
$$y = e^{m\cos^{-1} x}$$

Differentiate with respect to $x$:
$$y_1 = e^{m\cos^{-1} x} \cdot \frac{-m}{\sqrt{1 - x^2}}$$
$$\Rightarrow y_1 \sqrt{1 - x^2} = -m e^{m\cos^{-1} x}$$

---

## Page 60

### Problem 3:
Find the maximum and minimum value of the function $f(x) = 2x^3 - 9x^2 + 12x - 3$.

#### Solution:
Given that,
$$f(x) = 2x^3 - 9x^2 + 12x - 3$$
$$\therefore f'(x) = 6x^2 - 18x + 12 - 0$$

Now,
$$f'(x) = 0$$
$$\Rightarrow 6x^2 - 18x + 12 = 0$$
$$\Rightarrow 6(x^2 - 3x + 2) = 0$$
$$\Rightarrow x^2 - 3x + 2 = 0$$
$$\Rightarrow x^2 - 2x - x + 2 = 0$$
$$\Rightarrow x(x - 2) - 1(x - 2) = 0$$
$$\therefore (x - 2)(x - 1) = 0$$
$$\therefore x = 1, 2$$


## Page 61

Now, let's say,
$$y = f(x) = \frac{1}{2x + 1}$$
$$\Rightarrow y = \frac{1}{2x + 1}$$
$$\Rightarrow 2x + 1 = \frac{1}{y}$$
$$\Rightarrow 2x = \frac{1}{y} - 1$$
$$\therefore x = \frac{1}{2y} - \frac{1}{2}$$

$x$ gives real values for all real values of $y$ except $y = 0$.

Therefore, the Range of the function is:
$$R_f = \mathbb{R} - \{0\} \quad \text{(Ans)}$$

---

### Problem 4:
Find Domain & Range of $y = \frac{|x|}{x}$.

#### Solution:
$y$ is defined for all real values of $x$ except $x = 0$.

Therefore, the domain of the function is:
$$D_f = \mathbb{R} - \{0\}$$

---

## Page 62

**Date:** 15/09/26  
### Partial Derivatives

#### Definition:
Let $z = f(x, y)$ be a function of two independent variables $x$ and $y$. If we keep $y$ constant and $x$ varies, then $z$ becomes a function of $x$ only. The derivative of $z$ with respect to $x$ is called the partial derivative of $z$ with respect to $x$ and is denoted by symbols $\frac{\partial z}{\partial x}$, $\frac{\partial f}{\partial x}$, $f_x(x, y)$, etc.

Then,
$$\frac{\partial z}{\partial x} = \lim_{\delta x \to 0} \frac{f(x + \delta x, y) - f(x, y)}{\delta x}$$

Similarly, the partial derivative of $z$ with respect to $y$ keeping $x$ as constant is denoted by $\frac{\partial z}{\partial y}$, $\frac{\partial f}{\partial y}$, $f_y(x, y)$, etc.

---

## Page 63

Again,
$$y = \frac{|x|}{x} = \begin{cases} \frac{+x}{x} = 1 ; & x > 0 \\ \frac{-x}{x} = -1 ; & x < 0 \end{cases}$$
$$= \{1, -1\}$$

Therefore, the Range of the function is:
$$R_f = \{-1, 1\}$$

---

### Problem 5:
Find the Domain & Range of:
$$f(x) = \begin{cases} 5 ; & 0 < x < 1 \\ 10 ; & 1 < x \le 2 \\ 15 ; & 2 < x \le 3 \end{cases}$$

#### Solution:

**Domain:**
$$(0 < x < 1) \cup (1 < x \le 2) \cup (2 < x \le 3)$$
$$= (0, 1) \cup (1, 2] \cup (2, 3]$$
$$= (0, 1) \cup (1, 3]$$

**Range:**
$$R_f = \{5, 10, 15\}$$

---

## Page 64

*(Continuation of Problem 6 from Page 34:)*
$$\begin{aligned}
\frac{dy}{dx} &= \frac{dy/d\theta}{dx/d\theta} \\
&= \frac{a\sin\theta}{a(1 + \cos\theta)} \\
&= \frac{2\sin\frac{\theta}{2}\cos\frac{\theta}{2}}{2\cos^2\frac{\theta}{2}} \\
&= \tan\frac{\theta}{2} \quad \text{(Ans)}
\end{aligned}$$

---

### Problem 7:
Find $\frac{dy}{dx}$ when $\tan y = \frac{2t}{1 - t^2}$ and $\sin x = \frac{2t}{1 + t^2}$.

*(Inverse Trigonometric Formula Noted on Side:)*
$$2\tan^{-1} x = \tan^{-1}\left(\frac{2x}{1 - x^2}\right) = \sin^{-1}\left(\frac{2x}{1 + x^2}\right) = \cos^{-1}\left(\frac{1 - x^2}{1 + x^2}\right)$$

#### Solution:
$$\tan y = \frac{2t}{1 - t^2}$$
$$\Rightarrow y = \tan^{-1}\left(\frac{2t}{1 - t^2}\right)$$
$$\Rightarrow y = 2\tan^{-1} t$$
$$\Rightarrow \frac{dy}{dt} = \frac{2}{1 + t^2}$$

---

## Page 65

**Date:** 22/09/26

### Problem:
Find the domain & range of $f(x) = \frac{x - 3}{2x + 1}$.

#### Solution:
Given that,
$$y = f(x) = \frac{x - 3}{2x + 1}$$

$f(x)$ is defined for all real numbers of $x$ except $2x + 1 = 0$; i.e., $x = -\frac{1}{2}$.

Therefore, the domain is:
$$D_f = \mathbb{R} - \left\{-\frac{1}{2}\right\}$$

Again,
$$y = \frac{x - 3}{2x + 1}$$
$$\Rightarrow 2xy + y = x - 3$$
$$\Rightarrow x - 2xy = y + 3$$
$$\Rightarrow x(1 - 2y) = y + 3$$
$$\Rightarrow x = \frac{y + 3}{1 - 2y}$$

---

## Page 66

The function is differentiable for all values of $x$ in the open interval $(-1, 1)$.

If a function is differentiable, then it is continuous.  
$\therefore$ The function will be continuous in the closed interval $[-1, 1]$.

$\therefore$ The conditions of Rolle's Theorem are satisfied.

---

## Page 67

### General Theorems
* Rolle's Theorem
* Mean Value Theorem
* Taylor's Theorem
* Maclaurin's Theorem

---

### Rolle's Theorem

#### Statement:
If a function $y = f(x)$ is:
1. Continuous in the closed interval $[a, b]$,
2. Differentiable in the open interval $(a, b)$,
3. $f(a) = f(b)$,

then there exists at least one value $c$ of $x$ between $a$ and $b$ (i.e., $c \in (a, b)$) such that:
$$f'(c) = 0$$

---

## Page 68

**R.H.L.:**
$$\begin{aligned}
\lim_{h \to 0} f\left(\frac{3}{2} + h\right) &= \lim_{h \to 0} \left\{ -3 - 2\left(\frac{3}{2} + h\right) \right\} \quad (h > 0) \\
&= \lim_{h \to 0} (-3 - 3 - 2h) \\
&= -6
\end{aligned}$$

Also,
$$f\left(\frac{3}{2}\right) = -3 - 2\left(\frac{3}{2}\right) = -6$$

Since $\text{L.H.L.} \neq \text{R.H.L.}$,  
Hence, the function is not continuous at $x = \frac{3}{2}$. $\quad \text{(Ans)}$

---

### Problem 3:
If
$$f(x) = \begin{cases} 1 ; & x < 0 \\ 1 + \sin x ; & 0 \le x < \frac{\pi}{2} \\ 2 + \left(x - \frac{\pi}{2}\right)^2 ; & x \ge \frac{\pi}{2} \end{cases}$$
Discuss the continuity of the function at $x = \frac{\pi}{2}$.

---

## Page 69

### Problem 1:
Show that the function $f(x) = x^3 - 3x^2 + 3x$ increases at $x = 2$.

*(Condition Box on Side:)*
* $f'(x) > 0 \rightarrow \text{Increasing}$
* $f'(x) < 0 \rightarrow \text{Decreasing}$

#### Solution:
Let's say,
$$y = f(x) = x^3 - 3x^2 + 3x$$
$$\Rightarrow \frac{dy}{dx} = f'(x) = 3x^2 - 6x + 3$$
$$\therefore f'(2) = 3(2)^2 - 6(2) + 3$$
$$= 12 - 12 + 3$$
$$= 3 > 0$$

Therefore, the function is increasing at $x = 2$.

---

## Page 70

**Date:** 27/10/26  
### Homogeneous Function

#### Definition:
A function $f(x, y)$ is said to be a homogeneous function in which the power (degree) of each term is the same. A function $f(x, y)$ is a homogeneous function of order (degree) $n$ if the degree of each of its terms in $x$ and $y$ is equal to $n$.

Thus,
$$a_0 x^n + a_1 x^{n-1} y + a_2 x^{n-2} y^2 + \dots + a_{n-1} x y^{n-1} + a_n y^n$$
is a homogeneous function of order $n$.

#### Example:
The function
$$x^3 \left[ 1 + \frac{y}{x} + 3\left(\frac{y}{x}\right)^2 + 5\left(\frac{y}{x}\right)^3 \right]$$
is a homogeneous function of order $3$.


## Page 71

### Mean Value Theorem

#### Statement:
If a function $y = f(x)$ is:
1. Continuous in the closed interval $[a, b]$,
2. Differentiable in the open interval $(a, b)$,

then there exists at least one value $c$ of $x$ between $a$ and $b$ (i.e., $c \in (a, b)$) such that:
$$f'(c) = \frac{f(b) - f(a)}{b - a}$$

---

### Problem 1:
Verify Rolle's Theorem for the function $f(x) = x^2$ in the interval $[-1, 1]$.

#### Solution:
$$f(-1) = (-1)^2 = 1$$
$$f(1) = (1)^2 = 1$$
$$\therefore f(-1) = f(1)$$

---

## Page 72

*(Continuation of Maximum & Minimum Problem from Page 57:)*
Again,
$$f''(x) = 6x + 12$$
$$f''(1) = 6(1) + 12 = 18$$

As $f''(1) > 0$,  
$\therefore x = 1$ is the minimum point.

$\therefore$ The minimum value is:
$$f(1) = x^3 + 6x^2 - 15x + 5 \quad \text{at } x = 1$$
$$= (1)^3 + 6(1)^2 - 15(1) + 5$$
$$= 1 + 6 - 15 + 5$$
$$= 7 - 10$$
$$= -3$$

---

## Page 73

*(Continuation of Problem 1 from Page 71:)*
**Right-Hand Derivative ($R f'(x)$):**
$$\begin{aligned}
R f'(x) &= \lim_{h \to 0^+} \frac{f(x + h) - f(x)}{h} \\
&= \lim_{h \to 0^+} \frac{(x + h)^2 - x^2}{h} \\
&= \lim_{h \to 0^+} \frac{x^2 + 2xh + h^2 - x^2}{h} \\
&= \lim_{h \to 0^+} \frac{h(2x + h)}{h} \\
&= \lim_{h \to 0^+} (2x + h) \\
&= 2x
\end{aligned}$$

**Left-Hand Derivative ($L f'(x)$):**
$$\begin{aligned}
L f'(x) &= \lim_{h \to 0^-} \frac{f(x - h) - f(x)}{-h} \\
&= \lim_{h \to 0^-} \frac{(x - h)^2 - x^2}{-h} \\
&= \lim_{h \to 0^-} \frac{x^2 - 2xh + h^2 - x^2}{-h} \\
&= \lim_{h \to 0^-} \frac{-h(2x - h)}{-h} \\
&= \lim_{h \to 0^-} (2x - h) \\
&= 2x
\end{aligned}$$

---

## Page 74

**Date:** 4 Aug 2026 | **Course:** Math 115  
### Function

#### Definition of Function:
If $A$ and $B$ are two non-empty sets and $f$ is a rule that assigns a unique element $y \in B$ for each $x \in A$, then $f$ is called a function from the set $A$ to the set $B$. It is denoted by:
$$f: A \rightarrow B$$

#### Domain, Co-domain & Range:
Let $f: A \rightarrow B$ be a function. Then $A$ is called the **domain** of $f$, $B$ is called the **co-domain** of $f$, and the subset in $B$ of all $f$-related elements (or images) is called the **range** of the function.

---

## Page 75

### Problem 2:
If $y = \sin^{-1} x$, then prove that:
$$(1 - x^2)y_{n+2} - (2n + 1)x y_{n+1} - n^2 y_n = 0$$

*(Side Note on Combinations:)*
$${}^nC_2 = \frac{n!}{2!(n - 2)!} = \frac{n(n - 1)(n - 2)!}{2!(n - 2)!} = \frac{n(n - 1)}{2}$$

#### Solution:
Given that,
$$y = \sin^{-1} x$$

Differentiate with respect to $x$:
$$y_1 = \frac{1}{\sqrt{1 - x^2}}$$
$$\Rightarrow y_1 \sqrt{1 - x^2} = 1$$
$$\Rightarrow y_1^2 (1 - x^2) = 1$$
$$\Rightarrow y_1^2 (1 - x^2) - 1 = 0 \quad \text{--- (i)}$$

---

## Page 76

*(Continuation of Problem 9 from Page 13:)*
$x$ is defined for all real values of $y$ except $2y - 1 = 0 \implies 2y = 1 \implies y = \frac{1}{2}$.
$$\therefore R_f = \mathbb{R} - \left\{\frac{1}{2}\right\} \quad \text{(Ans)}$$

---

### Problem 10:
Sketch the graph of:
$$f(x) = \begin{cases} -1 ; & x < 0 \\ 0 ; & x = 0 \\ x + 2 ; & x > 0 \end{cases}$$

#### Solution:
Let $y = f(x) = -1$ when $x < 0$:

| $x$ | $\dots$ | $-2$ | $-1$ | $0$ |
| :--- | :---: | :---: | :---: | :---: |
| $y$ | $\dots$ | $-1$ | $-1$ | $-1$ |

For $x < 0$, i.e., domain of $x$ is $(-\infty, 0)$, $y = -1$ is an infinite straight line $AB$ (part is shown, excluding $(0, -1)$).








---
---
---
---
---




# Math 115: Differential Calculus
---

## Part 1: Function, Domain & Range
**Date:** 4 Aug 2026 | **Course:** Math 115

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

#### Problem 10:
Sketch the graph of:
$$f(x) = \begin{cases} -1 ; & x < 0 \\ 0 ; & x = 0 \\ x + 2 ; & x > 0 \end{cases}$$

**Solution:**
1. **For $x < 0$:** Let $y = f(x) = -1$.
   | $x$ | $\dots$ | $-2$ | $-1$ | $0$ |
   | :--- | :---: | :---: | :---: | :---: |
   | $y$ | $\dots$ | $-1$ | $-1$ | $-1$ |

   For $x < 0$, i.e., domain of $x$ is $(-\infty, 0)$, $y = -1$ is an infinite straight line $AB$ (part is shown, excluding $(0, -1)$).

2. **For $x = 0$:** $y = f(0) = 0$. The origin of the axis is $O(0, 0)$, a single point.

3. **For $x > 0$:** $y = f(x) = x + 2$.
   | $x$ | $0$ | $1$ | $2$ | $3$ | $\dots$ |
   | :--- | :---: | :---: | :---: | :---: | :---: |
   | $y$ | $2$ | $3$ | $4$ | $5$ | $\dots$ |

   The Domain for this branch is $(0, \infty)$ and the Range is $(2, \infty)$. Therefore, we get a straight line $CD$ where $C(0, 2)$ is excluded.



---

## Part 2: Limit & Continuity
**Date:** 20 Aug 2026

### 1. Limit

#### Definition:
The number $l$ is said to be the limit of $f(x)$ at $x = a$ if for an arbitrarily (randomly) chosen positive number $\epsilon$, however small, there exists another positive number $\delta$ ($\delta > 0$) such that:
$$|f(x) - l| < \epsilon$$
for all values of $x$ satisfying $0 < |x - a| < \delta$; i.e., whenever $a - \delta < x < a + \delta$ with $x \neq a$. In such a case, we say that $f(x)$ tends to $l$ as $x$ tends to $a$ and write:
$$f(x) \to l \quad \text{as} \quad x \to a \quad \text{or} \quad \lim_{x \to a} f(x) = l$$

---

#### Problem 1:
Distinction between $\lim_{x \to a} f(x)$ and $f(a)$.

**Solution:**
The statement $\lim_{x \to a} f(x)$ is a statement about the value of $f(x)$ when $x$ has any value arbitrarily near to $a$, except $a$ itself.

But $f(a)$ stands for the value of $f(x)$ when $x$ is exactly equal to $a$, obtained either by the definition of the function at $a$, or else by substitution of $a$ for $x$ in the expression $f(x)$ when it exists.

---

#### Problem 2:
If
$$f(x) = \begin{cases} 1 + 2x ; & -\frac{1}{2} \le x < 0 \\ 1 - 2x ; & 0 < x \le \frac{1}{2} \\ -1 + 2x ; & x > \frac{1}{2} \end{cases}$$
Does the limit exist at $x = \frac{1}{2}$?

**Solution:**

* **L.H.L.:**
  $$\begin{aligned}
  \lim_{x \to \frac{1}{2}^-} f(x) &= \lim_{x \to \frac{1}{2}^-} (1 - 2x) \\
  &= \lim_{h \to 0} \left\{ 1 - 2\left(\frac{1}{2} - h\right) \right\} \quad (h > 0) \\
  &= \lim_{h \to 0} (1 - 1 + 2h) \\
  &= 0
  \end{aligned}$$

* **R.H.L.:**
  $$\begin{aligned}
  \lim_{x \to \frac{1}{2}^+} f(x) &= \lim_{x \to \frac{1}{2}^+} (-1 + 2x) \\
  &= \lim_{h \to 0} \left\{ -1 + 2\left(\frac{1}{2} + h\right) \right\} \quad (h > 0) \\
  &= \lim_{h \to 0} (-1 + 1 + 2h) \\
  &= 0
  \end{aligned}$$

$$\therefore \text{L.H.L.} = \text{R.H.L.}$$

Hence, the limit exists at $x = \frac{1}{2}$. $\quad \text{(Ans)}$

---

### 2. Continuity 

#### Definition:
A function $f(x)$ is continuous at $x = a$ if the following conditions are satisfied:
1. $f$ is defined at $x = a$ (i.e., $f(a)$ exists).
2. $\lim_{x \to a} f(x) = f(a)$ (i.e., $\text{L.H.L.} = \text{R.H.L.} = f(a)$).

---

#### Problem 1:
Examine the continuity of the function $f(x)$ at $x = \frac{3}{2}$, where:
$$f(x) = \begin{cases} 3 - 2x ; & 0 \le x < \frac{3}{2} \\ -3 - 2x ; & x \ge \frac{3}{2} \end{cases}$$

**Solution:**
From the question, clearly $\frac{3}{2} \in D_f$.  
*(Domain: $D_f = \left[0, \frac{3}{2}\right) \cup \left[\frac{3}{2}, \infty\right) = [0, \infty)$)*

* **L.H.L.:**
  $$\lim_{x \to \frac{3}{2}^-} f(x) = \lim_{x \to \frac{3}{2}^-} (3 - 2x) = 3 - 2\left(\frac{3}{2}\right) = 0$$

* **R.H.L.:**
  $$\lim_{x \to \frac{3}{2}^+} f(x) = \lim_{x \to \frac{3}{2}^+} (-3 - 2x) = -3 - 2\left(\frac{3}{2}\right) = -6$$

Also,
$$f\left(\frac{3}{2}\right) = -3 - 2\left(\frac{3}{2}\right) = -6$$

Since, $\text{L.H.L.} \neq \text{R.H.L.}$, hence the function $f(x)$ is not continuous at $x = \frac{3}{2}$. $\quad \text{(Ans)}$

**Alternative Solution (Using $h \to 0$):**
* **L.H.L.:**
  $$\begin{aligned}
  \lim_{h \to 0} f\left(\frac{3}{2} - h\right) &= \lim_{h \to 0} \left\{ 3 - 2\left(\frac{3}{2} - h\right) \right\} \quad (h > 0) \\
  &= \lim_{h \to 0} (3 - 3 + 2h) = 0
  \end{aligned}$$

* **R.H.L.:**
  $$\begin{aligned}
  \lim_{h \to 0} f\left(\frac{3}{2} + h\right) &= \lim_{h \to 0} \left\{ -3 - 2\left(\frac{3}{2} + h\right) \right\} \quad (h > 0) \\
  &= \lim_{h \to 0} (-3 - 3 - 2h) = -6
  \end{aligned}$$

Also, $f\left(\frac{3}{2}\right) = -3 - 2\left(\frac{3}{2}\right) = -6$.
Since $\text{L.H.L.} \neq \text{R.H.L.}$, hence the function is not continuous at $x = \frac{3}{2}$. $\quad \text{(Ans)}$

---

#### Problem 2:
Consider the function:
$$f(x) = \begin{cases} x ; & 0 \le x < \frac{1}{2} \\ 1 - x ; & \frac{1}{2} \le x < 1 \end{cases}$$
Is the function continuous at $x = \frac{1}{2}$?

**Solution:**
From the question, clearly $\frac{1}{2} \in D_f$.

* **L.H.L.:**
  $$\lim_{x \to \frac{1}{2}^-} f(x) = \lim_{x \to \frac{1}{2}^-} x = \frac{1}{2}$$

* **R.H.L.:**
  $$\lim_{x \to \frac{1}{2}^+} f(x) = \lim_{x \to \frac{1}{2}^+} (1 - x) = 1 - \frac{1}{2} = \frac{1}{2}$$

Also,
$$f\left(\frac{1}{2}\right) = 1 - \frac{1}{2} = \frac{1}{2}$$

Since $\lim_{x \to \frac{1}{2}} f(x) = f\left(\frac{1}{2}\right)$, therefore the function is continuous at $x = \frac{1}{2}$.

**Alternative Solution (Using $h \to 0$):**
* **L.H.L.:**
  $$\lim_{h \to 0} f\left(\frac{1}{2} - h\right) = \lim_{h \to 0} \left(\frac{1}{2} - h\right) = \frac{1}{2} \quad (h > 0)$$

* **R.H.L.:**
  $$\lim_{h \to 0} f\left(\frac{1}{2} + h\right) = \lim_{h \to 0} \left(1 - \left(\frac{1}{2} + h\right)\right) = 1 - \frac{1}{2} = \frac{1}{2} \quad (h > 0)$$

Since $f\left(\frac{1}{2}\right) = 1 - \frac{1}{2} = \frac{1}{2}$, and $\text{L.H.L.} = \text{R.H.L.} = f\left(\frac{1}{2}\right)$, hence the function is continuous at $x = \frac{1}{2}$.

---

#### Problem 3:
If
$$f(x) = \begin{cases} 1 ; & x < 0 \\ 1 + \sin x ; & 0 \le x < \frac{\pi}{2} \\ 2 + \left(x - \frac{\pi}{2}\right)^2 ; & x \ge \frac{\pi}{2} \end{cases}$$
Discuss the continuity of the function at $x = \frac{\pi}{2}$.

**Solution:**
Clearly, $\frac{\pi}{2} \in D_f$.

* **L.H.L.:**
  $$\lim_{x \to \frac{\pi}{2}^-} f(x) = \lim_{x \to \frac{\pi}{2}^-} (1 + \sin x) = 1 + \sin\frac{\pi}{2} = 1 + 1 = 2$$

* **R.H.L.:**
  $$\lim_{x \to \frac{\pi}{2}^+} f(x) = \lim_{x \to \frac{\pi}{2}^+} \left\{2 + \left(x - \frac{\pi}{2}\right)^2\right\} = 2 + \left(\frac{\pi}{2} - \frac{\pi}{2}\right)^2 = 2$$

Also,
$$f\left(\frac{\pi}{2}\right) = 2 + \left(\frac{\pi}{2} - \frac{\pi}{2}\right)^2 = 2 + 0 = 2$$

Since $\lim_{x \to \frac{\pi}{2}} f(x) = f\left(\frac{\pi}{2}\right)$, thus the given function is continuous at $x = \frac{\pi}{2}$. $\quad \text{(Ans)}$

**Alternate Solution (Using $h \to 0$):**
* **L.H.L.:**
  $$\begin{aligned}
  \lim_{h \to 0} f\left(\frac{\pi}{2} - h\right) &= \lim_{h \to 0} \left[ 1 + \sin\left(\frac{\pi}{2} - h\right) \right] \quad (h > 0) \\
  &= \lim_{h \to 0} (1 + \cos h) = 1 + 1 = 2
  \end{aligned}$$

* **R.H.L.:**
  $$\begin{aligned}
  \lim_{h \to 0} f\left(\frac{\pi}{2} + h\right) &= \lim_{h \to 0} \left[ 2 + \left(\frac{\pi}{2} + h - \frac{\pi}{2}\right)^2 \right] \quad (h > 0) \\
  &= \lim_{h \to 0} (2 + h^2) = 2
  \end{aligned}$$




---

## Part 3: Differentiability & Differentiation

### 1. Differentiability

#### Condition for Differentiability:
$$R f'(x) = L f'(x)$$
$$f'(x) = \lim_{h \to 0} \frac{f(x + h) - f(x)}{h}$$

---

#### Problem 1:
If
$$f(x) = \begin{cases} 1 ; & x < 0 \\ 1 + \sin x ; & 0 \le x < \frac{\pi}{2} \\ 2 + \left(x - \frac{\pi}{2}\right)^2 ; & x \ge \frac{\pi}{2} \end{cases}$$
Discuss the differentiability of the function at $x = \frac{\pi}{2}$.

**Solution:**
Given that,
$$f(x) = \begin{cases} 1 ; & x < 0 \\ 1 + \sin x ; & 0 \le x < \frac{\pi}{2} \\ 2 + \left(x - \frac{\pi}{2}\right)^2 ; & x \ge \frac{\pi}{2} \end{cases}$$

* **R.H.D. (Right-Hand Derivative):**
  $$\begin{aligned}
  R f'\left(\frac{\pi}{2}\right) &= \lim_{h \to 0} \frac{f\left(\frac{\pi}{2} + h\right) - f\left(\frac{\pi}{2}\right)}{h} \quad (h > 0) \\
  &= \lim_{h \to 0} \frac{2 + \left(\frac{\pi}{2} + h - \frac{\pi}{2}\right)^2 - \left\{2 + \left(\frac{\pi}{2} - \frac{\pi}{2}\right)^2\right\}}{h} \\
  &= \lim_{h \to 0} \frac{h^2}{h} \\
  &= \lim_{h \to 0} h \\
  &= 0
  \end{aligned}$$

* **L.H.D. (Left-Hand Derivative):**
  $$\begin{aligned}
  L f'\left(\frac{\pi}{2}\right) &= \lim_{h \to 0} \frac{f\left(\frac{\pi}{2} - h\right) - f\left(\frac{\pi}{2}\right)}{-h} \quad (h > 0) \\
  &= \lim_{h \to 0} \frac{1 + \sin\left(\frac{\pi}{2} - h\right) - \left\{2 + \left(\frac{\pi}{2} - \frac{\pi}{2}\right)^2\right\}}{-h} \\
  &= \lim_{h \to 0} \frac{1 + \cos h - 2}{-h} \\
  &= \lim_{h \to 0} \frac{-1 + \cos h}{-h} \\
  &= \lim_{h \to 0} \frac{1 - \cos h}{h} \qquad \left[\because 1 - \cos\theta = 2\sin^2\frac{\theta}{2}\right] \\
  &= \lim_{h \to 0} \frac{2\sin^2\frac{h}{2}}{h} \\
  &= \lim_{h \to 0} \left\{ \left(\frac{\sin\frac{h}{2}}{\frac{h}{2}}\right)^2 \times \frac{h}{2} \right\} \\
  &= \lim_{h \to 0} \left(\frac{\sin\frac{h}{2}}{\frac{h}{2}}\right)^2 \times \lim_{h \to 0} \frac{h}{2} \\
  &= 1^2 \times 0 \\
  &= 0
  \end{aligned}$$

Since $R f'\left(\frac{\pi}{2}\right) = L f'\left(\frac{\pi}{2}\right)$, hence the given function is differentiable at $x = \frac{\pi}{2}$. $\quad \text{(Ans)}$

---

#### Problem 2:
If $f(x) = \begin{cases} x ; & 0 \le x < \frac{1}{2} \\ 1 - x ; & \frac{1}{2} \le x < 1 \end{cases}$, is the function differentiable at $x = \frac{1}{2}$?

**Solution:**
Given that, $f(x) = \begin{cases} x ; & 0 \le x < \frac{1}{2} \\ 1 - x ; & \frac{1}{2} \le x < 1 \end{cases}$

* **R.H.D.:**
  $$\begin{aligned}
  R f'\left(\frac{1}{2}\right) &= \lim_{h \to 0} \frac{f\left(\frac{1}{2} + h\right) - f\left(\frac{1}{2}\right)}{h} \quad (h > 0) \\
  &= \lim_{h \to 0} \frac{1 - \left(\frac{1}{2} + h\right) - \left(1 - \frac{1}{2}\right)}{h} \\
  &= \lim_{h \to 0} \frac{1 - \frac{1}{2} - h - 1 + \frac{1}{2}}{h} \\
  &= \lim_{h \to 0} \frac{-h}{h} \\
  &= \lim_{h \to 0} (-1) \\
  &= -1
  \end{aligned}$$

* **L.H.D.:**
  $$\begin{aligned}
  L f'\left(\frac{1}{2}\right) &= \lim_{h \to 0} \frac{f\left(\frac{1}{2} - h\right) - f\left(\frac{1}{2}\right)}{-h} \quad (h > 0) \\
  &= \lim_{h \to 0} \frac{\left(\frac{1}{2} - h\right) - \left(1 - \frac{1}{2}\right)}{-h} \\
  &= \lim_{h \to 0} \frac{\frac{1}{2} - h - \frac{1}{2}}{-h} \\
  &= \lim_{h \to 0} \frac{-h}{-h} \\
  &= \lim_{h \to 0} (1) \\
  &= 1
  \end{aligned}$$

Since $R f'\left(\frac{1}{2}\right) \neq L f'\left(\frac{1}{2}\right)$, hence the function is not differentiable at $x = \frac{1}{2}$. $\quad \text{(Ans)}$

---

### 2. Differentiation Formulas

1. $\frac{d}{dx}(x^n) = nx^{n-1}$
2. $\frac{d}{dx}(c) = 0$
3. $\frac{d}{dx}(x) = 1$
4. $\frac{d}{dx}(\ln x) = \frac{1}{x}$
5. $\frac{d}{dx}(e^x) = e^x$
6. $\frac{d}{dx}(\sin x) = \cos x$
7. $\frac{d}{dx}(\cos x) = -\sin x$
8. $\frac{d}{dx}(\tan x) = \sec^2 x$
9. $\frac{d}{dx}(\cot x) = -\csc^2 x$
10. $\frac{d}{dx}(\sec x) = \sec x \tan x$
11. $\frac{d}{dx}(\csc x) = -\csc x \cot x$
12. $\frac{d}{dx}(\sin^{-1} x) = \frac{1}{\sqrt{1 - x^2}}$
13. $\frac{d}{dx}(\cos^{-1} x) = \frac{-1}{\sqrt{1 - x^2}}$
14. $\frac{d}{dx}(\tan^{-1} x) = \frac{1}{1 + x^2}$
15. $\frac{d}{dx}(\cot^{-1} x) = \frac{-1}{1 + x^2}$
16. $\frac{d}{dx}(\sec^{-1} x) = \frac{1}{x\sqrt{x^2 - 1}}$
17. $\frac{d}{dx}(\csc^{-1} x) = \frac{-1}{x\sqrt{x^2 - 1}}$
18. $\frac{d}{dx}(uv) = u\frac{dv}{dx} + v\frac{du}{dx}$
19. $\frac{d}{dx}\left(\frac{u}{v}\right) = \frac{v\frac{du}{dx} - u\frac{dv}{dx}}{v^2}$
20. $\frac{d}{dx}(a^x) = a^x \ln a$

---

### 3. Differentiation from First Principle

#### Problem 1:
Find $\frac{dy}{dx}$ of $\sin x$ with respect to first principle.

*(Formulas Noted on Side:)*
* $f'(x) = \lim_{h \to 0} \frac{f(x + h) - f(x)}{h}$
* $\sin C - \sin D = 2\cos\frac{C + D}{2}\sin\frac{C - D}{2}$

**Solution:**
Here, $y = \sin x$
$$\begin{aligned}
\frac{d}{dx}(\sin x) &= \lim_{h \to 0} \frac{\sin(x + h) - \sin x}{h} \\
&= \lim_{h \to 0} \frac{2\cos\frac{x + h + x}{2} \cdot \sin\frac{x + h - x}{2}}{h} \\
&= \lim_{h \to 0} \frac{2\cos\frac{2x + h}{2} \cdot \sin\frac{h}{2}}{h} \\
&= \lim_{h \to 0} \cos\left(\frac{2x + h}{2}\right) \cdot \lim_{h \to 0} \frac{\sin\frac{h}{2}}{\frac{h}{2}} \\
&= \cos x \cdot 1 \qquad \left[\because \lim_{\theta \to 0} \frac{\sin\theta}{\theta} = 1\right] \\
&= \cos x
\end{aligned}$$

---

#### Problem 2:
Find $\frac{dy}{dx}$ of $\cos x$ with respect to first principle.

*(Formula Noted at Top:)*
* $\cos C - \cos D = 2\sin\frac{C + D}{2}\sin\frac{D - C}{2}$

**Solution:**
Here, $y = \cos x$
$$\begin{aligned}
\frac{d}{dx}(\cos x) &= \lim_{h \to 0} \frac{\cos(x + h) - \cos x}{h} \\
&= \lim_{h \to 0} \frac{2\sin\frac{x + h + x}{2} \sin\frac{x - (x + h)}{2}}{h} \\
&= \lim_{h \to 0} \frac{2\sin\left(\frac{2x + h}{2}\right) \sin\left(-\frac{h}{2}\right)}{h} \\
&= \lim_{h \to 0} \sin\left(\frac{2x + h}{2}\right) \times (-1) \lim_{h \to 0} \frac{\sin\frac{h}{2}}{\frac{h}{2}} \\
&= \sin x \times (-1) \cdot 1 \\
&= -\sin x
\end{aligned}$$

---

### 4. Problems on Differentiation (Logarithmic, Inverse & Parametric)

#### Problem 1:
If $y = \tan^{-1}\left(\frac{\sqrt{1 + x^2} - 1}{x}\right)$, find $\frac{dy}{dx}$.

**Solution:**
Let, $x = \tan\theta \implies \theta = \tan^{-1} x$
$$\begin{aligned}
\frac{\sqrt{1 + x^2} - 1}{x} &= \frac{\sqrt{1 + \tan^2\theta} - 1}{\tan\theta} = \frac{\sqrt{\sec^2\theta} - 1}{\tan\theta} = \frac{\sec\theta - 1}{\tan\theta} \\
&= \frac{\frac{1}{\cos\theta} - 1}{\frac{\sin\theta}{\cos\theta}} = \frac{1 - \cos\theta}{\sin\theta} = \frac{2\sin^2\frac{\theta}{2}}{2\sin\frac{\theta}{2}\cos\frac{\theta}{2}} = \tan\frac{\theta}{2}
\end{aligned}$$

$$\therefore y = \tan^{-1}\left(\tan\frac{\theta}{2}\right) \Rightarrow y = \frac{\theta}{2} \Rightarrow y = \frac{1}{2}\tan^{-1} x$$
$$\therefore \frac{dy}{dx} = \frac{1}{2}\left(\frac{1}{1 + x^2}\right) \quad \text{(Ans)}$$

---

#### Problem 3:
Differentiate $(\sec x)^{\tan x}$ with respect to $x$.

**Solution:**
Let, $y = (\sec x)^{\tan x}$

Taking $\ln$ on both sides:
$$\Rightarrow \ln y = \ln (\sec x)^{\tan x} \Rightarrow \ln y = \tan x \ln(\sec x)$$

Differentiating with respect to $x$:
$$\begin{aligned}
\Rightarrow \frac{1}{y}\frac{dy}{dx} &= \frac{d}{dx} \{ \tan x \ln(\sec x) \} \\
&= \tan x \frac{d}{dx}\{\ln(\sec x)\} + \ln(\sec x) \frac{d}{dx}(\tan x) \\
&= \tan x \cdot \frac{1}{\sec x} \cdot \sec x \tan x + \ln(\sec x)\sec^2 x \\
\Rightarrow \frac{1}{y}\frac{dy}{dx} &= \tan^2 x + \sec^2 x \ln(\sec x) \\
\Rightarrow \frac{dy}{dx} &= y \left[ \tan^2 x + \sec^2 x \ln(\sec x) \right] \\
&= (\sec x)^{\tan x} \left[ \tan^2 x + \sec^2 x \ln(\sec x) \right] \quad \text{(Ans)}
\end{aligned}$$

---

#### Problem 5:
If $y = \tan^{-1}\sqrt{\frac{1 - x}{1 + x}}$, then find $\frac{dy}{dx}$.

*(Trigonometric Identities Noted at Top & Side:)*
* $2\sin^2\theta = 1 - \cos 2\theta \implies 2\sin^2\frac{\theta}{2} = 1 - \cos\theta$
* $2\cos^2\theta = 1 + \cos 2\theta \implies 2\cos^2\frac{\theta}{2} = 1 + \cos\theta$

**Solution:**
Let, $x = \cos\theta \implies \theta = \cos^{-1} x$
$$\begin{aligned}
y &= \tan^{-1}\sqrt{\frac{1 - \cos\theta}{1 + \cos\theta}} = \tan^{-1}\sqrt{\frac{2\sin^2\frac{\theta}{2}}{2\cos^2\frac{\theta}{2}}} = \tan^{-1}\left(\tan\frac{\theta}{2}\right) = \frac{\theta}{2} = \frac{1}{2}\cos^{-1} x
\end{aligned}$$

$$\begin{aligned}
\therefore \frac{dy}{dx} &= \frac{d}{dx}\left(\frac{1}{2}\cos^{-1} x\right) = \frac{1}{2} \frac{d}{dx}(\cos^{-1} x) = \frac{1}{2} \times \left(\frac{-1}{\sqrt{1 - x^2}}\right) \quad \text{(Ans)}
\end{aligned}$$

---

#### Problem 6:
Find $\frac{dy}{dx}$ when $x = a(\theta + \sin\theta)$, $y = a(1 - \cos\theta)$.

**Solution:**
$$x = a(\theta + \sin\theta) \Rightarrow \frac{dx}{d\theta} = a(1 + \cos\theta)$$
$$y = a(1 - \cos\theta) \Rightarrow \frac{dy}{d\theta} = a(\sin\theta)$$

$$\begin{aligned}
\frac{dy}{dx} &= \frac{dy/d\theta}{dx/d\theta} = \frac{a\sin\theta}{a(1 + \cos\theta)} = \frac{2\sin\frac{\theta}{2}\cos\frac{\theta}{2}}{2\cos^2\frac{\theta}{2}} = \tan\frac{\theta}{2} \quad \text{(Ans)}
\end{aligned}$$

---

#### Problem 7:
Find $\frac{dy}{dx}$ when $\tan y = \frac{2t}{1 - t^2}$ and $\sin x = \frac{2t}{1 + t^2}$.

*(Inverse Trigonometric Formula Noted on Side:)*
$$2\tan^{-1} x = \tan^{-1}\left(\frac{2x}{1 - x^2}\right) = \sin^{-1}\left(\frac{2x}{1 + x^2}\right) = \cos^{-1}\left(\frac{1 - x^2}{1 + x^2}\right)$$

**Solution:**
$$\tan y = \frac{2t}{1 - t^2} \Rightarrow y = \tan^{-1}\left(\frac{2t}{1 - t^2}\right) \Rightarrow y = 2\tan^{-1} t \Rightarrow \frac{dy}{dt} = \frac{2}{1 + t^2}$$

Again,
$$\sin x = \frac{2t}{1 + t^2} \Rightarrow x = \sin^{-1}\left(\frac{2t}{1 + t^2}\right) \Rightarrow x = 2\tan^{-1} t \Rightarrow \frac{dx}{dt} = \frac{2}{1 + t^2}$$

Now,
$$\frac{dy}{dx} = \frac{dy/dt}{dx/dt} = \frac{\frac{2}{1 + t^2}}{\frac{2}{1 + t^2}} = 1 \quad \text{(Ans)}$$

---

#### Problem 8:
Find $\frac{dy}{dx}$, where $y = \tan^{-1}\left(\frac{1}{\sqrt{x^2 - 1}}\right)$.

**Solution:**
Let, $x = \csc\theta \implies \theta = \csc^{-1} x$
$$\begin{aligned}
y &= \tan^{-1}\left(\frac{1}{\sqrt{x^2 - 1}}\right) = \tan^{-1}\left(\frac{1}{\sqrt{\csc^2\theta - 1}}\right) = \tan^{-1}\left(\frac{1}{\cot\theta}\right) = \tan^{-1}(\tan\theta) = \theta = \csc^{-1} x
\end{aligned}$$

Differentiating with respect to $x$:
$$\therefore \frac{dy}{dx} = \frac{d}{dx}(\csc^{-1} x) = \frac{-1}{x\sqrt{x^2 - 1}} \quad \text{(Ans)}$$

---

#### Problem 9:
Differentiate $y = \sin\left(2\tan^{-1}\sqrt{\frac{1 - x}{1 + x}}\right)$ with respect to $x$.

**Solution:**
Let, $x = \cos\theta \implies \theta = \cos^{-1} x$
$$\begin{aligned}
y &= \sin\left(2\tan^{-1}\sqrt{\frac{1 - \cos\theta}{1 + \cos\theta}}\right) \\
\Rightarrow y &= \sin\left(2\tan^{-1}\sqrt{\frac{2\sin^2\frac{\theta}{2}}{2\cos^2\frac{\theta}{2}}}\right) \\
\Rightarrow y &= \sin\left(2\tan^{-1}\left(\tan\frac{\theta}{2}\right)\right) \\
\Rightarrow y &= \sin\theta = \sin(\cos^{-1} x)
\end{aligned}$$

Differentiating with respect to $x$:
$$\begin{aligned}
\therefore \frac{dy}{dx} &= \cos(\cos^{-1} x) \cdot \left(\frac{-1}{\sqrt{1 - x^2}}\right) = \frac{-x}{\sqrt{1 - x^2}} \quad \text{(Ans)}
\end{aligned}$$




---

## Part 4: Successive Differentiation, General Theorems & Maxima-Minima

### 1. Successive Differentiation & Leibniz's Theorem
**Date:** 1 Sep 2026

If $y = f(x)$, then:
* $\frac{dy}{dx}$ or $f'(x)$ or $y_1$ or $Df(x) \rightarrow$ 1st Differentiation
* $\frac{d^2y}{dx^2}$ or $f''(x)$ or $y_2$ or $D^2f(x) \rightarrow$ 2nd Differentiation
* $\frac{d^3y}{dx^3}$ or $f'''(x)$ or $y_3$ or $D^3f(x) \rightarrow$ 3rd Differentiation

#### Leibniz's Theorem:
If $u$ and $v$ be two functions of $x$, then:
$$(uv)_n = u_n v + {}^nC_1 u_{n-1} v_1 + {}^nC_2 u_{n-2} v_2 + \dots + {}^nC_r u_{n-r} v_r + \dots + u v_n$$

*(Side Notes on Combinations:)*
* ${}^nC_r = \frac{n!}{r!(n - r)!}$
* ${}^nC_1 = \frac{n!}{1!(n - 1)!} = \frac{n(n - 1)!}{1(n - 1)!} = n$
* ${}^nC_2 = \frac{n!}{2!(n - 2)!} = \frac{n(n - 1)(n - 2)!}{2!(n - 2)!} = \frac{n(n - 1)}{2}$

---

#### Problem 1:
If $y = e^{m\cos^{-1} x}$, then prove that:
$$(1 - x^2)y_{n+2} - (2n + 1)x y_{n+1} - (n^2 + m^2)y_n = 0$$

**Solution:**
Given that,
$$y = e^{m\cos^{-1} x}$$

Differentiate with respect to $x$:
$$y_1 = e^{m\cos^{-1} x} \cdot \frac{-m}{\sqrt{1 - x^2}}$$
$$\Rightarrow y_1 \sqrt{1 - x^2} = -m e^{m\cos^{-1} x}$$
$$\Rightarrow y_1 \sqrt{1 - x^2} = -my$$
$$\Rightarrow y_1^2 (1 - x^2) = m^2 y^2$$

Again differentiating with respect to $x$:
$$(1 - x^2) \cdot 2y_1 y_2 - 2x y_1^2 = m^2 \cdot 2y y_1$$
$$\Rightarrow (1 - x^2)y_2 - x y_1 = m^2 y \quad \text{[Dividing by } 2y_1\text{]}$$
$$\Rightarrow (1 - x^2)y_2 - x y_1 - m^2 y = 0 \quad \text{--- (i)}$$

Now, differentiate eq. (i) $n$ times by Leibniz's Theorem:
$$\left\{ (1 - x^2)y_{n+2} + {}^nC_1(-2x)y_{n+1} + {}^nC_2(-2)y_n \right\} - \left\{ x y_{n+1} + {}^nC_1(1)y_n \right\} - m^2 y_n = 0$$
$$\Rightarrow \left\{ (1 - x^2)y_{n+2} - 2nx y_{n+1} + \frac{n(n-1)}{2}(-2)y_n \right\} - \left\{ x y_{n+1} + n y_n \right\} - m^2 y_n = 0$$
$$\Rightarrow (1 - x^2)y_{n+2} - 2nx y_{n+1} - n(n-1)y_n - x y_{n+1} - n y_n - m^2 y_n = 0$$
$$\Rightarrow (1 - x^2)y_{n+2} - 2nx y_{n+1} - n^2 y_n + n y_n - x y_{n+1} - n y_n - m^2 y_n = 0$$
$$\therefore (1 - x^2)y_{n+2} - (2n + 1)x y_{n+1} - (n^2 + m^2)y_n = 0 \quad \text{[Proved]}$$

---

#### Problem 2:
If $y = \sin^{-1} x$, then prove that:
$$(1 - x^2)y_{n+2} - (2n + 1)x y_{n+1} - n^2 y_n = 0$$

**Solution:**
Given that,
$$y = \sin^{-1} x$$

Differentiate with respect to $x$:
$$y_1 = \frac{1}{\sqrt{1 - x^2}}$$
$$\Rightarrow y_1 \sqrt{1 - x^2} = 1$$
$$\Rightarrow y_1^2 (1 - x^2) = 1$$
$$\Rightarrow y_1^2 (1 - x^2) - 1 = 0 \quad \text{--- (i)}$$

Again differentiating with respect to $x$:
$$(1 - x^2) \cdot 2y_1 y_2 - 2x y_1^2 = 0$$
$$\Rightarrow (1 - x^2)y_2 - x y_1 = 0 \quad \text{--- (ii)} \quad \text{[Dividing by } 2y_1\text{]}$$

Now, differentiating eq. (ii) $n$ times with respect to $x$ by Leibniz's Theorem:
$$\left\{ (1 - x^2)y_{n+2} + {}^nC_1(-2x)y_{n+1} + {}^nC_2(-2)y_n \right\} - \left\{ x y_{n+1} + {}^nC_1(1)y_n \right\} = 0$$
$$\Rightarrow \left\{ (1 - x^2)y_{n+2} - 2nx y_{n+1} - n(n-1)y_n \right\} - \left\{ x y_{n+1} + n y_n \right\} = 0$$
$$\Rightarrow (1 - x^2)y_{n+2} - 2nx y_{n+1} - n(n-1)y_n - x y_{n+1} - n y_n = 0$$
$$\Rightarrow (1 - x^2)y_{n+2} - x y_{n+1}(2n + 1) - n^2 y_n = 0 \quad \text{[Proved]}$$

---

### 2. General Theorems

* Rolle's Theorem
* Mean Value Theorem
* Taylor's Theorem
* Maclaurin's Theorem

#### Rolle's Theorem:
**Statement:**
If a function $y = f(x)$ is:
1. Continuous in the closed interval $[a, b]$,
2. Differentiable in the open interval $(a, b)$,
3. $f(a) = f(b)$,

then there exists at least one value $c$ of $x$ between $a$ and $b$ (i.e., $c \in (a, b)$) such that:
$$f'(c) = 0$$

---

#### Problem 1:
Verify Rolle's Theorem for the function $f(x) = x^2$ in the interval $[-1, 1]$.

**Solution:**
$$f(-1) = (-1)^2 = 1$$
$$f(1) = (1)^2 = 1$$
$$\therefore f(-1) = f(1)$$

* **Right-Hand Derivative ($R f'(x)$):**
  $$\begin{aligned}
  R f'(x) &= \lim_{h \to 0^+} \frac{f(x + h) - f(x)}{h} = \lim_{h \to 0^+} \frac{(x + h)^2 - x^2}{h} \\
  &= \lim_{h \to 0^+} \frac{x^2 + 2xh + h^2 - x^2}{h} = \lim_{h \to 0^+} \frac{h(2x + h)}{h} = \lim_{h \to 0^+} (2x + h) = 2x
  \end{aligned}$$

* **Left-Hand Derivative ($L f'(x)$):**
  $$\begin{aligned}
  L f'(x) &= \lim_{h \to 0^-} \frac{f(x - h) - f(x)}{-h} = \lim_{h \to 0^-} \frac{(x - h)^2 - x^2}{-h} \\
  &= \lim_{h \to 0^-} \frac{x^2 - 2xh + h^2 - x^2}{-h} = \lim_{h \to 0^-} \frac{-h(2x - h)}{-h} = \lim_{h \to 0^-} (2x - h) = 2x
  \end{aligned}$$

The function is differentiable for all values of $x$ in the open interval $(-1, 1)$.
If a function is differentiable, then it is continuous.
$\therefore$ The function will be continuous in the closed interval $[-1, 1]$.
$\therefore$ The conditions of Rolle's Theorem are satisfied.

---

#### Problem 2:
Verify Rolle's Theorem for the function $f(x) = x^2 + 5x - 6$ in the interval $[-6, 1]$.

**Solution:**
$$f(-6) = (-6)^2 + 5(-6) - 6 = 36 - 30 - 6 = 0$$
$$f(1) = (1)^2 + 5(1) - 6 = 1 + 5 - 6 = 0$$
$$\therefore f(-6) = f(1)$$
*(Note: Being a polynomial function, $f(x)$ is continuous on $[-6, 1]$ and differentiable on $(-6, 1)$. Thus all conditions of Rolle's Theorem are satisfied.)*

---

#### Mean Value Theorem:
**Statement:**
If a function $y = f(x)$ is:
1. Continuous in the closed interval $[a, b]$,
2. Differentiable in the open interval $(a, b)$,

then there exists at least one value $c$ of $x$ between $a$ and $b$ (i.e., $c \in (a, b)$) such that:
$$f'(c) = \frac{f(b) - f(a)}{b - a}$$

---

### 3. Maximum and Minimum Values of a Function
**Date:** 8 Sep 2026

#### Increasing & Decreasing Functions:
*(Condition Box on Side:)*
* $f'(x) > 0 \rightarrow \text{Increasing}$
* $f'(x) < 0 \rightarrow \text{Decreasing}$

* **Increasing Function:** For every increasing value of $x$, the value of $y$ is increased.  
  *Example:* $y = f(x) = x^2$ (for $x > 0$), $y = x^3$
* **Decreasing Function:** For every increasing value of $x$, the value of $y$ is decreased.  
  *Example:* $y = f(x) = \frac{1}{x}$ (for $x > 0$)

---

#### Problem 1:
Show that the function $f(x) = x^3 - 3x^2 + 3x$ increases at $x = 2$.

**Solution:**
Let's say, $y = f(x) = x^3 - 3x^2 + 3x$
$$\Rightarrow \frac{dy}{dx} = f'(x) = 3x^2 - 6x + 3$$
$$\therefore f'(2) = 3(2)^2 - 6(2) + 3 = 12 - 12 + 3 = 3 > 0$$
Therefore, the function is increasing at $x = 2$. $\quad \text{(Ans)}$

---

#### Problem 2:
Show that the function $f(x) = x^3 - x^2 - 2x$ decreases at $x = 1$.

**Solution:**
Given that, $f(x) = x^3 - x^2 - 2x$
$$f'(x) = 3x^2 - 2x - 2$$
$$f'(1) = 3(1)^2 - 2(1) - 2 = 3 - 2 - 2 = -1$$
As $f'(1) < 0$, therefore the function is decreasing at $x = 1$. $\quad \text{(Ans)}$

---

#### Concavity and Second Derivative Test (Graphs & Steps):
* **Graph 1 (Concave Up):** A U-shaped curve $y = f(x)$ opening upwards; slope changes from negative ($\frac{dy}{dx} < 0$) to positive ($\frac{dy}{dx} > 0$) around the minimum point.
* **Graph 2 (Concave Down):** An inverted U-shaped curve $y = f(x)$ opening downwards; slope changes from positive ($\frac{dy}{dx} > 0$) to negative ($\frac{dy}{dx} < 0$) around the maximum point.
* **Graph 3:** A continuous wave-like curve illustrating multiple local maxima and minima along the x-axis.

**Steps to find Maximum and Minimum values:**
1. Find $\frac{dy}{dx}$
2. Set $\frac{dy}{dx} = 0$
3. Solve for critical points: $x = a, b, c$
4. Evaluate the second derivative at critical points:
   * If $\left.\frac{d^2y}{dx^2}\right|_{x=a,b,c} > 0 \implies$ function has a **minimum** value.
   * If $\left.\frac{d^2y}{dx^2}\right|_{x=a,b,c} < 0 \implies$ function has a **maximum** value.

---

#### Problem 3:
Find the maximum and minimum value of the function $f(x) = 2x^3 - 9x^2 + 12x - 3$.

**Solution:**
Given that, $f(x) = 2x^3 - 9x^2 + 12x - 3$
$$\therefore f'(x) = 6x^2 - 18x + 12$$

Now, $f'(x) = 0$
$$\Rightarrow 6x^2 - 18x + 12 = 0 \Rightarrow 6(x^2 - 3x + 2) = 0 \Rightarrow x^2 - 2x - x + 2 = 0 \Rightarrow (x - 2)(x - 1) = 0$$
$$\therefore x = 1, 2$$

Again,
$$f''(x) = 12x - 18$$

* **At $x = 1$:**
  $$f''(1) = 12(1) - 18 = -6$$
  As $f''(1) < 0$, therefore the function is maximum at $x = 1$.
  The maximum value is:
  $$f(1) = 2(1)^3 - 9(1)^2 + 12(1) - 3 = 2 - 9 + 12 - 3 = 2$$

* **At $x = 2$:**
  $$f''(2) = 24 - 18 = 6$$
  As $f''(2) > 0$, therefore the function is minimum at $x = 2$.
  The minimum value is:
  $$f(2) = 2(2)^3 - 9(2)^2 + 12(2) - 3 = 16 - 36 + 24 - 3 = 1$$

---

#### Problem 4:
Find the maximum and minimum value of the function $y = x^3 + 6x^2 - 15x + 5$.

**Solution:**
Given that, $y = f(x) = x^3 + 6x^2 - 15x + 5$
$$f'(x) = 3x^2 + 12x - 15$$

Now, $f'(x) = 0$
$$\Rightarrow 3x^2 + 12x - 15 = 0 \Rightarrow 3(x^2 + 4x - 5) = 0 \Rightarrow x^2 + 5x - x - 5 = 0 \Rightarrow (x + 5)(x - 1) = 0$$
Either $x + 5 = 0 \implies x = -5$, or $x - 1 = 0 \implies x = 1$.

Now,
$$f''(x) = 6x + 12$$

* **At $x = -5$:**
  $$f''(-5) = -30 + 12 = -18$$
  As $f''(-5) < 0$, $\therefore x = -5$ is the maximum point.
  The maximum value is:
  $$f(-5) = (-5)^3 + 6(-5)^2 - 15(-5) + 5 = -125 + 150 + 75 + 5 = 105$$

* **At $x = 1$:**
  $$f''(1) = 6(1) + 12 = 18$$
  As $f''(1) > 0$, $\therefore x = 1$ is the minimum point.
  The minimum value is:
  $$f(1) = (1)^3 + 6(1)^2 - 15(1) + 5 = 1 + 6 - 15 + 5 = -3$$



---

## Part 4: Successive Differentiation, General Theorems & Maxima-Minima

### 1. Successive Differentiation & Leibniz's Theorem
**Date:** 1 Sep 2026

If $y = f(x)$, then:
* $\frac{dy}{dx}$ or $f'(x)$ or $y_1$ or $Df(x) \rightarrow$ 1st Differentiation
* $\frac{d^2y}{dx^2}$ or $f''(x)$ or $y_2$ or $D^2f(x) \rightarrow$ 2nd Differentiation
* $\frac{d^3y}{dx^3}$ or $f'''(x)$ or $y_3$ or $D^3f(x) \rightarrow$ 3rd Differentiation

#### Leibniz's Theorem:
If $u$ and $v$ be two functions of $x$, then:
$$(uv)_n = u_n v + {}^nC_1 u_{n-1} v_1 + {}^nC_2 u_{n-2} v_2 + \dots + {}^nC_r u_{n-r} v_r + \dots + u v_n$$

*(Side Notes on Combinations:)*
* ${}^nC_r = \frac{n!}{r!(n - r)!}$
* ${}^nC_1 = \frac{n!}{1!(n - 1)!} = \frac{n(n - 1)!}{1(n - 1)!} = n$
* ${}^nC_2 = \frac{n!}{2!(n - 2)!} = \frac{n(n - 1)(n - 2)!}{2!(n - 2)!} = \frac{n(n - 1)}{2}$

---

#### Problem 1:
If $y = e^{m\cos^{-1} x}$, then prove that:
$$(1 - x^2)y_{n+2} - (2n + 1)x y_{n+1} - (n^2 + m^2)y_n = 0$$

**Solution:**
Given that,
$$y = e^{m\cos^{-1} x}$$

Differentiate with respect to $x$:
$$y_1 = e^{m\cos^{-1} x} \cdot \frac{-m}{\sqrt{1 - x^2}}$$
$$\Rightarrow y_1 \sqrt{1 - x^2} = -m e^{m\cos^{-1} x}$$
$$\Rightarrow y_1 \sqrt{1 - x^2} = -my$$
$$\Rightarrow y_1^2 (1 - x^2) = m^2 y^2$$

Again differentiating with respect to $x$:
$$(1 - x^2) \cdot 2y_1 y_2 - 2x y_1^2 = m^2 \cdot 2y y_1$$
$$\Rightarrow (1 - x^2)y_2 - x y_1 = m^2 y \quad \text{[Dividing by } 2y_1\text{]}$$
$$\Rightarrow (1 - x^2)y_2 - x y_1 - m^2 y = 0 \quad \text{--- (i)}$$

Now, differentiate eq. (i) $n$ times by Leibniz's Theorem:
$$\left\{ (1 - x^2)y_{n+2} + {}^nC_1(-2x)y_{n+1} + {}^nC_2(-2)y_n \right\} - \left\{ x y_{n+1} + {}^nC_1(1)y_n \right\} - m^2 y_n = 0$$
$$\Rightarrow \left\{ (1 - x^2)y_{n+2} - 2nx y_{n+1} + \frac{n(n-1)}{2}(-2)y_n \right\} - \left\{ x y_{n+1} + n y_n \right\} - m^2 y_n = 0$$
$$\Rightarrow (1 - x^2)y_{n+2} - 2nx y_{n+1} - n(n-1)y_n - x y_{n+1} - n y_n - m^2 y_n = 0$$
$$\Rightarrow (1 - x^2)y_{n+2} - 2nx y_{n+1} - n^2 y_n + n y_n - x y_{n+1} - n y_n - m^2 y_n = 0$$
$$\therefore (1 - x^2)y_{n+2} - (2n + 1)x y_{n+1} - (n^2 + m^2)y_n = 0 \quad \text{[Proved]}$$

---

#### Problem 2:
If $y = \sin^{-1} x$, then prove that:
$$(1 - x^2)y_{n+2} - (2n + 1)x y_{n+1} - n^2 y_n = 0$$

**Solution:**
Given that,
$$y = \sin^{-1} x$$

Differentiate with respect to $x$:
$$y_1 = \frac{1}{\sqrt{1 - x^2}}$$
$$\Rightarrow y_1 \sqrt{1 - x^2} = 1$$
$$\Rightarrow y_1^2 (1 - x^2) = 1$$
$$\Rightarrow y_1^2 (1 - x^2) - 1 = 0 \quad \text{--- (i)}$$

Again differentiating with respect to $x$:
$$(1 - x^2) \cdot 2y_1 y_2 - 2x y_1^2 = 0$$
$$\Rightarrow (1 - x^2)y_2 - x y_1 = 0 \quad \text{--- (ii)} \quad \text{[Dividing by } 2y_1\text{]}$$

Now, differentiating eq. (ii) $n$ times with respect to $x$ by Leibniz's Theorem:
$$\left\{ (1 - x^2)y_{n+2} + {}^nC_1(-2x)y_{n+1} + {}^nC_2(-2)y_n \right\} - \left\{ x y_{n+1} + {}^nC_1(1)y_n \right\} = 0$$
$$\Rightarrow \left\{ (1 - x^2)y_{n+2} - 2nx y_{n+1} - n(n-1)y_n \right\} - \left\{ x y_{n+1} + n y_n \right\} = 0$$
$$\Rightarrow (1 - x^2)y_{n+2} - 2nx y_{n+1} - n(n-1)y_n - x y_{n+1} - n y_n = 0$$
$$\Rightarrow (1 - x^2)y_{n+2} - x y_{n+1}(2n + 1) - n^2 y_n = 0 \quad \text{[Proved]}$$

---

### 2. General Theorems

* Rolle's Theorem
* Mean Value Theorem
* Taylor's Theorem
* Maclaurin's Theorem

#### Rolle's Theorem:
**Statement:**
If a function $y = f(x)$ is:
1. Continuous in the closed interval $[a, b]$,
2. Differentiable in the open interval $(a, b)$,
3. $f(a) = f(b)$,

then there exists at least one value $c$ of $x$ between $a$ and $b$ (i.e., $c \in (a, b)$) such that:
$$f'(c) = 0$$

---

#### Problem 1:
Verify Rolle's Theorem for the function $f(x) = x^2$ in the interval $[-1, 1]$.

**Solution:**
$$f(-1) = (-1)^2 = 1$$
$$f(1) = (1)^2 = 1$$
$$\therefore f(-1) = f(1)$$

* **Right-Hand Derivative ($R f'(x)$):**
  $$\begin{aligned}
  R f'(x) &= \lim_{h \to 0^+} \frac{f(x + h) - f(x)}{h} = \lim_{h \to 0^+} \frac{(x + h)^2 - x^2}{h} \\
  &= \lim_{h \to 0^+} \frac{x^2 + 2xh + h^2 - x^2}{h} = \lim_{h \to 0^+} \frac{h(2x + h)}{h} = \lim_{h \to 0^+} (2x + h) = 2x
  \end{aligned}$$

* **Left-Hand Derivative ($L f'(x)$):**
  $$\begin{aligned}
  L f'(x) &= \lim_{h \to 0^-} \frac{f(x - h) - f(x)}{-h} = \lim_{h \to 0^-} \frac{(x - h)^2 - x^2}{-h} \\
  &= \lim_{h \to 0^-} \frac{x^2 - 2xh + h^2 - x^2}{-h} = \lim_{h \to 0^-} \frac{-h(2x - h)}{-h} = \lim_{h \to 0^-} (2x - h) = 2x
  \end{aligned}$$

The function is differentiable for all values of $x$ in the open interval $(-1, 1)$.
If a function is differentiable, then it is continuous.
$\therefore$ The function will be continuous in the closed interval $[-1, 1]$.
$\therefore$ The conditions of Rolle's Theorem are satisfied.

---

#### Problem 2:
Verify Rolle's Theorem for the function $f(x) = x^2 + 5x - 6$ in the interval $[-6, 1]$.

**Solution:**
$$f(-6) = (-6)^2 + 5(-6) - 6 = 36 - 30 - 6 = 0$$
$$f(1) = (1)^2 + 5(1) - 6 = 1 + 5 - 6 = 0$$
$$\therefore f(-6) = f(1)$$
*(Note: Being a polynomial function, $f(x)$ is continuous on $[-6, 1]$ and differentiable on $(-6, 1)$. Thus all conditions of Rolle's Theorem are satisfied.)*

---

#### Mean Value Theorem:
**Statement:**
If a function $y = f(x)$ is:
1. Continuous in the closed interval $[a, b]$,
2. Differentiable in the open interval $(a, b)$,

then there exists at least one value $c$ of $x$ between $a$ and $b$ (i.e., $c \in (a, b)$) such that:
$$f'(c) = \frac{f(b) - f(a)}{b - a}$$

---

### 3. Maximum and Minimum Values of a Function
**Date:** 8 Sep 2026

#### Increasing & Decreasing Functions:
*(Condition Box on Side:)*
* $f'(x) > 0 \rightarrow \text{Increasing}$
* $f'(x) < 0 \rightarrow \text{Decreasing}$

* **Increasing Function:** For every increasing value of $x$, the value of $y$ is increased.  
  *Example:* $y = f(x) = x^2$ (for $x > 0$), $y = x^3$
* **Decreasing Function:** For every increasing value of $x$, the value of $y$ is decreased.  
  *Example:* $y = f(x) = \frac{1}{x}$ (for $x > 0$)

---

#### Problem 1:
Show that the function $f(x) = x^3 - 3x^2 + 3x$ increases at $x = 2$.

**Solution:**
Let's say, $y = f(x) = x^3 - 3x^2 + 3x$
$$\Rightarrow \frac{dy}{dx} = f'(x) = 3x^2 - 6x + 3$$
$$\therefore f'(2) = 3(2)^2 - 6(2) + 3 = 12 - 12 + 3 = 3 > 0$$
Therefore, the function is increasing at $x = 2$. $\quad \text{(Ans)}$

---

#### Problem 2:
Show that the function $f(x) = x^3 - x^2 - 2x$ decreases at $x = 1$.

**Solution:**
Given that, $f(x) = x^3 - x^2 - 2x$
$$f'(x) = 3x^2 - 2x - 2$$
$$f'(1) = 3(1)^2 - 2(1) - 2 = 3 - 2 - 2 = -1$$
As $f'(1) < 0$, therefore the function is decreasing at $x = 1$. $\quad \text{(Ans)}$

---

#### Concavity and Second Derivative Test (Graphs & Steps):
* **Graph 1 (Concave Up):** A U-shaped curve $y = f(x)$ opening upwards; slope changes from negative ($\frac{dy}{dx} < 0$) to positive ($\frac{dy}{dx} > 0$) around the minimum point.
* **Graph 2 (Concave Down):** An inverted U-shaped curve $y = f(x)$ opening downwards; slope changes from positive ($\frac{dy}{dx} > 0$) to negative ($\frac{dy}{dx} < 0$) around the maximum point.
* **Graph 3:** A continuous wave-like curve illustrating multiple local maxima and minima along the x-axis.

**Steps to find Maximum and Minimum values:**
1. Find $\frac{dy}{dx}$
2. Set $\frac{dy}{dx} = 0$
3. Solve for critical points: $x = a, b, c$
4. Evaluate the second derivative at critical points:
   * If $\left.\frac{d^2y}{dx^2}\right|_{x=a,b,c} > 0 \implies$ function has a **minimum** value.
   * If $\left.\frac{d^2y}{dx^2}\right|_{x=a,b,c} < 0 \implies$ function has a **maximum** value.

---

#### Problem 3:
Find the maximum and minimum value of the function $f(x) = 2x^3 - 9x^2 + 12x - 3$.

**Solution:**
Given that, $f(x) = 2x^3 - 9x^2 + 12x - 3$
$$\therefore f'(x) = 6x^2 - 18x + 12$$

Now, $f'(x) = 0$
$$\Rightarrow 6x^2 - 18x + 12 = 0 \Rightarrow 6(x^2 - 3x + 2) = 0 \Rightarrow x^2 - 2x - x + 2 = 0 \Rightarrow (x - 2)(x - 1) = 0$$
$$\therefore x = 1, 2$$

Again,
$$f''(x) = 12x - 18$$

* **At $x = 1$:**
  $$f''(1) = 12(1) - 18 = -6$$
  As $f''(1) < 0$, therefore the function is maximum at $x = 1$.
  The maximum value is:
  $$f(1) = 2(1)^3 - 9(1)^2 + 12(1) - 3 = 2 - 9 + 12 - 3 = 2$$

* **At $x = 2$:**
  $$f''(2) = 24 - 18 = 6$$
  As $f''(2) > 0$, therefore the function is minimum at $x = 2$.
  The minimum value is:
  $$f(2) = 2(2)^3 - 9(2)^2 + 12(2) - 3 = 16 - 36 + 24 - 3 = 1$$

---

#### Problem 4:
Find the maximum and minimum value of the function $y = x^3 + 6x^2 - 15x + 5$.

**Solution:**
Given that, $y = f(x) = x^3 + 6x^2 - 15x + 5$
$$f'(x) = 3x^2 + 12x - 15$$

Now, $f'(x) = 0$
$$\Rightarrow 3x^2 + 12x - 15 = 0 \Rightarrow 3(x^2 + 4x - 5) = 0 \Rightarrow x^2 + 5x - x - 5 = 0 \Rightarrow (x + 5)(x - 1) = 0$$
Either $x + 5 = 0 \implies x = -5$, or $x - 1 = 0 \implies x = 1$.

Now,
$$f''(x) = 6x + 12$$

* **At $x = -5$:**
  $$f''(-5) = -30 + 12 = -18$$
  As $f''(-5) < 0$, $\therefore x = -5$ is the maximum point.
  The maximum value is:
  $$f(-5) = (-5)^3 + 6(-5)^2 - 15(-5) + 5 = -125 + 150 + 75 + 5 = 105$$

* **At $x = 1$:**
  $$f''(1) = 6(1) + 12 = 18$$
  As $f''(1) > 0$, $\therefore x = 1$ is the minimum point.
  The minimum value is:
  $$f(1) = (1)^3 + 6(1)^2 - 15(1) + 5 = 1 + 6 - 15 + 5 = -3$$


---

## Part 5: Partial Derivatives & Homogeneous Function

### 1. Partial Derivatives
**Date:** 15/09/26

#### Definition:
Let $z = f(x, y)$ be a function of two independent variables $x$ and $y$. If we keep $y$ constant and $x$ varies, then $z$ becomes a function of $x$ only. The derivative of $z$ with respect to $x$ is called the partial derivative of $z$ with respect to $x$ and is denoted by symbols $\frac{\partial z}{\partial x}$, $\frac{\partial f}{\partial x}$, $f_x(x, y)$, etc.

Then,
$$\frac{\partial z}{\partial x} = \lim_{\delta x \to 0} \frac{f(x + \delta x, y) - f(x, y)}{\delta x}$$

Similarly, the partial derivative of $z$ with respect to $y$ keeping $x$ as constant is denoted by $\frac{\partial z}{\partial y}$, $\frac{\partial f}{\partial y}$, $f_y(x, y)$, etc., and is defined as:
$$\frac{\partial z}{\partial y} = \lim_{\delta y \to 0} \frac{f(x, y + \delta y) - f(x, y)}{\delta y}$$

---

#### Problem 1:
If $u = \sin^{-1}\left(\frac{x}{y}\right) + \tan^{-1}\left(\frac{y}{x}\right)$, then find the value of $x\frac{\partial u}{\partial x} + y\frac{\partial u}{\partial y}$.

**Solution:**
Given that,
$$u = \sin^{-1}\left(\frac{x}{y}\right) + \tan^{-1}\left(\frac{y}{x}\right)$$

Differentiating partially with respect to $x$:
$$\begin{aligned}
\frac{\partial u}{\partial x} &= \frac{1}{\sqrt{1 - \frac{x^2}{y^2}}} \cdot \frac{1}{y} + \frac{1}{1 + \frac{y^2}{x^2}} \cdot \left(-\frac{y}{x^2}\right) \\
\Rightarrow \frac{\partial u}{\partial x} &= \frac{1}{\sqrt{\frac{y^2 - x^2}{y^2}}} \cdot \frac{1}{y} + \frac{1}{\frac{x^2 + y^2}{x^2}} \cdot \left(-\frac{y}{x^2}\right) \\
\Rightarrow \frac{\partial u}{\partial x} &= \frac{1}{\sqrt{y^2 - x^2}} - \frac{y}{x^2 + y^2} \\
\Rightarrow x\frac{\partial u}{\partial x} &= \frac{x}{\sqrt{y^2 - x^2}} - \frac{xy}{x^2 + y^2} \quad \text{--- (i)}
\end{aligned}$$

Again, differentiating partially with respect to $y$:
$$\begin{aligned}
\frac{\partial u}{\partial y} &= \frac{1}{\sqrt{1 - \frac{x^2}{y^2}}} \cdot \left(-\frac{x}{y^2}\right) + \frac{1}{1 + \frac{y^2}{x^2}} \cdot \left(\frac{1}{x}\right) \\
\Rightarrow \frac{\partial u}{\partial y} &= \frac{1}{\sqrt{\frac{y^2 - x^2}{y^2}}} \cdot \left(-\frac{x}{y^2}\right) + \frac{1}{\frac{x^2 + y^2}{x^2}} \cdot \left(\frac{1}{x}\right) \\
\Rightarrow \frac{\partial u}{\partial y} &= -\frac{x}{y\sqrt{y^2 - x^2}} + \frac{x}{x^2 + y^2} \\
\Rightarrow y\frac{\partial u}{\partial y} &= -\frac{x}{\sqrt{y^2 - x^2}} + \frac{xy}{x^2 + y^2} \quad \text{--- (ii)}
\end{aligned}$$

Now, $(i) + (ii) \Rightarrow$
$$x \frac{\partial u}{\partial x} + y \frac{\partial u}{\partial y} = 0 \quad \text{(Ans)}$$

---

#### Problem 2:
If $u = \log(x^2 + y^2)$, then show that:
$$\frac{\partial^2 u}{\partial x^2} + \frac{\partial^2 u}{\partial y^2} = 0$$

*(Rough Notes on Side:)*
* $\frac{d}{dx}\left(\frac{u}{v}\right) = \frac{v\frac{du}{dx} - u\frac{dv}{dx}}{v^2}$
* $\frac{\partial}{\partial x}(x + y) = 1 + 0$

**Solution:**
Given that,
$$u = \log(x^2 + y^2)$$

Differentiating partially with respect to $x$:
$$\begin{aligned}
\frac{\partial u}{\partial x} &= \frac{1}{x^2 + y^2} \cdot (2x) = \frac{2x}{x^2 + y^2} \\
\Rightarrow \frac{\partial^2 u}{\partial x^2} &= \frac{(x^2 + y^2) \cdot (2) - 2x(2x)}{(x^2 + y^2)^2} \\
&= \frac{2x^2 + 2y^2 - 4x^2}{(x^2 + y^2)^2} \\
&= \frac{2y^2 - 2x^2}{(x^2 + y^2)^2} \quad \text{--- (i)}
\end{aligned}$$

Again, differentiating partially with respect to $y$:
$$\begin{aligned}
\frac{\partial u}{\partial y} &= \frac{1}{x^2 + y^2} \cdot (2y) = \frac{2y}{x^2 + y^2} \\
\Rightarrow \frac{\partial^2 u}{\partial y^2} &= \frac{(x^2 + y^2)(2) - 2y(2y)}{(x^2 + y^2)^2} \\
&= \frac{2x^2 + 2y^2 - 4y^2}{(x^2 + y^2)^2} \\
&= \frac{2x^2 - 2y^2}{(x^2 + y^2)^2} \quad \text{--- (ii)}
\end{aligned}$$

Now, $(i) + (ii) \Rightarrow$
$$\frac{\partial^2 u}{\partial x^2} + \frac{\partial^2 u}{\partial y^2} = \frac{2y^2 - 2x^2 + 2x^2 - 2y^2}{(x^2 + y^2)^2}$$
$$\therefore \frac{\partial^2 u}{\partial x^2} + \frac{\partial^2 u}{\partial y^2} = 0 \quad \text{[Proved]}$$

---

#### Problem 3:
If $u = (1 - 2xy + y^2)^{-1/2}$, prove that:
$$x\frac{\partial u}{\partial x} - y\frac{\partial u}{\partial y} = y^2 u^3$$

*(Rough Notes on Side:)*
* $\frac{d}{dx}(x^n) = nx^{n-1} \implies \frac{d}{dx}(x^{-1/2}) = -\frac{1}{2}x^{-\frac{1}{2}-1} = -\frac{1}{2}x^{-3/2}$
* $xy u^3 - y(x - y)u^3 = u^3 y (x - x + y) = u^3 y^2$

**Solution:**
Given that,
$$u = (1 - 2xy + y^2)^{-1/2}$$

Differentiating partially with respect to $x$:
$$\begin{aligned}
\frac{\partial u}{\partial x} &= -\frac{1}{2}(1 - 2xy + y^2)^{-3/2} \cdot (0 - 2 \cdot 1 \cdot y + 0) \\
&= -\frac{1}{2}(1 - 2xy + y^2)^{-3/2} (-2y) \\
&= y(1 - 2xy + y^2)^{-3/2} \\
\therefore x\frac{\partial u}{\partial x} &= xy(1 - 2xy + y^2)^{-3/2} \quad \text{--- (i)}
\end{aligned}$$

Differentiating partially with respect to $y$:
$$\begin{aligned}
\frac{\partial u}{\partial y} &= -\frac{1}{2}(1 - 2xy + y^2)^{-3/2} \cdot (0 - 2x + 2y) \\
&= -\frac{1}{2}(1 - 2xy + y^2)^{-3/2} \cdot 2(y - x) \\
&= -(y - x)(1 - 2xy + y^2)^{-3/2} = (x - y)(1 - 2xy + y^2)^{-3/2} \\
\therefore y\frac{\partial u}{\partial y} &= y(x - y)(1 - 2xy + y^2)^{-3/2} \quad \text{--- (ii)}
\end{aligned}$$

Now, $(i) - (ii) \Rightarrow$
$$\begin{aligned}
x\frac{\partial u}{\partial x} - y\frac{\partial u}{\partial y} &= xy(1 - 2xy + y^2)^{-3/2} - y(x - y)(1 - 2xy + y^2)^{-3/2} \\
&= y(1 - 2xy + y^2)^{-3/2} (x - x + y) \\
&= y^2 (1 - 2xy + y^2)^{-3/2} \\
&= y^2 \left\{ (1 - 2xy + y^2)^{-1/2} \right\}^3 \\
&= y^2 u^3 \quad \text{[Proved]}
\end{aligned}$$

---

### 2. Homogeneous Function & Euler's Theorem
**Date:** 27/10/26

#### Definition of Homogeneous Function:
A function $f(x, y)$ is said to be a homogeneous function in which the power (degree) of each term is the same. A function $f(x, y)$ is a homogeneous function of order (degree) $n$ if the degree of each of its terms in $x$ and $y$ is equal to $n$.

Thus,
$$a_0 x^n + a_1 x^{n-1} y + a_2 x^{n-2} y^2 + \dots + a_{n-1} x y^{n-1} + a_n y^n$$
is a homogeneous function of order $n$.

**Example:**
The function
$$x^3 \left[ 1 + \frac{y}{x} + 3\left(\frac{y}{x}\right)^2 + 5\left(\frac{y}{x}\right)^3 \right]$$
is a homogeneous function of order $3$.

---

#### Euler's Theorem on Homogeneous Function:
**Statement:**
If $u$ is a homogeneous function of $x, y$ of order (degree) $n$, then:
$$x\frac{\partial u}{\partial x} + y\frac{\partial u}{\partial y} = nu$$

**Proof:**
Since $u$ is a homogeneous function of $x, y$ of order $n$, $u$ can be written in the form:
$$u = x^n f\left(\frac{y}{x}\right) \quad \text{--- (i)}$$

Differentiating (i) partially with respect to $x$, we get:
$$\begin{aligned}
\frac{\partial u}{\partial x} &= n x^{n-1} f\left(\frac{y}{x}\right) + x^n f'\left(\frac{y}{x}\right)\left(-\frac{y}{x^2}\right) \\
\Rightarrow \frac{\partial u}{\partial x} &= n x^{n-1} f\left(\frac{y}{x}\right) - x^{n-2} y f'\left(\frac{y}{x}\right) \\
\Rightarrow x\frac{\partial u}{\partial x} &= n x^n f\left(\frac{y}{x}\right) - x^{n-1} y f'\left(\frac{y}{x}\right) \quad \text{--- (ii)}
\end{aligned}$$

Again, differentiating (i) partially with respect to $y$:
$$\begin{aligned}
\frac{\partial u}{\partial y} &= x^n f'\left(\frac{y}{x}\right)\left(\frac{1}{x}\right) \\
\Rightarrow \frac{\partial u}{\partial y} &= x^{n-1} f'\left(\frac{y}{x}\right) \\
\therefore y\frac{\partial u}{\partial y} &= x^{n-1} y f'\left(\frac{y}{x}\right) \quad \text{--- (iii)}
\end{aligned}$$

Now, $(ii) + (iii) \Rightarrow$
$$x\frac{\partial u}{\partial x} + y\frac{\partial u}{\partial y} = n x^n f\left(\frac{y}{x}\right) = nu \quad \text{[Proved]}$$

---

#### C.W (Class Work):

1. If $u = \sin^{-1}\left(\frac{x^2 + y^2}{x + y}\right)$, show that:
   $$x\frac{\partial u}{\partial x} + y\frac{\partial u}{\partial y} = \tan u$$

2. If $u = \frac{x^3 + y^3}{x - y}$, prove that:
   $$x\frac{\partial u}{\partial x} + y\frac{\partial u}{\partial y} = 2u$$
   *(Note: If $u = \sin^{-1}\left(\frac{x^3+y^3}{x-y}\right)$, then the right-hand side is $\tan 2u$; as written in the note, $u$ is a homogeneous function of degree $2$, so by Euler's theorem the result is $2u$.)*