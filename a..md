
# Physics Study Sheet: Gravitation & Interference

---

## Part 1: Gravitation (মহাকর্ষ)

### 1.1 Formula Sheet

| Concept                            | Formula                                      | Notes                                                    |
| :--------------------------------- | :------------------------------------------- | :------------------------------------------------------- |
| **Newton's Law of Gravitation**    | $$F = G \frac{m_1 m_2}{r^2}$$                | Force is attractive along the line joining the particles |
| **Gravitational Acceleration**     | $$g = \frac{GM}{R^2}$$                       | Free-fall acceleration at the surface of a planet/body   |
| **Gravitational Potential Energy** | $$U(r) = -\frac{GMm}{r}$$                    | Negative sign indicates a bound/attractive system        |
| **Escape Velocity**                | $$v_{\text{escape}} = \sqrt{\frac{2GM}{R}}$$ | For Earth: $11.2\text{ km s}^{-1}$                       |
|                                    |                                              |                                                          |

### 1.2 Variable Definitions (চলকের পরিচয়)

| Symbol | Name | Meaning & Description | SI Unit |
| :---: | :--- | :--- | :--- |
| $F$ | Gravitational Force | দুটি বস্তুর মধ্যকার মহাকর্ষ বল | $\text{N}$ (Newton) |
| $G$ | Universal Gravitational Constant | মহাকর্ষীয় ধ্রুবক ($6.67 \times 10^{-11}$) | $\text{N m}^2\text{ kg}^{-2}$ |
| $m_1, m_2$ | Masses of two particles | যেকোনো দুটি কণা বা বস্তুর ভর | $\text{kg}$ |
| $M$ | Mass of planet/massive body | গ্রহ, নক্ষত্র বা বড় বস্তুর ভর | $\text{kg}$ |
| $m$ | Mass of body/particle | ছোট বস্তু বা কণার ভর | $\text{kg}$ |
| $r$ | Distance / Separation | দুটি বস্তুর কেন্দ্রের মধ্যবর্তী দূরত্ব | $\text{m}$ |
| $R$ | Radius | গ্রহ বা নক্ষত্রের ব্যাসার্ধ | $\text{m}$ |
| $g$ | Gravitational Acceleration | অভিকর্ষজ ত্বরণ (free-fall acceleration) | $\text{m s}^{-2}$ |
| $U(r)$ | Gravitational Potential Energy | মহাকর্ষীয় বিভব শক্তি | $\text{J}$ (Joule) |
| $v_{\text{escape}}$ | Escape Velocity | মুক্তি বেগ (মহাশূন্যে ছিটকে যাওয়ার ন্যূনতম বেগ) | $\text{m s}^{-1}$ |

---

### 1.3 Solution Sheet (Gravitation)

#### Problem: Gravitational Acceleration
**(a)** A neutron star is a collapsed star of extremely high density. The blinking pulsar in the Crab nebula is the best known of many examples. Consider a neutron star with a mass $M$ equal to the mass of the Sun, $1.99 \times 10^{30}\text{ kg}$, but with a radius of only $12\text{ km}$. What is the free-fall acceleration at its surface? (Ignore rotational effects.)

**(b)** The asteroid Ceres has a mass of $1.2 \times 10^{21}\text{ kg}$ and a radius of $470\text{ km}$. What is the free-fall acceleration at its surface?

**Formula Used:**
$$g = \frac{GM}{R^2}$$

**Solution for (a):**
* **Given:**
  * $G = 6.67 \times 10^{-11}\text{ N m}^2\text{ kg}^{-2}$
  * $M = 1.99 \times 10^{30}\text{ kg}$
  * $R = 12\text{ km} = 12 \times 10^3\text{ m}$

* **Calculation:**
$$g = \frac{(6.67 \times 10^{-11}\text{ N m}^2\text{ kg}^{-2})(1.99 \times 10^{30}\text{ kg})}{(12 \times 10^3\text{ m})^2}$$
$$g = \frac{6.67 \times 1.99}{12 \times 12} \times 10^{-11+30-6}\text{ m s}^{-2}$$
$$g = 0.09218 \times 10^{13}\text{ m s}^{-2} \approx 9.218 \times 10^{11}\text{ m s}^{-2}$$



**Solution for (b):**
* **Given:**
  * $G = 6.67 \times 10^{-11}\text{ N m}^2\text{ kg}^{-2}$
  * $M = 1.2 \times 10^{21}\text{ kg}$
  * $R = 470\text{ km} = 470 \times 10^3\text{ m}$

