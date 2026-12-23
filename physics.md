[[suggestion]]
[[a.]]

[[Lab preparation]]
[[Diffraction 6 problems]]
[[CT3]] 
## Oscillation (Simple Harmonic Motion)

### Displacement, Velocity & Acceleration

**Displacement,**
$$x = A \sin(\omega t + \delta) \quad \text{when initially at } x = 0$$
$$x = A \cos(\omega t + \delta) \quad \text{when initially at } x = A$$
![[physics-1797006056494.webp|253]] *[Graph]: Sine ($\sin\theta$) and Cosine ($\cos\theta$) wave curves plotted along the horizontal axis with amplitude $A$ and phase angles marked at $(0,0)$, $0$, $90^\circ$ ($\pi/2$), $180^\circ$ ($\pi$), $270^\circ$ ($3\pi/2$), and $360^\circ$ ($2\pi$)* 


**Velocity,**
$$v = \frac{dx}{dt} = A \cos(\omega t + \delta)\omega = A\omega \cos(\omega t + \delta)$$

Since $\sin^2\theta + \cos^2\theta = 1 \Rightarrow \cos\theta = \sqrt{1 - \sin^2\theta}$:
$$v = A\omega \cos(\omega t + \delta)$$
$$= A\omega \sqrt{1 - \sin^2(\omega t + \delta)}$$
$$v = \omega \sqrt{A^2 - x^2}$$

* **For $x_{\min}$; $x = 0$:**
  $$v = \omega \sqrt{A^2 - 0} = \omega A = v_{\max}$$



$$\sin(\theta + 90^\circ) = \cos\theta$$

**Acceleration,**
$$a = \frac{dv}{dt} = A\omega (-\sin(\omega t + \delta))\omega$$
$$= -A\omega^2 \sin(\omega t + \delta)$$
$$a = -\omega^2 x$$

যদি, $x = A \cos(\omega t + \delta)$ হয়:
$$v = -A\omega \sin(\omega t + \delta)$$
$$a = -A\omega^2 \cos(\omega t + \delta)$$

* **For $x_{\max} = A$:**
  $$v = \omega \sqrt{A^2 - A^2} = 0 = v_{\min}$$

#### Summary & Comparison

| **For Initially at $x = 0$** | **For Initially $x = A$** |
| :--- | :--- |
| $x = A \sin(\omega t + \delta)$ | $x = A \cos(\omega t + \delta)$ |
| $v = \omega \sqrt{A^2 - x^2}$ | $v = -A\omega \sin(\omega t + \delta)$ |
| $a = -\omega^2 x$ | $a = -A\omega^2 \cos(\omega t + \delta)$ |

* for, $x = 0$, $a = \omega^2 \cdot 0 = 0 = a_{\min}$
* for, $x = A$, $a = \omega^2 A = a_{\max}$

| Maximum Values | Minimum Values |
| :--- | :--- |
| $v_{\max} = \omega A$ | $v_{\min} = 0$ |
| $a_{\max} = \omega^2 A$ | $a_{\min} = 0$ |

* for, $x = 0 \rightarrow v_{\max} = \omega A = a_{\min} = 0$
* for, $x = A \rightarrow v_{\min} = 0 = a_{\max} = \omega^2 A$

---

---
tags:
  - physics
  - mechanics
  - simple-harmonic-motion
topic: Simple Pendulum
---

# Simple Pendulum

## 1. Definition
A **simple pendulum** consists of a small, heavy point mass (called a **bob**) suspended by a weightless, inextensible, and flexible string from a rigid support, allowing it to swing freely without friction.

> [!info] Effective Length ($l$)
> The distance from the point of suspension to the center of gravity of the bob is called the **effective length ($l$)**.
> $$l = L + r$$
> *(where $L$ = length of the string, $r$ = radius of the bob)*

---

## 2. Diagram

![[physics-1797072234453.webp|365]] 
---

## 3. Formula & Laws

> [!important] Time Period Formula
> $$T = 2\pi \sqrt{\frac{l}{g}}$$

**Where:**
- $T$ = Time period ($\text{s}$)
- $l$ = Effective length ($\text{m}$)
- $g$ = Acceleration due to gravity ($9.8\text{ m/s}^2$ on Earth)
- $\pi \approx 3.1416$

### Key Proportional Relationships

