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



---

## Measures of Dispersion: Mean Deviation, Variance & Standard Deviation

> [!example] Example 4: Calculation of Mean Deviation ($MD$), Variance ($V(x)$), and Standard Deviation ($\sigma$)
> **Problem:** Calculate the **Mean Deviation about Mean ($MD$)**, **Variance ($\sigma^2$)**, and **Standard Deviation ($\sigma$)** from the following frequency distribution table:
> 
> | Class Interval | Frequency ($f_i$) |
> | :---: | :---: |
> | $2 - 4$ | $1$ |
> | $4 - 6$ | $2$ |
> | $6 - 8$ | $5$ |
> | $8 - 10$ | $4$ |
> | $10 - 12$ | $3$ |
> 
> **Solution:**
> First, we calculate the Arithmetic Mean ($\bar{x}$) and construct the complete calculation table:
> 
> | Class Interval | Mid-value ($x_i$) | Frequency ($f_i$) | $f_i x_i$ | $f_i x_i^2$ | $x_i - \bar{x}$ | $\lvert x_i - \bar{x} \rvert$ | $(x_i - \bar{x})^2$ | $f_i \lvert x_i - \bar{x} \rvert$ | $f_i (x_i - \bar{x})^2$ |
> | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
> | $2 - 4$ | $3$ | $1$ | $3$ | $9$ | $-4.8$ | $4.8$ | $23.04$ | $4.8$ | $23.04$ |
> | $4 - 6$ | $5$ | $2$ | $10$ | $50$ | $-2.8$ | $2.8$ | $7.84$ | $5.6$ | $15.68$ |
> | $6 - 8$ | $7$ | $5$ | $35$ | $245$ | $-0.8$ | $0.8$ | $0.64$ | $4.0$ | $3.20$ |
> | $8 - 10$ | $9$ | $4$ | $36$ | $324$ | $1.2$ | $1.2$ | $1.44$ | $4.8$ | $5.76$ |
> | $10 - 12$ | $11$ | $3$ | $33$ | $363$ | $3.2$ | $3.2$ | $10.24$ | $9.6$ | $30.72$ |
> | **Total** | | $N = 15$ | $\sum f_i x_i = 117$ | $\sum f_i x_i^2 = 991$ | | | | $\sum f_i \lvert x_i - \bar{x} \rvert = 28.8$ | $\sum f_i (x_i - \bar{x})^2 = 78.4$ |
> 
> **Step 1: Arithmetic Mean ($\bar{x}$)**
> $$\bar{x} = \frac{\sum f_i x_i}{N} = \frac{117}{15} = 7.8$$
> 
> **Step 2: Mean Deviation about Mean ($MD$)**
> $$MD = \frac{\sum f_i |x_i - \bar{x}|}{N} = \frac{28.8}{15} = 1.92$$
> 
> **Step 3: Variance ($V(x)$ or $\sigma^2$)**
> * **Method 1 (Definition Formula):**
>   $$V(x) = \sigma^2 = \frac{\sum f_i (x_i - \bar{x})^2}{N} = \frac{78.4}{15} = 5.2267 \approx 5.23$$
> * **Method 2 (Alternative / Computational Formula):**
>   $$V(x) = \frac{1}{N} \left[ \sum f_i x_i^2 - \frac{(\sum f_i x_i)^2}{N} \right]$$
>   $$V(x) = \frac{1}{15} \left[ 991 - \frac{(117)^2}{15} \right] = \frac{1}{15} \left[ 991 - \frac{13689}{15} \right]$$
>   $$V(x) = \frac{1}{15} [991 - 912.6] = \frac{78.4}{15} = 5.2267 \approx 5.23$$
> 
> **Step 4: Standard Deviation ($SD$ or $\sigma$)**
> $$\sigma = \sqrt{V(x)} = \sqrt{5.2267} \approx 2.286 \approx 2.29$$
> 
> **Answer:** $MD = \mathbf{1.92}$, $\text{Variance} = \mathbf{5.23}$, and $\text{Standard Deviation} = \mathbf{2.29}$.

---

## Important Exam Question (Theory & Formulas)

> [!question] Question: Define Mean Deviation, Variance, and Standard Deviation. Write down their formulas (for both ungrouped and grouped data) along with their advantages and disadvantages.
> 
> ### 1. Mean Deviation ($MD$)
> * **Definition:** Mean Deviation is the arithmetic average of the absolute deviations of all observations from a central value (Mean, Median, or Mode).
> * **Formulas (about Mean):**
>   * **For Ungrouped Data:** $MD = \frac{\sum_{i=1}^{n} |x_i - \bar{x}|}{N}$
>   * **For Grouped Data:** $MD = \frac{\sum_{i=1}^{n} f_i |x_i - \bar{x}|}{N}$
> * **Advantages:**
>   1. Easy to understand and simple to compute compared to Standard Deviation.
>   2. Based on all observations in the dataset.
>   3. Less affected by extreme values than Standard Deviation.
> * **Disadvantages:**
>   1. It ignores algebraic signs ($+$ and $-$) by taking absolute values, making it mathematically illogical for further algebraic treatment.
>   2. Not suitable for advanced statistical inference.
> 
> ---
> 
> ### 2. Variance ($V(x)$ or $\sigma^2$) & Standard Deviation ($SD$ or $\sigma$)
> * **Definition of Variance:** Variance is the arithmetic mean of the squared deviations of all observations from their arithmetic mean.
> * **Definition of Standard Deviation:** Standard Deviation is the positive square root of the variance. It is the most widely used measure of dispersion.
> * **Formulas:**
>   * **For Ungrouped Data:**
>     $$\text{Variance } (\sigma^2) = \frac{\sum_{i=1}^{n} (x_i - \bar{x})^2}{N} \quad \text{and} \quad SD \, (\sigma) = \sqrt{\frac{\sum_{i=1}^{n} (x_i - \bar{x})^2}{N}}$$
>   * **For Grouped Data:**
>     $$\text{Variance } (\sigma^2) = \frac{\sum_{i=1}^{n} f_i (x_i - \bar{x})^2}{N} \quad \text{and} \quad SD \, (\sigma) = \sqrt{\frac{\sum_{i=1}^{n} f_i (x_i - \bar{x})^2}{N}}$$
> * **Advantages:**
>   1. Rigidly defined and based on all observations.
>   2. Mathematically sound because squaring eliminates negative signs logically, making it suitable for further algebraic and statistical analysis (like correlation, regression, hypothesis testing).
>   3. Least affected by fluctuations of sampling.
> * **Disadvantages:**
>   1. Difficult to calculate manually compared to Range or Mean Deviation.
>   2. Gives more weight to extreme values because deviations are squared.


---

## Relative Measures of Dispersion & Complete Summary Problem

> [!note] Relative Measures of Dispersion (Formulas & Definitions)
> * **Mid-range:** The average of the largest observation ($L$) and the smallest observation ($S$) is known as the mid-range.
>   $$\text{Mid-range} = \frac{L + S}{2}$$
> * **Coefficient of Range:**
>   $$\text{Coeff. of Range} = \frac{L - S}{L + S} \times 100\%$$
> * **Coefficient of Quartile Deviation ($QD$):**
>   $$\text{Coeff. of } QD = \frac{Q_3 - Q_1}{Q_3 + Q_1} \times 100\%$$
> * **Coefficient of Mean Deviation ($MD$):**
>   $$\text{Coeff. of } MD = \frac{MD(\bar{x})}{\bar{x}} \times 100\%$$
> * **Coefficient of Variation ($CV$):** The percentage ratio of Standard Deviation ($\sigma$) to the Arithmetic Mean ($\bar{x}$) is known as the Coefficient of Variation.
>   $$CV = \frac{\sigma}{\bar{x}} \times 100\%$$

---

> [!question] Theory: Distinguish between Standard Deviation ($SD$) and Coefficient of Variation ($CV$)
> 
> | Basis of Comparison | Standard Deviation ($SD$) | Coefficient of Variation ($CV$) |
> | :--- | :--- | :--- |
> | **Type of Measure** | It is an **absolute measure** of dispersion. | It is a **relative measure** of dispersion. |
> | **Unit** | It has a **unit** (same as the unit of the original data). | It is a **unit-free** (pure) number. |
> | **Ratio / Percentage** | It is **not** a ratio or percentage. | It is a **ratio**, usually expressed as a **percentage** (or lies between $0$ and $1$ when expressed as a pure ratio). |
> | **Comparison Capability** | It can only compare **2 sets of data having the same unit**. | It can compare **2 or more different datasets having different units**. |

---

