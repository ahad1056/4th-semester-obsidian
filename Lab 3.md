---
title: "Experiment 03: SSB-SC Modulator & Detector (Phase Shift Method)"
course: "Analog Communication / Signal Lab"
experiment_no: 3
date: 2026-12-23
tags:
  - lab-report
  - signal-lab
  - ssb-sc
  - phase-shift-method
  - matlab
status: prepared
---

# Experiment No-3: SSB-SC Modulator & Detector (Phase Shift Method)

> [!info] **AIM**
> To generate **SSB (Single Sideband)** using the **phase shift method** and detection of the SSB signal using a **Synchronous detector**.

---

## 1. Apparatus

1. SSB trainer kit
2. C.R.O (20 MHz)
3. Patch cords
4. CRO probes

---

## 2. Theory

**AM** and **DSB-SC** modulation are wasteful of bandwidth because they both require a transmission bandwidth equal to **twice** the message bandwidth. In **SSB (Single Sideband)**, only one sideband is transmitted while the other sideband and the carrier are suppressed at the transmitter, with no loss of information. Therefore, the communication channel needs to provide the same bandwidth as the message signal.

The baseband signal cannot be recovered from an SSB signal by using a diode detector. The baseband signal can be recovered if the spectral component of the output (either the **LSB** or **USB**) is multiplied by the carrier signal.

### Mathematical Representation
Consider the modulating signal and carrier signal:
$$m(t) = A_m \cos(\omega_m t)$$
$$c(t) = A_c \cos(\omega_c t)$$

Multiplying them gives:
$$m(t)c(t) = A_c A_m \cos(\omega_m t)\cos(\omega_c t)$$

When the above signal is passed through a filter, only one of the sideband components is obtained, which yields the **SSB signal**.

Using the **phase shift method** (as implemented in the MATLAB program):
- $m_1(t) = A_m \cos(2\pi f_m t)$ and $m_2(t) = A_m \sin(2\pi f_m t)$
- $c_1(t) = A_c \cos(2\pi f_c t)$ and $c_2(t) = A_c \sin(2\pi f_c t)$
- **USB (Upper Sideband):** $S_{usb} = 0.5\,m_1 c_1 - 0.5\,m_2 c_2$
- **LSB (Lower Sideband):** $S_{lsb} = 0.5\,m_1 c_1 + 0.5\,m_2 c_2$

---

## 3. Block Diagram

### SSB Modulation
```mermaid
flowchart LR
    RF["R.F Generator"] -->|"R.F 0°"| MA["Modulator 'A'"]
    RF -->|"R.F 90°"| MB["Modulator 'B'"]
    AF["A.F Generator"] -->|"A.F 0°"| MA
    AF -->|"A.F 90°"| MB

    MA -->|"DSB_SC (A)"| ADD["Adder"]
    MB -->|"DSB_SC (B)"| ADD
    MA -->|"DSB_SC (A)"| SUB["Subtractor"]
    MB -->|"DSB_SC (B)"| SUB

    ADD --> USB["SSB_SC USB"]
    SUB --> LSB["SSB_SC LSB"]
```

### SSB Demodulation / Synchronous Detector
```mermaid
flowchart LR
    IN1["SSB_SC (USB or LSB)"] --> SD["Synchronous Detector"]
    IN2["R.F 0° / R.F 90°"] --> SD
    SD --> OUT["A.F Output"]
```

---

## 4. MATLAB Program

```matlab
% program for ssb modulation and demodulation
close all
clear all
clc

fs = 8000;
fm = 20;
fc = 50;
Am = 1;
Ac = 1;
t = [0:0.1*fs]/fs;

% Message Signal
subplot(5,1,1);
m1 = Am*cos(2*pi*fm*t);
plot(t, m1);
title('Message Signal');

m2 = Am*sin(2*pi*fm*t);

% Carrier Signal
subplot(5,1,2);
c1 = Ac*cos(2*pi*fc*t);
plot(t, c1);
title('Carrier Signal');

c2 = Ac*sin(2*pi*fc*t);

% SSB-SC Signal with USB
subplot(5,1,3);
% Susb = 0.5*Am*cos(2*pi*fm*t).*Ac*cos(2*pi*fc*t) - 0.5*Am*sin(2*pi*fm*t).*Ac*sin(2*pi*fc*t);
Susb = 0.5*m1.*c1 - 0.5*m2.*c2;
plot(t, Susb);
title('SSB-SC Signal with USB');

% SSB-SC Signal with LSB
subplot(5,1,4);
Slsb = 0.5*m1.*c1 + 0.5*m2.*c2;
plot(t, Slsb);
title('SSB-SC Signal with LSB');

% Demodulated Output
r = Susb.*c1;
subplot(5,1,5);
[b, a] = butter(1, 0.0001);
mr = filter(b, a, r);
plot(t, mr);
title('Demodulated Output');
```

---

## 5. Procedure

