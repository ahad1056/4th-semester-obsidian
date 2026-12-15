# Diffraction Problems & Solutions

> [!question] **Problem 1**
> A parallel beam of light is incident normally on a narrow slit of width $0.2\text{ mm}$. The Fraunhofer diffraction pattern is observed on a screen, placed at the focal plane of a convex lens of focal length $20\text{ cm}$. Calculate the distance between the first two minima and the first two maxima on the screen. Assume $\lambda = 5000\text{ \AA}$ and the lens is placed very close to the slit.

> [!success]- **Solution 1**
> **Given:**
> * Slit width, $a = 0.2\text{ mm} = 0.02\text{ cm}$
> * Focal length, $f = 20\text{ cm}$
> * Wavelength, $\lambda = 5000\text{ \AA} = 5 \times 10^{-5}\text{ cm}$
>
> **1. Distance between the first two minima ($\Delta x_{\text{min}}$):**
> For minima, the position of $n^{\text{th}}$ order is $x_n = \frac{n \lambda f}{a}$.
> * First minimum ($n = 1$): $x_1 = \frac{1 \times \lambda f}{a}$
> * Second minimum ($n = 2$): $x_2 = \frac{2 \times \lambda f}{a}$
>
> $$\Delta x_{\text{min}} = x_2 - x_1 = \frac{\lambda f}{a} = \frac{5 \times 10^{-5} \times 20}{0.02} = 0.05\text{ cm}$$
>
> **2. Distance between the first two maxima ($\Delta x_{\text{max}}$):**
> For secondary maxima, the position of $n^{\text{th}}$ order is $x'_n = \frac{(2n + 1)\lambda f}{2a}$.
> * First secondary maximum ($n = 1$): $x'_1 = \frac{3\lambda f}{2a}$
> * Second secondary maximum ($n = 2$): $x'_2 = \frac{5\lambda f}{2a}$
>
> $$\Delta x_{\text{max}} = x'_2 - x'_1 = \frac{5\lambda f}{2a} - \frac{3\lambda f}{2a} = \frac{\lambda f}{a} = \frac{5 \times 10^{-5} \times 20}{0.02} = 0.05\text{ cm}$$
>
> **Answer:** $0.05\text{ cm},\ 0.05\text{ cm}$

---

> [!question] **Problem 2**
> An aperture of width $0.0025\text{ cm}$ is illuminated with parallel beam of monochromatic light of wavelength $500\text{ nm}$. A converging lens of focal length $50\text{ cm}$, placed close to the aperture, collects the light passing through it, producing a diffraction pattern on a screen in its focal plane. Calculate the width of the central maxima on the screen.

> [!success]- **Solution 2**
> **Given:**
> * Aperture width, $a = 0.0025\text{ cm} = 2.5 \times 10^{-3}\text{ cm}$
> * Wavelength, $\lambda = 500\text{ nm} = 500 \times 10^{-7}\text{ cm} = 5 \times 10^{-5}\text{ cm}$
> * Focal length, $f = 50\text{ cm}$
>
> **Formula:**
> Width of the central maximum is the distance between the first minima on either side of the center:
> $$W = 2x_1 = \frac{2 \lambda f}{a}$$
>
> **Calculation:**
> $$W = \frac{2 \times (5 \times 10^{-5}) \times 50}{2.5 \times 10^{-3}} = \frac{5 \times 10^{-3}}{2.5 \times 10^{-3}} = 2\text{ cm}$$
>
> **Answer:** $2\text{ cm}$

---

> [!question] **Problem 3**
> A lens whose focal length is $40\text{ cm}$ forms a Fraunhofer diffraction pattern of slit $0.3\text{ mm}$ wide. Calculate the distance of the first dark band and of the next bright band from the axis. (Wavelength of light used is: $5890\text{ \AA}$).