* **Calculation:**
$$g = \frac{(6.67 \times 10^{-11}\text{ N m}^2\text{ kg}^{-2})(1.2 \times 10^{21}\text{ kg})}{(470 \times 10^3\text{ m})^2}$$
$$g = \frac{6.67 \times 1.2}{470 \times 470} \times 10^{-11+21-6}\text{ m s}^{-2}$$
$$g \approx 0.362\text{ m s}^{-2}$$



---

## Part 2: Interference — Young's Double Slit Experiment (ব্যতিচার)

### 2.1 Formula Sheet

| Concept | Formula | Notes |
| :--- | :--- | :--- |
| **Fringe Width / Spacing** | $$\beta = \frac{\lambda D}{d}$$ | Distance between two adjacent bright fringes (or two adjacent dark fringes) |
| **Position of $n$-th Bright Fringe** | $$y_n = \frac{n \lambda D}{d} = n\beta$$ | Measured from the central bright fringe ($n = 0, 1, 2, \dots$) |
| **Total Width of $N$ Fringes** | $$L = N\beta \implies \beta = \frac{L}{N}$$ | Used when total width of multiple equally spaced fringes is given |
| **Proportionality (Fixed $D, d$)** | $$\frac{\lambda_2}{\lambda_1} = \frac{\beta_2}{\beta_1}$$ | When only the light source (wavelength) is changed |
| **Angular Position of $n$-th Maxima** | $$d \sin\theta_n = n\lambda \implies \theta_n \approx \frac{n\lambda}{d}$$ | For small angles ($\theta$ in radians); $1\text{ rad} = \frac{180^\circ}{\pi}$ |

**Important Unit Conversions:**
* $1\text{ \AA}$ (Angstrom) $= 10^{-10}\text{ m} = 10^{-8}\text{ cm}$
* $1\text{ mm} = 10^{-3}\text{ m}$
* $1\text{ cm} = 10^{-2}\text{ m}$

### 2.2 Variable Definitions (চলকের পরিচয়)

| Symbol | Name | Meaning & Description | SI Unit |
| :---: | :--- | :--- | :--- |
| $d$ | Slit Separation | দুটি চিরের (slits) মধ্যবর্তী দূরত্ব | $\text{m}$ |
| $D$ | Screen Distance | চির থেকে পর্দার (screen) লম্ব দূরত্ব | $\text{m}$ |
| $\lambda$ | Wavelength | ব্যবহৃত আলোর তরঙ্গদৈর্ঘ্য | $\text{m}$ (often given in $\text{\AA}$ or $\text{cm}$) |
| $\beta$ | Fringe Width / Spacing | পরপর দুটি উজ্জ্বল (বা দুটি অন্ধকার) ডোরার মধ্যবর্তী দূরত্ব | $\text{m}$ |
| $n$ | Fringe Order | ডোরার ক্রমসংখ্যা (যেমন: 1st, 3rd, 5th bright fringe) | Dimensionless |
| $y_n$ | Distance of $n$-th Fringe | কেন্দ্রীয় উজ্জ্বল ডোরা থেকে $n$-তম উজ্জ্বল ডোরার দূরত্ব | $\text{m}$ |
| $N$ | Number of Fringes | মোট ডোরার সংখ্যা | Dimensionless |
| $L$ | Overall Width | $N$ সংখ্যক ডোরার মোট প্রস্থ | $\text{m}$ |
| $\theta_n$ | Angular Position | $n$-তম চরম/উজ্জ্বল ডোরার কৌণিক অবস্থান | $\text{rad}$ (or degree) |

---

### 2.3 Solution Sheet (Interference)

#### Problem 1
> In Young's double slit experiment the separation of the slits is $1.9\text{ mm}$ and the fringe spacing is $0.31\text{ mm}$ at a distance of $1\text{ meter}$ from the slits.
> **Calculate:** Find wavelength of source.

* **Given:**
  * $d = 1.9\text{ mm} = 1.9 \times 10^{-3}\text{ m}$
  * $\beta = 0.31\text{ mm} = 0.31 \times 10^{-3}\text{ m}$
  * $D = 1\text{ m}$
* **Formula:**
  $$\beta = \frac{\lambda D}{d} \implies \lambda = \frac{\beta d}{D}$$
