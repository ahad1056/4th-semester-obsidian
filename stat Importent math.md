## Frequency Distribution & Measures of Central Tendency

> [!example] Example 1: Calculation of Arithmetic Mean from Grouped Data
> **Problem:** Find the Arithmetic Mean ($\bar{x}$) from the following frequency distribution table:
> 
> | Class Interval | Frequency ($f_i$) |
> | :---: | :---: |
> | $0 - 2$ | $1$ |
> | $2 - 4$ | $2$ |
> | $4 - 6$ | $5$ |
> | $6 - 8$ | $4$ |
> | $8 - 10$ | $3$ |
> 
> **Solution:**
> To calculate the Arithmetic Mean, we construct the calculation table below by finding the mid-values ($x_i$) of each class interval:
> 
> | Class Interval | Mid-value ($x_i$) | Frequency ($f_i$) | Cumulative Frequency ($cf$) | $f_i \cdot x_i$ |
> | :---: | :---: | :---: | :---: | :---: |
> | $0 - 2$ | $1$ | $1$ | $1$ | $1 \times 1 = 1$ |
> | $2 - 4$ | $3$ | $2$ | $3$ | $2 \times 3 = 6$ |
> | $4 - 6$ | $5$ | $5$ | $8$ | $5 \times 5 = 25$ |
> | $6 - 8$ | $7$ | $4$ | $12$ | $4 \times 7 = 28$ |
> | $8 - 10$ | $9$ | $3$ | $15$ | $3 \times 9 = 27$ |
> | **Total** | | $N = \sum f_i = 15$ | | $\sum f_i x_i = 87$ |
> 
> **Formula:**
> $$\bar{x} = \frac{\sum f_i x_i}{N}$$
> 
> **Calculation:**
> $$\bar{x} = \frac{87}{15}$$
> $$\bar{x} = 5.8$$
> 
> **Answer:** The required Arithmetic Mean is **$5.8$**.


