---
title: "Experiment 01: Amplitude Modulation & Demodulation"
course: "Analog Communication / Signal Lab"
experiment_no: 1
date: 2026-12-23
tags:
  - lab-report
  - signal-lab
  - amplitude-modulation
  - matlab
status: prepared
---
[[Demodulation]]
>[!info]
>## AM Lab — Minimum Requirement Cheat Sheet
>
> > [!tip] **Exam Day Rule**
> > Memorize only these **4 blocks** (~11 lines). Everything else is just repeating the same formula with a different `u` and calling `plot()`.
>
> ```matlab
> % 1. Setup & Time Vector
> fs = 8000; fm = 20; fc = 500; Ac = 1; Am = 1;
> t = (0:0.1*fs)/fs;
>
> % 2. Base Signals
> m = Am*cos(2*pi*fm*t);
> c = Ac*cos(2*pi*fc*t);
>
> % 3. AM Modulation  [u < 1: Under | u = 1: Exact | u > 1: Over]
> s1 = Ac*(1 + 0.5*cos(2*pi*fm*t)).*cos(2*pi*fc*t);  % Under (u = 0.5)
> s2 = Ac*(1 + 1.0*cos(2*pi*fm*t)).*cos(2*pi*fc*t);  % Exact (u = 1.0)
> s3 = Ac*(1 + 2.5*cos(2*pi*fm*t)).*cos(2*pi*fc*t);  % Over  (u = 2.5)
>
> % 4. Demodulation (Define filter ONCE, reuse for s1, s2, s3)
> [b, a] = butter(1, 0.01);
> mr1 = filter(b, a, s1.*c);
> mr2 = filter(b, a, s2.*c);
> mr3 = filter(b, a, s3.*c);
> ```
>
> ### Quick Mental Checklist
> - **Don't forget the dot (`.*`)** in `.*cos(...)` and `s1.*c`.
> - **Change only `u` (`ka*Am`)** to switch between Under (`0.5`), Exact (`1.0`), and Over (`2.5`).
> - **Write `[b, a] = butter(1, 0.01);` once** — you don't need to repeat it 3 times like the manual does.
> - **Demodulation pattern:** `filter(b, a, s.*c)` — multiply by carrier `c`, then pass through the LPF.
>

# Experiment No-1: Amplitude Modulation & Demodulation

> [!info] **AIM**
> To study the function of **Amplitude Modulation & Demodulation** (under modulation, perfect modulation & over modulation) and also to calculate the **modulation index**.

---

## 1. Apparatus

1. Amplitude Modulation & Demodulation trainer kit
2. C.R.O (20 MHz)
3. Function generator (1 MHz)
4. Connecting cords & probes
5. PC with Windows (95/98/XP/NT/2000)
6. MATLAB Software with Communication Toolbox

---

## 2. Theory

**Modulation** is defined as the process of changing the characteristics (Amplitude, Frequency, or Phase) of the carrier signal (high-frequency signal) in accordance with the intensity of the message signal (modulating signal).

**Amplitude Modulation (AM)** is defined as a system of modulation in which the amplitude of the carrier is varied in accordance with the amplitude of the message signal (modulating signal).

### Mathematical Derivation

Let the **message (modulating) signal** be:
$$E_m(t) = E_m \cos(\omega_m t)$$
Where:
- $\omega_m$ = Angular frequency of message signal
- $E_m$ = Amplitude of message signal

Let the **carrier voltage** be:
$$E_c(t) = E_c \cos(\omega_c t)$$

The modulated envelope amplitude is:
$$E(t) = E_c + K_a E_m \cos(\omega_m t)$$
Where:
- $K_a E_m \cos(\omega_m t)$ = Change in carrier amplitude
- $K_a$ = Constant (amplitude sensitivity)

The **amplitude modulated voltage** is given by:
$$E = E(t)\cos(\omega_c t)$$