* **Calculation:**
  $$\lambda = \frac{(0.31 \times 10^{-3}\text{ m})(1.9 \times 10^{-3}\text{ m})}{1\text{ m}}$$
  $$\lambda = 0.589 \times 10^{-6}\text{ m} = 5.89 \times 10^{-7}\text{ m} = 5890\text{ \AA}$$
* **Answer:** Wavelength of source, $\lambda = 5.89 \times 10^{-7}\text{ m}$ (or $5890\text{ \AA}$).

---

#### Problem 2
> A light of wavelength $5100\text{ \AA}$ from a narrow source is incident on a double slit. If the overall width of $10$ fringes on a screen $20\text{ cm}$ away from the slit is $2\text{ cm}$.
> **Calculate:** Find the slit separation.

* **Given:**
  * $\lambda = 5100\text{ \AA} = 5100 \times 10^{-10}\text{ m} = 5.1 \times 10^{-7}\text{ m}$
  * $D = 20\text{ cm} = 0.2\text{ m}$
  * Total width of $10$ fringes, $L = 2\text{ cm} = 0.02\text{ m}$
  * Fringe width, $\beta = \frac{L}{N} = \frac{0.02\text{ m}}{10} = 2 \times 10^{-3}\text{ m}$
* **Formula:**
  $$\beta = \frac{\lambda D}{d} \implies d = \frac{\lambda D}{\beta}$$
* **Calculation:**
  $$d = \frac{(5.1 \times 10^{-7}\text{ m})(0.2\text{ m})}{2 \times 10^{-3}\text{ m}}$$
  $$d = 5.1 \times 10^{-5}\text{ m} = 0.051\text{ mm}$$
* **Answer:** Slit separation, $d = 5.1 \times 10^{-5}\text{ m}$ (or $0.051\text{ mm}$).

---

#### Problem 3
> Light of wavelength $5500\text{ \AA}$ comes out from a slit. The separation of $5^{\text{th}}$ bright fringe on screen $200\text{ cm}$ away is $1\text{ cm}$.
> **Calculate:**
> 1. Slit separation?
> 2. Fringe width?

* **Given:**
  * $\lambda = 5500\text{ \AA} = 5.5 \times 10^{-7}\text{ m}$
  * $D = 200\text{ cm} = 2\text{ m}$
  * Order of fringe, $n = 5$
  * $y_5 = 1\text{ cm} = 0.01\text{ m}$

* **(1) Slit separation ($d$):**
  $$y_n = \frac{n \lambda D}{d} \implies d = \frac{n \lambda D}{y_n}$$
  $$d = \frac{5 \times (5.5 \times 10^{-7}\text{ m}) \times 2\text{ m}}{0.01\text{ m}} = 5.5 \times 10^{-4}\text{ m} = 0.55\text{ mm}$$

* **(2) Fringe width ($\beta$):**
  $$\beta = \frac{y_5}{5} = \frac{0.01\text{ m}}{5} = 2 \times 10^{-3}\text{ m} = 2\text{ mm} = 0.2\text{ cm}$$
  *(Check: $\beta = \frac{\lambda D}{d} = \frac{5.5 \times 10^{-7} \times 2}{5.5 \times 10^{-4}} = 2 \times 10^{-3}\text{ m}$)*

* **Answer:**
  * Slit separation, $d = 5.5 \times 10^{-4}\text{ m}$ (or $0.55\text{ mm}$)
  * Fringe width, $\beta = 2 \times 10^{-3}\text{ m}$ (or $0.2\text{ cm}$)

---

#### Problem 4
> In a Young's double slit experiment, the separation between the sources are $0.18\text{ mm}$. The fringe are observed on a screen $90\text{ cm}$ away. If with certain monochromatic source of light, the third bright fringe is situated at a distance of $8.1\text{ mm}$ from the central bright fringe.
> **Calculate:** Find the wavelength of light.

* **Given:**
  * $d = 0.18\text{ mm} = 1.8 \times 10^{-4}\text{ m}$
  * $D = 90\text{ cm} = 0.9\text{ m}$
  * $n = 3$
  * $y_3 = 8.1\text{ mm} = 8.1 \times 10^{-3}\text{ m}$
* **Formula:**
  $$y_n = \frac{n \lambda D}{d} \implies \lambda = \frac{y_n d}{n D}$$
* **Calculation:**
  $$\lambda = \frac{(8.1 \times 10^{-3}\text{ m})(1.8 \times 10^{-4}\text{ m})}{3 \times 0.9\text{ m}}$$
  $$\lambda = \frac{14.58 \times 10^{-7}}{2.7}\text{ m} = 5.4 \times 10^{-7}\text{ m} = 5400\text{ \AA}$$
