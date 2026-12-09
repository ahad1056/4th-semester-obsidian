
## Question : why an induction motor can be treated as a rotating transformer ?

![[full_induction_motor_cross_section_animation.html]]


A three-phase induction motor operates on the principle of **electromagnetic induction**—the same fundamental principle as a static transformer. Hence, it is called a **rotating transformer** (or generalized transformer) with a short-circuited rotating secondary.

#### 1. Structural & Functional Analogy

| Parameter | Static Transformer | 3-Phase Induction Motor |
| :--- | :--- | :--- |
| **Primary Winding** | Stationary primary connected to AC supply | Stationary **stator winding** connected to 3-phase AC supply |
| **Secondary Winding** | Stationary secondary connected to load | Rotating **rotor winding** (short-circuited) |
| **Energy Transfer** | Mutual magnetic flux in laminated iron core | Rotating magnetic field across a narrow **air gap** |
| **Output Power** | Electrical power | Mechanical power (due to rotor rotation) |

#### 2. Key Reasons for the Analogy

* **Mutual Induction:** Similar to a transformer core, the rotating magnetic flux produced by the stator links the rotor conductors and induces an EMF ($E_2$) by Faraday’s law.
* **Equivalent Circuit:** At standstill ($s = 1$), the motor behaves exactly like a short-circuited transformer. When running ($0 < s < 1$), its electrical equivalent circuit matches a transformer supplying a variable resistive load of $R_2'\left(\frac{1-s}{s}\right)$, representing the mechanical load.
* **Phasor Behavior:** Both machines exhibit identical phasor relationships between applied voltage, magnetizing current, core-loss current, and load-reflected secondary current.

#### 3. Major Operational Differences

* **Air Gap:** The presence of an air gap increases magnetic reluctance, requiring a higher magnetizing current ($30\%–50\%$ of full-load current vs. $2\%–5\%$ in a transformer).
* **Variable Frequency:** Unlike a transformer ($f_2 = f_1$), rotor frequency varies with slip ($f_2 = s f_1$).


## Question: Prove that an induction motor with a 3-phase supply can produce a rotating magnetic field at a constant magnitude and speed.
### Answer:

When a balanced 3-phase supply is fed to a 3-phase stator winding (displaced by $120^\circ$ in space), a **Rotating Magnetic Field (RMF)** of constant magnitude ($1.5\Phi_m$) is produced, which rotates at a constant synchronous speed ($N_s$).

#### **1. Mathematical Proof (Constant Magnitude)**

Let the three balanced alternating fluxes produced by phases $R$, $Y$, and $B$ be:
$$\Phi_R = \Phi_m \sin(\omega t)$$
$$\Phi_Y = \Phi_m \sin(\omega t - 120^\circ)$$
$$\Phi_B = \Phi_m \sin(\omega t - 240^\circ)$$

Where $\Phi_m$ is the maximum flux due to any phase. Since the windings are displaced by $120^\circ$ in space, the resultant flux ($\Phi_r$) at any instant is the vector sum of these three fluxes.

We evaluate $\Phi_r$ at four specific instants of time ($\omega t = 0^\circ, 60^\circ, 120^\circ, 180^\circ$):
![[rotating_magnetic_field_rmf_clean_visualizer.html]]
* **Case 1: At $\omega t = 0^\circ$**
  * $\Phi_R = 0$
  * $\Phi_Y = \Phi_m \sin(-120^\circ) = -\frac{\sqrt{3}}{2}\Phi_m$
  * $\Phi_B = \Phi_m \sin(-240^\circ) = +\frac{\sqrt{3}}{2}\Phi_m$
  
  Since the angle between $\Phi_Y$ and $\Phi_B$ is $60^\circ$ (after reversing $\Phi_Y$ due to negative sign):
  $$\Phi_r = 2 \times \left(\frac{\sqrt{3}}{2}\Phi_m\right) \cos\left(\frac{60^\circ}{2}\right) = \sqrt{3}\Phi_m \times \frac{\sqrt{3}}{2} = \mathbf{1.5\Phi_m}$$
  *(Direction: Vertically upwards / $90^\circ$)*

