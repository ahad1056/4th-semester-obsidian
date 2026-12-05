

### Solved Examples

> [!example] Example 2.1: Maximum Noise Power Output
> **Problem:** If the resistor is operating at $27^\circ\text{C}$ and the bandwidth of interest is $2\text{ MHz}$, then what is the maximum noise power output of a resistor?
>
> **Given Data:**
> * Temperature, $T = 27 + 273 = 300\text{ K}$
> * Bandwidth, $\Delta f = 2\text{ MHz} = 2 \times 10^6\text{ Hz}$
> * Boltzmann's constant, $k = 1.38 \times 10^{-23}\text{ J/K}$
>
> **Solution:**
> $$P_n = k \cdot T \cdot \Delta f$$
> $$P_n = 1.38 \times 10^{-23} \times 300 \times 2 \times 10^6$$
> $$P_n = 1.38 \times 10^{-17} \times 600 = 0.138 \times 0.6 \times 10^{-12}$$
> $$P_n = 0.0828 \times 10^{-12}\text{ Watts}$$

---

> [!example] Example 2.2: RMS Noise Voltage at Amplifier Input
> **Problem:** An amplifier operating over the frequency range from $18$ to $20\text{ MHz}$ has a $10\text{-kilohm}$ ($10\text{-k}\Omega$) input resistor. What is the rms noise voltage at the input to this amplifier if the ambient temperature is $27^\circ\text{C}$?
>
> **Given Data:**
> * Frequency range $= 18\text{ MHz}$ to $20\text{ MHz} \implies \Delta f = (20 - 18) \times 10^6\text{ Hz} = 2 \times 10^6\text{ Hz}$
> * Input resistance, $R = 10\text{ k}\Omega = 10^4\ \Omega$
> * Temperature, $T = 27 + 273 = 300\text{ K}$
> * Boltzmann's constant, $k = 1.38 \times 10^{-23}\text{ J/K}$
>
> **Solution:**
> $$V_n = \sqrt{4 k T \Delta f R}$$
> $$V_n = \sqrt{4 \times 1.38 \times 10^{-23} \times (27 + 273) \times (20 - 18) \times 10^6 \times 10^4}$$
> $$V_n = \sqrt{4 \times 1.38 \times 3 \times 2 \times 10^{-11}} = 1.82 \times 10^{-5}\text{ V}$$
> $$V_n = 18.2\text{ microvolts } (18.2\ \mu\text{V})$$
>
> > [!note] Key Observation
> > This amplifier cannot handle signals unless they are considerably larger than $18.2\ \mu\text{V}$. Any low-voltage signal near or below this level will be masked by the thermal noise and lost.

> [!example] Example 2.3: Total Input Noise Voltage with Equivalent Noise Resistance
> **Problem:** Calculate the noise voltage at the input of a television RF amplifier, using a device that has a $200\text{-ohm}$ ($200\text{-}\Omega$) equivalent noise resistance and a $300\text{-}\Omega$ input resistor. The bandwidth of the amplifier is $6\text{ MHz}$, and the temperature is $17^\circ\text{C}$.
>
> **Given Data:**
> * Equivalent noise resistance $= 200\ \Omega$
> * Input resistor $= 300\ \Omega$
> * Total resistance, $R_{\text{tot}} = 300 + 200 = 500\ \Omega$
> * Bandwidth, $\Delta f = 6\text{ MHz} = 6 \times 10^6\text{ Hz}$
> * Temperature, $T = 17 + 273 = 290\text{ K}$
> * Boltzmann's constant, $k = 1.38 \times 10^{-23}\text{ J/K}$
>
> **Solution:**
> $$V_{n,\text{tot}} = \sqrt{4 k T \Delta f R_{\text{tot}}}$$
> $$V_{n,\text{tot}} = \sqrt{4 \times 1.38 \times 10^{-23} \times (17 + 273) \times 6 \times 10^6 \times (300 + 200)}$$
> $$V_{n,\text{tot}} = \sqrt{4 \times 1.38 \times 2.9 \times 6 \times 5 \times 10^{-13}} = \sqrt{48 \times 10^{-12}}$$
> $$V_{n,\text{tot}} = 6.93 \times 10^{-6}\text{ V} = 6.93\ \mu\text{V}$$
>
> > [!note] Key Observation
> > To calculate the noise voltage due to several resistors in parallel, find the total resistance by standard methods and substitute it into the formula. The total noise voltage is less than that due to any of the individual resistors, while the noise power remains constant.

