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
<svg viewBox="0 0 700 180" width="100%" xmlns="http://www.w3.org/2000/svg" shape-rendering="geometricPrecision" style="background:transparent;">
  <defs>
    <marker id="arrow-ssb-1" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor" opacity="0.7"/>
    </marker>
  </defs>
  <text x="175" y="20" text-anchor="middle" font-size="12" font-family="sans-serif" fill="currentColor" font-weight="bold">RF/CARRIER FREQUENCY (0° PHASE)</text>
  <line x1="35" y1="58" x2="315" y2="58" stroke="currentColor" stroke-width="0.5" stroke-dasharray="3,3" opacity="0.2"/>
  <line x1="35" y1="132" x2="315" y2="132" stroke="currentColor" stroke-width="0.5" stroke-dasharray="3,3" opacity="0.2"/>
  <line x1="30" y1="95" x2="322" y2="95" stroke="currentColor" stroke-width="1.2" opacity="0.7" marker-end="url(#arrow-ssb-1)"/>
  <line x1="40" y1="154" x2="40" y2="34" stroke="currentColor" stroke-width="1.2" opacity="0.7" marker-end="url(#arrow-ssb-1)"/>
  <path d="M 40 95 Q 47.5 22, 55 95 T 70 95 T 85 95 T 100 95 T 115 95 T 130 95 T 145 95 T 160 95 T 175 95 T 190 95 T 205 95 T 220 95 T 235 95 T 250 95 T 265 95 T 280 95 T 295 95 T 310 95" fill="none" stroke="#e53935" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>
  <text x="315" y="168" text-anchor="end" font-size="10.5" font-family="sans-serif" fill="currentColor" opacity="0.85">TIME (T)</text>
  <text x="18" y="99" font-size="10" font-family="sans-serif" fill="currentColor" opacity="0.85">V</text>
  <text x="515" y="20" text-anchor="middle" font-size="12" font-family="sans-serif" fill="currentColor" font-weight="bold">RF/CARRIER FREQUENCY (90° PHASE)</text>
  <line x1="375" y1="58" x2="655" y2="58" stroke="currentColor" stroke-width="0.5" stroke-dasharray="3,3" opacity="0.2"/>
  <line x1="375" y1="132" x2="655" y2="132" stroke="currentColor" stroke-width="0.5" stroke-dasharray="3,3" opacity="0.2"/>
  <line x1="370" y1="95" x2="662" y2="95" stroke="currentColor" stroke-width="1.2" opacity="0.7" marker-end="url(#arrow-ssb-1)"/>
  <line x1="380" y1="154" x2="380" y2="34" stroke="currentColor" stroke-width="1.2" opacity="0.7" marker-end="url(#arrow-ssb-1)"/>
  <path d="M 380 58 C 385 58, 390 132, 395 132 S 405 58, 410 58 S 420 132, 425 132 S 435 58, 440 58 S 450 132, 455 132 S 465 58, 470 58 S 480 132, 485 132 S 495 58, 500 58 S 510 132, 515 132 S 525 58, 530 58 S 540 132, 545 132 S 555 58, 560 58 S 570 132, 575 132 S 585 58, 590 58 S 600 132, 605 132 S 615 58, 620 58 S 630 132, 635 132 S 645 58, 650 58" fill="none" stroke="#e53935" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>
  <text x="655" y="168" text-anchor="end" font-size="10.5" font-family="sans-serif" fill="currentColor" opacity="0.85">TIME (T)</text>
  <text x="358" y="99" font-size="10" font-family="sans-serif" fill="currentColor" opacity="0.85">V</text>
</svg>