1. **Law of Length ($T \propto \sqrt{l}$):**
   When $g$ is constant, the time period is directly proportional to the square root of the effective length.
   $$\frac{T_1}{T_2} = \sqrt{\frac{l_1}{l_2}}$$

2. **Law of Acceleration ($T \propto \frac{1}{\sqrt{g}}$):**
   When $l$ is constant, the time period is inversely proportional to the square root of gravitational acceleration.
   $$\frac{T_1}{T_2} = \sqrt{\frac{g_2}{g_1}}$$

---

## 4. Practice Math Problems

### Problem 1: Finding Time Period ($T = 2\pi \sqrt{\frac{l}{g}}$)
**Question:** A simple pendulum has an effective length of $2.45\text{ m}$ at a place where $g = 9.8\text{ m/s}^2$. Find its time period ($T$).

> [!example]- Click to View Solution
> **Given:**
> - Effective length, $l = 2.45\text{ m}$
> - Gravity, $g = 9.8\text{ m/s}^2$
>
> **Formula:**
> $$T = 2\pi \sqrt{\frac{l}{g}}$$
>
> **Calculation:**
> $$T = 2 \times 3.1416 \times \sqrt{\frac{2.45}{9.8}}$$
> $$T = 6.2832 \times \sqrt{0.25}$$
> $$T = 6.2832 \times 0.5 = 3.1416\text{ s}$$
>
> **Answer:** The time period is **$3.1416\text{ s}$**.

---

### Problem 2: Effect of Length ($T \propto \sqrt{l}$)
**Question:** The time period of a simple pendulum is $2\text{ s}$. What will be its new time period if its effective length is increased by $4$ times?

> [!example]- Click to View Solution
> **Given:**
> - Initial time period, $T_1 = 2\text{ s}$
> - Initial length, $l_1 = l$
> - New length, $l_2 = 4l$
>
> **Formula:**
> $$\frac{T_2}{T_1} = \sqrt{\frac{l_2}{l_1}}$$
>
> **Calculation:**
> $$\frac{T_2}{2} = \sqrt{\frac{4l}{l}}$$
> $$\frac{T_2}{2} = \sqrt{4} = 2$$
> $$T_2 = 2 \times 2 = 4\text{ s}$$
>
> **Answer:** The new time period will be **$4\text{ s}$**.

---

### Problem 3: Effect of Gravity ($T \propto \frac{1}{\sqrt{g}}$)
**Question:** A simple pendulum has a time period of $2\text{ s}$ on Earth. What will be its time period on the Moon, where gravity is $\frac{1}{6}$ of Earth's gravity?

> [!example]- Click to View Solution
> **Given:**
> - Time period on Earth, $T_e = 2\text{ s}$
> - Gravity on Earth, $g_e = g$
> - Gravity on Moon, $g_m = \frac{g}{6}$
>
> **Formula:**
> $$\frac{T_m}{T_e} = \sqrt{\frac{g_e}{g_m}}$$
>
> **Calculation:**
> $$\frac{T_m}{2} = \sqrt{\frac{g}{\frac{g}{6}}}$$
> $$\frac{T_m}{2} = \sqrt{6} \approx 2.45$$
> $$T_m = 2 \times 2.45 = 4.9\text{ s}$$
>
> **Answer:** The time period on the Moon will be **$4.9\text{ s}$**.

---

### Mathematical Problems & Solutions (`Book => Phy-I`)



![[shm_clean_interactive_visualizer_obsidian_ready.html]]
#### Problem-1
A $4\text{ kg}$ block extends a spring $16\text{ cm}$ from its unstretched position. The block is removed and a $0.50\text{ kg}$ body is hung from the same spring. If the spring is then stretched and released, what is the period of motion?

$$T = 2\pi \sqrt{\frac{m}{k}} \qquad F = kx \leftrightarrow F = mg$$

**Solution ①:**
* **Given:**
  * $m_1 = 4\text{ kg}$
  * $x = 16\text{ cm} = 0.16\text{ m}$
  * $g = 9.8\text{ ms}^{-2}$

$$F = mg \Downarrow F = kx$$
$$k = \frac{mg}{x} = \frac{4 \times 9.8}{0.16} = 245\text{ N/m}$$

**$T \Rightarrow$**
$$m_2 = 0.50\text{ kg}, \quad k = 245\text{ N/m}$$
$$T = 2\pi \sqrt{\frac{m}{k}} = 2\pi \sqrt{\frac{0.50}{245}} = 0.284\text{ s}$$