Substituting $E(t)$ into the equation above:
$$E = \left(E_c + K_a E_m \cos(\omega_m t)\right)\cos(\omega_c t)$$
$$E = \left(1 + \frac{K_a E_m}{E_c}\cos(\omega_m t)\right) E_c \cos(\omega_c t)$$
$$E = E_c \left(1 + M_a \cos(\omega_m t)\right)\cos(\omega_c t)$$

Where $M_a$ is the **depth of modulation / modulation index / modulation factor**:
$$M_a = \frac{K_a E_m}{E_c}$$

And the **percentage of modulation** is:
$$\%M = 100 \times M_a$$

> [!tip] **Modulation Cases**
> - **Under Modulation ($M_a < 1$):** No distortion; carrier envelope never touches zero.
> - **Perfect / 100% Modulation ($M_a = 1$):** Ideal case; minimum envelope touches zero.
> - **Over Modulation ($M_a > 1$):** Phase reversal occurs in the envelope, causing distortion.

---

## 3. Block Diagram

### Modulation
```mermaid
flowchart LR
    M["Modulating Signal Generator"] --> AM["A.M Modulator"]
    C["Carrier Generator"] --> AM
    AM --> OUT["AM Wave"]
```

### Demodulation
```mermaid
flowchart LR
    M["Modulating Signal Generator"] --> AM["AM Modulator"]
    C["Carrier Generator"] --> AM
    AM --> DEM["AM Demodulator"]
    DEM --> OUT["Modulating Signal"]
```

---

## 4. MATLAB Program

Main lines are 
$$m = Am*cos(2*pi*fm*t);$$
$$c = Ac*cos(2*pi*fc*t);$$
$$u = ka*Am;$$
$$s1 = Ac*(1 + u*cos(2*pi*fm*t)).*cos(2*pi*fc*t);$$

```matlab
% program for AM modulation and demodulation
close all
clear all
clc

fs = 8000;
fm = 20;
fc = 500;
Am = 1;
Ac = 1;
t = [0:0.1*fs]/fs;

m = Am*cos(2*pi*fm*t);
c = Ac*cos(2*pi*fc*t);

% --- Under Modulation (ka*Am = 0.5) ---
ka = 0.5;
u = ka*Am;
s1 = Ac*(1 + u*cos(2*pi*fm*t)).*cos(2*pi*fc*t);

subplot(4,3,1:3);
plot(t,m);
title('Modulating or Message signal (fm=20Hz)');

subplot(4,3,4:6);
plot(t,c);
title('Carrier signal (fc=500Hz)');

subplot(4,3,7);
plot(t,s1);
title('Under Modulated signal (ka.Am=0.5)');

% --- Exact / Perfect Modulation (ka*Am = 1) ---
Am = 2;
ka = 0.5;
u = ka*Am;
s2 = Ac*(1 + u*cos(2*pi*fm*t)).*cos(2*pi*fc*t);

subplot(4,3,8);
plot(t,s2);
title('Exact Modulated signal (ka.Am=1)');

% --- Over Modulation (ka*Am = 2.5) ---
Am = 5;
ka = 0.5;
u = ka*Am;
s3 = Ac*(1 + u*cos(2*pi*fm*t)).*cos(2*pi*fc*t);

subplot(4,3,9);
plot(t,s3);
title('Over Modulated signal (ka.Am=2.5)');

% --- Demodulation ---
r1 = s1.*c;
[b, a] = butter(1, 0.01);
mr1 = filter(b, a, r1);
subplot(4,3,10);
plot(t,mr1);
title('Demodulated signal for (ka.Am=0.5)');

r2 = s2.*c;
[b, a] = butter(1, 0.01);
mr2 = filter(b, a, r2);
subplot(4,3,11);
plot(t,mr2);
title('Demodulated signal for (ka.Am=1)');

r3 = s3.*c;
[b, a] = butter(1, 0.01);
mr3 = filter(b, a, r3);
subplot(4,3,12);
plot(t,mr3);
title('Demodulated signal for (ka.Am=2.5)');
```

---

## 5. Procedure