### SSB Modulation
1. Connect the adaptor to the mains and the other side to the Experimental Trainer. Switch **ON** the power.
2. (a) Connect carrier $f_c\ 90^\circ$ to $A_{in}$ of Balanced Modulator-A and adjust its amplitude to **0.1 Vpp**.
   (b) Connect modulating signal $f_m\ 0^\circ$, **5 Vpp** to $B_{in}$ of Balanced Modulator-A.
3. Observe the **DSB-A** output on the CRO.
4. Connect $f_c\ 0^\circ$ at **0.1 Vpp** at $C_{in}$ of Balanced Modulator-B. Connect $f_m\ 90^\circ$ at **5 Vpp** at $D_{in}$ of Balanced Modulator-B.
5. Connect the **DSB-A** output and **DSB-B** output to the summing amplifier. Observe the output (**SSB output**) on the spectrum analyzer. This gives the single sideband (**upper**) only while the lower sideband is cancelled in the summing amplifier.

### SSB Demodulation
1. Connect the carrier $f_c\ 0^\circ$ and the SSB output to the synchronous detector.
2. Connect the demodulator output to the oscilloscope, which displays the recovered modulating signal.

---

## 6. Observations

| Carrier Signal ($F_c$) | Carrier Signal ($V_c$) | Modulating Signal ($F_m$) | Modulating Signal ($V_m$) | Balanced Modulator-A ($V_{\max}$) | Balanced Modulator-A ($V_{\min}$) | Balanced Modulator-B ($V_{\max}$) | Balanced Modulator-B ($V_{\min}$) | Adder/Subtractor Output ($V_{\max}$) | Adder/Subtractor Output ($V_{\min}$) | Synchronous Detector ($F_d$) | Synchronous Detector ($V_d$) |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| | | | | | | | | | | | |

---

## 7. Expected Waveforms

### RF / Carrier Frequency ($0^\circ$ Phase & $90^\circ$ Phase)
<svg viewBox="0 0 640 155" width="100%" xmlns="http://www.w3.org/2000/svg" style="background:transparent;">
  <!-- 0 Phase -->
  <text x="160" y="16" text-anchor="middle" font-size="12" font-family="sans-serif" fill="currentColor" font-weight="bold">RF/CARRIER FREQUENCY (0° PHASE)</text>
  <line x1="25" y1="80" x2="295" y2="80" stroke="currentColor" stroke-width="1" opacity="0.6"/>
  <line x1="30" y1="26" x2="30" y2="136" stroke="currentColor" stroke-width="1" opacity="0.6"/>
  <path d="M 30 80 Q 46 22, 62 80 T 94 80 T 126 80 T 158 80 T 190 80 T 222 80 T 254 80 T 286 80" fill="none" stroke="#e53935" stroke-width="2"/>
  <text x="255" y="148" font-size="10" fill="currentColor" opacity="0.8">TIME (T)</text>
  <text x="14" y="84" font-size="10" fill="currentColor" opacity="0.8">V</text>

  <!-- 90 Phase -->
  <text x="480" y="16" text-anchor="middle" font-size="12" font-family="sans-serif" fill="currentColor" font-weight="bold">RF/CARRIER FREQUENCY (90° PHASE)</text>
  <line x1="345" y1="80" x2="615" y2="80" stroke="currentColor" stroke-width="1" opacity="0.6"/>
  <line x1="350" y1="26" x2="350" y2="136" stroke="currentColor" stroke-width="1" opacity="0.6"/>
  <path d="M 350 32 C 362 32, 366 80, 366 80 S 374 128, 382 128 S 398 80, 398 80 S 406 32, 414 32 S 430 80, 430 80 S 438 128, 446 128 S 462 80, 462 80 S 470 32, 478 32 S 494 80, 494 80 S 502 128, 510 128 S 526 80, 526 80 S 534 32, 542 32 S 558 80, 558 80 S 566 128, 574 128 S 590 80, 590 80 S 598 32, 606 32" fill="none" stroke="#e53935" stroke-width="2"/>
  <text x="575" y="148" font-size="10" fill="currentColor" opacity="0.8">TIME (T)</text>
  <text x="334" y="84" font-size="10" fill="currentColor" opacity="0.8">V</text>
</svg>