* **Case 2: At $\omega t = 60^\circ$**
  * $\Phi_R = \Phi_m \sin(60^\circ) = +\frac{\sqrt{3}}{2}\Phi_m$
  * $\Phi_Y = \Phi_m \sin(-60^\circ) = -\frac{\sqrt{3}}{2}\Phi_m$
  * $\Phi_B = \Phi_m \sin(-180^\circ) = 0$
  
  $$\Phi_r = 2 \times \left(\frac{\sqrt{3}}{2}\Phi_m\right) \cos(30^\circ) = \mathbf{1.5\Phi_m}$$
  *(Direction: Rotated by $60^\circ$ clockwise from Case 1)*

* **Case 3: At $\omega t = 120^\circ$**
  * $\Phi_R = \Phi_m \sin(120^\circ) = +\frac{\sqrt{3}}{2}\Phi_m$
  * $\Phi_Y = 0$
  * $\Phi_B = \Phi_m \sin(-120^\circ) = -\frac{\sqrt{3}}{2}\Phi_m$
  
  $$\Phi_r = \mathbf{1.5\Phi_m}$$
  *(Direction: Rotated by $120^\circ$ clockwise from Case 1)*

* **Case 4: At $\omega t = 180^\circ$**
  * $\Phi_R = 0$, $\Phi_Y = +\frac{\sqrt{3}}{2}\Phi_m$, $\Phi_B = -\frac{\sqrt{3}}{2}\Phi_m$
  * $$\Phi_r = \mathbf{1.5\Phi_m}$$
  *(Direction: Rotated by $180^\circ$ clockwise from Case 1)*

> **Diagram Note (Draw in Exam):** Draw the 3-phase sinusoidal waveform at $0^\circ, 60^\circ, 120^\circ, 180^\circ$ along with the corresponding phasor diagrams showing the resultant vector $\Phi_r = 1.5\Phi_m$ rotating by $60^\circ$ at each step.

---

#### **2. Proof of Constant Speed ($N_s$)**

From the cases above, for every $60^\circ$ electrical rotation of the supply current, the resultant magnetic field rotates by $60^\circ$ in space. Therefore, in **1 complete cycle** ($360^\circ$ electrical) of the alternating current, the magnetic field completes **1 revolution** (for a 2-pole machine).

* If supply frequency = $f$ cycles/sec (Hz), then for a 2-pole machine ($P=2$), revolutions per second = $f$.
* For a machine with $P$ poles, the field completes $\frac{2}{P}$ revolutions per cycle.
* Thus, revolutions per second ($n_s$) = $\frac{2f}{P}$.

Converting to Revolutions Per Minute (RPM):
$$N_s = \frac{120f}{P} \text{ rpm}$$

Since both frequency ($f$) and number of poles ($P$) are constant for a given machine and supply, the speed of the rotating magnetic field ($N_s$) is **constant**.

---

#### **Conclusion:**
Hence, a 3-phase supply feeding a 3-phase winding produces a magnetic field of **constant magnitude ($1.5\Phi_m$)** rotating at a **constant synchronous speed ($N_s = \frac{120f}{P}$)**.





## Question: Derive the torque-slip characteristic equation of a 3-phase induction motor and indicate the condition for maximum torque.
 
### Answer:

#### **1. Derivation of Torque-Slip Equation**

Let,
* $E_2$ = Rotor induced EMF per phase at standstill ($s = 1$)
* $R_2$ = Rotor resistance per phase
* $X_2$ = Rotor standstill reactance per phase
* $s$ = Fractional slip
* $N_s$ = Synchronous speed in rpm ($\omega_s = \frac{2\pi N_s}{60}$ rad/s)

Under running condition at slip $s$:
* Rotor induced EMF per phase = $sE_2$
* Rotor reactance per phase = $sX_2$
* Rotor impedance per phase, $Z_2 = \sqrt{R_2^2 + (sX_2)^2}$