1. Connect the AC Adapter to the mains and the other side to the Experimental Trainer. Switch **ON** the power.
2. Observe the carrier and modulating waveforms and note their frequencies. (Carrier frequency is around **100 kHz** and amplitude is variable from **0–8 Vp-p**; modulating signal is **1 kHz**.)
3. Connect the carrier and modulating signals to the modulator circuit.
4. Observe the amplitude modulated wave.
5. Connect Carrier I/P to ground and apply a **2V peak-to-peak** AF signal input to (modulating I/P) and adjust **P1** in anti-clockwise position to get minimum A.C output.
6. Connect modulating I/P to ground and apply a **3V peak-to-peak** carrier signal to carrier I/P and adjust **P2** in clockwise direction to get minimum A.C output.
7. Connect modulating input & carrier input to ground and adjust **P3** for zero D.C output.
8. Make modulating i/p **2 Vpp** and carrier i/p **3 Vpp** peak-to-peak and adjust potentiometer **P4** for maximum output.
9. Calculate maximum ($V_{\max}$) and minimum ($V_{\min}$) points on the modulated envelope on a CRO and calculate the depth of modulation.
10. Observe that by varying the modulating voltage, the depth of modulation varies.
11. During demodulation, connect this AM output to the input of the demodulator.
12. By adjusting the RC time constant (i.e., cut-off frequency) of the filter circuit, we get minimum distorted output.
13. Observe that this demodulated output is amplified and has some phase delay because of RC components.
14. Also observe the effects by changing the carrier amplitudes.
15. In all cases, calculate the modulation index.

---

## 6. Expected Waveforms (Sine & AM Waves)

### Carrier Signal & Modulating Wave
<svg viewBox="0 0 700 180" width="100%" xmlns="http://www.w3.org/2000/svg" shape-rendering="geometricPrecision" style="background:transparent;">
  <defs>
    <marker id="arrow" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor" opacity="0.7"/>
    </marker>
  </defs>
  <text x="175" y="20" text-anchor="middle" font-size="13" font-family="sans-serif" fill="currentColor" font-weight="bold">CARRIER SIGNAL (High Frequency)</text>
  <line x1="35" y1="50" x2="315" y2="50" stroke="currentColor" stroke-width="0.5" stroke-dasharray="3,3" opacity="0.2"/>
  <line x1="35" y1="140" x2="315" y2="140" stroke="currentColor" stroke-width="0.5" stroke-dasharray="3,3" opacity="0.2"/>
  <line x1="30" y1="95" x2="322" y2="95" stroke="currentColor" stroke-width="1.2" opacity="0.7" marker-end="url(#arrow)"/>
  <line x1="40" y1="158" x2="40" y2="32" stroke="currentColor" stroke-width="1.2" opacity="0.7" marker-end="url(#arrow)"/>
  <path d="M 40 95 Q 47.5 22, 55 95 T 70 95 T 85 95 T 100 95 T 115 95 T 130 95 T 145 95 T 160 95 T 175 95 T 190 95 T 205 95 T 220 95 T 235 95 T 250 95 T 265 95 T 280 95 T 295 95 T 310 95" fill="none" stroke="#e53935" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
  <text x="320" y="112" font-size="11" font-family="sans-serif" fill="currentColor" opacity="0.85">t</text>
  <text x="12" y="99" font-size="10" font-family="sans-serif" fill="currentColor" opacity="0.85">Vp-p</text>
  <text x="520" y="20" text-anchor="middle" font-size="13" font-family="sans-serif" fill="currentColor" font-weight="bold">MODULATING WAVE (Low Frequency)</text>
  <line x1="375" y1="50" x2="660" y2="50" stroke="currentColor" stroke-width="0.5" stroke-dasharray="3,3" opacity="0.2"/>
  <line x1="375" y1="140" x2="660" y2="140" stroke="currentColor" stroke-width="0.5" stroke-dasharray="3,3" opacity="0.2"/>
  <line x1="370" y1="95" x2="668" y2="95" stroke="currentColor" stroke-width="1.2" opacity="0.7" marker-end="url(#arrow)"/>
  <line x1="380" y1="158" x2="380" y2="32" stroke="currentColor" stroke-width="1.2" opacity="0.7" marker-end="url(#arrow)"/>
  <path d="M 380 95 C 400 20, 425 20, 445 95 C 465 170, 490 170, 510 95 C 530 20, 555 20, 575 95 C 595 170, 620 170, 640 95" fill="none" stroke="#1e88e5" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
  <text x="665" y="112" font-size="11" font-family="sans-serif" fill="currentColor" opacity="0.85">t</text>
  <text x="352" y="99" font-size="10" font-family="sans-serif" fill="currentColor" opacity="0.85">Vp-p</text>