---

#### Problem-2
A $2.0\text{ kg}$ mass hangs from a spring. A $300\text{ gm}$ body hung below the mass stretches the spring $2.0\text{ cm}$ farther. If the $300\text{ gm}$ body is removed and the mass set into oscillation, find the period of motion?

**Solution ②:**
$$\Delta m = 300\text{ gm} = 0.30\text{ kg}$$
$$\Delta x = 2.0\text{ cm} = 0.02\text{ m}$$

$$k = \frac{\Delta m \cdot g}{\Delta x} = \frac{0.30 \times 9.8}{0.02} = 147\text{ N/m}$$

**$T \Rightarrow$**
$$m = 2\text{ kg}, \quad k = 147\text{ N/m}$$
$$T = 2\pi \sqrt{\frac{m}{k}} = 2\pi \sqrt{\frac{2}{147}} = 0.733\text{ sec}$$

---

#### Problem-3
A small body of mass $0.10\text{ kg}$ is undergoing simple harmonic motion, of amplitude *(বিস্তার)* $1\text{ meter}$ and period $0.20\text{ sec}$.
* **(i)** What is the maximum force acting on it? ($F_{\max} = m a_{\max}$, $a_{\max} = \omega^2 A$)
* **(ii)** If the oscillations are produced by a spring, what is the **force constant** *(বল ধ্রুবক)* of the spring? ($F = kx$)

**Solution ③:**
Given, $m = 0.10\text{ kg}$, বিস্তার $A = 1\text{ m}$, $T = 0.20\text{ s}$

$$\omega = \frac{2\pi}{T} = \frac{2\pi}{0.20} = 10\pi \approx 31.416\text{ rad/s}$$

* **(i) Maximum Force ($F_{\max}$):**
  $$a_{\max} = \omega^2 A = (10\pi)^2 \times 1 = 100\pi^2 \approx 986.96\text{ ms}^{-2}$$
  $$F_{\max} = m \cdot a_{\max} = 0.10 \times 986.96 \approx 98.7\text{ N}$$

* **(ii) Force Constant ($k$):**
  $$T = 2\pi \sqrt{\frac{m}{k}}$$
  $$k = \frac{4\pi^2 m}{T^2} = \frac{4\pi^2 \times 0.10}{(0.20)^2} = \frac{0.4\pi^2}{0.04} = 10\pi^2 \approx 98.7\text{ N/m}$$

* **বিকল্প:**
  $$F_{\max} = kA \Rightarrow k = \frac{F_{\max}}{A} = \frac{98.7}{1} = 98.7\text{ N/m}$$

---

#### Problem-4
A body oscillates with simple harmonic motion according to the equation,
$$x = 6.0 \cos\left(3\pi t + \frac{\pi}{3}\right)\text{ meters}$$
*(Compare with: $x = A \sin(\omega t + \delta)$)*

At time, $t = 2\text{ sec}$ find displacement, velocity, acceleration. Also find phase constant, frequency and period.

$$v = \omega \sqrt{A^2 - x^2} = A\omega \sin(\omega t + \delta)$$
$$a = \omega^2 x = A\omega^2 \cos(\omega t + \delta)$$

**Solution ④:**
$\Rightarrow$ **Given,**
* $A = 6.0\text{ m}$
* $\omega = 2\pi\text{ rad/s}$
* **Phase constant,** $\delta = \frac{\pi}{3} / 60^\circ$ *(দশা ধ্রুবক)*

**(a) $\Rightarrow$** *(for $t = 2$)*
$$x = 6.0 \cos\left(3\pi \times 2 + \frac{\pi}{3}\right)$$
$$= 6.0 \cos\left(6\pi + \frac{\pi}{3}\right)$$
$$x = 6.0 \cos \frac{\pi}{3} = 6 \times \cos 60^\circ = 6 \times \frac{1}{2} = 3$$

---

#### Problem-5
A particle executes linear harmonic motion about the point $x = 0$. At $t = 0$ it has displacement $x = 0.37\text{ cm}$ and zero velocity. If the frequency of the motion is $0.25/\text{sec}$, determine:
* **(i)** Period ($T = \frac{1}{f}$)
* **(ii)** angular frequency ($\omega = 2\pi f$)
* **(iii)** Amplitude
* **(iv)** maximum speed ($v_{\max} = \omega A$)
* **(v)** maximum acceleration ($a_{\max} = \omega^2 A$)