Therefore, **Rotor current per phase ($I_2$):**
$$I_2 = \frac{sE_2}{Z_2} = \frac{sE_2}{\sqrt{R_2^2 + (sX_2)^2}}$$

**Rotor power factor ($\cos\phi_2$):**
$$\cos\phi_2 = \frac{R_2}{Z_2} = \frac{R_2}{\sqrt{R_2^2 + (sX_2)^2}}$$

Now, the **Gross Mechanical Power ($P_m$)** developed per phase is given b



$$\text{Rotor Input Power} = E_2 I_2 \cos\phi_2$$ $$\text{Rotor Copper Loss} = (sE_2) I_2 \cos\phi_2$$
$$P_m = \text{Rotor Input Power} - \text{Rotor Copper Loss}$$
$$P_m = (sE_2) I_2 \cos\phi_2 \cdot \left(\frac{1-s}{s}\right) = (1-s) E_2 I_2 \cos\phi_2$$

For a **3-phase** induction motor, total gross power developed:
$$P_{m(\text{total})} = 3(1-s) E_2 I_2 \cos\phi_2$$

We know that mechanical power is related to gross torque ($T$) and rotor angular speed ($\omega_r$) by:
$$P_{m(\text{total})} = T \cdot \omega_r = T \cdot \omega_s(1-s)$$

Equating the two expressions for $P_{m(\text{total})}$:
$$T \cdot \omega_s(1-s) = 3(1-s) E_2 I_2 \cos\phi_2$$

$$T = \frac{3}{\omega_s} E_2 I_2 \cos\phi_2$$

Substituting the expressions for $I_2$ and $\cos\phi_2$:
$$T = \frac{3}{\omega_s} E_2 \left(\frac{sE_2}{\sqrt{R_2^2 + (sX_2)^2}}\right) \left(\frac{R_2}{\sqrt{R_2^2 + (sX_2)^2}}\right)$$

$$\mathbf{T = \frac{3}{\omega_s} \cdot \frac{s E_2^2 R_2}{R_2^2 + (sX_2)^2}} \quad \text{N-m}$$

*(Where $K = \frac{3}{\omega_s} = \frac{3 \times 60}{2\pi N_s}$ is a constant for a given motor).*

---

#### **2. Condition for Maximum Torque ($T_{\max}$)**

For a constant supply voltage, $E_2$ and $\omega_s$ are constant. Thus, torque $T$ depends solely on slip $s$. To find the condition for maximum torque, we differentiate $T$ with respect to $s$ and equate to zero ($\frac{dT}{ds} = 0$):

$$\frac{d}{ds} \left[ \frac{s R_2}{R_2^2 + s^2 X_2^2} \right] = 0$$

Applying the quotient rule of differentiation:
$$\frac{(R_2^2 + s^2 X_2^2)(R_2) - (s R_2)(2s X_2^2)}{(R_2^2 + s^2 X_2^2)^2} = 0$$

$$R_2^3 + s^2 R_2 X_2^2 - 2s^2 R_2 X_2^2 = 0$$

$$R_2^3 - s^2 R_2 X_2^2 = 0$$

$$R_2 (R_2^2 - s^2 X_2^2) = 0$$

Since $R_2 \neq 0$:
$$R_2^2 = s^2 X_2^2 \implies \mathbf{R_2 = s X_2}$$

Therefore, the **slip at maximum torque ($s_m$)** is:
$$\mathbf{s_m = \frac{R_2}{X_2}}$$

**Key Condition:** Maximum torque occurs at that value of slip where **rotor resistance per phase equals rotor reactance per phase under running condition ($R_2 = sX_2$)**.

---

#### **3. Torque-Slip Characteristic Curve (Draw in Exam)**

* **Low Slip Region ($s \approx 0$):** $sX_2 \ll R_2$, so $T \propto s$ (Linear straight line).
* **Maximum Torque Point ($s = s_m$):** $R_2 = sX_2$, torque reaches its peak ($T_{\max}$).
* **High Slip Region ($s > s_m$):** $sX_2 \gg R_2$, so $T \propto \frac{1}{s}$ (Rectangular hyperbola).