</svg>

### Under Modulation ($M_a < 1$)
<svg viewBox="0 0 700 165" width="100%" xmlns="http://www.w3.org/2000/svg" shape-rendering="geometricPrecision" style="background:transparent;">
  <defs>
    <marker id="arrow-u" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor" opacity="0.7"/>
    </marker>
  </defs>
  <line x1="40" y1="26" x2="640" y2="26" stroke="currentColor" stroke-width="0.5" stroke-dasharray="3,3" opacity="0.18"/>
  <line x1="40" y1="134" x2="640" y2="134" stroke="currentColor" stroke-width="0.5" stroke-dasharray="3,3" opacity="0.18"/>
  <line x1="30" y1="80" x2="665" y2="80" stroke="currentColor" stroke-width="1.1" opacity="0.65" marker-end="url(#arrow-u)"/>
  <line x1="40" y1="150" x2="40" y2="12" stroke="currentColor" stroke-width="1.1" opacity="0.65" marker-end="url(#arrow-u)"/>
  <path d="M 40 44 C 75 18, 155 18, 190 44 C 225 70, 305 70, 340 44 C 375 18, 455 18, 490 44 C 525 70, 605 70, 640 44" fill="none" stroke="currentColor" stroke-width="1.1" stroke-dasharray="4,4" opacity="0.5"/>
  <path d="M 40 116 C 75 142, 155 142, 190 116 C 225 90, 305 90, 340 116 C 375 142, 455 142, 490 116 C 525 90, 605 90, 640 116" fill="none" stroke="currentColor" stroke-width="1.1" stroke-dasharray="4,4" opacity="0.5"/>
  <path d="M 40 80 Q 45 22, 50 80 Q 55 140, 60 80 Q 65 14, 70 80 Q 75 150, 80 80 Q 85 8, 90 80 Q 95 156, 100 80 Q 105 2, 110 80 Q 115 158, 120 80 Q 125 2, 130 80 Q 135 154, 140 80 Q 145 10, 150 80 Q 155 146, 160 80 Q 165 20, 170 80 Q 175 136, 180 80 Q 185 32, 190 80 Q 195 124, 200 80 Q 205 40, 210 80 Q 215 114, 220 80 Q 225 48, 230 80 Q 235 108, 240 80 Q 245 54, 250 80 Q 255 104, 260 80 Q 265 56, 270 80 Q 275 104, 280 80 Q 285 52, 290 80 Q 295 110, 300 80 Q 305 46, 310 80 Q 315 118, 320 80 Q 325 36, 330 80 Q 335 128, 340 80 Q 345 22, 350 80 Q 355 140, 360 80 Q 365 14, 370 80 Q 375 150, 380 80 Q 385 8, 390 80 Q 395 156, 400 80 Q 405 2, 410 80 Q 415 158, 420 80 Q 425 2, 430 80 Q 435 154, 440 80 Q 445 10, 450 80 Q 455 146, 460 80 Q 465 20, 470 80 Q 475 136, 480 80 Q 485 32, 490 80 Q 495 124, 500 80 Q 505 40, 510 80 Q 515 114, 520 80 Q 525 48, 530 80 Q 535 108, 540 80 Q 545 54, 550 80 Q 555 104, 560 80 Q 565 56, 570 80 Q 575 104, 580 80 Q 585 52, 590 80 Q 595 110, 600 80 Q 605 46, 610 80 Q 615 118, 620 80 Q 625 36, 630 80 Q 635 128, 640 80" fill="none" stroke="#e53935" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
  <text x="115" y="16" text-anchor="middle" font-size="11" font-family="sans-serif" font-weight="bold" fill="currentColor">Vmax</text>
  <text x="265" y="54" text-anchor="middle" font-size="11" font-family="sans-serif" font-weight="bold" fill="currentColor">Vmin</text>
  <text x="668" y="96" font-size="11" font-family="sans-serif" fill="currentColor" opacity="0.85">t</text>