> [!example] Example 5: Complete Descriptive Statistics Analysis (Ungrouped Data)
> **Problem:** Suppose we have the following values for salaries (in thousands of dollars) shown in increasing order:
> $$30, \; 36, \; 47, \; 50, \; 52, \; 52, \; 56, \; 60, \; 63, \; 70, \; 70, \; 110$$
> Find:
> 1. Maximum and Minimum value
> 2. Range & Mid-range
> 3. Arithmetic Mean ($\bar{x}$), Median, and Mode
> 4. First Quartile ($Q_1$), Third Quartile ($Q_3$), and Interquartile Range ($IQR$)
> 5. Mean Deviation about Mean ($MD$)
> 6. Variance ($\sigma^2$) and Standard Deviation ($\sigma$)
> 7. Coefficient of Variation ($CV$)
> 8. 5-Number Summary
> 
> **Solution:**
> Here, the data is already arranged in ascending order. Total number of observations, **$N = 12$**.
> 
> **1. Maximum & Minimum Value:**
> * **Minimum Value ($S$):** $30$
> * **Maximum Value ($L$):** $110$
> 
> **2. Range & Mid-range:**
> * **Range:** $L - S = 110 - 30 = \mathbf{80}$
> * **Mid-range:** $\frac{L + S}{2} = \frac{110 + 30}{2} = \frac{140}{2} = \mathbf{70}$
> 
> **3. Mean, Median & Mode:**
> * **Arithmetic Mean ($\bar{x}$):**
>   $$\bar{x} = \frac{\sum x_i}{N} = \frac{30 + 36 + 47 + 50 + 52 + 52 + 56 + 60 + 63 + 70 + 70 + 110}{12}$$
>   $$\bar{x} = \frac{696}{12} = \mathbf{58}$$
> * **Median:** Since $N = 12$ (even), the median is the average of the $\left(\frac{N}{2}\right)^{\text{th}}$ and $\left(\frac{N}{2} + 1\right)^{\text{th}}$ observations (i.e., $6^{\text{th}}$ and $7^{\text{th}}$ values):
>   $$\text{Median} = \frac{52 + 56}{2} = \frac{108}{2} = \mathbf{54}$$
> * **Mode:** Both **$52$** and **$70$** occur twice (maximum frequency). Therefore, this is a **bimodal** dataset with:
>   $$\text{Mode} = \mathbf{52 \text{ and } 70}$$
> 
> **4. Quartiles ($Q_1, Q_3$) & Interquartile Range ($IQR$):**
> * **First Quartile ($Q_1$):** Position $= \frac{N + 1}{4} = \frac{12 + 1}{4} = 3.25^{\text{th}}$ observation.
>   $$Q_1 = 3^{\text{rd}} \text{ value} + 0.25 \times (4^{\text{th}} \text{ value} - 3^{\text{rd}} \text{ value})$$
>   $$Q_1 = 47 + 0.25 \times (50 - 47) = 47 + 0.75 = \mathbf{47.75}$$
>   *(Note: Using the median-of-lower-half method gives $\frac{47+50}{2} = 48.5$. In standard statistics exams, the $\frac{N+1}{4}$ interpolation formula above is preferred.)*
> * **Third Quartile ($Q_3$):** Position $= \frac{3(N + 1)}{4} = \frac{3 \times 13}{4} = 9.75^{\text{th}}$ observation.
>   $$Q_3 = 9^{\text{th}} \text{ value} + 0.75 \times (10^{\text{th}} \text{ value} - 9^{\text{th}} \text{ value})$$
>   $$Q_3 = 63 + 0.75 \times (70 - 63) = 63 + 5.25 = \mathbf{68.25}$$
> * **Interquartile Range ($IQR$):**
>   $$IQR = Q_3 - Q_1 = 68.25 - 47.75 = \mathbf{20.5}$$
> 
> **5. Calculation Table for $MD$, Variance, and $SD$ (with $\bar{x} = 58$):**
> 
> | Observation ($x_i$) | $x_i - \bar{x}$ | $\lvert x_i - \bar{x} \rvert$ | $(x_i - \bar{x})^2$ |
> | :---: | :---: | :---: | :---: |
> | $30$ | $-28$ | $28$ | $784$ |
> | $36$ | $-22$ | $22$ | $484$ |
> | $47$ | $-11$ | $11$ | $121$ |
> | $50$ | $-8$ | $8$ | $64$ |
> | $52$ | $-6$ | $6$ | $36$ |
> | $52$ | $-6$ | $6$ | $36$ |
> | $56$ | $-2$ | $2$ | $4$ |
> | $60$ | $2$ | $2$ | $4$ |
> | $63$ | $5$ | $5$ | $25$ |
> | $70$ | $12$ | $12$ | $144$ |
> | $70$ | $12$ | $12$ | $144$ |
> | $110$ | $52$ | $52$ | $2704$ |
> | **Total ($\sum$)** | $\sum (x_i - \bar{x}) = 0$ | $\sum \lvert x_i - \bar{x} \rvert = 166$ | $\sum (x_i - \bar{x})^2 = 4550$ |
> 
> **6. Mean Deviation ($MD$), Variance ($\sigma^2$), & Standard Deviation ($\sigma$):**
> * **Mean Deviation about Mean ($MD$):**
>   $$MD = \frac{\sum \lvert x_i - \bar{x} \rvert}{N} = \frac{166}{12} \approx \mathbf{13.83}$$
> * **Population Variance ($\sigma^2$):**
>   $$\sigma^2 = \frac{\sum (x_i - \bar{x})^2}{N} = \frac{4550}{12} \approx \mathbf{379.17}$$
>   *(Note: If treated as a **Sample**, divide by $N - 1 = 11$, which gives Sample Variance $s^2 = \frac{4550}{11} \approx 413.64$ and Sample $SD \, (s) \approx 20.34$.)*
> * **Standard Deviation ($\sigma$):**
>   $$\sigma = \sqrt{379.17} \approx \mathbf{19.47}$$
> 
> **7. Coefficient of Variation ($CV$):**
> $$CV = \frac{\sigma}{\bar{x}} \times 100\% = \frac{19.47}{58} \times 100\% \approx \mathbf{33.57\%}$$
> 
> **8. 5-Number Summary:**
> The 5-Number Summary consists of: $(\text{Minimum}, \; Q_1, \; \text{Median}, \; Q_3, \; \text{Maximum})$
> $$\mathbf{5\text{-Number Summary} = (30, \; 47.75, \; 54, \; 68.25, \; 110)}$$


--- 

## Empirical Relationships & Important Algebraic Proofs

> [!example] Example 6: Empirical Relationship among $QD$, $MD$, and $SD$
> **Problem:** Suppose $Q_1 = 15$ and $Q_3 = 40$ for a symmetrical (or moderately skewed) distribution. Find the **Quartile Deviation ($QD$)**, **Standard Deviation ($SD$)**, and **Mean Deviation ($MD$)**.
> 
> **Given Data:**
> * First Quartile, $Q_1 = 15$
> * Third Quartile, $Q_3 = 40$
> 
> **Empirical Formulas (for Symmetrical / Moderately Skewed Distribution):**
> $$QD = \frac{2}{3} SD \implies SD = \frac{3}{2} QD$$
> $$MD = \frac{4}{5} SD \implies SD = \frac{5}{4} MD$$
> 
> **Solution:**
> 
> **1. Interquartile Range ($IQR$) & Quartile Deviation ($QD$):**
> $$IQR = Q_3 - Q_1 = 40 - 15 = 25$$
> $$QD = \frac{IQR}{2} = \frac{25}{2} = \mathbf{12.5}$$
> 
> **2. Standard Deviation ($SD$ or $\sigma$):**
> $$SD = \frac{3}{2} \times QD = \frac{3}{2} \times \frac{25}{2} = \frac{75}{4} = \mathbf{18.75}$$
> 
> **3. Mean Deviation ($MD$):**
> $$MD = \frac{4}{5} \times SD = \frac{4}{5} \times 18.75 = 4 \times 3.75 = \mathbf{15}$$
> 
> **Answer:** $QD = \mathbf{12.5}$, $SD = \mathbf{18.75}$, and $MD = \mathbf{15}$.

---