### AF / Modulating Frequency ($0^\circ$ Phase & $90^\circ$ Phase)
<svg viewBox="0 0 640 155" width="100%" xmlns="http://www.w3.org/2000/svg" style="background:transparent;">
  <!-- 0 Phase -->
  <text x="160" y="16" text-anchor="middle" font-size="12" font-family="sans-serif" fill="currentColor" font-weight="bold">AF/MODULATING FREQUENCY (0° PHASE)</text>
  <line x1="25" y1="80" x2="295" y2="80" stroke="currentColor" stroke-width="1" opacity="0.6"/>
  <line x1="30" y1="26" x2="30" y2="136" stroke="currentColor" stroke-width="1" opacity="0.6"/>
  <path d="M 30 80 Q 92 16, 154 80 T 278 80" fill="none" stroke="#1e88e5" stroke-width="2.2"/>
  <text x="245" y="148" font-size="10" fill="currentColor" opacity="0.8">TIME (T)</text>
  <text x="14" y="84" font-size="10" fill="currentColor" opacity="0.8">V</text>

  <!-- 90 Phase -->
  <text x="480" y="16" text-anchor="middle" font-size="12" font-family="sans-serif" fill="currentColor" font-weight="bold">AF/MODULATING FREQUENCY (90° PHASE)</text>
  <line x1="345" y1="80" x2="615" y2="80" stroke="currentColor" stroke-width="1" opacity="0.6"/>
  <line x1="350" y1="26" x2="350" y2="136" stroke="currentColor" stroke-width="1" opacity="0.6"/>
  <path d="M 350 32 C 390 32, 412 80, 412 80 S 438 128, 474 128 S 536 80, 536 80 S 562 32, 598 32" fill="none" stroke="#1e88e5" stroke-width="2.2"/>
  <text x="565" y="148" font-size="10" fill="currentColor" opacity="0.8">TIME (T)</text>
  <text x="334" y="84" font-size="10" fill="currentColor" opacity="0.8">V</text>
</svg>

### DSB-SC Output (A & B)
<svg viewBox="0 0 600 135" width="100%" xmlns="http://www.w3.org/2000/svg">
  <line x1="20" y1="68" x2="580" y2="68" stroke="currentColor" stroke-width="1" opacity="0.5"/>
  <line x1="25" y1="10" x2="25" y2="126" stroke="currentColor" stroke-width="1" opacity="0.5"/>
  <path d="M 25 68 L 35 60 L 45 80 L 55 50 L 65 90 L 75 40 L 85 100 L 95 32 L 105 108 L 115 26 L 125 114 L 135 22 L 145 116 L 155 20 L 165 116 L 175 22 L 185 114 L 195 26 L 205 108 L 215 32 L 225 100 L 235 40 L 245 90 L 255 50 L 265 80 L 275 60 L 285 68 L 295 76 L 305 56 L 315 86 L 325 46 L 335 96 L 345 36 L 355 104 L 365 28 L 375 110 L 385 22 L 395 114 L 405 20 L 415 116 L 425 20 L 435 114 L 445 22 L 455 110 L 465 28 L 475 104 L 485 36 L 495 96 L 505 46 L 515 86 L 525 56 L 535 76 L 545 68" fill="none" stroke="#e53935" stroke-width="1.8"/>
  <text x="530" y="130" text-anchor="end" font-size="11" fill="currentColor" opacity="0.8">TIME (T)</text>
  <text x="10" y="72" font-size="10" fill="currentColor" opacity="0.8">V</text>
</svg>

### Single Sideband (SSB-SC) Output
<svg viewBox="0 0 600 135" width="100%" xmlns="http://www.w3.org/2000/svg">
  <line x1="20" y1="68" x2="580" y2="68" stroke="currentColor" stroke-width="1" opacity="0.5"/>
  <line x1="25" y1="10" x2="25" y2="126" stroke="currentColor" stroke-width="1" opacity="0.5"/>
  <path d="M 25 68 L 35 28 L 45 108 L 55 24 L 65 112 L 75 26 L 85 110 L 95 30 L 105 106 L 115 36 L 125 100 L 135 42 L 145 94 L 155 48 L 165 88 L 175 50 L 185 86 L 195 48 L 205 88 L 215 42 L 225 94 L 235 36 L 245 100 L 255 30 L 265 106 L 275 26 L 285 110 L 295 24 L 305 112 L 315 26 L 325 110 L 335 30 L 345 106 L 355 36 L 365 100 L 375 42 L 385 94 L 395 48 L 405 88 L 415 50 L 425 86 L 435 48 L 445 88 L 455 42 L 465 94 L 475 36 L 485 100 L 495 30 L 505 106 L 515 26 L 525 110 L 535 28 L 545 68" fill="none" stroke="#43a047" stroke-width="1.8"/>
  <text x="530" y="130" text-anchor="end" font-size="11" fill="currentColor" opacity="0.8">TIME (T)</text>
  <text x="10" y="72" font-size="10" fill="currentColor" opacity="0.8">V</text>
</svg>

### SSB Demodulated Output
<svg viewBox="0 0 600 120" width="100%" xmlns="http://www.w3.org/2000/svg">
  <line x1="20" y1="60" x2="580" y2="60" stroke="currentColor" stroke-width="1" opacity="0.5"/>
  <line x1="25" y1="10" x2="25" y2="110" stroke="currentColor" stroke-width="1" opacity="0.5"/>
  <path d="M 25 60 Q 155 5, 285 60 T 545 60" fill="none" stroke="#8e24aa" stroke-width="2.4"/>
  <text x="545" y="108" text-anchor="end" font-size="11" fill="currentColor" opacity="0.8">TIME (T)</text>
  <text x="10" y="64" font-size="10" fill="currentColor" opacity="0.8">V</text>
</svg>

---

## 8. Result

Single Sideband Suppressed Carrier (**SSB-SC**) modulation using the **phase shift method** and demodulation using the **synchronous detector** were successfully studied and simulated, and the corresponding output waveforms were observed.