---
![[Important Maths-1795183218473.webp|700]]
> [!example] Example 2.4: Equivalent Input-Noise Resistance of a Two-Stage Amplifier
> **Problem:** The first stage of a two-stage amplifier has a voltage gain of $10$, a $600\text{-}\Omega$ input resistor, a $1600\text{-}\Omega$ equivalent noise resistance and a $27\text{-k}\Omega$ output resistor. For the second stage, these values are $25$, $81\text{ k}\Omega$, $10\text{ k}\Omega$ and $1\text{ megaohm}$ ($1\text{ M}\Omega$), respectively. Calculate the equivalent input-noise resistance of this two-stage amplifier.
>
> **Given Data:**
> * **Stage 1:** Voltage gain ($A_1$) $= 10$, Input resistor $= 600\ \Omega$, Equivalent noise resistance $= 1600\ \Omega$, Output resistor $= 27\text{ k}\Omega$
> * **Stage 2:** Voltage gain ($A_2$) $= 25$, Input resistor $= 81\text{ k}\Omega$, Equivalent noise resistance $= 10\text{ k}\Omega$, Output resistor $= 1\text{ M}\Omega$
>
> **Solution:**
> $$R_1 = 600 + 1600 = 2200\ \Omega$$
> $$R_2 = \frac{27 \times 81}{27 + 81} + 10 = 20.2 + 10 = 30.2\text{ k}\Omega$$
> $$R_3 = 1\text{ M}\Omega \quad (\text{as given})$$
> $$R_{\text{eq}} = 2200 + \frac{30,200}{10^2} + \frac{1,000,000}{10^2 \times 25^2} = 2200 + 302 + 16$$
> $$R_{\text{eq}} = 2518\ \Omega$$
>
> > [!note] Key Observation
> > Due to the high voltage gains of the preceding stages, the $1\text{-M}\Omega$ output resistor at the final stage has the same noise effect as just a $16\text{-}\Omega$ resistor at the input.



## Important Maths: Amplitude Modulation
### Solved Examples

> [!example] Example 3.1: Frequency Range of Sidebands
> **Problem:** The tuned circuit of the oscillator in a simple AM transmitter employs a $50\text{-microhenry}$ ($50\text{-}\mu\text{H}$) coil and a $1\text{-nanofarad}$ ($1\text{-nF}$) capacitor. If the oscillator output is modulated by audio frequencies up to $10\text{ kHz}$, what is the frequency range occupied by the sidebands?
> 
> **Given Data:**
> - Inductance, $L = 50\ \mu\text{H} = 5 \times 10^{-5}\text{ H}$
> - Capacitance, $C = 1\text{ nF} = 1 \times 10^{-9}\text{ F}$
> - Highest modulating frequency, $f_m = 10\text{ kHz}$
> 
> **Solution:**
> $$f_c = \frac{1}{2\pi\sqrt{LC}} = \frac{1}{2\pi(5 \times 10^{-5} \times 1 \times 10^{-9})^{1/2}}$$
> $$f_c = \frac{1}{2\pi(5 \times 10^{-14})^{1/2}} = \frac{1}{2\pi\sqrt{5 \times 10^{-7}}} = 7.12 \times 10^5\text{ Hz} = 712\text{ kHz}$$
> 
> Since the highest modulating frequency is $10\text{ kHz}$, the frequency range occupied by the sidebands will range from $10\text{ kHz}$ above to $10\text{ kHz}$ below the carrier, extending from **$722\text{ kHz}$ to $702\text{ kHz}$**.

---