*Calculate for $t = 3\text{ sec}$:*
* **(vi)** Displacement at arbitrary time
* **(vii)** Velocity at arbitrary time
* **(viii)** acceleration at arbitrary time

> **H.W.:** Chapter 15 $\rightarrow$ Haliday $\rightarrow$ Part 1 `[ 6 – 20 ]`

---

#### Example-1 `[355th Page]`
 A horizontal spring stretches by $10\text{ cm}$ from its equilibrium position when subjected to a $10\text{ N}$ force. Next, a $10\text{ gm}$ object is attached to the end of the spring, pulled $20\text{ cm}$ along a frictionless horizontal surface from equilibrium, and released so that it undergoes simple harmonic oscillation.
* **(i)** Determine the spring's force constant.
* **(ii)** Determine the force exerted by the spring on the $10\text{ gm}$ object just prior to release.
* **(iii)** Determine:
  * **(a)** the oscillation period, and
  * **(b)** the angular frequency after release.
* **(iv)** Determine the amplitude of the oscillation.
* **(v)** Determine:
  * **(a)** the maximum speed, and
  * **(b)** the maximum acceleration of the oscillating object.
* **(vi)** Calculate:
  * **(a)** velocity
  * **(b)** acceleration
  * **(c)** kinetic energy
  * **(d)** potential energy
  *(when the object has moved one-fourth of the distance from the center of motion)*
* **(vii)** Calculate the total energy.

---

## Vibrations, Resonance & Damped Harmonic Oscillation

### Free Vibration, Forced Vibration & Resonance


* **Free Vibration:** When an object oscillates at its own natural frequency without any external driving force, the motion is termed free vibration.
* **Force Vibration:** When an object is kept oscillating by an external periodic force whose frequency differs from the object's natural frequency, it is termed forced vibration.
* **Resonance:** The phenomenon where an object vibrates under an external periodic force matching its own natural frequency is called resonance.

---

### Damped Harmonic Oscillation

 An oscillatory motion in which the amplitude gradually diminishes to zero because of friction is known as damped harmonic motion.

![[physics-1797008116711.webp|310]]
* **Figure:** Damped harmonic oscillation plotted against time, illustrating oscillatory motion with continuously decreasing amplitude.

#### Differential Equation of Damped Harmonic Oscillation
* **Newton's 2nd law of motion:** $F = ma$
* **For Simple Harmonic motion:** $F = -kx$
* **Damping force:** $F_f = -b \frac{dx}{dt}$

* **For Damped Harmonic Oscillation:**
  $$F = -kx - b \frac{dx}{dt}$$

$$\text{Therefore, } ma = -kx - b \frac{dx}{dt}$$
$$\text{Or, } m \frac{d^2x}{dt^2} = -kx - b \frac{dx}{dt} \quad \left[\text{Acceleration, } a = \frac{d^2x}{dt^2}\right]$$
$$\text{Or, } \frac{d^2x}{dt^2} = -\frac{k}{m}x - \frac{b}{m}\frac{dx}{dt} \quad [\text{Dividing by } m]$$
$$\text{Or, } \frac{d^2x}{dt^2} + \frac{k}{m}x + \frac{b}{m}\frac{dx}{dt} = 0 \quad \text{(This is the diff. equ. of damped har. osci.)}$$

#### Solution
$$x = A e^{-\frac{bt}{2m}} \cos(\omega t + \delta)$$
$$\text{where, } \omega = \sqrt{\frac{k}{m} - \left(\frac{b}{2m}\right)^2}$$

---

## Waves & Melde's Apparatus

### Melde's Apparatus
![[melde_s_apparatus_interactive_visualizer_obsidian_ready.html]]


* **Wavelength,** $\lambda = 2l = l = \frac{l}{2}$
* **longitudinal (অনুদৈর্ঘ্য)**
* **transverse (অনুপ্রস্থ)**

$$\frac{t}{m} = \frac{\text{tension}}{\text{density}}$$

* **Experiment 04:** Verification of the laws of transverse vibration of strings by Melde's experiment.
* **Experiment 05:** Determination of the frequency of a tuning fork by Melde's experiment.
* **Book:** Expt 35 (Page 196)

---

## Electromagnetic Wave

### Theory & Spectrum