## Question: Derive the torque equation developed by an induction motor under running condition.


### Answer:

#### **1. Rotor Parameters Under Running Condition**

Let,
* $E_2$ = Rotor induced EMF per phase at standstill ($s = 1$)
* $R_2$ = Rotor resistance per phase
* $X_2$ = Rotor standstill reactance per phase
* $s$ = Fractional slip
* $N_s$ = Synchronous speed in rpm ($\omega_s = \frac{2\pi N_s}{60}$ rad/s)
* $N$ = Actual rotor speed in rpm ($\omega_r = \frac{2\pi N}{60}$ rad/s)

When the rotor runs at a slip $s$:
* **Rotor induced EMF per phase** $= sE_2$
* **Rotor reactance per phase** $= sX_2$
* **Rotor impedance per phase:**
  $$Z_2 = \sqrt{R_2^2 + (sX_2)^2}$$

* **Rotor current per phase ($I_2$):**
  $$I_2 = \frac{sE_2}{Z_2} = \frac{sE_2}{\sqrt{R_2^2 + (sX_2)^2}}$$

* **Rotor power factor ($\cos\phi_2$):**
  $$cos\phi_2 = \frac{R_2}{Z_2} = \frac{R_2}{\sqrt{R_2^2 + (sX_2)^2}}$$

---

#### **2. Derivation of Gross Torque ($T$)**

Per phase power relations in the rotor:
* **Rotor Input Power** $= E_2 I_2 \cos\phi_2$
* **Rotor Copper Loss** $= (sE_2) I_2 \cos\phi_2$

Therefore, **Gross Mechanical Power ($P_m$)** developed per phase:
$$P_m = \text{Rotor Input Power} - \text{Rotor Copper Loss}$$
$$P_m = E_2 I_2 \cos\phi_2 - sE_2 I_2 \cos\phi_2$$
$$P_m = (1 - s) E_2 I_2 \cos\phi_2$$

For a **3-phase** induction motor, total gross mechanical power developed:
$$P_{m(\text{total})} = 3(1 - s) E_2 I_2 \cos\phi_2 \quad \text{--- (i)}$$

Again, in terms of gross torque ($T$) and rotor angular speed ($\omega_r$), mechanical power is:
$$P_{m(\text{total})} = T \cdot \omega_r = T \cdot \omega_s(1 - s) \quad \text{--- (ii)}$$
*(Since $N = N_s(1 - s) \implies \omega_r = \omega_s(1 - s)$)*

Equating equations (i) and (ii):
$$T \cdot \omega_s(1 - s) = 3(1 - s) E_2 I_2 \cos\phi_2$$

$$T = \frac{3}{\omega_s} E_2 I_2 \cos\phi_2$$

Substituting the expressions for $I_2$ and $\cos\phi_2$:
$$T = \frac{3}{\omega_s} E_2 \left(\frac{sE_2}{\sqrt{R_2^2 + (sX_2)^2}}\right) \left(\frac{R_2}{\sqrt{R_2^2 + (sX_2)^2}}\right)$$

$$\mathbf{T = \frac{3}{\omega_s} \cdot \frac{s E_2^2 R_2}{R_2^2 + (sX_2)^2}} \quad \text{N-m}$$

*(Alternatively, substituting $\omega_s = \frac{2\pi N_s}{60}$, where $N_s$ is in rpm and $n_s = \frac{N_s}{60}$ is in rps)*:
$$\mathbf{T = \frac{3}{2\pi n_s} \cdot \frac{s E_2^2 R_2}{R_2^2 + (sX_2)^2}} \quad \text{N-m}$$

---

#### **Conclusion:**
The equation above represents the gross torque developed by a 3-phase induction motor under running condition at slip $s$. Since $\frac{3}{2\pi n_s} = K$ (constant), it can also be expressed as:
$$T = \frac{K s E_2^2 R_2}{R_2^2 + (sX_2)^2}$$


## Question: Prove that the resultant flux in an induction motor due to a three-phase supply is 1.5 times the maximum value of the flux due to any phase.

---

### Answer:

Consider a 3-phase induction motor whose three stator windings ($R, Y, B$) are displaced by $120^\circ$ in space and fed by a balanced 3-phase supply. 

Let the alternating fluxes produced by the three phases be:
$$\Phi_R = \Phi_m \sin(\omega t)$$
$$\Phi_Y = \Phi_m \sin(\omega t - 120^\circ)$$
$$\Phi_B = \Phi_m \sin(\omega t - 240^\circ)$$

Where $\Phi_m$ is the maximum flux due to any single phase. The resultant flux ($\Phi_r$) at any instant is the vector sum of these three space-displaced fluxes.

We determine $\Phi_r$ at four different instants ($\omega t = 0^\circ, 60^\circ, 120^\circ, 180^\circ$):

#### **Case 1: At $\omega t = 0^\circ$**
* $\Phi_R = \Phi_m \sin(0^\circ) = 0$
* $\Phi_Y = \Phi_m \sin(-120^\circ) = -\frac{\sqrt{3}}{2}\Phi_m$
* $\Phi_B = \Phi_m \sin(-240^\circ) = +\frac{\sqrt{3}}{2}\Phi_m$

Due to the negative sign, the vector $\Phi_Y$ reverses its direction by $180^\circ$, making the angle between $-\Phi_Y$ and $\Phi_B$ equal to $60^\circ$. Since both have equal magnitudes ($\frac{\sqrt{3}}{2}\Phi_m$):
$$\Phi_r = 2 \times \left(\frac{\sqrt{3}}{2}\Phi_m\right) \cos\left(\frac{60^\circ}{2}\right) = \sqrt{3}\Phi_m \times \frac{\sqrt{3}}{2} = \mathbf{1.5\Phi_m}$$
*(Resultant points vertically upwards at $90^\circ$)*

---

#### **Case 2: At $\omega t = 60^\circ$**
* $\Phi_R = \Phi_m \sin(60^\circ) = +\frac{\sqrt{3}}{2}\Phi_m$
* $\Phi_Y = \Phi_m \sin(-60^\circ) = -\frac{\sqrt{3}}{2}\Phi_m$
* $\Phi_B = \Phi_m \sin(-180^\circ) = 0$

Reversing $\Phi_Y$ makes the angle between $\Phi_R$ and $-\Phi_Y$ equal to $60^\circ$:
$$\Phi_r = 2 \times \left(\frac{\sqrt{3}}{2}\Phi_m\right) \cos\left(\frac{60^\circ}{2}\right) = \mathbf{1.5\Phi_m}$$
*(Resultant shifts $60^\circ$ clockwise from Case 1)*

---

#### **Case 3: At $\omega t = 120^\circ$**
* $\Phi_R = \Phi_m \sin(120^\circ) = +\frac{\sqrt{3}}{2}\Phi_m$
* $\Phi_Y = \Phi_m \sin(0^\circ) = 0$
* $\Phi_B = \Phi_m \sin(-120^\circ) = -\frac{\sqrt{3}}{2}\Phi_m$

Reversing $\Phi_B$ makes the angle between $\Phi_R$ and $-\Phi_B$ equal to $60^\circ$:
$$\Phi_r = 2 \times \left(\frac{\sqrt{3}}{2}\Phi_m\right) \cos\left(\frac{60^\circ}{2}\right) = \mathbf{1.5\Phi_m}$$
*(Resultant shifts $120^\circ$ clockwise from Case 1)*

---

#### **Case 4: At $\omega t = 180^\circ$**
* $\Phi_R = \Phi_m \sin(180^\circ) = 0$
* $\Phi_Y = \Phi_m \sin(60^\circ) = +\frac{\sqrt{3}}{2}\Phi_m$
* $\Phi_B = \Phi_m \sin(-60^\circ) = -\frac{\sqrt{3}}{2}\Phi_m$

Reversing $\Phi_B$ makes the angle between $\Phi_Y$ and $-\Phi_B$ equal to $60^\circ$:
$$\Phi_r = 2 \times \left(\frac{\sqrt{3}}{2}\Phi_m\right) \cos\left(\frac{60^\circ}{2}\right) = \mathbf{1.5\Phi_m}$$
*(Resultant shifts $180^\circ$ clockwise from Case 1)*

