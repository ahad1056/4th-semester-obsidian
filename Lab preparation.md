#  Physics Lab Exam & CT-3: Interference and Diffraction

---
![[wavefront_huygens_principle_ydse_interference_visualizer.html]]
## 1. Fundamental Principles & Wavefront

###  Wavefront
**Definition:** A wavefront is defined as the continuous locus of all the particles of a medium which are vibrating in the same phase at any given instant.

*(The direction of propagation of light—a ray—is always perpendicular to the wavefront).*

#### Categories of Wavefront:
1. **Spherical Wavefront:** Produced by a **point source** of light in an isotropic medium. At a finite distance, the locus of points in the same phase forms concentric spheres around the source.
2. **Cylindrical Wavefront:** Produced by a **linear source** of light (such as a narrow slit) at a finite distance. All points equidistant from the linear source lie on the surface of a cylinder.
3. **Plane Wavefront:** When a point source or linear source is at a **very large (infinite) distance**, a small portion of the spherical or cylindrical wavefront appears flat. This is called a plane wavefront.

---

###  Principle of Superposition
**Definition:** When two or more waves travel simultaneously through the same region of a medium, the resultant displacement of any particle at any instant is equal to the **vector sum** of the individual displacements produced by each wave independently.

$$\vec{y} = \vec{y}_1 + \vec{y}_2 + \vec{y}_3 + \dots + \vec{y}_n$$

---

###  Huygens’ Principle
**Definition:** Huygens' principle is a geometrical construction used to determine the new position of a wavefront at any later instant from its known position at an earlier instant. It consists of two main postulates:
1. Every point on a given primary wavefront acts as a fresh source of new disturbance, called **secondary wavelets**, which travel in all directions with the velocity of light in that medium.
2. A surface touching these secondary wavelets tangentially in the forward direction at any instant gives the **new secondary wavefront** at that instant.

---

## 2. Interference of Light

###  Interference
**Definition:** Interference is the phenomenon of redistribution of light intensity in a medium due to the superposition of two light waves coming from two **coherent sources** having the same frequency and a constant phase difference.

#### Categories of Interference:
1. **Constructive Interference:** Occurs when the two waves meet **in phase** (crest falls on crest or trough falls on trough). The resultant amplitude and intensity are **maximum** (Bright Fringe).
   - **Phase difference ($\Delta \phi$):** $2n\pi$
   - **Path difference ($\Delta x$):** $n\lambda$ *(where $n = 0, 1, 2, 3, \dots$)*
2. **Destructive Interference:** Occurs when the two waves meet **out of phase** (crest falls on trough). The resultant amplitude and intensity are **minimum** or zero (Dark Fringe).
   - **Phase difference ($\Delta \phi$):** $(2n + 1)\pi$ or $(2n - 1)\pi$
   - **Path difference ($\Delta x$):** $(2n + 1)\frac{\lambda}{2}$ or $(2n - 1)\frac{\lambda}{2}$

---

###  Conditions for Sustained Interference
To obtain a clear, steady, and observable interference pattern, the following conditions must be satisfied:
1. **Coherence:** The two sources must be coherent (maintain a constant phase difference over time).
2. **Same Frequency/Wavelength:** The two waves must have the exact same frequency and wavelength (monochromatic light is preferred).
3. **Equal/Nearly Equal Amplitudes:** The amplitudes of the two waves should be equal or nearly equal so that dark fringes are completely dark, giving maximum contrast.
4. **Narrow Sources:** The two slits/sources must be very narrow so they act as point/line sources.
5. **Small Separation ($d$):** The distance between the two coherent sources ($d$) must be very small so the fringe width is large enough to be seen clearly.
6. **Large Screen Distance ($D$):** The distance between the sources and the screen ($D$) should be reasonably large.
7. **Same State of Polarization:** If the waves are polarized, they must be in the same state of polarization.

---

###  How Interference Pattern Occurs (Illustration)
1. A monochromatic light source illuminates a single narrow slit $S$, creating cylindrical wavefronts.
2. These wavefronts hit two closely spaced, parallel narrow slits $S_1$ and $S_2$ (which act as two coherent sources).
3. According to Huygens' principle, $S_1$ and $S_2$ emit secondary wavelets that spread out and overlap in the region beyond the slits.
4. Along certain lines, crests from $S_1$ meet crests from $S_2$ (and troughs meet troughs). Here, **constructive interference** occurs, forming bright bands on the screen.
5. Along intermediate lines, crests from $S_1$ meet troughs from $S_2$. Here, **destructive interference** occurs, forming dark bands on the screen.
6. As a result, a series of **equally spaced alternate bright and dark fringes** is observed on the screen.