## kye concept
> [!note] Key Formulas & Concepts (From Class Discussion)
> * **Mid-value ($x_i$):** $\frac{\text{Lower Limit} + \text{Upper Limit}}{2}$
> * **Number of Classes ($k$) [Sturges' Rule]:** $k = 1 + 3.222 \log_{10}(N)$ *(Note: Sometimes written as $1 + 3.322 \log_{10}(N)$)*
> * **Class Interval ($I$):** $I = \frac{\text{Range}}{k}$ (where $\text{Range} = \text{Highest Value} - \text{Lowest Value}$)
> * **Quartiles & Median:** The 2nd Quartile ($Q_2$) divides the dataset into two equal halves, therefore **$Q_2 = \text{Median}$**.

---

## Measures of Central Tendency: Mode & Shortcut Mean

> [!example] Example 2: Calculation of Mode ($M_o$) from Grouped Data
> **Problem:** Find the Mode ($M_o$) from the following frequency distribution table:
> 
> | Class Interval | Mid-value ($x_i$) | Frequency ($f_i$) |
> | :---: | :---: | :---: |
> | $2 - 4$ | $3$ | $1$ |
> | $4 - 6$ | $5$ | $2$ |
> | $6 - 8$ | $7$ | $5$ |
> | $8 - 10$ | $9$ | $4$ |
> | $10 - 12$ | $11$ | $3$ |
> | **Total** | | $N = \sum f_i = 15$ |
> 
> **Solution:**
> Here, the maximum frequency is **$5$**, which lies in the class interval **$6 - 8$**. 
> Therefore, the **Modal Class** is **$6 - 8$**.
> 
> **Given Data:**
> * Lower limit of the modal class, $L = 6$
> * Frequency of the modal class, $f_0 = 5$
> * Frequency of the pre-modal class, $f_{-1} = 2$
> * Frequency of the post-modal class, $f_1 = 4$
> * Class interval (width), $c = 8 - 6 = 2$
> * $\Delta_1 = f_0 - f_{-1} = 5 - 2 = 3$
> * $\Delta_2 = f_0 - f_1 = 5 - 4 = 1$
> 
> **Formula:**
> $$M_o = L + \frac{\Delta_1}{\Delta_1 + \Delta_2} \times c$$
> 
> **Calculation:**
> $$M_o = 6 + \frac{3}{3 + 1} \times 2$$
> $$M_o = 6 + \frac{3}{4} \times 2$$
> $$M_o = 6 + 1.5 = 7.5$$
> 
> **Answer:** The required Mode is **$7.5$**.

---

> [!example] Example 3: Arithmetic Mean using Shortcut (Coded) Method
> **Problem:** Calculate the Arithmetic Mean ($\bar{x}$) using the Shortcut (Coded) Method from the given frequency distribution:
> 
> **Solution:**
> Let the assumed mean (origin/arbitrary value) be $A = 7$, and the class interval (scale) be $c = 2$.
> The coded variable is defined as: $u_i = \frac{x_i - A}{c}$
> 
> | Class Interval | Mid-value ($x_i$) | $u_i = \frac{x_i - 7}{2}$ | Frequency ($f_i$) | $f_i u_i$ |
> | :---: | :---: | :---: | :---: | :---: |
> | $2 - 4$ | $3$ | $-2$ | $1$ | $-2$ |
> | $4 - 6$ | $5$ | $-1$ | $2$ | $-2$ |
> | $6 - 8$ | $7$ ($A$) | $0$ | $5$ | $0$ |
> | $8 - 10$ | $9$ | $1$ | $4$ | $4$ |
> | $10 - 12$ | $11$ | $2$ | $3$ | $6$ |
> | **Total** | | | $N = \sum f_i = 15$ | $\sum f_i u_i = 6$ |
> 
> **Formula:**
> $$\bar{u} = \frac{\sum f_i u_i}{N}$$
> $$\bar{x} = A + c\bar{u}$$
> 
> **Calculation:**
> $$\bar{u} = \frac{6}{15} = 0.4$$
> $$\bar{x} = 7 + (2 \times 0.4)$$
> $$\bar{x} = 7 + 0.8 = 7.8$$
> 
> **Answer:** The Arithmetic Mean is **$7.8$**.

---

## Measures of Dispersion (Key Concepts & Formulas)

> [!note] Definitions & Important Properties
> * **Mode:** The value that occurs most frequently in a dataset. Based on the number of modes, a distribution can be **Unimodal** (1 mode), **Bimodal** (2 modes, e.g., $2, 2, 4, 5, 6, 6$), or **Multimodal** (more than 2 modes, e.g., $2, 2, 4, 5, 6, 6, 7, 7$).
> * **Symmetric Distribution:** When a distribution is perfectly symmetric, **$\text{Mean} = \text{Median} = \text{Mode}$**.
> * **Property of Arithmetic Mean:** 
>   1. Arithmetic mean depends on both **origin** ($A$) and **scale** ($c$).
>   2. The algebraic sum of the deviations of all observations from their arithmetic mean is always zero: $\sum (x_i - \bar{x}) = 0$.
> * **Measure of Dispersion:** It measures how far the observations are scattered from the central value.
>   * **Absolute Measures:** Range, Quartile Deviation ($QD$), Mean Deviation ($MD$), Variance, Standard Deviation ($SD$).
>   * **Relative Measures:** Coefficient of Range, Coefficient of $QD$, Coefficient of $MD$, Coefficient of Variation ($CV$).
> * **Mean Deviation ($MD$):** The average of the absolute deviations of observations from a central value (Mean, Median, or Mode).
>   $$MD = \frac{\sum |D_i|}{N} = \frac{\sum |x_i - \bar{x}|}{N}$$
> * **Variance ($\sigma^2$ or $V(x)$):** The average of the squared deviations of all observations from their arithmetic mean.
>   $$\text{Variance}, \sigma^2 = \frac{\sum_{i=1}^{n} (x_i - \bar{x})^2}{N} \quad \text{where } \bar{x} = \frac{\sum x_i}{N}$$
> * **Standard Deviation ($SD$ or $\sigma$):** The positive square root of the variance.
>   $$SD = \sigma = +\sqrt{V(x)} = \sqrt{\frac{\sum_{i=1}^{n} (x_i - \bar{x})^2}{N}}$$