> [!example] Example 3.2: Total Power in Modulated Wave
> **Problem:** A $400\text{-watt}$ ($400\text{-W}$) carrier is modulated to a depth of $75\text{ percent}$. Calculate the total power in the modulated wave.
> 
> **Given Data:**
> - Carrier power, $P_c = 400\text{ W}$
> - Modulation index, $m = 75\% = 0.75$
> 
> **Solution:**
> $$P_{AM} = P_c\left(1 + \frac{m^2}{2}\right) = 400\left(1 + \frac{0.75^2}{2}\right) = 400 \times 1.281$$
> $$P_{AM} = 512.5\text{ W}$$

---

> [!example] Example 3.3: Carrier Power Calculation
> **Problem:** A broadcast radio transmitter radiates $10\text{ kilowatts}$ ($10\text{ kW}$) when the modulation percentage is $60$. How much of this is carrier power?
> 
> **Given Data:**
> - Total radiated power, $P_t = 10\text{ kW}$
> - Modulation index, $m = 60\% = 0.6$
> 
> **Solution:**
> $$P_c = \frac{P_t}{1 + m^2/2} = \frac{10}{1 + 0.6^2/2} = \frac{10}{1.18} = 8.47\text{ kW}$$

---

> [!example] Example 3.4: Antenna Current & Percentage Modulation
> **Problem:** The antenna current of an AM transmitter is $8\text{ amperes}$ ($8\text{ A}$) when only the carrier is sent, but it increases to $8.93\text{ A}$ when the carrier is modulated by a single sine wave. Find the percentage modulation. Determine the antenna current when the percent of modulation changes to $0.8$.
> 
> **Given Data:**
> - Unmodulated carrier current, $I_c = 8\text{ A}$
> - Modulated total current, $I_t = 8.93\text{ A}$
> - New modulation index, $m_2 = 0.8$
> 
> **Solution:**
> **Part 1: Finding percentage modulation**
> $$\left(\frac{I_t}{I_c}\right)^2 = 1 + \frac{m^2}{2} \implies \frac{m^2}{2} = \left(\frac{I_t}{I_c}\right)^2 - 1$$
> $$m = \sqrt{2\left[\left(\frac{I_t}{I_c}\right)^2 - 1\right]} = \sqrt{2\left[\left(\frac{8.93}{8}\right)^2 - 1\right]} = \sqrt{2[(1.116)^2 - 1]}$$
> $$m = \sqrt{2(1.246 - 1)} = \sqrt{0.492} = 0.701 = 70.1\%$$
> 
> **Part 2: Antenna current when $m = 0.8$**
> $$I_t = I_c\sqrt{1 + \frac{m^2}{2}} = 8\sqrt{1 + \frac{0.8^2}{2}} = 8\sqrt{1 + \frac{0.64}{2}}$$
> $$I_t = 8\sqrt{1.32} = 8 \times 1.149 = 9.19\text{ A}$$

---

> [!example] Example 3.5: Simultaneous Modulation (Power)
> **Problem:** A certain transmitter radiates $9\text{ kW}$ with the carrier unmodulated, and $10.125\text{ kW}$ when the carrier is sinusoidally modulated. Calculate the modulation index. If another sine wave is simultaneously transmitted with modulation index $0.4$, determine the total radiated power.
> 
> **Given Data:**
> - Carrier power, $P_c = 9\text{ kW}$
> - Modulated power, $P_t = 10.125\text{ kW}$
> - Second modulation index, $m_2 = 0.4$
> 
> **Solution:**
> **Part 1: Finding first modulation index ($m_1$)**
> $$\frac{m^2}{2} = \frac{P_t}{P_c} - 1 = \frac{10.125}{9} - 1 = 1.125 - 1 = 0.125$$
> $$m^2 = 0.125 \times 2 = 0.250 \implies m = \sqrt{0.25} = 0.50$$
> 
> **Part 2: Total radiated power with simultaneous modulation**
> $$m_t = \sqrt{m_1^2 + m_2^2} = \sqrt{0.5^2 + 0.4^2} = \sqrt{0.25 + 0.16} = \sqrt{0.41} = 0.64$$
> $$P_{AM} = P_c\left(1 + \frac{m_t^2}{2}\right) = 9\left(1 + \frac{0.64^2}{2}\right) = 9(1 + 0.205) = 10.84\text{ kW}$$

---