> [!example] Example 7: Important Algebraic Proofs of Mean & Sum of Squares
> **Problem:** Suppose $x_1, x_2, x_3, \dots, x_n$ are $n$ observations and their arithmetic mean is $\bar{x} = \frac{\sum_{i=1}^{n} x_i}{n}$. Prove that:
> 1. $\sum_{i=1}^{n} (x_i - \bar{x}) = 0$
> 2. $\sum_{i=1}^{n} (x_i - \bar{x})^2 = \sum_{i=1}^{n} x_i^2 - \frac{(\sum_{i=1}^{n} x_i)^2}{n} = \text{RSS} - \text{CT}$
> 
> **Proof (i):**
> $$\text{LHS} = \sum_{i=1}^{n} (x_i - \bar{x})$$
> $$= \sum_{i=1}^{n} x_i - \sum_{i=1}^{n} \bar{x}$$
> Since $\bar{x}$ is a constant with respect to the summation index $i$, $\sum_{i=1}^{n} \bar{x} = n\bar{x}$:
> $$= \sum_{i=1}^{n} x_i - n\bar{x}$$
> Substituting $\bar{x} = \frac{\sum_{i=1}^{n} x_i}{n}$:
> $$= \sum_{i=1}^{n} x_i - n \left( \frac{\sum_{i=1}^{n} x_i}{n} \right)$$
> $$= \sum_{i=1}^{n} x_i - \sum_{i=1}^{n} x_i = \mathbf{0} \quad \text{(Proved)}$$
> 
> **Proof (ii):**
> $$\text{LHS} = \sum_{i=1}^{n} (x_i - \bar{x})^2$$
> Expanding $(a - b)^2 = a^2 - 2ab + b^2$:
> $$= \sum_{i=1}^{n} (x_i^2 - 2x_i\bar{x} + \bar{x}^2)$$
> $$= \sum_{i=1}^{n} x_i^2 - 2\bar{x} \sum_{i=1}^{n} x_i + \sum_{i=1}^{n} \bar{x}^2$$
> Since $\sum_{i=1}^{n} x_i = n\bar{x}$ and $\sum_{i=1}^{n} \bar{x}^2 = n\bar{x}^2$:
> $$= \sum_{i=1}^{n} x_i^2 - 2\bar{x}(n\bar{x}) + n\bar{x}^2$$
> $$= \sum_{i=1}^{n} x_i^2 - 2n\bar{x}^2 + n\bar{x}^2$$
> $$= \sum_{i=1}^{n} x_i^2 - n\bar{x}^2$$
> Substituting $\bar{x} = \frac{\sum_{i=1}^{n} x_i}{n}$:
> $$= \sum_{i=1}^{n} x_i^2 - n \left( \frac{\sum_{i=1}^{n} x_i}{n} \right)^2$$
> $$= \sum_{i=1}^{n} x_i^2 - \frac{\left(\sum_{i=1}^{n} x_i\right)^2}{n}$$
> $$= \text{Raw Sum of Squares (RSS)} - \text{Correction Term (CT)} \quad \text{(Proved)}$$

---

> [!example] Example 8: Mean, Variance, SD & CV for First $n$ Natural Numbers
> **Problem:** Find the **Arithmetic Mean ($\bar{x}$)**, **Variance ($V(x)$)**, **Standard Deviation ($SD$)**, and **Coefficient of Variation ($CV$)** for the first $n$ natural numbers.
> 
> **Solution:**
> Let the first $n$ natural numbers be $1, 2, 3, \dots, n$.
> 
> **Standard Summation Formulas:**
> * Sum of first $n$ natural numbers: $\sum_{i=1}^{n} x_i = 1 + 2 + 3 + \dots + n = \frac{n(n + 1)}{2}$
> * Sum of squares of first $n$ natural numbers: $\sum_{i=1}^{n} x_i^2 = 1^2 + 2^2 + 3^2 + \dots + n^2 = \frac{n(n + 1)(2n + 1)}{6}$
> 
> **1. Arithmetic Mean ($\bar{x}$):**
> $$\bar{x} = \frac{\sum_{i=1}^{n} x_i}{n} = \frac{n(n + 1)}{2} \times \frac{1}{n} = \mathbf{\frac{n + 1}{2}}$$
> 
> **2. Variance ($V(x)$ or $\sigma^2$):**
> $$V(x) = \frac{1}{n} \left[ \sum_{i=1}^{n} x_i^2 - \frac{\left(\sum_{i=1}^{n} x_i\right)^2}{n} \right]$$
> $$V(x) = \frac{1}{n} \left[ \frac{n(n + 1)(2n + 1)}{6} - \frac{\left(\frac{n(n + 1)}{2}\right)^2}{n} \right]$$
> $$V(x) = \frac{1}{n} \left[ \frac{n(n + 1)(2n + 1)}{6} - \frac{n^2(n + 1)^2}{4n} \right]$$
> Taking $\frac{n(n + 1)}{2}$ common:
> $$V(x) = \frac{1}{n} \cdot \frac{n(n + 1)}{2} \left[ \frac{2n + 1}{3} - \frac{n + 1}{2} \right]$$
> $$V(x) = \frac{n + 1}{2} \left[ \frac{2(2n + 1) - 3(n + 1)}{6} \right]$$
> $$V(x) = \frac{n + 1}{2} \left[ \frac{4n + 2 - 3n - 3}{6} \right] = \frac{(n + 1)(n - 1)}{12} = \mathbf{\frac{n^2 - 1}{12}}$$
> 
> **3. Standard Deviation ($SD$ or $\sigma$):**
> $$\sigma = \sqrt{V(x)} = \mathbf{\sqrt{\frac{n^2 - 1}{12}}}$$
> 
> **4. Coefficient of Variation ($CV$):**
> $$CV = \frac{\sigma}{\bar{x}} \times 100\% = \frac{\sqrt{\frac{n^2 - 1}{12}}}{\frac{n + 1}{2}} \times 100\%$$
> $$CV = \frac{2}{n + 1} \sqrt{\frac{(n - 1)(n + 1)}{12}} \times 100\% = \sqrt{\frac{4(n - 1)(n + 1)}{12(n + 1)^2}} \times 100\%$$
> $$CV = \mathbf{\sqrt{\frac{n - 1}{3(n + 1)}} \times 100\%}$$

---

## General Comments on Dispersion & Introduction to Probability



> [!note] General Properties of Absolute Measures of Dispersion
> 1. **High Variation:** The larger the spread or variation in a dataset, the larger the values of Range, Quartile Deviation ($QD$), Variance, and Standard Deviation ($SD$).
> 2. **Low Variation (Homogeneity):** The smaller the spread (or higher concentration/homogeneity) in a dataset, the smaller the values of Range, $QD$, Variance, and $SD$.
> 3. **Zero Variation:** If all observations in a dataset are identical (same), there is no variation; therefore, all absolute measures of dispersion are **always zero ($0$)**.
> 4. **Non-negativity:** All absolute measures of dispersion are **always non-negative ($\ge 0$)** (i.e., always positive when variation exists).
> 5. **Symmetrical Distribution:** For a symmetrical (bell-shaped / normal) distribution curve, **$\text{Mean} = \text{Median} = \text{Mode}$**.

> [!note] Introduction to Probability (3 Approaches / Types)
> There are **3 main types (approaches) of probability**:
> 6. **Subjective Probability:** Based on personal judgment, intuition, or belief rather than exact mathematical calculation.
> 7. **Empirical (Relative Frequency) Probability:** Based on historical data, past experiments, or actual observations: $P(A) = \frac{\text{Number of times event } A \text{ occurs}}{\text{Total number of trials}}$.
> 8. **Axiomatic Probability:** Modern mathematical approach defined by Kolmogorov's three axioms (where $0 \le P(A) \le 1$, $P(S) = 1$, and for mutually exclusive events $P(A \cup B) = P(A) + P(B)$).


--- 

## Probability, Random Variables & Mathematical Expectation

> [!note] Key Definitions & Formulas (Probability & Expectation)
> * **Probability Function:** A function $f(x)$ is said to be a probability function if it satisfies the following two conditions:
>   1. Non-negativity: $f(x) \ge 0$ for all $x$
>   2. Total Probability is $1$: $\sum f(x) = 1$ (for discrete) or $\int_{-\infty}^{\infty} f(x) \, dx = 1$ (for continuous)
> * **Types of Probability Functions:**
>   1. **Probability Mass Function (PMF):** Used for discrete random variables.
>   2. **Probability Density Function (PDF):** Used for continuous random variables.
> * **Mathematical Expectation ($E(X)$):**
>   * **For Discrete Random Variable:** Suppose $X$ is a discrete random variable taking values $x_1, x_2, \dots, x_n$ with corresponding probabilities $P(x_1), P(x_2), \dots, P(x_n)$. Then:
>     $$E(X) = \sum_{i=1}^{n} x_i P(x_i)$$
>     And for any function $g(X)$:
>     $$E[g(X)] = \sum_{i=1}^{n} g(x_i) P(x_i)$$
>   * **For Continuous Random Variable:** If $X$ has probability density function $f(x)$ over $[a, b]$:
>     $$E(X) = \int_{a}^{b} x f(x) \, dx$$
> * **Variance of a Random Variable ($V(X)$):**
>   $$V(X) = E(X^2) - [E(X)]^2 \quad \text{(provided the expectations exist)}$$
> * **Conditional Probability:** Suppose $A$ and $B$ are two events. The conditional probability of event $A$ given that $B$ has already occurred is:
>   $$P(A \mid B) = \frac{P(A \cap B)}{P(B)} = \frac{P(AB)}{P(B)}, \quad P(B) > 0$$
>   Similarly,
>   $$P(B \mid A) = \frac{P(A \cap B)}{P(A)} = \frac{P(AB)}{P(A)}, \quad P(A) > 0$$
>   *(Note: If $A$ and $B$ are **independent events**, then $P(A \cap B) = P(A) \cdot P(B)$, which implies $P(B \mid A) = \frac{P(A) \cdot P(B)}{P(A)} = P(B)$.)*
> * **Joint & Marginal PDF (Continuous Bivariate):**
>   * Total probability condition: $\iint f(x, y) \, dx \, dy = 1$
>   * Marginal PDF of $X$: $g(x) = \int_y f(x, y) \, dy$
>   * Marginal PDF of $Y$: $h(y) = \int_x f(x, y) \, dx$