An electromagnetic wave consists of synchronized electric and magnetic field oscillations traveling through a vacuum at the speed of light, where both fields oscillate perpendicular to each other as well as to the direction of wave and energy propagation.

$$c = 3 \times 10^8\text{ ms}^{-1}$$
![[electromagnetic_wave_spectrum_visualizer_obsidian_ready.html]]
$$v = f\lambda$$
$$\text{Speed} = \text{frequency} \times \text{wavelength}$$

**Electromagnetic Spectrum Flow:**
* **Visible light** $\rightarrow$ **VIBGYOR**
* Towards shorter wavelength / higher frequency (left of VIBGYOR): $\leftarrow$ **Ultra violet** $\leftarrow$ **X-ray** $\downarrow$ **Gamma ray**
* Towards longer wavelength / lower frequency (right of VIBGYOR): $\rightarrow$ **Infra Red** $\rightarrow$ **Micro wave** $\downarrow$ **Radio wave**
* $\leftarrow$ **Frequency** $\longleftrightarrow$ **Wave length** $\rightarrow$

---

### Mathematical Problem & Solution

*(Paraphrased problem statement)* Visible light wavelengths span roughly from $4 \times 10^{-7}\text{ m}$ (violet) to $7 \times 10^{-7}\text{ m}$ (red). Determine the corresponding frequency range of visible light waves.

$\Rightarrow$ **Given,**
* Speed of light, $c = 3 \times 10^8\text{ m/s}$
* Violet wavelength, $\lambda_1 = 4 \times 10^{-7}\text{ m}$
* Red wavelength, $\lambda_2 = 7 \times 10^{-7}\text{ m}$

**We know,**
$$c = f\lambda \Rightarrow f = \frac{c}{\lambda}$$

* **① Frequency of Violet light $\Rightarrow$**
  $$f_1 = \frac{c}{\lambda_1} = \frac{3 \times 10^8}{4 \times 10^{-7}} = 7.5 \times 10^{14}\text{ Hz}$$

* **② Frequency of Red light $\Rightarrow$**
  $$f_2 = \frac{c}{\lambda_2} = \frac{3 \times 10^8}{7 \times 10^{-7}} = 4.29 \times 10^{14}\text{ Hz}$$

So, $7.5 \times 10^{14}\text{ Hz}$ for Violet light and $4.29 \times 10^{14}\text{ Hz}$ for Red light.

---

## Wave Theory of Light (`Physical Optics`)
*(নতুন শুরু / তরঙ্গ মুখ)*
![[wavefront_huygens_principle_ydse_interference_visualizer.html]]
### Wavefront & Huygens' Principle

* **Wavefront:** *(Paraphrased note)* The surface or locus of all wave particles in an isotropic medium oscillating in the same phase is called the wavefront.
* **Plane Wavefront:** *(Paraphrased note)* When the locus of wave particles forms a plane, the wavefront is a plane wavefront, and a wave possessing one is called a plane wave.
* **Spherical Wavefront:** If the locus of the particles in a wave is then the wavefront is called spherical wavefront. The spherical wave have spherical wavefront is called a spherical wavefront.
* **Huygen's Principle:** Each point on any wavefront is considered as the source of oscillation. The waves generated from those secondary sources progress forward with the same velocity of the principle wave. If a surface is drawn by the tangents of those secoundary wave at any time that surface will represent the new position of the wavefront at that time. This is huygen's principle.

---

### Superposition Principle

If two waves cross through a particle of a medium simultaneously, then each wave will displace that particle. The resultant displacement will be equal to the vector sum (or algebric sum) of individual displacement by the two waves. This is called superposition of waves.

* If the two waves are incident with the same *(opposite)* phase, then the resultant displacement:
  $$y = y_1 + y_2$$
* If the two waves are incident with the opposite phase, then the resultant displacement:
  $$y = y_1 - y_2$$

---

### Interference of Light

* **Coherent Source:** If lightwaves of the same wavelength are emitted from two sources with a particular phase difference and if that phase difference is maintained all along during propagation then those sources are called coherent sources.
* **Interference:** If two lightwave having same frequencies and amplitudes emitted from two coherent sources pass through the same point in a medium, the point becomes very bright, when two waves superpose at that point with same phase and becomes dark if the two waves superpose at the point with opposite phase. This phenomenon of variation of intensity of light created due to superposition of light-waves is called interference.

