# Gravitation

## 1. Fundamental Definitions

* **Gravitation:** The universal force of attraction acting between any two particles with mass in the universe.
* **Gravity:** The force of attraction exerted by the Earth on any object near or on its surface. *(Gravity is a special case of gravitation.)*
* **Gravitational Field Intensity ($E$):** The gravitational force experienced by a unit mass ($1 \text{ kg}$) placed at a point in a gravitational field.
  $$E = \frac{F}{m} = \frac{GM}{r^2}$$
  **SI Unit:** $\text{N kg}^{-1}$ or $\text{m s}^{-2}$

---

## 2. Newton's Law of Gravitation

> [!note] Statement
> Every particle in the universe attracts every other particle with a force that is directly proportional to the product of their masses and inversely proportional to the square of the distance between their centers. This force acts along the line joining the two particles.

### Scalar Form
Let two particles of masses $m_1$ and $m_2$ be separated by a distance $r$. The gravitational force $F$ between them is:
$$F \propto \frac{m_1 m_2}{r^2} \implies F = G \frac{m_1 m_2}{r^2}$$

Where $G$ is the **Universal Gravitational Constant**.
* **Value:** $G = 6.673 \times 10^{-11} \ \text{N m}^2\text{kg}^{-2}$
* **Dimension:** $[M^{-1}L^3T^{-2}]$

### Vector Form
$$\vec{F} = -G \frac{m_1 m_2}{r^2} \hat{r} \quad \text{or} \quad \vec{F} = -G \frac{m_1 m_2}{r^3} \vec{r}$$
*(The negative sign indicates that the force is strictly **attractive** and acts in the direction opposite to the position vector $\vec{r}$.)*

---

## 3. Formula  Sheet