---
## .
> [!example] Example 9: Probability Distribution, Expectation & Variance (3 Children Problem)
> **Problem:** Consider a family with $3$ children (where $B = \text{Boy}$ and $G = \text{Girl}$ are equally likely). 
> 1. Write down the Sample Space ($S$).
> 2. Create a discrete random variable $X$ representing the **number of boys**.
> 3. Find the probability distribution $P(X = x)$.
> 4. Find the Mathematical Expectation $E(X)$.
> 5. Find the Variance $V(X)$.
> 
> **Solution:**
> 
> **1. Sample Space ($S$):**
> For a family with $3$ children, there are $2^3 = 8$ equally likely outcomes, each with probability $P(\omega_i) = \frac{1}{8}$:
> $$S = \{BBB, \; BBG, \; BGB, \; GBB, \; GBG, \; GGB, \; BGG, \; GGG\}$$
> 
> **2. Sample Space Mapping to Random Variable $X$ ($X = \text{No. of Boys}$):**
> 
> | Sample Space | Sample Point ($\omega_i$) | Probability $P(\omega_i)$ | Random Variable ($X = x$) |
> | :---: | :---: | :---: | :---: |
> | $BBB$ | $\omega_1$ | $1/8$ | $3$ |
> | $BBG$ | $\omega_2$ | $1/8$ | $2$ |
> | $BGB$ | $\omega_3$ | $1/8$ | $2$ |
> | $GBB$ | $\omega_4$ | $1/8$ | $2$ |
> | $GBG$ | $\omega_5$ | $1/8$ | $1$ |
> | $GGB$ | $\omega_6$ | $1/8$ | $1$ |
> | $BGG$ | $\omega_7$ | $1/8$ | $1$ |
> | $GGG$ | $\omega_8$ | $1/8$ | $0$ |
> 
> **3. Probability Distribution & Calculation Table for $E(X)$ and $V(X)$:**
> Grouping the outcomes by the values of $X \in \{0, 1, 2, 3\}$:
> 
> | $X = x$ | $P(X = x)$ | $x \cdot P(x)$ | $x^2 \cdot P(x)$ |
> | :---: | :---: | :---: | :---: |
> | $0$ | $\frac{1}{8}$ | $0 \times \frac{1}{8} = 0$ | $0^2 \times \frac{1}{8} = 0$ |
> | $1$ | $\frac{3}{8}$ | $1 \times \frac{3}{8} = \frac{3}{8}$ | $1^2 \times \frac{3}{8} = \frac{3}{8}$ |
> | $2$ | $\frac{3}{8}$ | $2 \times \frac{3}{8} = \frac{6}{8}$ | $2^2 \times \frac{3}{8} = \frac{12}{8}$ |
> | $3$ | $\frac{1}{8}$ | $3 \times \frac{1}{8} = \frac{3}{8}$ | $3^2 \times \frac{1}{8} = \frac{9}{8}$ |
> | **Total** | $\sum P(x) = \frac{8}{8} = 1$ | $\sum x P(x) = \frac{12}{8}$ | $\sum x^2 P(x) = \frac{24}{8} = 3$ |
> 
> **4. Expectation of $X$, $E(X)$:**
> $$E(X) = \sum_{x=0}^{3} x \cdot P(X = x) = \frac{12}{8} = \frac{3}{2} = \mathbf{1.5}$$
> 
> **5. Variance of $X$, $V(X)$:**
> First, calculate $E(X^2)$:
> $$E(X^2) = \sum_{x=0}^{3} x^2 \cdot P(X = x) = \frac{24}{8} = 3$$
> Now, using the variance formula:
> $$V(X) = E(X^2) - [E(X)]^2$$
> $$V(X) = 3 - (1.5)^2 = 3 - 2.25 = \mathbf{0.75} \quad \left(\text{or } \frac{3}{4}\right)$$
> 
> **Answer:** $E(X) = \mathbf{1.5}$ and $V(X) = \mathbf{0.75}$.


--- 


## Laws of Probability & Dice / Contingency Table Problems

> [!note] Fundamental Laws of Probability & Proof
> * **Statistical (Empirical) Definition of Probability:** If an experiment is repeated $n$ times under identical conditions and an event $A$ occurs $m$ times, then:
>   $$P(A) = \lim_{n \to \infty} \frac{m}{n}$$
> * **1. Additive Law of Probability:**
>   * **For Not Mutually Exclusive Events (General Rule):**
>     $$P(A \cup B) = P(A) + P(B) - P(A \cap B)$$
>   * **For Mutually Exclusive Events ($A \cap B = \emptyset \implies P(A \cap B) = 0$):**
>     $$P(A \cup B) = P(A) + P(B)$$
>   * **For Three Events ($A, B, C$):**
>     $$P(A \cup B \cup C) = P(A) + P(B) + P(C) - P(A \cap B) - P(B \cap C) - P(A \cap C) + P(A \cap B \cap C)$$
> * **Proof of Additive Law (Using Venn Diagram):**
>   Let $n(S)$ be the total number of sample points in sample space $S$. From the Venn diagram, the total number of outcomes in $(A \cup B)$ is:
>   $$n(A \cup B) = n(A) + n(B) - n(A \cap B)$$
>   Dividing both sides by $n(S)$:
>   $$\frac{n(A \cup B)}{n(S)} = \frac{n(A)}{n(S)} + \frac{n(B)}{n(S)} - \frac{n(A \cap B)}{n(S)}$$
>   $$\therefore P(A \cup B) = P(A) + P(B) - P(A \cap B) \quad \text{(Proved)}$$
> * **2. Multiplicative Law of Probability:**
>   * **For Dependent Events:** $P(A \cap B) = P(A) \cdot P(B \mid A) = P(B) \cdot P(A \mid B)$
>   * **For Independent Events:** $P(A \cap B) = P(A) \cdot P(B)$
> * **Bayes' Theorem (Key Concepts):** Used to update probabilities based on new evidence, connecting **Prior Probability** $P(A_i)$ and Likelihood $P(B \mid A_i)$ to find **Posterior Probability**:
>   $$P(A_i \mid B) = \frac{P(A_i) \cdot P(B \mid A_i)}{\sum P(A_j) \cdot P(B \mid A_j)}$$

---
## .
> [!example] Example 10: Conditional Probability Calculation
> **Problem:** Given that $P(A) = 0.7$, $P(B) = 0.6$, and $P(A \cap B) = 0.6$. Find $P(A \mid B)$ and $P(B \mid A)$.
> 
> **Solution:**
> 1. **Probability of $A$ given $B$:**
>    $$P(A \mid B) = \frac{P(A \cap B)}{P(B)} = \frac{0.6}{0.6} = \mathbf{1.0}$$
> 2. **Probability of $B$ given $A$:**
>    $$P(B \mid A) = \frac{P(A \cap B)}{P(A)} = \frac{0.6}{0.7} = \frac{6}{7} \approx \mathbf{0.857}$$

---