#### Types of Interference
* **Constructive interference:** If a **bright** point is observed due to the superposition of two light waves having same frequency and amplitude emitting from two coherent sources than that interference is called **constructive** interference.
* **Destructive interference:** If a dark point is observed due to the superposition of two light waves having same frequency and amplitude emitting from two coherent sources than that interference is called Destructive interference.

#### Conditions for Interference
* **(i)** There must be more than one light source.
* **(ii)** The sources must be coherent.
* **(iii)** The sources have to be very small of the order of the wavelength of light.
* **(iv)** The two sources have to be very close to each other.
* **(v)** From alternative **bright** points, the path difference between the waves should be **even** multiples of half-wavelength of light.
* **(vi)** From alternative dark points, the path difference between the waves should be **odd** multiples of half-wavelength of light.

![[physics-1797071212485.webp|351]]
### Young's Double-Slit Experiment (`02/12/2026`)


$$S_1P \sim S_2P \approx m\lambda$$

#### Formulas & Variables
* **Constructive / maxima / bright fringe:** $d \sin\theta = m\lambda$
* **Dark fringe / minima / destructive:** $d \sin\theta = \left(m + \frac{1}{2}\right)\lambda$
* **Fringe width:** $\beta = \frac{\lambda D}{d}$
* **Linear distance:** $y_m = \frac{m\lambda D}{d}$

Where:
* $d =$ Slit seperation
* $\lambda =$ wave length of light
* $D =$ Distance of screen
* $\theta =$ angular position

#### Mathematical Problems

* **Problem - 01:** In Young's Double-Slit experiment the separation of the slits is $1.9\text{ mm}$ and the fringe spacing is $0.31\text{ mm}$ at a distance of $1\text{ metre}$ from the slits. Find the wavelength of the source.

* **Problem - 6:** In a double-slit experiment, the seperation between the slits is $50\text{ cm}$. If the arrangement is illuminated with sodium light of wavelength $5890\text{ \AA}$.
  * **(i)** Calculate : Angular position of the $1^{\text{st}}$ maxima?
  * **(ii)** Calculate : Linear separation between two adjacent minima?
  * **(iii)** Calculate : Fringe width for bright fringes
  *(Note: $1\text{ \AA} = 10^{-10}\text{ m}$)*

---

### Diffraction of Light

**Diffraction:** The bending of light around the corners of an obstacle into the region of geometrical shadow constitute a phenomena called diffraction of light.

#### Types of Diffraction
* **Fresnel diffraction:** When the source or the screen or both are at finite distance from the inside obstacle, then that phenomena is Fresnel class of diffraction.
* **Fraunhofer diffraction:** When the source and screen are at infinite distance from the inside obstacle, that phenomena is Fraunhofer diffraction.

#### Experimental Setup & Formulas

![[physics-1797072336731.webp|326]]

* **for maxima,** $a \sin\theta = \left(m + \frac{1}{2}\right)\lambda$
* **for minima,** $a \sin\theta = m\lambda$
* **linear distance of minima,** $y_m = \frac{m\lambda f}{a}$
* **linear distance of maxima,** $y_m = \frac{\left(m + \frac{1}{2}\right)\lambda f}{a}$
* **Width of central maximum,** $x = \frac{2\lambda f}{a}$

#### Conditions
* **①** In case of straight edge, the edge should be very sharp and it's width is to be of the order of the wavelength of light.
* **(ii)** In case of thin hole, the diameter of the hole should be extremely small such that it is of the order of the wavelength of light.

---

## Practical Physics / Lab Notes

* **Date:** `22/11/2026`
* **Platform:** Amrita Virtual Lab
* **Experiments:**
  * **Experiment 46, 47** `[BOOK: Practical Physics]` — **Newton's Ring Experiment**
  * **Expt : 06, 07** `[Data Analysis]`

$$\text{Main Scale Reading} + \text{Vernier Scale Reading} \times \text{least constant}$$

**Lab Report Structure:**
* Expt. Name
* Diagram / Illustration
* Data Table :
* Graph :
* Calculation :
* Result :

**Group:**
* $\alpha, \gamma, \varepsilon \text{ (Expt. 06)} \uparrow \text{radius of curvature (46)}$
* $\beta, \delta, \lambda \text{ (Expt. 07)} \downarrow \text{wavelength of light (47)}$

**Submission:** `06/12/2026` (Sunday)