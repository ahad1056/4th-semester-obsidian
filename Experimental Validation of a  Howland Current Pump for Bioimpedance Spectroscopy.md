

**Objective:** To validate a TL072-based Improved Howland Current Pump by generating the Cole-Cole impedance plot of a 2R-1C tissue phantom ($R_e = 315.5\,\Omega$, $R_i = 216.5\,\Omega$, $C_m = 10.22\text{ nF}$).


$R_e = 315.5\,\Omega$, $R_i = 216.5\,\Omega$, $C_m = 10.22\text{ nF}$

![[IHCP test-1797997974938.webp|387]]
                        fig1 : Data table for the BIS .

**Constant Current Performance (Fig. 1):** CH1 remained stable between **35.2 mV and 38.4 mV** across the entire sweep, confirming a nearly constant injected current of **~0.75–0.82 mA** (~0.80 mA at low frequencies).


---



![[IHCP test-1797997929445.webp|432]]
               fig 2 : Cole Cole plotting of the BIS 2R1C tissue fantom 

**Cole-Cole Plot Validation (Fig. 2):** The measured data forms a clear semicircle that closely matches the theoretical 2R-1C curve ($R_0 = 315.5\,\Omega$, $R_\infty = 128.4\,\Omega$), peaking around **30–50 kHz**.


---
 ![[Experimental Validation of a  Howland Current Pump for Bioimpedance Spectroscopy-1797998230127.webp|380]]                                          fig 3 : setup of Improved Howland Current Pump 


![[Experimental Validation of a  Howland Current Pump for Bioimpedance Spectroscopy-1797998351400.webp|369]]
                    fig 4 : Actual reading from the Oscilloscope



**Setup & Measurement (Fig. 3 & Fig. 4):**

- Input: **4 Vpp** sine wave swept across **23 frequencies (1 kHz – 1 MHz)**.
    
- Measurement: GW Instek GDS-1102B DSO with both probe grounds at **0V (GND)**; **CH1** measured voltage across $R_{sense}$ ($46.9\,\Omega$) for current, and **CH2** measured total voltage across the phantom + $R_{sense}$.
    
- Noise Reduction: DSO **Average Mode** was used to stabilize low-voltage readings.



**Sources of Minor Deviation:** Slight drift at high frequencies (above 200 kHz) is due to TL072 bandwidth limits, small signal noise on $R_{sense}$, parasitic capacitance, and component tolerances





---
## LT spice simulation of the Experiment . 
![[Experimental Validation of a  Howland Current Pump for Bioimpedance Spectroscopy-1797999873169.webp|403]]
![[Experimental Validation of a  Howland Current Pump for Bioimpedance Spectroscopy-1797999919523.webp]]

---
