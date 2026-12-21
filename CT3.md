# Class Test - 3: Optics Solution (Total: 20 Marks)

> [!info] Note on Roll Number
> In both questions, replace **`**`** with the **last two digits of your roll number**. Below, let **`x`** represent those two digits.

---

## Question 01: Interference (Double Slit) [10 Marks]

> [!question] Problem Statement
> Light of wavelength $5500\text{ \AA}$ comes out from a slit. The separation of the $5^{\text{th}}$ bright fringe on a screen $200\text{ cm}$ away is $[**]\text{ mm}$. Find:
> 1. Slit separation ($d$)
> 2. Fringe width ($\beta$)

### Given Data
* Wavelength, $\lambda = 5500\text{ \AA} = 5500 \times 10^{-10}\text{ m} = 5.5 \times 10^{-7}\text{ m}$
* Order of bright fringe, $n = 5$
* Distance from slits to screen, $D = 200\text{ cm} = 2\text{ m}$
* Distance of $5^{\text{th}}$ bright fringe from the center, $y_5 = x\text{ mm} = x \times 10^{-3}\text{ m}$

---

### (i) Slit Separation ($d$)
The position of the $n^{\text{th}}$ bright fringe from the central maximum is given by:
$$y_n = \frac{n \lambda D}{d}$$

Rearranging for $d$:
$$d = \frac{n \lambda D}{y_n}$$

Substituting the given values:
$$d = \frac{5 \times (5.5 \times 10^{-7}) \times 2}{x \times 10^{-3}} = \frac{5.5 \times 10^{-6}}{x \times 10^{-3}} = \frac{5.5 \times 10^{-3}}{x}\text{ m} = \frac{5.5}{x}\text{ mm}$$

> [!success] Final Answer (i)
> $$d = \frac{5.5}{x}\text{ mm} \quad \text{or} \quad \frac{5.5 \times 10^{-3}}{x}\text{ m}$$

---

### (ii) Fringe Width ($\beta$)
The fringe width (distance between two consecutive bright or dark fringes) is:
$$\beta = \frac{\lambda D}{d}$$

Since $y_5 = 5\beta$, we can directly find $\beta$:
$$\beta = \frac{y_5}{5} = \frac{x}{5}\text{ mm} = \frac{x}{5} \times 10^{-3}\text{ m}$$

> [!success] Final Answer (ii)
> $$\beta = \frac{x}{5}\text{ mm} \quad \text{or} \quad 0.2x\text{ mm}$$

---

> [!example] Quick Example (If last two digits of roll = `25`)
> * **Slit separation:** $d = \dfrac{5.5}{25} = 0.22\text{ mm} = 2.2 \times 10^{-4}\text{ m}$
> * **Fringe width:** $\beta = \dfrac{25}{5} = 5.0\text{ mm} = 5.0 \times 10^{-3}\text{ m}$

---

## Question 02: Single-Slit Diffraction [10 Marks]

> [!question] Problem Statement
> An aperture of width $[0.00**]\text{ cm}$ is illuminated with a parallel beam of monochromatic light of wavelength $500\text{ nm}$. A converging lens of focal length $50\text{ cm}$, placed close to the aperture, collects the light passing through it, producing a diffraction pattern on a screen on its focal plane. Calculate the width of the central maxima on the screen.

### Given Data
* Aperture (slit) width, $a = 0.00x\text{ cm} = x \times 10^{-4}\text{ cm} = x \times 10^{-6}\text{ m}$
  *(Note: For example, if `**` = `25`, then $0.0025\text{ cm} = 25 \times 10^{-6}\text{ m} = 2.5 \times 10^{-5}\text{ m}$.)*
* Wavelength, $\lambda = 500\text{ nm} = 500 \times 10^{-9}\text{ m} = 5.0 \times 10^{-7}\text{ m}$
* Focal length of lens (screen distance), $f = D = 50\text{ cm} = 0.5\text{ m}$

---

### Calculation of Central Maximum Width ($W$)
For the first minimum ($n = 1$) in single-slit diffraction:
$$a \sin\theta = \lambda$$

For small angles ($\sin\theta \approx \theta$):
$$\theta = \frac{\lambda}{a}$$

The linear half-width ($y_1$) of the central maximum on the focal plane is:
$$y_1 = f \theta = \frac{f \lambda}{a}$$

Therefore, the **total width of the central maximum** ($W = 2y_1$) is:
$$W = \frac{2 \lambda f}{a}$$

Substituting the given values:
$$W = \frac{2 \times (5.0 \times 10^{-7}) \times 0.5}{x \times 10^{-6}} = \frac{5.0 \times 10^{-7}}{x \times 10^{-6}} = \frac{0.5}{x}\text{ m} = \frac{50}{x}\text{ cm}$$

> [!success] Final Answer
> $$W = \frac{0.5}{x}\text{ m} = \frac{50}{x}\text{ cm} = \frac{500}{x}\text{ mm}$$

---

> [!example] Quick Example (If last two digits of roll = `25`)
> * Aperture width: $a = 0.0025\text{ cm} = 2.5 \times 10^{-5}\text{ m}$
> * Central maximum width: $W = \dfrac{50}{25} = 2.0\text{ cm} = 0.02\text{ m} = 20\text{ mm}$


# Single-Slit Diffraction: Worked Examples

---

## Example 1

> [!question] Problem Statement
> A slit of width $a$ is illuminated by white light. For what value of $a$ will the first minimum for red light ($\lambda = 6500\text{ \AA}$) fall at $\theta = 30^\circ$?

### Solution
At the first minimum, we put $m = 1$ in the diffraction minimum condition ($a \sin\theta = m\lambda$, Eq. 44–2). Solving for $a$ yields:

$$a = \frac{m\lambda}{\sin\theta} = \frac{(1)(6500\text{ \AA})}{\sin 30^\circ} = \frac{6500\text{ \AA}}{0.5} = 13{,}000\text{ \AA}$$

> [!note] Key Takeaway
> The slit width $a$ must be **twice the wavelength** ($a = 2\lambda$) in this case.

---

## Example 2

> [!question] Problem Statement
> In Example 1, what is the wavelength $\lambda'$ of the light whose first diffraction maximum (not counting the central maximum) falls at $\theta = 30^\circ$, thus coinciding with the first minimum for red light?

### Solution
This maximum lies approximately halfway between the first and second minima. It can be found without too much error by putting $m = 1.5$ in Eq. 44–2:

$$a \sin\theta \cong 1.5\lambda'$$

From Example 1, however, we have:

$$a \sin\theta = \lambda$$

Dividing the two equations gives:

$$\lambda' = \frac{\lambda}{1.5} = \frac{6500\text{ \AA}}{1.5} = 4300\text{ \AA}$$

*(Exact value: $4333.3\text{ \AA}$, rounded to $4300\text{ \AA}$ in the text.)*

> [!note] Key Takeaway
> Light of this color is **violet**. The second maximum (counting the central maximum as the first) for light of wavelength $4300\text{ \AA}$ will *always* coincide with the first minimum for light of wavelength $6500\text{ \AA}$, regardless of the slit width. If the slit is relatively narrow, the angle $\theta$ at which this overlap occurs will be relatively large.