> [!summary] Key Formulas
> 1. **Gravitational Force:** $F = G \dfrac{m_1 m_2}{r^2}$
> 2. **Acceleration due to gravity (surface):** $g = \dfrac{GM}{R^2}$
> 3. **At altitude $h$ above Earth's surface:** $g' = \dfrac{GM}{(R+h)^2} = g \left(\dfrac{R}{R+h}\right)^2$
>    *(For small altitudes, $h \ll R$: $g' \approx g\left(1 - \dfrac{2h}{R}\right)$)*
> 4. **At depth $d$ below Earth's surface:** $g' = g \left(1 - \dfrac{d}{R}\right)$
> 5. **Escape Velocity:** $v_e = \sqrt{\dfrac{2GM}{R}} = \sqrt{2gR}$
> 6. **Gravitational Potential:** $V = -\dfrac{GM}{r}$

| Symbol | Quantity | Standard Value / SI Unit |
| :---: | :--- | :--- |
| $G$ | Universal Gravitational Constant | $6.673 \times 10^{-11} \ \text{N m}^2\text{kg}^{-2}$ |
| $M$ | Mass of the Earth | $5.98 \times 10^{24} \ \text{kg}$ (approx. $6 \times 10^{24} \ \text{kg}$) |
| $R$ | Radius of the Earth | $6.4 \times 10^6 \ \text{m}$ ($6400 \ \text{km}$) |
| $g$ | Acceleration due to gravity at surface | $9.8 \ \text{m s}^{-2}$ |

## 4. Worked Examples

### Example 1: Direct Formula
**Problem:** Two objects of masses $50 \ \text{kg}$ and $80 \ \text{kg}$ are placed $2 \ \text{m}$ apart. Calculate the gravitational force between them.

**Solution:**
Given: $m_1 = 50 \ \text{kg}$, $m_2 = 80 \ \text{kg}$, $r = 2 \ \text{m}$, $G = 6.673 \times 10^{-11} \ \text{N m}^2\text{kg}^{-2}$

$$F = G \frac{m_1 m_2}{r^2} = \frac{6.673 \times 10^{-11} \times 50 \times 80}{2^2}$$
$$F = \frac{6.673 \times 10^{-11} \times 4000}{4} = 6.673 \times 10^{-8} \ \text{N}$$

**Answer:** $6.673 \times 10^{-8} \ \text{N}$

---

### Example 2: Variation of $g$ with Altitude
**Problem:** At what height above the Earth's surface does the value of $g$ become one-fourth ($g/4$) of its surface value? (Radius of Earth, $R = 6400 \ \text{km}$)

**Solution:**
Given: $g' = \dfrac{g}{4}$

We know,
$$g' = g \left(\frac{R}{R+h}\right)^2$$
$$\implies \frac{g}{4} = g \left(\frac{R}{R+h}\right)^2$$
$$\implies \frac{1}{4} = \left(\frac{R}{R+h}\right)^2$$
$$\implies \frac{1}{2} = \frac{R}{R+h} \quad \text{(taking square root on both sides)}$$
$$\implies R + h = 2R \implies h = R = 6400 \ \text{km}$$

**Answer:** At a height of $6400 \ \text{km}$ above the Earth's surface.

---

### Example 3: Ratio & Condition-Based 
**Problem:** If the distance between two masses is halved and both masses are doubled, how does the gravitational force change?

**Solution:**
Initial force: $F_1 = G \dfrac{m_1 m_2}{r^2}$

New conditions: $m_1' = 2m_1$, $m_2' = 2m_2$, and $r' = \dfrac{r}{2}$

$$F_2 = G \frac{(2m_1)(2m_2)}{(r/2)^2} = G \frac{4 m_1 m_2}{r^2 / 4} = 16 \left(G \frac{m_1 m_2}{r^2}\right) = 16 F_1$$

**Answer:** The gravitational force becomes **16 times** the original force.

## 5. Practice Problems

1. A planet has the same mass as the Earth but twice its radius. Find the acceleration due to gravity ($g'$) on its surface.
2. Calculate the value of $g$ at a depth of $3200 \ \text{km}$ below the Earth's surface. ($R = 6400 \ \text{km}$, $g = 9.8 \ \text{m s}^{-2}$)
3. Calculate the escape velocity from the Earth's surface. ($M = 6 \times 10^{24} \ \text{kg}$, $R = 6.4 \times 10^6 \ \text{m}$)


> [!check]- Answer Key
> 1. $2.45 \ \text{m s}^{-2}$ ($g/4$)
> 2. $4.9 \ \text{m s}^{-2}$
> 3. $\approx 11.2 \ \text{km s}^{-1}$ (or $1.12 \times 10^4 \ \text{m s}^{-1}$)
> 4. Because its value does not depend on the nature of the masses, the medium between them, temperature, time, or location—it remains identical throughout the universe.


---
---
# Simple Harmonic Oscillation (SHO / SHM)

## 1. Definition & Essential Conditions

* **Simple Harmonic Oscillation (SHO):** A special type of periodic  motion in which the **restoring force** is always directly proportional to the displacement from the equilibrium position and is directed toward the mean position.
  $$F \propto -x \implies a \propto -x$$

### Key Conditions for SHO
1. The motion must be periodic and oscillatory along a straight line (for linear SHO).
2. Acceleration is directly proportional to displacement ($a \propto -x$).
3. The restoring force always acts opposite to the displacement (toward the equilibrium position $x = 0$).

---

![[suggestion-1797704912683.webp|431]]

> [!todo] Diagram 1: Horizontal Spring–Mass System
> 1. **Mean / Equilibrium position ($x = 0$):** $v = v_{\max}$, $a = 0$, $F = 0$.
> 2. **Maximum compression ($x = -A$):** $v = 0$, $a = +a_{\max}$ (arrow pointing right).
> 3. **Maximum extension ($x = +A$):** $v = 0$, $a = -a_{\max}$ (arrow pointing left).

---

## 3. Derivation of Differential Equation & Solution

### A. Differential Equation of SHO
According to **Hooke's Law**, the restoring force exerted by a spring on a mass $m$ displaced by $x$ from equilibrium is:
$$F = -kx$$
*(where $k$ is the spring constant or force constant, unit: $\text{N m}^{-1}$)*

From **Newton's Second Law of Motion**:
$$F = ma = m \frac{d^2x}{dt^2}$$

Equating both expressions for $F$:
$$m \frac{d^2x}{dt^2} = -kx$$

Dividing both sides by $m$:
$$\frac{d^2x}{dt^2} + \frac{k}{m} x = 0$$

Let $\omega^2 = \dfrac{k}{m}$ (where $\omega$ is the **angular frequency**):
$$\boxed{\frac{d^2x}{dt^2} + \omega^2 x = 0}$$

---

### B. General Solution (Displacement, Velocity & Acceleration)

The general solution of the differential equation is:
$$x(t) = A \sin(\omega t + \phi)$$
Where:
* $A$ = **Amplitude** (maximum displacement from $x = 0$)
* $\omega = \sqrt{\dfrac{k}{m}}$ = **Angular frequency** ($\text{rad s}^{-1}$)
* $(\omega t + \phi)$ = **Phase** at time $t$
* $\phi$ = **Initial phase 

#### 1. Velocity ($v$)
Differentiating displacement with respect to time $t$:
$$v(t) = \frac{dx}{dt} = A\omega \cos(\omega t + \phi)$$

In terms of displacement $x$ (using $\cos\theta = \sqrt{1 - \sin^2\theta}$ and $\sin(\omega t + \phi) = \frac{x}{A}$):
$$v = \pm \omega \sqrt{A^2 - x^2}$$
* **Maximum velocity** (at $x = 0$): $v_{\max} = \omega A$
* **Minimum velocity** (at $x = \pm A$): $v_{\min} = 0$

#### 2. Acceleration ($a$)
Differentiating velocity with respect to time $t$:
$$a(t) = \frac{dv}{dt} = -A\omega^2 \sin(\omega t + \phi) = -\omega^2 x$$
* **Maximum acceleration magnitude** (at $x = \pm A$): $a_{\max} = \omega^2 A$
* **Minimum acceleration** (at $x = 0$): $a_{\min} = 0$
![[suggestion-1797705043276.webp|444]]
> [!todo] Diagram 2: Displacement ($x$), Velocity ($v$), and Acceleration ($a$) vs. Time ($t$)
> * Top: $x(t) = A\sin(\omega t)$
> * Middle: $v(t) = \omega A\cos(\omega t)$ *(leads $x$ by $\pi/2$)*
> * Bottom: $a(t) = -\omega^2 A\sin(\omega t)$ *(leads $x$ by $\pi$, inverted)*

---

### C. Energy of a Simple Harmonic Oscillator

#### 1. Kinetic Energy ($K$)
$$K = \frac{1}{2}mv^2 = \frac{1}{2}m\omega^2(A^2 - x^2) = \frac{1}{2}k(A^2 - x^2)$$

#### 2. Potential Energy ($U$)
Work done against the restoring force $F = -kx$:
$$U = \int_0^x kx\,dx = \frac{1}{2}kx^2 = \frac{1}{2}m\omega^2 x^2$$

#### 3. Total Mechanical Energy ($E$)
$$E = K + U = \frac{1}{2}k(A^2 - x^2) + \frac{1}{2}kx^2 = \frac{1}{2}kA^2 = \frac{1}{2}m\omega^2 A^2$$

![[suggestion-1797705163807.webp|461]]

> [!todo] Diagram 3: Energy vs. Displacement Graph
> **What to draw/generate:** A parabola graph with displacement $x$ on the horizontal axis (from $-A$ to $+A$) and Energy on the vertical axis:
> * Upward-opening parabola for Potential Energy ($U = \frac{1}{2}kx^2$).
> * Downward-opening parabola for Kinetic Energy ($K$).
> * Flat horizontal dashed line at $E = \frac{1}{2}kA^2$ showing Total Energy is constant.

---

## 4. Formula Sheet

> [!summary] Quick Reference
> * **Differential Equation:** $\dfrac{d^2x}{dt^2} + \omega^2 x = 0$
> * **Angular Frequency:** $\omega = \sqrt{\dfrac{k}{m}} = 2\pi f = \dfrac{2\pi}{T}$
> * **Time Period:** $T = \dfrac{2\pi}{\omega} = 2\pi\sqrt{\dfrac{m}{k}}$
> * **Frequency:** $f = \dfrac{1}{T} = \dfrac{1}{2\pi}\sqrt{\dfrac{k}{m}}$
> * **Velocity:** $v = \pm\omega\sqrt{A^2 - x^2}$ ; $\quad v_{\max} = \omega A$
> * **Acceleration:** $a = -\omega^2 x$ ; $\quad a_{\max} = \omega^2 A$
> * **Total Energy:** $E = \dfrac{1}{2}kA^2 = \dfrac{1}{2}m\omega^2 A^2$

### Position Summary Table

| Position | Displacement ($x$) | Velocity ($v$) | Acceleration ($a$) | KE ($K$) | PE ($U$) |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **Mean (Equilibrium)** | $0$ | Max ($\omega A$) | $0$ | Max ($E$) | $0$ |
| **Extreme Ends** | $\pm A$ | $0$ | Max ($\mp \omega^2 A$) | $0$ | Max ($E$) |

---

## 5. Worked Examples

### Example 1: Extracting Parameters from an Equation
**Problem:** The displacement of a particle executing SHO is given by:
$$x(t) = 0.05 \sin\left(10\pi t + \frac{\pi}{6}\right) \ \text{m}$$
Find: (a) amplitude, (b) frequency, (c) time period, (d) maximum velocity, and (e) maximum acceleration.

**Solution:**
Comparing with the standard equation $x(t) = A \sin(\omega t + \phi)$:
* **(a) Amplitude:** $A = 0.05 \ \text{m}$
* **Angular frequency:** $\omega = 10\pi \ \text{rad s}^{-1}$
* **(b) Frequency:** $f = \dfrac{\omega}{2\pi} = \dfrac{10\pi}{2\pi} = 5 \ \text{Hz}$
* **(c) Time Period:** $T = \dfrac{1}{f} = \dfrac{1}{5} = 0.2 \ \text{s}$
* **(d) Max Velocity:** $v_{\max} = \omega A = 10\pi \times 0.05 = 0.5\pi \approx 1.57 \ \text{m s}^{-1}$
* **(e) Max Acceleration:** $a_{\max} = \omega^2 A = (10\pi)^2 \times 0.05 = 5\pi^2 \approx 49.35 \ \text{m s}^{-2}$

---

### Example 2: Spring–Mass Energy & Velocity
**Problem:** A $0.5 \ \text{kg}$ mass attached to a spring ($k = 200 \ \text{N m}^{-1}$) oscillates with an amplitude of $0.1 \ \text{m}$. Calculate: (a) time period, (b) total energy, and (c) speed when $x = 0.06 \ \text{m}$.

**Solution:**
Given: $m = 0.5 \ \text{kg}$, $k = 200 \ \text{N m}^{-1}$, $A = 0.1 \ \text{m}$

* **Angular frequency:**
  $$\omega = \sqrt{\frac{k}{m}} = \sqrt{\frac{200}{0.5}} = \sqrt{400} = 20 \ \text{rad s}^{-1}$$
* **(a) Time Period:**
  $$T = \frac{2\pi}{\omega} = \frac{2\pi}{20} = \frac{\pi}{10} \approx 0.314 \ \text{s}$$
* **(b) Total Energy:**
  $$E = \frac{1}{2}kA^2 = \frac{1}{2} \times 200 \times (0.1)^2 = 1.0 \ \text{J}$$
* **(c) Speed at $x = 0.06 \ \text{m}$:**
  $$v = \omega \sqrt{A^2 - x^2} = 20 \sqrt{(0.1)^2 - (0.06)^2} = 20 \sqrt{0.01 - 0.0036} = 20 \times 0.08 = 1.6 \ \text{m s}^{-1}$$

---

## 6. Practice Problems

1. A particle executes SHO according to $x = 0.2 \cos(4t) \ \text{m}$. Find its amplitude, time period, and maximum velocity.
2. A $2 \ \text{kg}$ block is attached to a spring with $k = 50 \ \text{N m}^{-1}$. Calculate its angular frequency, time period, and frequency.
3. **Conceptual Problem:** At what displacement $x$ (in terms of amplitude $A$) is the kinetic energy equal to the potential energy of a simple harmonic oscillator?

> [!check]- Answer Key
> 1. $A = 0.2 \ \text{m}$, $T = \frac{\pi}{2} \approx 1.57 \ \text{s}$, $v_{\max} = 0.8 \ \text{m s}^{-1}$
> 2. $\omega = 5 \ \text{rad s}^{-1}$, $T \approx 1.26 \ \text{s}$, $f \approx 0.80 \ \text{Hz}$
> 3. $x = \pm \dfrac{A}{\sqrt{2}}$ (since $\frac{1}{2}k(A^2 - x^2) = \frac{1}{2}kx^2 \implies A^2 = 2x^2$)
> 4

---
---
# Simple Pendulum


## 1. Fundamental Definitions

* **Ideal Simple Pendulum:** A heavy point mass suspended from a rigid, frictionless support by a weightless, inextensible, and perfectly flexible string.
* **Practical Simple Pendulum:** A small, dense metallic sphere suspended by a light, flexible thread from a rigid support.
* **Seconds Pendulum:** A simple pendulum whose time period is exactly **$2 \text{ s}$** (it takes $1 \text{ s}$ to swing from one extreme to the other).

---

## 2. Diagram to Include
![[suggestion-1797705239698.webp|462]] 

> [!todo] Diagram: Free-Body Diagram of a Simple Pendulum
> **What to draw/generate:** A rigid ceiling support with a string of effective length $L$ angled at $\theta$ (small angle) from the vertical dashed equilibrium line, holding a circular bob of mass $m$. Label:
> * **Tension ($T$)** acting upward along the string toward the pivot.
> * **Weight ($mg$)** acting straight downward from the center of the bob.
> * **Two components of weight:**
>   1. $mg \cos\theta$ along the string outward (balances tension $T$).
>   2. $mg \sin\theta$ tangent to the circular arc toward the mean position (**restoring force**).
> * Arc displacement $x$ (or $s$) along the curved path from the mean position.

---

## 3. Equation of Motion & Time Period (Brief Derivation)

When the bob is displaced by a small angle $\theta$ from its equilibrium position, the restoring force tangent to the arc is:
$$F = -mg \sin\theta$$

For **small oscillations** ($\theta < 10^\circ$, expressed in radians):
$$\sin\theta \approx \theta = \frac{x}{L}$$

Thus, the restoring force becomes:
$$F = -mg \frac{x}{L} = -\left(\frac{mg}{L}\right)x$$

Applying Newton's Second Law ($F = ma = m \frac{d^2x}{dt^2}$):
$$m \frac{d^2x}{dt^2} = -\frac{mg}{L}x \implies \frac{d^2x}{dt^2} + \frac{g}{L}x = 0$$

Comparing this with the standard SHO differential equation $\dfrac{d^2x}{dt^2} + \omega^2 x = 0$:
$$\omega = \sqrt{\frac{g}{L}}$$

Therefore, the **Time Period ($T$)** is:
$$T = \frac{2\pi}{\omega} = 2\pi\sqrt{\frac{L}{g}}$$

---

## 4. Formula Cheat Sheet & Laws

> [!summary] Key Formulas
> * **Time Period:** $T = 2\pi\sqrt{\dfrac{L}{g}}$
> * **Frequency:** $f = \dfrac{1}{T} = \dfrac{1}{2\pi}\sqrt{\dfrac{g}{L}}$
> * **Effective Length:** $L = l + r$
> * **Finding $g$ using a pendulum:** $g = \dfrac{4\pi^2 L}{T^2}$
> * **Seconds Pendulum Length** ($T = 2 \text{ s}$): $L = \dfrac{g}{\pi^2} \approx 0.993 \text{ m}$ (at $g = 9.8 \text{ m s}^{-2}$)

### Laws of a Simple Pendulum (for small angles)
1. **Law of Isochronism:** The time period $T$ is independent of the amplitude (for $\theta < 10^\circ$).
2. **Law of Mass:** The time period $T$ is independent of the mass or material of the bob.
3. **Law of Length:** $T \propto \sqrt{L}$ (longer pendulum $\rightarrow$ slower swing).
4. **Law of Gravity:** $T \propto \dfrac{1}{\sqrt{g}}$ (weaker gravity $\rightarrow$ slower swing).

---

## 5. Worked Examples

### Example 1: Finding the Time Period
**Problem:** Calculate the time period of a simple pendulum of effective length $1.0 \text{ m}$ at a place where $g = 9.8 \text{ m s}^{-2}$.

**Solution:**
Given: $L = 1.0 \text{ m}$, $g = 9.8 \text{ m s}^{-2}$

$$T = 2\pi\sqrt{\frac{L}{g}} = 2\pi\sqrt{\frac{1.0}{9.8}} = 2 \times 3.1416 \times 0.3194 \approx 2.01 \text{ s}$$

**Answer:** $2.01 \text{ s}$

---

### Example 2: Seconds Pendulum on the Moon
**Problem:** Find the length of a seconds pendulum on the Moon, where acceleration due to gravity is one-sixth of that on Earth ($g_E = 9.8 \text{ m s}^{-2}$).

**Solution:**
For a seconds pendulum, $T = 2 \text{ s}$.
On the Moon: $g_M = \dfrac{g_E}{6} = \dfrac{9.8}{6} \approx 1.633 \text{ m s}^{-2}$

$$T = 2\pi\sqrt{\frac{L_M}{g_M}} \implies T^2 = \frac{4\pi^2 L_M}{g_M}$$
$$L_M = \frac{g_M T^2}{4\pi^2} = \frac{1.633 \times 2^2}{4\pi^2} = \frac{1.633}{\pi^2} \approx 0.165 \text{ m} \quad (16.5 \text{ cm})$$

**Answer:** $0.165 \text{ m}$ (or $16.5 \text{ cm}$)

---

### Example 3: Percentage Change (*Exam Favourite*)
**Problem:** If the effective length of a simple pendulum is increased by $44\%$, what is the percentage increase in its time period?

**Solution:**
Initial length $= L_1$, New length $L_2 = L_1 + 0.44 L_1 = 1.44 L_1$.

Since $T \propto \sqrt{L}$:
$$\frac{T_2}{T_1} = \sqrt{\frac{L_2}{L_1}} = \sqrt{1.44} = 1.2$$
$$T_2 = 1.2 T_1$$

Percentage increase:
$$\frac{T_2 - T_1}{T_1} \times 100\% = (1.2 - 1) \times 100\% = 20\%$$

**Answer:** The time period increases by **$20\%$**.

---

## 6. Practice Problems

1. What is the effective length of a simple pendulum whose time period is $1.5 \text{ s}$? ($g = 9.8 \text{ m s}^{-2}$)
2. A pendulum is taken to a planet where $g' = 4g$. How does its time period change?
3. A spherical bob of diameter $4 \text{ cm}$ is suspended by a $98 \text{ cm}$ string. Calculate its time period. ($g = 9.8 \text{ m s}^{-2}$)

> [!check]- Answer Key
> 1. $0.559 \text{ m}$ (or $55.9 \text{ cm}$)
> 2. The time period is **halved** ($T' = T/2$).
> 3. Effective length $L = 98 + 2 = 100 \text{ cm} = 1.0 \text{ m} \implies T \approx 2.01 \text{ s}$.


---
---
# Electromagnetic Waves (EM Waves)

---
## 1. Definition & Key Properties

* **Electromagnetic Wave (EM Wave):** A transverse wave composed of mutually perpendicular, oscillating **electric field ($\vec{E}$)** and **magnetic field ($\vec{B}$)** that propagate together through space or a medium, carrying energy and momentum.

### Fundamental Properties
1. **Transverse Nature:** Both $\vec{E}$ and $\vec{B}$ oscillate **perpendicular ($90^\circ$)** to each other and also **perpendicular** to the direction of wave propagation ($\vec{c}$).
2. **No Medium Required:** Unlike sound waves, EM waves can travel through a **vacuum** (empty space).
3. **Speed in Vacuum:** All EM waves travel at the exact same speed in a vacuum:
   $$c = \frac{1}{\sqrt{\mu_0 \varepsilon_0}} \approx 3.0 \times 10^8 \ \text{m s}^{-1}$$
4. **Charge Neutrality:** They carry no net electric charge, so they are **not deflected** by external electric or magnetic fields.
5. **Wave–Particle Duality:** They exhibit wave properties (interference, diffraction, polarization) as well as particle properties (photons with energy $E = hf$).

---

## 2. Diagrams to Include
![[electromagnetic_wave_spectrum_visualizer_obsidian_ready.html]] 

---

## 3. Categories of Electromagnetic Waves (EM Spectrum)

> [!tip] Memory Trick (Longest $\lambda$ to Shortest $\lambda$)
> **R**ed **M**artians **I**nvaded **V**enus **U**sing **X**-ray **G**uns
> *(Radio → Microwave → Infrared → Visible → Ultraviolet → X-ray → Gamma)*

| Category | Wavelength Range ($\lambda$) | Frequency Range ($f$) | Typical Source | Main Applications / Uses |
| :--- | :--- | :--- | :--- | :--- |
| **1. Radio Waves** | $> 1 \text{ mm}$ (up to km) | $< 3 \times 10^{11} \text{ Hz}$ | Oscillating circuits / antennas | Radio, TV broadcasting, mobile communication |
| **2. Microwaves** | $1 \text{ mm} - 1 \text{ m}$ | $3 \times 10^8 - 3 \times 10^{11} \text{ Hz}$ | Magnetron / klystron | Microwave ovens, radar, satellite links |
| **3. Infrared (IR)** | $700 \text{ nm} - 1 \text{ mm}$ | $3 \times 10^{11} - 4.3 \times 10^{14} \text{ Hz}$ | Warm/hot bodies | Thermal imaging, TV remotes, night vision |
| **4. Visible Light** | $400 \text{ nm} - 700 \text{ nm}$ | $4.3 \times 10^{14} - 7.5 \times 10^{14} \text{ Hz}$ | Sun, lamps, LEDs | Human vision, photography, optical fibers |
| **5. Ultraviolet (UV)** | $10 \text{ nm} - 400 \text{ nm}$ | $7.5 \times 10^{14} - 3 \times 10^{16} \text{ Hz}$ | Sun, mercury vapor lamps | Sterilization, counterfeit detection, Vitamin D |
| **6. X-rays** | $0.01 \text{ nm} - 10 \text{ nm}$ | $3 \times 10^{16} - 3 \times 10^{19} \text{ Hz}$ | X-ray tube (high-speed electrons hitting metal) | Medical imaging, airport security, crystallography |
| **7. Gamma Rays ($\gamma$)** | $< 0.01 \text{ nm}$ | $> 3 \times 10^{19} \text{ Hz}$ | Radioactive nuclei / nuclear reactions | Cancer radiotherapy, sterilizing medical tools |

*(Note: $1 \text{ nm} = 10^{-9} \text{ m}$)*

---

## 4. Formula Cheat Sheet

> [!summary] Key Formulas
> 1. **Wave Equation (in vacuum):** $c = f\lambda$
> 2. **Speed from EM Constants:** $c = \dfrac{1}{\sqrt{\mu_0 \varepsilon_0}} = \dfrac{E_0}{B_0}$
> 3. **Speed in a Medium:** $v = \dfrac{c}{n} = f\lambda_{\text{medium}}$ *(frequency $f$ stays constant)*
> 4. **Photon Energy:** $E = hf = \dfrac{hc}{\lambda}$
> 5. **Time Period:** $T = \dfrac{1}{f}$

| Constant / Symbol | Meaning | Value / SI Unit |
| :---: | :--- | :--- |
| $c$ | Speed of light in vacuum | $3.0 \times 10^8 \ \text{m s}^{-1}$ |
| $h$ | Planck's constant | $6.626 \times 10^{-34} \ \text{J s}$ |
| $\varepsilon_0$ | Permittivity of free space | $8.854 \times 10^{-12} \ \text{F m}^{-1}$ |
| $\mu_0$ | Permeability of free space | $4\pi \times 10^{-7} \ \text{H m}^{-1}$ |
| $E_0, B_0$ | Peak electric & magnetic fields | $\text{N C}^{-1}$ (or $\text{V m}^{-1}$), $\text{T}$ (Tesla) |

---

## 5. Worked Examples

### Example 1: Finding Wavelength from Frequency
**Problem:** A local FM radio station broadcasts at a frequency of $100 \ \text{MHz}$. Calculate the wavelength of the radio wave.

**Solution:**
Given: $f = 100 \ \text{MHz} = 100 \times 10^6 \ \text{Hz} = 1.0 \times 10^8 \ \text{Hz}$, $c = 3.0 \times 10^8 \ \text{m s}^{-1}$

$$c = f\lambda \implies \lambda = \frac{c}{f} = \frac{3.0 \times 10^8}{1.0 \times 10^8} = 3.0 \ \text{m}$$

**Answer:** $3.0 \ \text{m}$

---

### Example 2: Energy of a Photon (*Exam Favourite*)
**Problem:** Calculate the frequency and energy of a single photon of green light with wavelength $\lambda = 500 \ \text{nm}$.

**Solution:**
Given: $\lambda = 500 \ \text{nm} = 500 \times 10^{-9} \ \text{m} = 5.0 \times 10^{-7} \ \text{m}$, $c = 3.0 \times 10^8 \ \text{m s}^{-1}$, $h = 6.626 \times 10^{-34} \ \text{J s}$

1. **Frequency ($f$):**
   $$f = \frac{c}{\lambda} = \frac{3.0 \times 10^8}{5.0 \times 10^{-7}} = 6.0 \times 10^{14} \ \text{Hz}$$

2. **Photon Energy ($E$):**
   $$E = hf = (6.626 \times 10^{-34}) \times (6.0 \times 10^{14}) = 3.976 \times 10^{-19} \ \text{J}$$

*(To convert to electron-volts: $1 \ \text{eV} = 1.6 \times 10^{-19} \ \text{J} \implies E \approx \dfrac{3.976 \times 10^{-19}}{1.6 \times 10^{-19}} \approx 2.48 \ \text{eV}$.)*

---

### Example 3: Electric and Magnetic Field Relationship
**Problem:** The peak magnetic field of a plane electromagnetic wave in vacuum is $B_0 = 2.0 \times 10^{-8} \ \text{T}$. Find the peak electric field amplitude $E_0$.

**Solution:**
Given: $B_0 = 2.0 \times 10^{-8} \ \text{T}$, $c = 3.0 \times 10^8 \ \text{m s}^{-1}$

$$\frac{E_0}{B_0} = c \implies E_0 = c B_0 = (3.0 \times 10^8) \times (2.0 \times 10^{-8}) = 6.0 \ \text{V m}^{-1}$$

**Answer:** $6.0 \ \text{V m}^{-1}$ (or $6.0 \ \text{N C}^{-1}$)

---

## 6. Common Exam Traps

> [!warning] Watch Out!
> 1. **Prefix Conversions:** Always convert prefixes before calculating:
>    * $1 \ \text{kHz} = 10^3 \ \text{Hz}$, $\quad 1 \ \text{MHz} = 10^6 \ \text{Hz}$, $\quad 1 \ \text{GHz} = 10^9 \ \text{Hz}$
>    * $1 \ \text{nm} = 10^{-9} \ \text{m}$, $\quad 1 \ \text{\AA} \text{ (Angstrom)} = 10^{-10} \ \text{m}$
> 2. **Crossing into a Medium:** When an EM wave enters glass or water from vacuum, its **speed ($v$) and wavelength ($\lambda$) decrease**, but its **frequency ($f$) stays the same**.
> 3. **Order Confusion:** Remember: **shorter wavelength = higher frequency = higher energy** (Gamma rays are the most energetic, Radio waves are the least).

---

## 7. Practice Problems

1. An X-ray has a wavelength of $0.1 \ \text{nm}$. Calculate its frequency.
2. What is the energy of a photon of frequency $5.0 \times 10^{14} \ \text{Hz}$ in Joules?
3. If the peak electric field of an EM wave in vacuum is $150 \ \text{V m}^{-1}$, find the peak magnetic field $B_0$.
4. **Short Question:** Why can electromagnetic waves travel through a vacuum while sound waves cannot?

> [!check]- Answer Key
> 1. $3.0 \times 10^{18} \ \text{Hz}$
> 2. $3.313 \times 10^{-19} \ \text{J}$
> 3. $5.0 \times 10^{-7} \ \text{T}$
> 4. Sound waves are mechanical waves that require particles of a medium to vibrate and transfer energy; EM waves consist of self-propagating oscillating electric and magnetic fields that need no material medium.