</svg>

### Perfect / 100% Modulation ($M_a = 1$)
<svg viewBox="0 0 700 165" width="100%" xmlns="http://www.w3.org/2000/svg" shape-rendering="geometricPrecision" style="background:transparent;">
  <defs>
    <marker id="arrow-p" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor" opacity="0.7"/>
    </marker>
  </defs>
  <line x1="40" y1="20" x2="640" y2="20" stroke="currentColor" stroke-width="0.5" stroke-dasharray="3,3" opacity="0.18"/>
  <line x1="40" y1="140" x2="640" y2="140" stroke="currentColor" stroke-width="0.5" stroke-dasharray="3,3" opacity="0.18"/>
  <line x1="30" y1="80" x2="665" y2="80" stroke="currentColor" stroke-width="1.1" opacity="0.65" marker-end="url(#arrow-p)"/>
  <line x1="40" y1="150" x2="40" y2="12" stroke="currentColor" stroke-width="1.1" opacity="0.65" marker-end="url(#arrow-p)"/>
  <path d="M 40 50 C 75 10, 155 10, 190 50 C 225 82, 305 82, 340 50 C 375 10, 455 10, 490 50 C 525 82, 605 82, 640 50" fill="none" stroke="currentColor" stroke-width="1.1" stroke-dasharray="4,4" opacity="0.45"/>
  <path d="M 40 110 C 75 150, 155 150, 190 110 C 225 78, 305 78, 340 110 C 375 150, 455 150, 490 110 C 525 78, 605 78, 640 110" fill="none" stroke="currentColor" stroke-width="1.1" stroke-dasharray="4,4" opacity="0.45"/>
  <path d="M 40 80 Q 45 35, 50 80 Q 55 132, 60 80 Q 65 20, 70 80 Q 75 148, 80 80 Q 85 6, 90 80 Q 95 160, 100 80 Q 105 -4, 110 80 Q 115 164, 120 80 Q 125 -4, 130 80 Q 135 158, 140 80 Q 145 8, 150 80 Q 155 148, 160 80 Q 165 22, 170 80 Q 175 134, 180 80 Q 185 38, 190 80 Q 195 114, 200 80 Q 205 54, 210 80 Q 215 98, 220 80 Q 225 66, 230 80 Q 235 88, 240 80 Q 245 75, 250 80 Q 255 82, 260 80 Q 265 79, 270 80 Q 275 82, 280 80 Q 285 74, 290 80 Q 295 90, 300 80 Q 305 64, 310 80 Q 315 102, 320 80 Q 325 50, 330 80 Q 335 120, 340 80 Q 345 35, 350 80 Q 355 132, 360 80 Q 365 20, 370 80 Q 375 148, 380 80 Q 385 6, 390 80 Q 395 160, 400 80 Q 405 -4, 410 80 Q 415 164, 420 80 Q 425 -4, 430 80 Q 435 158, 440 80 Q 445 8, 450 80 Q 455 148, 460 80 Q 465 22, 470 80 Q 475 134, 480 80 Q 485 38, 490 80 Q 495 114, 500 80 Q 505 54, 510 80 Q 515 98, 520 80 Q 525 66, 530 80 Q 535 88, 540 80 Q 545 75, 550 80 Q 555 82, 560 80 Q 565 79, 570 80 Q 575 82, 580 80 Q 585 74, 590 80 Q 595 90, 600 80 Q 605 64, 610 80 Q 615 102, 620 80 Q 625 50, 630 80 Q 635 120, 640 80" fill="none" stroke="#43a047" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
  <text x="115" y="16" text-anchor="middle" font-size="11" font-family="sans-serif" font-weight="bold" fill="currentColor">Vmax</text>
  <text x="265" y="68" text-anchor="middle" font-size="10.5" font-family="sans-serif" font-weight="bold" fill="currentColor">Vmin = 0</text>
  <text x="668" y="96" font-size="11" font-family="sans-serif" fill="currentColor" opacity="0.85">t</text>