---

#### **Conclusion:**
At every instant of time, the magnitude of the resultant magnetic flux remains constant and is equal to **$1.5\Phi_m$** (i.e., $1.5$ times the maximum flux due to any phase).



## Question: From fundamentals, deduce a relationship between rotor power input, rotor copper loss, and developed mechanical power in the case of an induction motor.

### Answer:

#### **1. Fundamental Definitions & Power Flow**

In a 3-phase induction motor, power is transferred from the stator to the rotor across the air gap via the Rotating Magnetic Field (RMF) moving at synchronous speed $N_s$.

Let,
* $T_g$ = Gross torque developed by the rotor (in N-m)
* $N_s$ = Synchronous speed (in rpm), where $\omega_s = \frac{2\pi N_s}{60}$ rad/s
* $N$ = Actual rotor speed (in rpm), where $\omega_r = \frac{2\pi N}{60}$ rad/s
* $s$ = Fractional slip $= \frac{N_s - N}{N_s} = \frac{\omega_s - \omega_r}{\omega_s}$

The power flow in the rotor follows the conservation of energy:
$$\text{Rotor Power Input } (P_2) = \text{Gross Mechanical Power } (P_m) + \text{Rotor Copper Loss } (P_{cu})$$

---

#### **2. Step-by-Step Derivation**

**Step 1: Rotor Power Input ($P_2$)**
The air-gap power (or rotor input power) is delivered by the rotating magnetic field rotating at synchronous angular velocity $\omega_s$ with gross torque $T_g$:
$$P_2 = T_g \cdot \omega_s \quad \text{--- (i)}$$

**Step 2: Gross Mechanical Power Developed ($P_m$)**
The mechanical power developed by the rotor shaft rotating at actual angular velocity $\omega_r$ is:
$$P_m = T_g \cdot \omega_r \quad \text{--- (ii)}$$

**Step 3: Rotor Copper Loss ($P_{cu}$)**
The difference between the rotor input power and the gross mechanical power developed is dissipated as heat in the rotor circuit resistance, known as rotor copper loss:
$$P_{cu} = P_2 - P_m$$

Substituting equations (i) and (ii):
$$P_{cu} = T_g \omega_s - T_g \omega_r = T_g (\omega_s - \omega_r) \quad \text{--- (iii)}$$

---

#### **3. Establishing the Ratios**

**Relation between $P_{cu}$ and $P_2$:**
Dividing equation (iii) by equation (i):
$$\frac{P_{cu}}{P_2} = \frac{T_g (\omega_s - \omega_r)}{T_g \omega_s} = \frac{\omega_s - \omega_r}{\omega_s} = s$$

$$\implies \mathbf{P_{cu} = s \cdot P_2}$$

**Relation between $P_m$ and $P_2$:**
Dividing equation (ii) by equation (i):
$$\frac{P_m}{P_2} = \frac{T_g \omega_r}{T_g \omega_s} = \frac{\omega_r}{\omega_s} = 1 - s$$
*(Since $s = 1 - \frac{\omega_r}{\omega_s} \implies \frac{\omega_r}{\omega_s} = 1 - s$)*

$$\implies \mathbf{P_m = (1 - s) \cdot P_2}$$

**Relation between $P_{cu}$ and $P_m$:**
Dividing $P_{cu}$ by $P_m$:
$$\frac{P_{cu}}{P_m} = \frac{s \cdot P_2}{(1 - s) \cdot P_2} = \frac{s}{1 - s}$$

$$\implies \mathbf{P_{cu} = \left(\frac{s}{1 - s}\right) P_m}$$

---

#### **Conclusion (Summary Ratio):**
Combining all three relationships, the fundamental power ratio in an induction motor rotor is:

$$\mathbf{P_2 : P_{cu} : P_m = 1 : s : (1 - s)}$$