> [!example] Example 3.6: Simultaneous Modulation (Current)
> **Problem:** The antenna current of an AM broadcast transmitter, modulated to a depth of $40\text{ percent}$ by an audio sine wave, is $11\text{ A}$. It increases to $12\text{ A}$ as a result of simultaneous modulation by another audio sine wave. What is the modulation index due to this second wave?
> 
> **Given Data:**
> - First modulation index, $m_1 = 40\% = 0.4$
> - Initial modulated current, $I_{t1} = 11\text{ A}$
> - Final modulated current, $I_{t2} = 12\text{ A}$
> 
> **Solution:**
> First, finding the unmodulated carrier current ($I_c$):
> $$I_c = \frac{I_t}{\sqrt{1 + m^2/2}} = \frac{11}{\sqrt{1 + 0.4^2/2}} = \frac{11}{\sqrt{1 + 0.08}} = 10.58\text{ A}$$
> 
> Finding the total modulation index ($m_t$):
> $$m_t = \sqrt{2\left[\left(\frac{I_t}{I_c}\right)^2 - 1\right]} = \sqrt{2\left[\left(\frac{12}{10.58}\right)^2 - 1\right]} = \sqrt{2(1.286 - 1)}$$
> $$m_t = \sqrt{2 \times 0.286} = 0.757$$
> 
> Finding the modulation index of the second wave ($m_2$):
> $$m_2 = \sqrt{m_t^2 - m_1^2} = \sqrt{0.757^2 - 0.4^2} = \sqrt{0.573 - 0.16} = \sqrt{0.413} = 0.643$$

---

> [!example] Example 3.7: Power Comparison Between AM and DSBSC
> **Problem:** A $400\text{ W}$ carrier is amplitude modulated to a depth of $100\%$. Calculate the total power in case of AM and DSBSC techniques. How much power saving (in $\text{W}$) is achieved for DSBSC? If the depth of modulation is changed to $75\%$, then how much power (in $\text{W}$) is required for transmitting the DSBSC wave? Compare the powers required for DSBSC in both the cases and comment on the reason for change in the power levels.
> 
> **Solution:**
> **Case 1:** Given, $P_c = 400\text{ W}$ and $m = 1$
> - Total power in AM:
> $$P_{AM} = P_c\left(1 + \frac{m^2}{2}\right) = 400\left(1 + \frac{1^2}{2}\right) = 600\text{ W}$$
> - Total power in DSBSC:
> $$P_{DSBSC} = P_c\left(\frac{m^2}{2}\right) = 400\left(\frac{1^2}{2}\right) = 200\text{ W}$$
> - Power saving (in $\text{W}$) $= P_{AM} - P_{DSBSC} = 600 - 200 = 400\text{ W}$
> 
> *(Thus we require only $200\text{ W}$ in case of DSBSC which is one-third of total AM power! This is the gain we achieve using DSBSC.)*
> 
> **Case 2:** Given, $P_c = 400\text{ W}$ and $m = 0.75$
> - Total power in DSBSC:
> $$P_{DSBSC} = P_c\left(\frac{m^2}{2}\right) = 400\left(\frac{0.75^2}{2}\right) = 112.5\text{ W}$$
> 
> **Comment:** The power required in this case ($112.5\text{ W}$) is lower than $m = 1$ case ($200\text{ W}$). This infers that the total power in DSBSC also depends on the depth of modulation. It will be maximum (one-third of total AM power) when $m = 1$ and less for $m < 1$.

---

> [!example] Example 3.8: Carrier Power Required from DSBSC Data
> **Problem:** A DSBSC transmitter radiates $1\text{ kW}$ when the modulation percentage is $60\%$. How much of carrier power (in $\text{kW}$) is required if we want to transmit the same message by an AM transmitter?
> 
> **Given Data:**
> - DSBSC Power, $P_{DSBSC} = 1\text{ kW}$
> - Modulation index, $m = 60\% = 0.6$
> 
> **Solution:**
> $$P_c = P_{DSBSC}\left(\frac{2}{m^2}\right) = 1\left(\frac{2}{0.6^2}\right) = 1\left(\frac{2}{0.36}\right) = 5.56\text{ kW}$$
> 
> We require **$5.56\text{ kW}$** to transmit the carrier component along with the existing $1\text{ kW}$ for the sidebands when $m = 0.6$.