* **Answer:** Wavelength of light, $\lambda = 5.4 \times 10^{-7}\text{ m}$ (or $5400\text{ \AA}$).

---

#### Problem 5
> In a double slit experiment using sodium light of wavelength $5.89 \times 10^{-5}\text{ cm}$, an interference pattern is obtained in which $20$ equally spaced fringes occupied a distance of $2.0\text{ cm}$ on a screen. On replacing the sodium lamp with another monochromatic source but making no other changes, $30$ fringes are found to occupy a distance of $2.4\text{ cm}$ on the screen.
> **Calculate:** What is the wavelength of light from this source?

* **Given:**
  * First wavelength (sodium light), $\lambda_1 = 5.89 \times 10^{-5}\text{ cm} = 5.89 \times 10^{-7}\text{ m}$
  * First fringe width, $\beta_1 = \frac{2.0\text{ cm}}{20} = 0.1\text{ cm}$
  * Second fringe width, $\beta_2 = \frac{2.4\text{ cm}}{30} = 0.08\text{ cm}$
* **Formula:**
  Since $D$ and $d$ remain unchanged, $\beta \propto \lambda$:
  $$\frac{\lambda_2}{\lambda_1} = \frac{\beta_2}{\beta_1} \implies \lambda_2 = \lambda_1 \times \frac{\beta_2}{\beta_1}$$
* **Calculation:**
  $$\lambda_2 = (5.89 \times 10^{-5}\text{ cm}) \times \frac{0.08\text{ cm}}{0.1\text{ cm}}$$
  $$\lambda_2 = 4.712 \times 10^{-5}\text{ cm} = 4.712 \times 10^{-7}\text{ m} = 4712\text{ \AA}$$
* **Answer:** Wavelength of the new source, $\lambda_2 = 4.712 \times 10^{-5}\text{ cm}$ (or $4712\text{ \AA}$).

---

#### Problem 6
> In a double slit experiment, the separation between the slits is $2.5\text{ mm}$ and the distance of the screen from the slits is $50\text{ cm}$. If the arrangement is illuminated with sodium light of wavelength $5890\text{ \AA}$.
> **Calculate:**
> I. Angular position of the $1^{\text{st}}$ maxima?
> II. Linear separation between two adjacent minima?
> III. Fringe width for bright fringes?

* **Given:**
  * $d = 2.5\text{ mm} = 2.5 \times 10^{-3}\text{ m}$
  * $D = 50\text{ cm} = 0.5\text{ m}$
  * $\lambda = 5890\text{ \AA} = 5.89 \times 10^{-7}\text{ m}$

* **(I) Angular position of the $1^{\text{st}}$ maxima ($n = 1$):**
  $$d \sin\theta_1 = n\lambda \implies \sin\theta_1 = \frac{1 \times 5.89 \times 10^{-7}\text{ m}}{2.5 \times 10^{-3}\text{ m}} = 2.356 \times 10^{-4}$$
  Since $\theta_1$ is very small, $\sin\theta_1 \approx \theta_1$:
  $$\theta_1 \approx 2.356 \times 10^{-4}\text{ rad}$$
  In degrees:
  $$\theta_1 = 2.356 \times 10^{-4} \times \frac{180^\circ}{\pi} \approx 0.0135^\circ$$

* **(II) Linear separation between two adjacent minima ($\beta$):**
  $$\beta = \frac{\lambda D}{d} = \frac{(5.89 \times 10^{-7}\text{ m})(0.5\text{ m})}{2.5 \times 10^{-3}\text{ m}} = 1.178 \times 10^{-4}\text{ m} = 0.1178\text{ mm}$$

* **(III) Fringe width for bright fringes ($\beta$):**
  The fringe width for bright fringes is equal to the linear separation between two adjacent minima:
  $$\beta = \frac{\lambda D}{d} = 1.178 \times 10^{-4}\text{ m} = 0.1178\text{ mm}$$

* **Answer:**
  * I. $\theta_1 \approx 2.356 \times 10^{-4}\text{ rad}$ (or $0.0135^\circ$)
  * II. $1.178 \times 10^{-4}\text{ m}$ (or $0.1178\text{ mm}$)
  * III. $1.178 \times 10^{-4}\text{ m}$ (or $0.1178\text{ mm}$)