### AF / Modulating Frequency ($0^\circ$ Phase & $90^\circ$ Phase)
<svg viewBox="0 0 700 180" width="100%" xmlns="http://www.w3.org/2000/svg" shape-rendering="geometricPrecision" style="background:transparent;">
  <defs>
    <marker id="arrow-ssb-2" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor" opacity="0.7"/>
    </marker>
  </defs>
  <text x="175" y="20" text-anchor="middle" font-size="12" font-family="sans-serif" fill="currentColor" font-weight="bold">AF/MODULATING FREQUENCY (0° PHASE)</text>
  <line x1="35" y1="58" x2="315" y2="58" stroke="currentColor" stroke-width="0.5" stroke-dasharray="3,3" opacity="0.2"/>
  <line x1="35" y1="132" x2="315" y2="132" stroke="currentColor" stroke-width="0.5" stroke-dasharray="3,3" opacity="0.2"/>
  <line x1="30" y1="95" x2="322" y2="95" stroke="currentColor" stroke-width="1.2" opacity="0.7" marker-end="url(#arrow-ssb-2)"/>
  <line x1="40" y1="154" x2="40" y2="34" stroke="currentColor" stroke-width="1.2" opacity="0.7" marker-end="url(#arrow-ssb-2)"/>
  <path d="M 40 95 C 62 46, 85 46, 107.5 95 C 130 144, 152.5 144, 175 95 C 197.5 46, 220 46, 242.5 95 C 265 144, 287.5 144, 310 95" fill="none" stroke="#1e88e5" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/>
  <text x="315" y="168" text-anchor="end" font-size="10.5" font-family="sans-serif" fill="currentColor" opacity="0.85">TIME (T)</text>
  <text x="18" y="99" font-size="10" font-family="sans-serif" fill="currentColor" opacity="0.85">V</text>
  <text x="515" y="20" text-anchor="middle" font-size="12" font-family="sans-serif" fill="currentColor" font-weight="bold">AF/MODULATING FREQUENCY (90° PHASE)</text>
  <line x1="375" y1="58" x2="655" y2="58" stroke="currentColor" stroke-width="0.5" stroke-dasharray="3,3" opacity="0.2"/>
  <line x1="375" y1="132" x2="655" y2="132" stroke="currentColor" stroke-width="0.5" stroke-dasharray="3,3" opacity="0.2"/>
  <line x1="370" y1="95" x2="662" y2="95" stroke="currentColor" stroke-width="1.2" opacity="0.7" marker-end="url(#arrow-ssb-2)"/>
  <line x1="380" y1="154" x2="380" y2="34" stroke="currentColor" stroke-width="1.2" opacity="0.7" marker-end="url(#arrow-ssb-2)"/>
  <path d="M 380 58 C 404 58, 423.5 132, 447.5 132 S 491 58, 515 58 S 558.5 132, 582.5 132 S 626 58, 650 58" fill="none" stroke="#1e88e5" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/>
  <text x="655" y="168" text-anchor="end" font-size="10.5" font-family="sans-serif" fill="currentColor" opacity="0.85">TIME (T)</text>
  <text x="358" y="99" font-size="10" font-family="sans-serif" fill="currentColor" opacity="0.85">V</text>
</svg>

### DSB-SC Output (A & B)
<svg viewBox="0 0 700 165" width="100%" xmlns="http://www.w3.org/2000/svg" shape-rendering="geometricPrecision" style="background:transparent;">
  <defs>
    <marker id="arrow-ssb-3" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor" opacity="0.7"/>
    </marker>
  </defs>
  <line x1="40" y1="24" x2="640" y2="24" stroke="currentColor" stroke-width="0.5" stroke-dasharray="3,3" opacity="0.18"/>
  <line x1="40" y1="140" x2="640" y2="140" stroke="currentColor" stroke-width="0.5" stroke-dasharray="3,3" opacity="0.18"/>
  <line x1="340" y1="18" x2="340" y2="146" stroke="currentColor" stroke-width="0.7" stroke-dasharray="3,3" opacity="0.35"/>
  <line x1="30" y1="82" x2="665" y2="82" stroke="currentColor" stroke-width="1.1" opacity="0.65" marker-end="url(#arrow-ssb-3)"/>
  <line x1="40" y1="152" x2="40" y2="12" stroke="currentColor" stroke-width="1.1" opacity="0.65" marker-end="url(#arrow-ssb-3)"/>
  <path d="M 40 82 C 140 5, 240 5, 340 82 C 440 159, 540 159, 640 82" fill="none" stroke="#e53935" stroke-width="1.1" stroke-dasharray="4,4" opacity="0.45"/>
  <path d="M 40 82 C 140 159, 240 159, 340 82 C 440 5, 540 5, 640 82" fill="none" stroke="#e53935" stroke-width="1.1" stroke-dasharray="4,4" opacity="0.45"/>
  <path d="M 40 82 Q 47.5 73, 55 82 Q 62.5 109, 70 82 Q 77.5 38, 85 82 Q 92.5 143, 100 82 Q 107.5 7, 115 82 Q 122.5 170, 130 82 Q 137.5 -17, 145 82 Q 152.5 189, 160 82 Q 167.5 -31, 175 82 Q 182.5 198, 190 82 Q 197.5 -34, 205 82 Q 212.5 195, 220 82 Q 227.5 -25, 235 82 Q 242.5 181, 250 82 Q 257.5 -6, 265 82 Q 272.5 157, 280 82 Q 287.5 21, 295 82 Q 302.5 126, 310 82 Q 317.5 55, 325 82 Q 332.5 91, 340 82 Q 347.5 91, 355 82 Q 362.5 55, 370 82 Q 377.5 126, 385 82 Q 392.5 21, 400 82 Q 407.5 157, 415 82 Q 422.5 -6, 430 82 Q 437.5 181, 445 82 Q 452.5 -25, 460 82 Q 467.5 195, 475 82 Q 482.5 -34, 490 82 Q 497.5 198, 505 82 Q 512.5 -31, 520 82 Q 527.5 189, 535 82 Q 542.5 -17, 550 82 Q 557.5 170, 565 82 Q 572.5 7, 580 82 Q 587.5 143, 595 82 Q 602.5 38, 610 82 Q 617.5 109, 625 82 Q 632.5 73, 640 82" fill="none" stroke="#e53935" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>
  <text x="340" y="16" text-anchor="middle" font-size="10.5" font-family="sans-serif" font-weight="bold" fill="currentColor">180° Phase Reversal</text>
  <text x="640" y="156" text-anchor="end" font-size="11" font-family="sans-serif" fill="currentColor" opacity="0.85">TIME (T)</text>
  <text x="15" y="86" font-size="10" font-family="sans-serif" fill="currentColor" opacity="0.85">V</text>