*(Where $P_2$ = Rotor Power Input, $P_{cu}$ = Rotor Copper Loss, and $P_m$ = Gross Mechanical Power Developed)*







## Question: **Derive the equation for starting torque of a squirrel cage induction motor. In a case where a higher starting torque is required, what solution should you provide? Explain.**

---

### Answer:

#### **Part 1: Derivation of Starting Torque ($T_{st}$)**

Let,
* $E_2$ = Rotor induced EMF per phase at standstill ($s = 1$)
* $R_2$ = Rotor resistance per phase
* $X_2$ = Rotor standstill reactance per phase
* $\omega_s = \frac{2\pi N_s}{60}$ = Synchronous angular velocity (rad/s)

Under running condition at slip $s$, the gross torque ($T$) developed by a 3-phase induction motor is given by:
$$T = \frac{3}{\omega_s} \cdot \frac{s E_2^2 R_2}{R_2^2 + (sX_2)^2}$$

At the instant of **starting**, the rotor is stationary ($N = 0$), so the fractional slip is **$s = 1$**:
$$s = \frac{N_s - 0}{N_s} = 1$$

Substituting $s = 1$ into the running torque equation, we get the **Starting Torque ($T_{st}$)**:
$$T_{st} = \frac{3}{\omega_s} \cdot \frac{(1) \cdot E_2^2 R_2}{R_2^2 + (1 \cdot X_2)^2}$$

$$\mathbf{T_{st} = \frac{3}{\omega_s} \cdot \frac{E_2^2 R_2}{R_2^2 + X_2^2}} \quad \text{N-m}$$

*(Alternatively, since $\frac{3}{\omega_s} = K$ is a constant and rotor induced EMF $E_2 \propto V$, where $V$ is the applied stator voltage per phase)*:
$$\mathbf{T_{st} = \frac{K E_2^2 R_2}{R_2^2 + X_2^2}} \quad \text{or} \quad \mathbf{T_{st} \propto \frac{V^2 R_2}{R_2^2 + X_2^2}}$$

---

#### **Part 2: Solution for Higher Starting Torque & Explanation**

**Problem in Standard Squirrel Cage Motor:**
In a standard squirrel cage induction motor, the rotor bars are permanently short-circuited by end rings, resulting in a **very low rotor resistance ($R_2$)** compared to its standstill reactance ($X_2$). Consequently:
* Starting current is very high, and rotor power factor ($\cos\phi_2 = \frac{R_2}{\sqrt{R_2^2 + X_2^2}}$) is very poor.
* Therefore, **starting torque ($T_{st}$) is low** (typically $1.2$ to $1.5$ times full-load torque), and external resistance **cannot** be added to increase $R_2$.

**Recommended Solutions:**

1. **Replace with a Slip-Ring (Wound Rotor) Induction Motor (Primary Solution):**
   * **How it works:** A slip-ring motor allows external resistors to be connected in series with the rotor circuit via brushes and slip rings during starting.
   * **Explanation:** From the equation $T_{st} = \frac{K E_2^2 R_2}{R_2^2 + X_2^2}$, increasing total rotor resistance ($R_2 + R_{\text{ext}}$) increases the rotor power factor ($\cos\phi_2$) and reduces starting current. Maximum starting torque ($T_{st} = T_{\max}$) is achieved when total rotor resistance equals standstill reactance (**$R_2 + R_{\text{ext}} = X_2$**). Once the motor accelerates, the external resistance is gradually cut out so the motor runs with low $R_2$ and high efficiency.

2. **Use a Double Squirrel Cage Induction Motor (If brushless/rugged construction is mandatory):**
   * **How it works:** The rotor has two parallel cages—an **outer cage** (high resistance, low reactance) and an **inner cage** (low resistance, high reactance).
   * **Explanation:** At starting ($f_r = f = 50\text{ Hz}$), the inner cage has high reactance ($X = 2\pi f L$), forcing most current through the high-resistance outer cage. This produces **high starting torque**. At running speed ($f_r = sf$ is very low), reactance becomes negligible, and current flows mainly through the low-resistance inner cage, ensuring **high running efficiency**.