> [!success]- **Solution 3**
> **Given:**
> * Focal length, $f = 40\text{ cm} = 400\text{ mm}$
> * Slit width, $a = 0.3\text{ mm}$
> * Wavelength, $\lambda = 5890\text{ \AA} = 5.89 \times 10^{-4}\text{ mm}$
>
> **1. Distance of the first dark band ($x_1$):**
> $$x_1 = \frac{\lambda f}{a} = \frac{5.89 \times 10^{-4} \times 400}{0.3} \approx 0.785\text{ mm}$$
>
> **2. Distance of the next bright band (first secondary maximum, $x'_1$):**
> $$x'_1 = \frac{3 \lambda f}{2a} = 1.5 \times x_1 = 1.5 \times 0.7853\text{ mm} \approx 1.178\text{ mm}$$
>
> **Answer:** $0.785\text{ mm},\ 1.178\text{ mm}$

---

> [!question] **Problem 4**
> Find the half angular width of the central bright maximum in the Fraunhofer diffraction pattern due to a slit of width $12 \times 10^{-4}\text{ mm}$ when the slit is illuminated by monochromatic light of wavelength $6 \times 10^{-5}\text{ cm}$.

> [!success]- **Solution 4**
> **Given:**
> * Slit width, $a = 12 \times 10^{-4}\text{ mm} = 12 \times 10^{-5}\text{ cm}$
> * Wavelength, $\lambda = 6 \times 10^{-5}\text{ cm}$
>
> **Formula:**
> For the first minimum (which defines the half angular width $\theta$ of the central maximum):
> $$a \sin\theta = \lambda \implies \sin\theta = \frac{\lambda}{a}$$
>
> **Calculation:**
> $$\sin\theta = \frac{6 \times 10^{-5}}{12 \times 10^{-5}} = \frac{1}{2} = 0.5$$
> $$\theta = \sin^{-1}(0.5) = 30^\circ$$
>
> **Answer:** $\theta = 30^\circ$

---

> [!question] **Problem 5**
> In a Fraunhofer diffraction due to a narrow slit of width $0.02\text{ cm}$, the screen is placed $2\text{ meter}$ away from the lens used to obtain the pattern. If the first minima lie $5\text{ mm}$ on either side of the central maximum, find the wavelength of the light used.

> [!success]- **Solution 5**
> **Given:**
> * Slit width, $a = 0.02\text{ cm} = 2 \times 10^{-4}\text{ m}$
> * Distance to screen (focal length), $f = 2\text{ m}$
> * Distance of first minimum from center, $x_1 = 5\text{ mm} = 5 \times 10^{-3}\text{ m}$
>
> **Formula:**
> $$x_1 = \frac{\lambda f}{a} \implies \lambda = \frac{x_1 \cdot a}{f}$$
>
> **Calculation:**
> $$\lambda = \frac{(5 \times 10^{-3}) \times (2 \times 10^{-4})}{2} = 5 \times 10^{-7}\text{ m} = 5000\text{ \AA}$$
>
> **Answer:** $\lambda = 5000\text{ \AA}$

---

> [!question] **Problem 6**
> Diffraction pattern of a single slit of width $0.5\text{ cm}$ is formed by a lens of focal length $40\text{ cm}$. Calculate the distance between the first dark and the next bright fringe from the axis. Wavelength of light used is $4890\text{ \AA}$.

> [!success]- **Solution 6**
> **Given:**
> * Slit width, $a = 0.5\text{ cm} = 0.5 \times 10^{-2}\text{ m}$
> * Focal length, $f = 40\text{ cm} = 0.4\text{ m}$
> * Wavelength, $\lambda = 4890\text{ \AA} = 4.89 \times 10^{-7}\text{ m}$
>
> **Formula:**
> * Position of first dark fringe: $x_1 = \frac{\lambda f}{a}$
> * Position of next bright fringe (first secondary maximum): $x'_1 = \frac{3\lambda f}{2a}$
>
> Distance between them ($\Delta x$):
> $$\Delta x = x'_1 - x_1 = \frac{3\lambda f}{2a} - \frac{\lambda f}{a} = \frac{\lambda f}{2a}$$
>
> **Calculation:**
> $$\Delta x = \frac{4.89 \times 10^{-7} \times 0.4}{2 \times (0.5 \times 10^{-2})} = \frac{1.956 \times 10^{-7}}{10^{-2}} = 1.956 \times 10^{-5}\text{ m}$$
>
> **Answer:** $1.956 \times 10^{-5}\text{ m}$