</svg>

### Single Sideband (SSB-SC) Output
<svg viewBox="0 0 700 165" width="100%" xmlns="http://www.w3.org/2000/svg" shape-rendering="geometricPrecision" style="background:transparent;">
  <defs>
    <marker id="arrow-ssb-4" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor" opacity="0.7"/>
    </marker>
  </defs>
  <line x1="40" y1="26" x2="640" y2="26" stroke="currentColor" stroke-width="0.5" stroke-dasharray="3,3" opacity="0.18"/>
  <line x1="40" y1="138" x2="640" y2="138" stroke="currentColor" stroke-width="0.5" stroke-dasharray="3,3" opacity="0.18"/>
  <line x1="30" y1="82" x2="665" y2="82" stroke="currentColor" stroke-width="1.1" opacity="0.65" marker-end="url(#arrow-ssb-4)"/>
  <line x1="40" y1="152" x2="40" y2="12" stroke="currentColor" stroke-width="1.1" opacity="0.65" marker-end="url(#arrow-ssb-4)"/>
  <path d="M 40 82 Q 46 6, 52 82 Q 58 164, 64 82 Q 70 -2, 76 82 Q 82 168, 88 82 Q 94 2, 100 82 Q 106 162, 112 82 Q 118 10, 124 82 Q 130 152, 136 82 Q 142 22, 148 82 Q 154 140, 160 82 Q 166 34, 172 82 Q 178 128, 184 82 Q 190 42, 196 82 Q 202 122, 208 82 Q 214 40, 220 82 Q 226 128, 232 82 Q 238 30, 244 82 Q 250 138, 256 82 Q 262 18, 268 82 Q 274 150, 280 82 Q 286 6, 292 82 Q 298 160, 304 82 Q 310 0, 316 82 Q 322 166, 328 82 Q 334 -2, 340 82 Q 346 164, 352 82 Q 358 4, 364 82 Q 370 156, 376 82 Q 382 14, 388 82 Q 394 146, 400 82 Q 406 26, 412 82 Q 418 134, 424 82 Q 430 38, 436 82 Q 442 124, 448 82 Q 454 42, 460 82 Q 466 124, 472 82 Q 478 36, 484 82 Q 490 132, 496 82 Q 502 24, 508 82 Q 514 144, 520 82 Q 526 12, 532 82 Q 538 156, 544 82 Q 550 2, 556 82 Q 562 164, 568 82 Q 574 -2, 580 82 Q 586 166, 592 82 Q 598 4, 604 82 Q 610 158, 616 82 Q 622 14, 628 82 Q 634 146, 640 82" fill="none" stroke="#43a047" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
  <text x="640" y="156" text-anchor="end" font-size="11" font-family="sans-serif" fill="currentColor" opacity="0.85">TIME (T)</text>
  <text x="15" y="86" font-size="10" font-family="sans-serif" fill="currentColor" opacity="0.85">V</text>
</svg>

### SSB Demodulated Output
<svg viewBox="0 0 700 145" width="100%" xmlns="http://www.w3.org/2000/svg" shape-rendering="geometricPrecision" style="background:transparent;">
  <defs>
    <marker id="arrow-ssb-5" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor" opacity="0.7"/>
    </marker>
  </defs>
  <line x1="40" y1="22" x2="640" y2="22" stroke="currentColor" stroke-width="0.5" stroke-dasharray="3,3" opacity="0.18"/>
  <line x1="40" y1="124" x2="640" y2="124" stroke="currentColor" stroke-width="0.5" stroke-dasharray="3,3" opacity="0.18"/>
  <line x1="30" y1="73" x2="665" y2="73" stroke="currentColor" stroke-width="1.1" opacity="0.65" marker-end="url(#arrow-ssb-5)"/>
  <line x1="40" y1="134" x2="40" y2="12" stroke="currentColor" stroke-width="1.1" opacity="0.65" marker-end="url(#arrow-ssb-5)"/>
  <path d="M 40 73 C 140 5, 240 5, 340 73 C 440 141, 540 141, 640 73" fill="none" stroke="#8e24aa" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <text x="640" y="132" text-anchor="end" font-size="11" font-family="sans-serif" fill="currentColor" opacity="0.85">TIME (T)</text>
  <text x="15" y="77" font-size="10" font-family="sans-serif" fill="currentColor" opacity="0.85">V</text>
</svg>

## 8. Result

Single Sideband Suppressed Carrier (**SSB-SC**) modulation using the **phase shift method** and demodulation using the **synchronous detector** were successfully studied and simulated, and the corresponding output waveforms were observed.