</svg>

### Over Modulation ($M_a > 1$)
<svg viewBox="0 0 700 165" width="100%" xmlns="http://www.w3.org/2000/svg" shape-rendering="geometricPrecision" style="background:transparent;">
  <defs>
    <marker id="arrow-o" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor" opacity="0.7"/>
    </marker>
  </defs>
  <line x1="40" y1="20" x2="640" y2="20" stroke="currentColor" stroke-width="0.5" stroke-dasharray="3,3" opacity="0.18"/>
  <line x1="40" y1="140" x2="640" y2="140" stroke="currentColor" stroke-width="0.5" stroke-dasharray="3,3" opacity="0.18"/>
  <line x1="30" y1="80" x2="665" y2="80" stroke="currentColor" stroke-width="1.1" opacity="0.65" marker-end="url(#arrow-o)"/>
  <line x1="40" y1="150" x2="40" y2="12" stroke="currentColor" stroke-width="1.1" opacity="0.65" marker-end="url(#arrow-o)"/>
  <path d="M 40 56 C 75 8, 155 8, 190 56 C 225 104, 305 104, 340 56 C 375 8, 455 8, 490 56 C 525 104, 605 104, 640 56" fill="none" stroke="currentColor" stroke-width="1.05" stroke-dasharray="4,4" opacity="0.45"/>
  <path d="M 40 104 C 75 152, 155 152, 190 104 C 225 56, 305 56, 340 104 C 375 152, 455 152, 490 104 C 525 56, 605 56, 640 104" fill="none" stroke="currentColor" stroke-width="1.05" stroke-dasharray="4,4" opacity="0.45"/>
  <path d="M 40 80 Q 45 42, 50 80 Q 55 128, 60 80 Q 65 24, 70 80 Q 75 144, 80 80 Q 85 10, 90 80 Q 95 156, 100 80 Q 105 -2, 110 80 Q 115 162, 120 80 Q 125 -2, 130 80 Q 135 154, 140 80 Q 145 14, 150 80 Q 155 140, 160 80 Q 165 30, 170 80 Q 175 122, 180 80 Q 185 48, 190 80 Q 195 102, 200 80 Q 205 64, 210 80 Q 215 88, 220 80 Q 225 78, 230 80 Q 235 96, 240 80 Q 245 56, 250 80 Q 255 110, 260 80 Q 265 48, 270 80 Q 275 112, 280 80 Q 285 52, 290 80 Q 295 102, 300 80 Q 305 78, 310 80 Q 315 88, 320 80 Q 325 60, 330 80 Q 335 112, 340 80 Q 345 42, 350 80 Q 355 128, 360 80 Q 365 24, 370 80 Q 375 144, 380 80 Q 385 10, 390 80 Q 395 156, 400 80 Q 405 -2, 410 80 Q 415 162, 420 80 Q 425 -2, 430 80 Q 435 154, 440 80 Q 445 14, 450 80 Q 455 140, 460 80 Q 465 30, 470 80 Q 475 122, 480 80 Q 485 48, 490 80 Q 495 102, 500 80 Q 505 64, 510 80 Q 515 88, 520 80 Q 525 78, 530 80 Q 535 96, 540 80 Q 545 56, 550 80 Q 555 110, 560 80 Q 565 48, 570 80 Q 575 112, 580 80 Q 585 52, 590 80 Q 595 102, 600 80 Q 605 78, 610 80 Q 615 88, 620 80 Q 625 60, 630 80 Q 635 112, 640 80" fill="none" stroke="#fb8c00" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
  <text x="115" y="16" text-anchor="middle" font-size="11" font-family="sans-serif" font-weight="bold" fill="currentColor">Vmax</text>
  <text x="265" y="42" text-anchor="middle" font-size="10.5" font-family="sans-serif" font-weight="bold" fill="currentColor">Phase Reversal</text>
  <text x="668" y="96" font-size="11" font-family="sans-serif" fill="currentColor" opacity="0.85">t</text>