> [!example] Example 11: Two Dice Experiment & Expectation/Variance of a Single Die
> **Problem:** Suppose two fair dice (one Red and one White) are thrown simultaneously. Let $X$ denote the uppermost face of the Red die and $Y$ denote the uppermost face of the White die.
> 1. Write down the Sample Space ($S$).
> 2. Find $P(X = Y)$, $P(X > Y)$, and $P(X + Y \ge 7)$.
> 3. Find the Expectation $E(X)$ and Variance $V(X)$ for the uppermost face $X$ of a single fair die.
> 
> **Solution:**
> 
> **1. Sample Space ($S$):**
> For $n = 2$ dice, total outcomes $= 6^2 = 36$:
> $$S = \begin{Bmatrix} (1,1), & (1,2), & (1,3), & (1,4), & (1,5), & (1,6), \\ (2,1), & (2,2), & (2,3), & (2,4), & (2,5), & (2,6), \\ (3,1), & (3,2), & (3,3), & (3,4), & (3,5), & (3,6), \\ (4,1), & (4,2), & (4,3), & (4,4), & (4,5), & (4,6), \\ (5,1), & (5,2), & (5,3), & (5,4), & (5,5), & (5,6), \\ (6,1), & (6,2), & (6,3), & (6,4), & (6,5), & (6,6) \end{Bmatrix}$$
> Here, $n(S) = 36$.
> 
> **2. Probabilities of Events:**
> * **Case (i): $P(X = Y)$ (Both faces show the same number):**
>   Favorable outcomes $= \{(1,1), (2,2), (3,3), (4,4), (5,5), (6,6)\} \implies 6 \text{ outcomes}$.
>   $$P(X = Y) = \frac{6}{36} = \mathbf{\frac{1}{6}}$$
> * **Case (ii): $P(X > Y)$ (Red die shows a larger number than White die):**
>   Favorable outcomes $= \{(2,1), (3,1), (3,2), (4,1), (4,2), (4,3), (5,1), (5,2), (5,3), (5,4), (6,1), (6,2), (6,3), (6,4), (6,5)\} \implies 15 \text{ outcomes}$.
>   $$P(X > Y) = \frac{15}{36} = \mathbf{\frac{5}{12}}$$
> * **Case (iii): $P(X + Y \ge 7)$ (Sum of the two faces is at least $7$):**
>   Favorable outcomes $= \{(1,6), (2,5), (2,6), (3,4), (3,5), (3,6), (4,3), (4,4), (4,5), (4,6), (5,2), (5,3), (5,4), (5,5), (5,6), (6,1), (6,2), (6,3), (6,4), (6,5), (6,6)\} \implies 21 \text{ outcomes}$.
>   $$P(X + Y \ge 7) = \frac{21}{36} = \mathbf{\frac{7}{12}}$$
> 
> **3. Expectation $E(X)$ and Variance $V(X)$ of a Single Die:**
> For a single fair die, $X \in \{1, 2, 3, 4, 5, 6\}$ with equal probability $P(X = x) = \frac{1}{6}$ for each outcome:
> 
> | $X = x$ | $1$ | $2$ | $3$ | $4$ | $5$ | $6$ |
> | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
> | $P(X = x)$ | $\frac{1}{6}$ | $\frac{1}{6}$ | $\frac{1}{6}$ | $\frac{1}{6}$ | $\frac{1}{6}$ | $\frac{1}{6}$ |
> 
> * **Expectation $E(X)$:**
>   $$E(X) = \sum_{x=1}^{6} x \cdot P(x) = \frac{1}{6}(1 + 2 + 3 + 4 + 5 + 6) = \frac{1}{6} \cdot \frac{6(6 + 1)}{2} = \frac{21}{6} = \mathbf{3.5}$$
> * **Second Raw Moment $E(X^2)$:**
>   $$E(X^2) = \sum_{x=1}^{6} x^2 \cdot P(x) = \frac{1}{6}(1^2 + 2^2 + 3^2 + 4^2 + 5^2 + 6^2) = \frac{1}{6} \cdot \frac{6(6 + 1)(2 \times 6 + 1)}{6} = \frac{91}{6} \approx 15.167$$
> * **Variance $V(X)$:**
>   $$V(X) = E(X^2) - [E(X)]^2 = 15.167 - (3.5)^2 = 15.167 - 12.25 = \mathbf{2.917} \quad \left(\text{or } \frac{35}{12}\right)$$

---

> [!example] Example 12: Contingency Table & Urn (Ball Drawing) Problems
> **Part A (Contingency Table):** From the following $2 \times 2$ classification table of $100$ observations for events $F$ and $C$:
> 
> | | $C$ | $\bar{C}$ | **Total** |
> | :---: | :---: | :---: | :---: |
> | **$F$** | $40$ | $10$ | $50$ |
> | **$\bar{F}$** | $20$ | $30$ | $50$ |
> | **Total** | $60$ | $40$ | **$100$** |
> 
> Find $P(F)$, $P(C)$, $P(\bar{F} \cap \bar{C})$, and $P(F \cup C)$.
> 
> **Solution (Part A):**
> * $P(F) = \frac{50}{100} = \mathbf{0.5}$
> * $P(C) = \frac{60}{100} = \mathbf{0.6}$
> * $P(\bar{F} \cap \bar{C}) = \frac{30}{100} = \mathbf{0.3}$
> * Using De Morgan's Law, $(F \cup C)' = \bar{F} \cap \bar{C}$:
>   $$P(F \cup C) = 1 - P(\bar{F} \cap \bar{C}) = 1 - 0.3 = \mathbf{0.7}$$
>   *(Verification via Additive Law: $P(F \cup C) = P(F) + P(C) - P(F \cap C) = 0.5 + 0.6 - 0.4 = 0.7$)*
> 
> ---
> 
> **Part B (Drawing a Ball from a Box):** A box contains $3$ Red ($R$), $4$ White ($W$), and $3$ Black ($B$) balls. If $1$ ball is drawn at random, find the probability of getting a Black ball, $P(1B)$.
> 
> **Solution (Part B):**
> * Total number of balls $= 3 + 4 + 3 = 10$
> * Number of Black balls $= 3$
> * Probability of drawing $1$ Black ball:
>   $$P(1B) = \frac{{}^3C_1}{{}^ {10}C_1} = \frac{3}{10} = \mathbf{0.3}$$


> [!example] Example 13 (Example 5.2.1): Conditional Probability from Contingency Table
> **Problem:** In a class of $120$ students, $60$ are studying English, $50$ are studying French, and $20$ are studying both English and French. If a student is selected at random from this class, what is the probability that he is studying English if it is given that he is studying French?
> 
> **Given Data:**
> * Total number of students, $N(S) = 120$
> * Number of students studying English, $N(E) = 60$
> * Number of students studying French, $N(F) = 50$
> * Number of students studying both English and French, $N(E \cap F) = N(EF) = 20$
> 
> **Solution:**
> Let $E$ and $F$ be the events that a student is studying English and French, respectively, and $\bar{E}$ and $\bar{F}$ be their complements. Presenting the available information in a tabular form:
> 
> | English \ French | $F$ | $\bar{F}$ | **Total** |
> | :---: | :---: | :---: | :---: |
> | **$E$** | $20$ | $40$ | $60$ |
> | **$\bar{E}$** | $30$ | $30$ | $60$ |
> | **Total** | $50$ | $70$ | **$120$** |
> 
> The conditional probability of $E$ given $F$ is the required probability. Since the sample space is simple:
> 
> **Formula:**
> $$P[E \mid F] = \frac{P[EF]}{P[F]} = \frac{N[EF]}{N[F]}$$
> 
> **Calculation:**
> $$P[E \mid F] = \frac{20}{50} = \frac{2}{5} = 0.4$$
> 
> **Answer:** The required probability is **$\frac{2}{5}$** (or **$0.4$**).

## Bayes' Theorem & Discrete Probability Distributions

> [!example] Example 14 (Example 5.5.6): Bayes' Theorem — Engineer Recruitment Problem
> **Problem:** Mr. Karim is the director of a Municipality. He has been appointing $30\%$, $50\%$, and $20\%$ engineers from three countries $A$, $B$, and $C$, respectively. He knows from previous experiences that $0.02\%$, $0.01\%$, and $0.05\%$ engineers from countries $A$, $B$, and $C$, respectively, are inefficient. Recently, Mr. Karim appointed $500$ engineers from these three countries. After one month's working record, it is found that Mr. Zack is an inefficient engineer.
> 1. What is the probability that he was from country $C$?
> 2. Also calculate the probability that he was from country $A$ or $B$?
> ![[stat Importent math-1797442529918.webp]]
> **Solution:**
> Let us define the following events:
> * $B_1$: The engineer is from country $A$
> * $B_2$: The engineer is from country $B$
> * $B_3$: The engineer is from country $C$
> * $A$: The selected engineer is inefficient
> 
> **Given Data:**
> * Prior Probabilities:
>   $$P[B_1] = 30\% = 0.30, \quad P[B_2] = 50\% = 0.50, \quad P[B_3] = 20\% = 0.20$$
> * Conditional Probabilities (Inefficiency rates):
>   $$P[A \mid B_1] = 0.02\% = 0.0002, \quad P[A \mid B_2] = 0.01\% = 0.0001, \quad P[A \mid B_3] = 0.05\% = 0.0005$$
> 
> We are asked to find $P[B_3 \mid A]$ and $P[(B_1 \cup B_2) \mid A]$.
> 
> **Step 1: Total Probability of an Inefficient Engineer, $P[A]$:**
> $$P[A] = \sum_{i=1}^{3} P[B_i] \cdot P[A \mid B_i]$$
> $$P[A] = P[B_1] \cdot P[A \mid B_1] + P[B_2] \cdot P[A \mid B_2] + P[B_3] \cdot P[A \mid B_3]$$
> $$P[A] = (0.30)(0.0002) + (0.50)(0.0001) + (0.20)(0.0005)$$
> $$P[A] = 0.00006 + 0.00005 + 0.00010 = 0.00021$$
> 
> **Step 2: Probability that Mr. Zack was from Country $C$, $P[B_3 \mid A]$:**
> Applying Bayes' Theorem:
> $$P[B_3 \mid A] = \frac{P[B_3] \cdot P[A \mid B_3]}{\sum_{i=1}^{3} P[B_i] \cdot P[A \mid B_i]} = \frac{(0.20)(0.0005)}{0.00021} = \frac{0.00010}{0.00021} = \mathbf{\frac{10}{21}}$$
> 
> **Step 3: Probability that Mr. Zack was from Country $A$ or $B$, $P[(B_1 \cup B_2) \mid A]$:**
> Since $B_1$ and $B_2$ are mutually exclusive events:
> $$P[(B_1 \cup B_2) \mid A] = P[B_1 \mid A] + P[B_2 \mid A]$$
> Now,
> $$P[B_1 \mid A] = \frac{P[B_1] \cdot P[A \mid B_1]}{P[A]} = \frac{(0.30)(0.0002)}{0.00021} = \frac{0.00006}{0.00021} = \frac{6}{21}$$
> $$P[B_2 \mid A] = \frac{P[B_2] \cdot P[A \mid B_2]}{P[A]} = \frac{(0.50)(0.0001)}{0.00021} = \frac{0.00005}{0.00021} = \frac{5}{21}$$
> Therefore,
> $$P[(B_1 \cup B_2) \mid A] = \frac{6}{21} + \frac{5}{21} = \mathbf{\frac{11}{21}}$$
> 
> **Answer:** The probability that he was from country $C$ is **$\frac{10}{21}$**, and the probability that he was from country $A$ or $B$ is **$\frac{11}{21}$**.

