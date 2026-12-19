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