</svg>

### Demodulated Signal (Recovered Modulating Wave)
<svg viewBox="0 0 700 145" width="100%" xmlns="http://www.w3.org/2000/svg" shape-rendering="geometricPrecision" style="background:transparent;">
  <defs>
    <marker id="arrow-d" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor" opacity="0.7"/>
    </marker>
  </defs>
  <line x1="40" y1="28" x2="640" y2="28" stroke="currentColor" stroke-width="0.5" stroke-dasharray="3,3" opacity="0.18"/>
  <line x1="40" y1="118" x2="640" y2="118" stroke="currentColor" stroke-width="0.5" stroke-dasharray="3,3" opacity="0.18"/>
  <line x1="30" y1="73" x2="665" y2="73" stroke="currentColor" stroke-width="1.1" opacity="0.65" marker-end="url(#arrow-d)"/>
  <line x1="40" y1="132" x2="40" y2="14" stroke="currentColor" stroke-width="1.1" opacity="0.65" marker-end="url(#arrow-d)"/>
  <path d="M 40 73 C 85 10, 145 10, 190 73 C 235 136, 295 136, 340 73 C 385 10, 445 10, 490 73 C 535 136, 595 136, 640 73" fill="none" stroke="#8e24aa" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <text x="645" y="92" font-size="11" font-family="sans-serif" fill="currentColor" opacity="0.85">Time (t)</text>
  <text x="12" y="77" font-size="10" font-family="sans-serif" fill="currentColor" opacity="0.85">V</text>
</svg>
---

## 7. Observation Table

> [!note] **Formula for Modulation Index from CRO**
> $$M_a = \frac{V_{\max} - V_{\min}}{V_{\max} + V_{\min}}, \quad \%M = M_a \times 100\%$$

| Sl. No | Modulation Type | $V_{\max}$ (V) | $V_{\min}$ (V) | $M_a = \frac{V_{\max}-V_{\min}}{V_{\max}+V_{\min}}$ | $\%M$ |
| :----: | :-------------- | :------------: | :------------: | :-------------------------------------------------: | :---: |
|   1    | Under Modulation |                |                |                                                     |       |
|   2    | Perfect Modulation |              |                |                                                     |       |
|   3    | Over Modulation |                |                |                                                     |       |

---

## 8. Result

Amplitude Modulation (under, perfect, and over modulation) and Demodulation were successfully studied using both the hardware trainer kit and MATLAB simulation, and the modulation index was calculated for each case.

## 9. My code 
clear all; clc; close all;
```matlab
% Parameters
fs = 10000;          % Sampling frequency (Hz)
fc = 5000;           % Carrier frequency (Hz)
fm = 100;            % Message frequency (Hz)
dt = 1/fs;           % Time step
t  = 0:dt:0.015;     % Time vector

Vm = 1; Vc = 2;      % Amplitudes
m1 = 0.5; m2 = 1; m3 = 3;  % Modulation indices

% Signals
mes = Vm*cos(2*pi*fm*t);
car = Vc*cos(2*pi*fc*t);

% AM Signal (Over Modulation: m3 = 3)
s1 = Vc*(1 + m3*cos(2*pi*fm*t)).*cos(2*pi*fc*t);

plot(t, s1);
title('AM Signal (m = 3, Over Modulation)');
xlabel('Time (s)');
ylabel('Amplitude (V)');

```