---

> [!example] Example 3.9: Power Comparison for SSB Technique
> **Problem:** A $400\text{ W}$ carrier is amplitude modulated to a depth of $100\%$. Calculate the total power in case of SSB technique. How much power saving (in $\text{W}$) is achieved for SSB compared to AM and DSBSC of Example 3.7? If the depth of modulation is changed to $75\%$, then how much power (in $\text{W}$) is required for transmitting the SSB wave? Compare the powers required for SSB in both the cases and comment on the reason for change in the power levels.
> 
> **Solution:**
> **Case 1:** Given, $P_c = 400\text{ W}$ and $m = 1$
> - Total power in SSB:
> $$P_{SSB} = P_c\left(\frac{m^2}{4}\right) = 400\left(\frac{1^2}{4}\right) = 100\text{ W}$$
> - Power saving (in $\text{W}$) compared to AM $= P_{AM} - P_{SSB} = 600 - 100 = 500\text{ W}$
> - Power saving (in $\text{W}$) compared to DSBSC $= P_{DSBSC} - P_{SSB} = 200 - 100 = 100\text{ W}$
> 
> *(Thus we require only $100\text{ W}$ in case of SSB which is one-sixth of total AM power!)*
> 
> **Case 2:** Given, $P_c = 400\text{ W}$ and $m = 0.75$
> - Total power in SSB:
> $$P_{SSB} = P_c\left(\frac{m^2}{4}\right) = 400\left(\frac{0.75^2}{4}\right) = 56.25\text{ W}$$
> 
> **Comment:** The power required in this case ($56.25\text{ W}$) is lower than $m = 1$ case ($100\text{ W}$). This infers that the total power in SSB also depends on the depth of modulation. It will be maximum (one-sixth of total AM power) when $m = 1$ and less for $m < 1$.

---

> [!example] Example 3.10: Carrier & Total AM Power from SSB Data
> **Problem:** A SSB transmitter radiates $0.5\text{ kW}$ when the modulation percentage is $60\%$. How much of carrier power (in $\text{kW}$) is required if we want to transmit the same message by an AM transmitter?
> 
> **Given Data:**
> - SSB Power, $P_{SSB} = 0.5\text{ kW}$
> - Modulation index, $m = 60\% = 0.6$
> 
> **Solution:**
> $$P_c = P_{SSB}\left(\frac{4}{m^2}\right) = 0.5\left(\frac{4}{0.36}\right) = 5.56\text{ kW}$$
> 
> We require **$5.56\text{ kW}$** to transmit the carrier component along with the existing $0.5\text{ kW}$ for one sideband and $0.5\text{ kW}$ more for another sideband when $m = 0.6$. In total **$6.56\text{ kW}$** is required by the AM transmitter.

---

> [!example] Example 3.11: Percentage Power Saving in SSB
> **Problem:** Calculate the percentage power saving when the carrier and one of the sidebands are suppressed in an AM wave modulated to a depth of (a) $100\text{ percent}$, and (b) $50\text{ percent}$.
> 
> **Solution:**
> **(a) For $100\%$ modulation ($m = 1$):**
> $$P_{AM} = P_c\left(1 + \frac{m^2}{2}\right) = P_c\left(1 + \frac{1^2}{2}\right) = 1.5 P_c$$
> $$P_{SSB} = P_c\left(\frac{m^2}{4}\right) = P_c\left(\frac{1^2}{4}\right) = 0.25 P_c$$
> $$\text{Saving} = \frac{1.5 - 0.25}{1.5} = \frac{1.25}{1.5} = 0.833 = 83.3\%$$
> 
> **(b) For $50\%$ modulation ($m = 0.5$):**
> $$P_{AM} = P_c\left(1 + \frac{0.5^2}{2}\right) = 1.125 P_c$$
> $$P_{SSB} = P_c\left(\frac{0.5^2}{4}\right) = 0.0625 P_c$$
> $$\text{Saving} = \frac{1.125 - 0.0625}{1.125} = \frac{1.0625}{1.125} = 0.944 = 94.4\%$$