---

> [!example] Example 15 (Example 5.5.12): Bayes' Theorem — Medical Diagnosis Problem
> **Problem:** Dr. Salem diagnoses cancer correctly in $80\%$ of cases. The chance that a patient will die by his treatment after a correct diagnosis is $30\%$, and the chance of death by a wrong diagnosis is $90\%$. A patient of Dr. Salem who had cancer died. What is the probability that his diagnosis was wrong?
> 
> **Solution:**
> Let us define the following events:
> * $B_1$: Cancer is correctly diagnosed
> * $B_2$: Cancer is not correctly diagnosed (wrong diagnosis)
> * $A$: A patient of Dr. Salem who had cancer died
> 
> **Given Data:**
> * $P[B_1] = 80\% = 0.80$
> * $P[B_2] = 1 - 0.80 = 20\% = 0.20$
> * $P[A \mid B_1] = 30\% = 0.30$
> * $P[A \mid B_2] = 90\% = 0.90$
> 
> We have to find $P[B_2 \mid A]$.
> 
> **Formula (Bayes' Theorem):**
> $$P[B_2 \mid A] = \frac{P[B_2] \cdot P[A \mid B_2]}{P[B_1] \cdot P[A \mid B_1] + P[B_2] \cdot P[A \mid B_2]}$$
> 
> **Calculation:**
> $$P[B_2 \mid A] = \frac{(0.20)(0.90)}{(0.80)(0.30) + (0.20)(0.90)}$$
> $$P[B_2 \mid A] = \frac{0.18}{0.24 + 0.18} = \frac{0.18}{0.42} = \frac{18}{42} = \mathbf{\frac{3}{7}}$$
> 
> **Answer:** The probability that his diagnosis was wrong is **$\frac{3}{7}$** (or $\approx 0.4286$).

---

> [!example] Example 16: Probability Distribution of Tossing 3 Fair Coins (Sample Space & Binomial Method)
> **Problem:** Three fair coins are tossed simultaneously (or a fair coin is tossed $3$ times). Let $X$ denote the **number of Tails** obtained. Find the probability distribution of $X$ using:
> 1. The Sample Space approach
> 2. The Binomial Distribution formula
> 
> **Solution:**
> 
> **Method 1: Using Sample Space**
> The sample space $S$ consists of $2^3 = 8$ equally likely outcomes:
> $$S = \{HHH, \; HHT, \; HTH, \; THH, \; HTT, \; THT, \; TTH, \; TTT\}$$
> Counting the number of Tails ($X$) for each outcome:
> * $X = 0$ (No tail): $\{HHH\} \implies 1 \text{ outcome} \implies P(X = 0) = \frac{1}{8}$
> * $X = 1$ (One tail): $\{HHT, HTH, THH\} \implies 3 \text{ outcomes} \implies P(X = 1) = \frac{3}{8}$
> * $X = 2$ (Two tails): $\{HTT, THT, TTH\} \implies 3 \text{ outcomes} \implies P(X = 2) = \frac{3}{8}$
> * $X = 3$ (Three tails): $\{TTT\} \implies 1 \text{ outcome} \implies P(X = 3) = \frac{1}{8}$
> 
> **Method 2: Using Binomial Probability Mass Function (PMF)**
> Here, number of trials $n = 3$, probability of success (getting a Tail) $p = \frac{1}{2}$, and probability of failure $q = 1 - p = \frac{1}{2}$.
> 
> **Formula:**
> $$P(X = x) = {}^nC_x \, p^x \, q^{n-x}, \quad x = 0, 1, 2, \dots, n$$
> 
> Substituting $n = 3$, $p = \frac{1}{2}$, and $q = \frac{1}{2}$:
> $$P(X = x) = {}^3C_x \left(\frac{1}{2}\right)^x \left(\frac{1}{2}\right)^{3-x} = {}^3C_x \left(\frac{1}{2}\right)^3 = \frac{{}^3C_x}{8}, \quad x = 0, 1, 2, 3$$
> 
> * For $x = 0$: $P(0) = {}^3C_0 \left(\frac{1}{2}\right)^3 = 1 \times \frac{1}{8} = \mathbf{\frac{1}{8}}$
> * For $x = 1$: $P(1) = {}^3C_1 \left(\frac{1}{2}\right)^3 = 3 \times \frac{1}{8} = \mathbf{\frac{3}{8}}$
> * For $x = 2$: $P(2) = {}^3C_2 \left(\frac{1}{2}\right)^3 = 3 \times \frac{1}{8} = \mathbf{\frac{3}{8}}$
> * For $x = 3$: $P(3) = {}^3C_3 \left(\frac{1}{2}\right)^3 = 1 \times \frac{1}{8} = \mathbf{\frac{1}{8}}$
> 
> **Verification of PMF Conditions:**
> 1. $P(x) \ge 0$ for all $x$.
> 2. $\sum_{x=0}^{3} P(x) = \frac{1}{8} + \frac{3}{8} + \frac{3}{8} + \frac{1}{8} = \frac{8}{8} = 1$.

---

> [!note] Classification of Probability Functions & Distributions
> * **Probability Functions:**
>   1. **Probability Mass Function (PMF), $p(x)$:** Used for **Discrete** random variables.
>   2. **Probability Density Function (PDF), $f(x)$:** Used for **Continuous** random variables.
> * **Major Types of Probability Distributions:**
>   * **Discrete Probability Distributions:**
>     1. **Bernoulli Distribution:** For a single trial ($n = 1$) with two outcomes (Success $= 1$, Failure $= 0$):
>        $$P(X = x) = p^x q^{1-x}, \quad x = 0, 1 \quad (\text{where } p + q = 1 \implies q = 1 - p)$$
>     2. **Binomial Distribution:** A discrete random variable $X$ follows a Binomial distribution with parameters $n$ and $p$ if its PMF is:
>        $$P(X = x) = {}^nC_x \, p^x \, q^{n-x}, \quad x = 0, 1, 2, \dots, n$$
>        where $n = \text{number of independent trials}$, $x = \text{number of successes}$, $p = \text{probability of success}$, and $q = 1 - p$.
>     3. **Poisson Distribution:** Used for counting rare events occurring in a fixed interval of time or space.
>   * **Continuous Probability Distributions:**
>     1. **Normal Distribution:** Symmetrical bell-shaped continuous distribution.

## Properties & Proofs of Binomial Distribution

> [!note] Properties of Binomial Distribution & Shape Characteristics
> * **Shape Characteristics of a Distribution:** The shape of any probability distribution is measured using **Moments**, **Skewness** (symmetry/asymmetry), and **Kurtosis** (peakedness/flatness).
> 
> ### 8 Key Properties of Binomial Distribution:
> 1. **Total Probability is Unity:** The sum of probabilities of all possible outcomes is always $1$:
>    $$\sum_{x=0}^{n} P(x) = 1$$
> 2. **Mean:** The arithmetic mean of a binomial distribution is:
>    $$\text{Mean } (\mu) = np$$
> 3. **Variance:** The variance of a binomial distribution is:
>    $$\text{Variance } (\sigma^2) = npq \quad (\text{where } p + q = 1)$$
> 4. **Mean vs. Variance:** Since $0 < q < 1$, multiplying $np$ by $q$ always gives a smaller value ($npq < np$). Therefore, for a binomial distribution:
>    $$\text{Mean} > \text{Variance}$$
> 5. **Symmetry:** If $p = q = 0.5$, the distribution is **perfectly symmetrical**.
> 6. **Skewness:** Skewness is given by $\gamma_1 = \frac{q - p}{\sqrt{npq}}$.
>    * If **$p < q$** (i.e., $p < 0.5$), the distribution is **positively skewed**.
>    * If **$p > q$** (i.e., $p > 0.5$), the distribution is **negatively skewed**.
> 7. **Limiting Form (Poisson Approximation):** As the number of trials becomes very large ($n \to \infty$) and the probability of success becomes very small ($p \to 0$) such that $np = \lambda$ remains finite, the **Binomial distribution tends to the Poisson distribution**.
> 8. **Generating Functions:**
>    * **Moment Generating Function (M.G.F.):** $M_X(t) = (q + pe^t)^n$
>    * **Cumulant Generating Function (C.G.F.):** $K_X(t) = \ln [M_X(t)] = n \ln(q + pe^t)$
> * **Uniqueness Property:** Mean ($np$) and Variance ($npq$) uniquely specify a Binomial distribution (since $q = \frac{\text{Variance}}{\text{Mean}}$, $p = 1 - q$, and $n = \frac{\text{Mean}}{p}$).

---

> [!example] Example 17: Important Proofs for Binomial Distribution
> **Problem:** If a discrete random variable $X$ follows a Binomial Distribution with probability mass function:
> $$P(X = x) = {}^nC_x \, p^x \, q^{n-x}, \quad x = 0, 1, 2, \dots, n \quad (\text{where } p + q = 1)$$
> Prove that:
> 1. Total probability is unity, i.e., $\sum_{x=0}^{n} P(x) = 1$
> 2. $\text{Mean } E(X) = np$
> 3. $\text{Variance } V(X) = npq$
> 
> **Proof (1): Total Probability is Unity**
> $$\sum_{x=0}^{n} P(x) = \sum_{x=0}^{n} {}^nC_x \, p^x \, q^{n-x}$$
> $$= {}^nC_0 p^0 q^n + {}^nC_1 p^1 q^{n-1} + {}^nC_2 p^2 q^{n-2} + \dots + {}^nC_n p^n q^0$$
> By the Binomial Theorem, $(q + p)^n = \sum_{x=0}^{n} {}^nC_x \, p^x \, q^{n-x}$:
> $$= (p + q)^n$$
> Since $p + q = 1$:
> $$= (1)^n = \mathbf{1} \quad \text{(Proved)}$$
> 
> **Proof (2): Mean of Binomial Distribution, $E(X) = np$**
> $$E(X) = \sum_{x=0}^{n} x \cdot P(x) = \sum_{x=0}^{n} x \cdot {}^nC_x \, p^x \, q^{n-x}$$
> Since the term for $x = 0$ is $0$, the summation starts from $x = 1$:
> $$E(X) = \sum_{x=1}^{n} x \cdot \frac{n!}{x!(n - x)!} p^x q^{n-x}$$
> $$= \sum_{x=1}^{n} \frac{n(n - 1)!}{(x - 1)!(n - x)!} p \cdot p^{x-1} q^{n-x}$$
> $$= np \sum_{x=1}^{n} {}^{n-1}C_{x-1} \, p^{x-1} \, q^{(n-1)-(x-1)}$$
> $$= np (p + q)^{n-1} = np (1)^{n-1} = \mathbf{np} \quad \text{(Proved)}$$
> 
> **Proof (3): Variance of Binomial Distribution, $V(X) = npq$**
> First, we find $E[X(X - 1)]$:
> $$E[X(X - 1)] = \sum_{x=0}^{n} x(x - 1) \cdot {}^nC_x \, p^x \, q^{n-x}$$
> Terms for $x = 0$ and $x = 1$ vanish, so starting from $x = 2$:
> $$E[X(X - 1)] = \sum_{x=2}^{n} x(x - 1) \frac{n(n - 1)(n - 2)!}{x(x - 1)(x - 2)!(n - x)!} p^2 \cdot p^{x-2} q^{n-x}$$
> $$= n(n - 1)p^2 \sum_{x=2}^{n} {}^{n-2}C_{x-2} \, p^{x-2} \, q^{(n-2)-(x-2)}$$
> $$= n(n - 1)p^2 (p + q)^{n-2} = n(n - 1)p^2 = n^2p^2 - np^2$$
> Now, $E(X^2) = E[X(X - 1)] + E(X) = n^2p^2 - np^2 + np$.
> Therefore, Variance is:
> $$V(X) = E(X^2) - [E(X)]^2$$
> $$V(X) = (n^2p^2 - np^2 + np) - (np)^2$$
> $$V(X) = np - np^2 = np(1 - p) = \mathbf{npq} \quad \text{(Proved)}$$


## Binomial Distribution: Derivations, Recurrence & Problems

> [!note] Conditions (Assumptions) of a Binomial Experiment & PMF Derivation
> **4 Key Properties of a Binomial Trial:**
> 1. Each trial results in only **2 mutually exclusive outcomes**: *Success ($S$)* and *Failure ($F$)*.
> 2. The **number of trials ($n$) is fixed** and finite.
> 3. The **probability of success ($p$)** remains **constant** from trial to trial (and $q = 1 - p$).
> 4. All trials are **statistically independent**.
> 
> **Derivation of Binomial PMF:**
> Suppose an experiment consists of $n$ independent trials, and we want $x$ successes and $(n - x)$ failures. 
> * For one specific sequence (e.g., $\underbrace{S, S, \dots, S}_{x \text{ times}}, \underbrace{F, F, \dots, F}_{(n-x) \text{ times}}$), by independence:
>   $$P(\text{one sequence}) = \underbrace{p \cdot p \cdots p}_{x} \cdot \underbrace{q \cdot q \cdots q}_{n-x} = p^x q^{n-x}$$
> * Since $x$ successes can be arranged among $n$ trials in **${}^nC_x$** mutually exclusive ways, the total probability of getting $x$ successes is:
>   $$P(X = x) = {}^nC_x \, p^x \, q^{n-x}, \quad x = 0, 1, 2, \dots, n \quad (\text{where } p + q = 1)$$

---

> [!example] Example 18: Proof of Variance ($V(X) = npq$) and $\text{Mean} > \text{Variance}$ for Binomial Distribution
> **Problem:** For a Binomial distribution with PMF $P(x) = {}^nC_x \, p^x \, q^{n-x}$ ($x = 0, 1, \dots, n$), prove that:
> 1. $V(X) = npq$
> 2. $\text{Mean} > \text{Variance}$
> 
> **Proof (1): Variance, $V(X) = npq$**
> We know that $V(X) = E(X^2) - [E(X)]^2$, where $E(X) = np$ and $E(X^2) = E[X(X - 1) + X] = E[X(X - 1)] + E(X)$.
> 
> First, compute $E[X(X - 1)]$:
> $$E[X(X - 1)] = \sum_{x=0}^{n} x(x - 1) P(x) = \sum_{x=0}^{n} x(x - 1) \, {}^nC_x \, p^x \, q^{n-x}$$
> Since terms for $x = 0$ and $x = 1$ become zero, the sum runs from $x = 2$ to $n$:
> $$E[X(X - 1)] = \sum_{x=2}^{n} x(x - 1) \cdot \frac{n(n - 1)(n - 2)\cdots 3 \cdot 2 \cdot 1}{x(x - 1)(x - 2)\cdots 3 \cdot 2 \cdot 1 \cdot (n - x)!} \, p^x \, q^{n-x}$$
> $$= n(n - 1)p^2 \sum_{x=2}^{n} \frac{(n - 2)!}{(x - 2)!(n - x)!} \, p^{x-2} \, q^{(n-2)-(x-2)}$$
> $$= n(n - 1)p^2 \sum_{x=2}^{n} {}^{n-2}C_{x-2} \, p^{x-2} \, q^{(n-2)-(x-2)}$$
> Expanding the summation:
> $$= n(n - 1)p^2 \left[ {}^{n-2}C_0 q^{n-2} + {}^{n-2}C_1 p^1 q^{n-3} + \dots + {}^{n-2}C_{n-2} p^{n-2} \right]$$
> $$= n(n - 1)p^2 (p + q)^{n-2} = n(n - 1)p^2 (1)^{n-2} = n(n - 1)p^2$$
> 
> Now, substitute into $E(X^2)$:
> $$E(X^2) = E[X(X - 1)] + E(X) = n(n - 1)p^2 + np$$
> 
> Therefore, the Variance is:
> $$V(X) = E(X^2) - [E(X)]^2$$
> $$V(X) = n(n - 1)p^2 + np - (np)^2$$
> $$V(X) = \cancel{n^2p^2} - np^2 + np - \cancel{n^2p^2}$$
> $$V(X) = np(1 - p) = \mathbf{npq} \quad \text{(Proved)}$$
> 
> **Proof (2): $\text{Mean} > \text{Variance}$**
> Since $p + q = 1$ and $0 < p < 1, \; 0 < q < 1$:
> $$q < 1$$
> Multiplying both sides by $np$ (where $np > 0$):
> $$npq < np \implies \text{Variance} < \text{Mean}$$
> $$\therefore \mathbf{\text{Mean } (np) > \text{Variance } (npq)} \quad \text{(Proved)}$$

---

> [!example] Example 19: Derivation of Recurrence Formula for Binomial Distribution
> **Problem:** Derive the recurrence relation between $P(x + 1)$ and $P(x)$ for a Binomial distribution.
> 
> **Derivation:**
> The probability mass function of a Binomial distribution is:
> $$P(x) = {}^nC_x \, p^x \, q^{n-x} \quad \text{--- (i)}$$
> Replacing $x$ by $(x + 1)$:
> $$P(x + 1) = {}^nC_{x+1} \, p^{x+1} \, q^{n-x-1} \quad \text{--- (ii)}$$
> Dividing equation (ii) by equation (i):
> $$\frac{P(x + 1)}{P(x)} = \frac{{}^nC_{x+1} \, p^{x+1} \, q^{n-x-1}}{{}^nC_x \, p^x \, q^{n-x}}$$
> $$= \frac{\frac{n!}{(x + 1)!(n - x - 1)!}}{\frac{n!}{x!(n - x)!}} \cdot \frac{p^{x+1}}{p^x} \cdot \frac{q^{n-x-1}}{q^{n-x}}$$
> $$= \frac{\cancel{n!}}{(x + 1) \cancel{x!} (n - x - 1)!} \cdot \frac{\cancel{x!} (n - x)(n - x - 1)!}{\cancel{n!}} \cdot p \cdot q^{-1}$$
> $$\frac{P(x + 1)}{P(x)} = \left( \frac{n - x}{x + 1} \right) \frac{p}{q}$$
> 
> **Recurrence Formula:**
> $$P(x + 1) = \left[ \frac{n - x}{x + 1} \cdot \frac{p}{q} \right] P(x)$$

---

> [!example] Example 20: Finding Binomial PMF from Given Mean and Variance
> **Problem:** Suppose for a Binomial distribution, $\text{Mean} = 4$ and $\text{Variance} = 3$. Find the probability mass function $P(x)$.
> 
> **Given Data:**
> * $\text{Mean} = np = 4 \quad \text{--- (i)}$
> * $\text{Variance} = npq = 3 \quad \text{--- (ii)}$
> 
> **Solution:**
> Dividing equation (ii) by equation (i):
> $$\frac{npq}{np} = \frac{3}{4} \implies q = \frac{3}{4}$$
> Since $p + q = 1$:
> $$p = 1 - q = 1 - \frac{3}{4} = \frac{1}{4}$$
> Substituting $p = \frac{1}{4}$ into equation (i):
> $$n \left(\frac{1}{4}\right) = 4 \implies n = 4 \times 4 = 16$$
> 
> **Answer:** The required probability mass function is:
> $$P(x) = {}^{16}C_x \left(\frac{1}{4}\right)^x \left(\frac{3}{4}\right)^{16-x}, \quad x = 0, 1, 2, \dots, 16$$

---

## Poisson Distribution: Limiting Case, Mean, Variance & Recurrence

> [!example] Example 21: Derivation of Poisson Distribution as a Limiting Case of Binomial Distribution
> **Problem:** Show that the Poisson distribution is a limiting case of the Binomial distribution when $n \to \infty$, $p \to 0$, and $np = \lambda$ (finite constant).
> 
> **Derivation:**
> The Binomial PMF is given by:
> $$P(x) = {}^nC_x \, p^x \, q^{n-x} = {}^nC_x \, p^x (1 - p)^{n-x}$$
> Rewrite $(1 - p)^{n-x} = \frac{(1 - p)^n}{(1 - p)^x}$:
> $$P(x) = \frac{n!}{x!(n - x)!} \left(\frac{p}{1 - p}\right)^x (1 - p)^n$$
> $$P(x) = \frac{n(n - 1)(n - 2)\cdots (n - x + 1)\cancel{(n - x)!}}{x!\cancel{(n - x)!}} \left(\frac{p}{1 - p}\right)^x (1 - p)^n$$
> Let $np = \lambda \implies p = \frac{\lambda}{n}$. Substituting $p = \frac{\lambda}{n}$:
> $$P(x) = \frac{n(n - 1)(n - 2)\cdots (n - x + 1)}{x!} \left( \frac{\frac{\lambda}{n}}{1 - \frac{\lambda}{n}} \right)^x \left(1 - \frac{\lambda}{n}\right)^n$$
> Factoring out $n$ from each of the $x$ terms in the numerator gives $n^x$, which cancels with $n^x$ in $\left(\frac{\lambda}{n}\right)^x$:
> $$P(x) = \frac{\cancel{n^x} \left(1 - \frac{1}{n}\right)\left(1 - \frac{2}{n}\right)\cdots \left(1 - \frac{x - 1}{n}\right)}{x!} \cdot \frac{\frac{\lambda^x}{\cancel{n^x}}}{\left(1 - \frac{\lambda}{n}\right)^x} \cdot \left(1 - \frac{\lambda}{n}\right)^n$$
> Taking $\lim_{n \to \infty}$ on both sides (using $\lim_{n \to \infty} \left(1 - \frac{k}{n}\right) = 1$ and $\lim_{n \to \infty} \left(1 - \frac{\lambda}{n}\right)^n = e^{-\lambda}$):
> $$\lim_{n \to \infty} P(x) = \frac{\lambda^x}{x!} \cdot \frac{1 \cdot 1 \cdots 1}{1} \cdot e^{-\lambda}$$
> $$\therefore P(X = x) = \frac{e^{-\lambda} \lambda^x}{x!}, \quad x = 0, 1, 2, \dots, \infty \quad (\lambda > 0) \quad \text{(Proved)}$$

---

> [!example] Example 22: Proof of Mean ($\lambda$), Variance ($\lambda$), and Recurrence Formula for Poisson Distribution
> **Problem:** Suppose $X$ is a discrete random variable following a Poisson distribution with PMF:
> $$P(X = x) = \frac{e^{-\lambda} \lambda^x}{x!}, \quad x = 0, 1, 2, \dots, \infty \quad (\lambda > 0)$$
> Prove that:
> 1. $\text{Mean } E(X) = \lambda$
> 2. $\text{Variance } V(X) = \lambda$
> 3. Derive the recurrence formula: $P(x + 1) = \frac{\lambda}{x + 1} P(x)$
> 
> **Proof (1): Mean of Poisson Distribution, $E(X) = \lambda$**
> $$\text{Mean} = E(X) = \sum_{x=0}^{\infty} x \cdot P(x) = \sum_{x=0}^{\infty} x \cdot \frac{e^{-\lambda} \lambda^x}{x!}$$
> Since the term at $x = 0$ is $0$, the summation starts from $x = 1$:
> $$E(X) = \sum_{x=1}^{\infty} \cancel{x} \cdot \frac{e^{-\lambda} \lambda \cdot \lambda^{x-1}}{\cancel{x}(x - 1)!}$$
> $$E(X) = \lambda e^{-\lambda} \sum_{x=1}^{\infty} \frac{\lambda^{x-1}}{(x - 1)!}$$
> Expanding the series ($1 + \frac{\lambda}{1!} + \frac{\lambda^2}{2!} + \dots = e^{\lambda}$):
> $$E(X) = \lambda e^{-\lambda} \cdot e^{\lambda} = \lambda e^0 = \mathbf{\lambda} \quad \text{(Proved)}$$
> 
> **Proof (2): Variance of Poisson Distribution, $V(X) = \lambda$**
> We know $V(X) = E(X^2) - [E(X)]^2 = E[X(X - 1)] + E(X) - [E(X)]^2$.
> 
> First, compute $E[X(X - 1)]$:
> $$E[X(X - 1)] = \sum_{x=0}^{\infty} x(x - 1) P(x) = \sum_{x=2}^{\infty} \cancel{x(x - 1)} \frac{e^{-\lambda} \lambda^2 \cdot \lambda^{x-2}}{\cancel{x(x - 1)}(x - 2)!}$$
> $$E[X(X - 1)] = e^{-\lambda} \lambda^2 \sum_{x=2}^{\infty} \frac{\lambda^{x-2}}{(x - 2)!}$$
> $$E[X(X - 1)] = e^{-\lambda} \lambda^2 \cdot e^{\lambda} = \lambda^2$$
> 
> Now, substitute $E[X(X - 1)] = \lambda^2$ and $E(X) = \lambda$ into $V(X)$:
> $$V(X) = E[X(X - 1)] + E(X) - [E(X)]^2$$
> $$V(X) = \lambda^2 + \lambda - (\lambda)^2 = \mathbf{\lambda} \quad \text{(Proved)}$$
> *(Note: For a Poisson distribution, **$\text{Mean} = \text{Variance} = \lambda$**.)*
> 
> **Proof (3): Recurrence Formula for Poisson Distribution**
> We have:
> $$P(x) = \frac{e^{-\lambda} \lambda^x}{x!} \quad \text{--- (i)}$$
> Replacing $x$ by $(x + 1)$:
> $$P(x + 1) = \frac{e^{-\lambda} \lambda^{x+1}}{(x + 1)!} \quad \text{--- (ii)}$$
> Dividing equation (ii) by equation (i):
> $$\frac{P(x + 1)}{P(x)} = \frac{\frac{e^{-\lambda} \lambda^{x+1}}{(x + 1)!}}{\frac{e^{-\lambda} \lambda^x}{x!}} = \frac{\cancel{e^{-\lambda}} \lambda^x \cdot \lambda}{(x + 1)\cancel{x!}} \cdot \frac{\cancel{x!}}{\cancel{e^{-\lambda}} \cancel{\lambda^x}}$$
> $$\frac{P(x + 1)}{P(x)} = \frac{\lambda}{x + 1}$$
> 
> **Recurrence Formula:**
> $$P(x + 1) = \frac{\lambda}{x + 1} P(x)$$