---

###  Young's Double-Slit Experiment (YDSE) Setup

![[Lab preparation-1797066207697.webp|373]]                                      
* **Setup Components:**
  - **$S$:** Monochromatic light source.
  - **$S_1, S_2$:** Two coherent slits separated by a small distance $d$.
  - **$D$:** Distance between the plane of the slits and the observation screen ($D \gg d$).
  - **$O$:** Center of the screen equidistant from $S_1$ and $S_2$ (Central Maxima).

---

###  Interference Formulas (YDSE)

> [!note] Variable Definitions
> - $\lambda$ = Wavelength of light used
> - $d$ = Distance between the two slits ($S_1$ and $S_2$)
> - $D$ = Distance between the slits and the screen
> - $n$ = Order of the fringe ($n = 0, 1, 2, 3, \dots$)

| Parameter                                                          | Formula                                                                 | Notes                                                   |
| :----------------------------------------------------------------- | :---------------------------------------------------------------------- | :------------------------------------------------------ |
| **Path Difference ($\Delta x$)**                                   | $\Delta x = d \sin\theta \approx \frac{x \cdot d}{D}$                   | For small angles ($\sin\theta \approx \tan\theta$)      |
| **Condition for Bright Fringe (Maxima)**                           | $\Delta x = n\lambda$                                                   | $n = 0, 1, 2, 3, \dots$                                 |
| **Condition for Dark Fringe (Minima)**                             | $\Delta x = (2n - 1)\frac{\lambda}{2}$ *(or $(2n+1)\frac{\lambda}{2}$)* | $n = 1, 2, 3, \dots$ *(for $2n-1$)*                     |
| **Linear Position of $n^{\text{th}}$ Bright Fringe ($x_n$)**       | $x_n = \frac{n\lambda D}{d}$                                            | Distance from central maxima                            |
| **Linear Position of $n^{\text{th}}$ Dark Fringe ($x'_n$)**        | $x'_n = \frac{(2n - 1)\lambda D}{2d}$                                   | For $n = 1, 2, 3, \dots$                                |
| **Angular Position of $n^{\text{th}}$ Bright Fringe ($\theta_n$)** | $\theta_n = \frac{n\lambda}{d}$                                         | In radians (for small angles)                           |
| **Angular Position of $n^{\text{th}}$ Dark Fringe ($\theta'_n$)**  | $\theta'_n = \frac{(2n - 1)\lambda}{2d}$                                | In radians (for small angles)                           |
| **Fringe Width ($\beta$)**                                         | $\beta = \frac{\lambda D}{d}$                                           | Distance between two consecutive bright or dark fringes |
| **Angular Fringe Width ($\theta_\beta$)**                          | $\theta_\beta = \frac{\beta}{D} = \frac{\lambda}{d}$                    | Independent of screen distance $D$                      |

---
![[diffraction_of_light_interference_comparison_visualizer.html]]
## 3. Diffraction of Light

###  Diffraction
**Definition:** Diffraction is the phenomenon of bending or spreading of light waves around the sharp corners of an obstacle or through a narrow aperture (slit) into the region of geometrical shadow, when the size of the obstacle or aperture is comparable to the wavelength of light.

#### Categories of Diffraction:
1. **Fresnel Diffraction:**
   - The light source and the screen (or either of them) are at a **finite distance** from the diffracting obstacle/slit.
   - The incident wavefront is **spherical or cylindrical**.
   - **No lenses** are required to observe the pattern.
2. **Fraunhofer Diffraction:**
   - Both the light source and the screen are effectively at an **infinite distance** from the diffracting slit.
   - The incident wavefront is **plane**.
   - **Two convex lenses** are used: one to collimate the light (make it parallel) before the slit, and another to focus the diffracted rays onto the screen.

![[diffraction_of_light_visualizer_fixed.html]]
---

###  Conditions for Diffraction
1. **Comparable Size:** The size of the obstacle or the width of the aperture/slit ($a$) must be **comparable to the wavelength ($\lambda$)** of the incident light ($a \approx \lambda$).
   - *Note:* If $a \gg \lambda$, light travels in straight lines (rectilinear propagation) and casts a sharp shadow. If $a \ll \lambda$, diffraction is too broad to observe distinct fringes.
2. **Monochromatic Light:** A monochromatic source is needed to get distinct bright and dark bands without overlapping colors.
3. **Narrow Slit:** The slit edges must be sharp and narrow.

---

###  How Diffraction Pattern Occurs (Illustration)
1. A parallel beam of monochromatic light (plane wavefront) falls normally on a single narrow slit $AB$ of width $a$.
2. According to Huygens' principle, every point within the slit $AB$ acts as a source of secondary wavelets spreading out in all directions.
3. **Central Maximum:** Wavelets traveling straight ahead ($\theta = 0^\circ$) arrive at the center of the screen $O$ with **zero path difference**. They interfere constructively to produce a very bright, wide **Central Maximum**.
4. **Secondary Minima & Maxima:** Wavelets diffracted at an angle $\theta$ have a total path difference of $\Delta x = a \sin\theta$ between the extreme edges $A$ and $B$.
   - The slit can be mentally divided into $2n$ equal halves. When $\Delta x = n\lambda$, wavelets from corresponding points in adjacent halves have a path difference of $\lambda/2$ and cancel each other out, forming **Dark Fringes (Minima)**.
   - When $\Delta x = (2n+1)\frac{\lambda}{2}$, one odd part remains uncancelled, producing weaker **Secondary Bright Fringes (Maxima)** whose intensity decreases rapidly away from the center.

---

###  Fraunhofer Single-Slit Diffraction Setup
![[Lab preparation-1797067893162.webp|383]]

* **Setup Components:**
  - **$S$:** Monochromatic point/slit source placed at the principal focus of lens $L_1$.
  - **$L_1$:** Collimating convex lens that converts spherical wavefronts into a **plane wavefront**.
  - **$a$:** Single narrow slit of width $a$.
  - **$L_2$:** Focusing convex lens placed close to the slit, which focuses parallel diffracted rays onto the screen at its focal plane.

---

### Diffraction Formulas (Fraunhofer Single-Slit)

> [!note] Variable Definitions
> - $\lambda$ = Wavelength of light used
> - $a$ (or, $d$) = Width of the single slit
> - $D$ (or $f$) = Distance between the slit and the screen (focal length of focusing lens $L_2$)
> - $n$ = Order of maxima/minima ($n = 1, 2, 3, \dots$)

| Parameter | Formula | Notes |
| :--- | :--- | :--- |
| **Total Path Difference ($\Delta x$)** | $\Delta x = a \sin\theta$ | Between extreme rays of the slit |
| **Condition for Minima (Dark Fringes)** | $a \sin\theta = n\lambda$ | $n = 1, 2, 3, \dots$ *(Note: Opposite of interference!)* |
| **Condition for Secondary Maxima (Bright)** | $a \sin\theta = (2n + 1)\frac{\lambda}{2}$ | $n = 1, 2, 3, \dots$ *(For $n=0$, it is Central Maxima)* |
| **Linear Position of $n^{\text{th}}$ Minima ($x_n$)** | $x_n = \frac{n\lambda D}{a} = \frac{n\lambda f}{a}$ | Distance from the center of Central Maxima |
| **Linear Position of $n^{\text{th}}$ Secondary Maxima ($x'_n$)** | $x'_n = \frac{(2n + 1)\lambda D}{2a} = \frac{(2n + 1)\lambda f}{2a}$ | For $n = 1, 2, 3, \dots$ |
| **Angular Width of Central Maxima ($2\theta_1$)** | $2\theta_1 = \frac{2\lambda}{a}$ | Total angular spread between 1st minima on both sides |
| **Linear Width of Central Maxima ($W$)** | $W = 2x_1 = \frac{2\lambda D}{a} = \frac{2\lambda f}{a}$ | Twice the width of secondary fringes |
| **Width of Secondary Fringes ($\beta$)** | $\beta = \frac{\lambda D}{a}$ | Half the width of the central maximum |

---

## 4. Quick Comparison: Interference vs. Diffraction (Viva Favorite!)

| Feature | Interference | Diffraction |
| :--- | :--- | :--- |
| **Origin** | Superposition of waves from **two separate coherent sources**. | Superposition of secondary wavelets from **different parts of the same wavefront**. |
| **Fringe Width** | All bright and dark fringes are of **equal width** ($\beta = \frac{\lambda D}{d}$). | Central maximum is **twice as wide** as secondary maxima ($W = \frac{2\lambda D}{a}$). |
| **Intensity of Maxima** | All bright fringes have the **same maximum intensity**. | Intensity **decreases rapidly** as the order $n$ increases. |
| **Intensity of Minima** | Dark fringes are usually **completely dark** (zero intensity). | Minima are **not completely dark** (poor contrast). |
| **Condition for Maxima** | Path difference = $n\lambda$ | Path difference = $(2n + 1)\frac{\lambda}{2}$ |
| **Condition for Minima** | Path difference = $(2n - 1)\frac{\lambda}{2}$ | Path difference = $n\lambda$ |

---

## 5. SI Units & Common Conversions (Crucial for CT-3 Problems)

| Quantity | Symbol | SI Unit | Common Lab Units & Conversions |
| :--- | :--- | :--- | :--- |
| **Wavelength** | $\lambda$ | **Meter ($\text{m}$)** | $1\text{ \AA (Angstrom)} = 10^{-10}\text{ m}$<br>$1\text{ nm} = 10^{-9}\text{ m}$<br>$1\text{ }\mu\text{m} = 10^{-6}\text{ m}$ |
| **Slit Separation / Slit Width** | $d$ / $a$ | **Meter ($\text{m}$)** | $1\text{ mm} = 10^{-3}\text{ m}$<br>$1\text{ cm} = 10^{-2}\text{ m}$ |
| **Screen Distance / Focal Length** | $D$ / $f$ | **Meter ($\text{m}$)** | $1\text{ cm} = 10^{-2}\text{ m}$ |
| **Fringe Width / Linear Position** | $\beta$ / $x_n$ / $W$ | **Meter ($\text{m}$)** | $1\text{ mm} = 10^{-3}\text{ m}$ |
| **Path Difference** | $\Delta x$ | **Meter ($\text{m}$)** | Same as wavelength |
| **Angular Position / Angular Width** | $\theta$ | **Radian ($\text{rad}$)** | $1^\circ = \frac{\pi}{180}\text{ rad}$<br>$1' \text{ (arcmin)} = \frac{\pi}{180 \times 60}\text{ rad}$ |
| **Phase Difference** | $\Delta \phi$ | **Radian ($\text{rad}$)** | $\Delta \phi = \frac{2\pi}{\lambda} \Delta x$ |
| **Frequency** | $\nu$ or $f$ | **Hertz ($\text{Hz}$ or $\text{s}^{-1}$)** | $c = \nu \lambda$ *(where $c = 3 \times 10^8\text{ m/s}$)* |
| **Intensity of Light** | $I$ | **$\text{W/m}^2$** *(Luminous: $\text{cd}$)* | $I \propto (\text{Amplitude})^2$ |
| **Order of Fringe** | $n$ | **Unitless** | Pure integer ($0, 1, 2, 3, \dots$) |


আন্তর্জাতিক একক পদ্ধতিতে (SI) মোট **৭টি মৌলিক রাশি** এবং তাদের **৭টি মৌলিক একক (Fundamental/Base SI Units)** রয়েছে:

|**ক্রমিক**|**মৌলিক রাশি (Base Quantity)**|**রাশির প্রতীক**|**মৌলিক SI একক (Base SI Unit)**|**এককের প্রতীক**|
|---|---|---|---|---|
|১|**দৈর্ঘ্য** (Length)|_l_|মিটার (Meter)|**m**|
|২|**ভর** (Mass)|_m_|কিলোগ্রাম (Kilogram)|**kg**|
|৩|**সময়** (Time)|_t_|সেকেন্ড (Second)|**s**|
|৪|**তড়িৎ প্রবাহ** (Electric Current)|_I_|অ্যাম্পিয়ার (Ampere)|**A**|
|৫|**তাপমাত্রা** (Thermodynamic Temperature)|_T_|কেলভিন (Kelvin)|**K**|
|৬|**পদার্থের পরিমাণ** (Amount of Substance)|_n_|মোল (Mole)|**mol**|
|৭|**দীপন তীব্রতা** (Luminous Intensity)|_Iᵥ_|ক্যান্ডেলা (Candela)|**cd**|
