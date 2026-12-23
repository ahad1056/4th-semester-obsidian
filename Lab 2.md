---
title: "Experiment 02: DSB-SC Modulator & Detector"
course: "Analog Communication / Signal Lab"
experiment_no: 2
date: 2026-12-23
tags:
  - lab-report
  - signal-lab
  - dsb-sc
  - balanced-modulator
  - matlab
status: prepared
---

# Experiment No-2: DSB-SC Modulator & Detector

> [!info] **AIM**
> To study the working of the **Balanced Modulator and Demodulator**.

---

## 1. Apparatus

1. Balanced modulator trainer kit
2. C.R.O (20 MHz)
3. Connecting cords and probes
4. Function generator (1 MHz)
5. PC with Windows (95/98/XP/NT/2000)
6. MATLAB Software with Communication Toolbox

---

## 2. Theory

A **Balanced Modulator** circuit is used to generate only the two sidebands—**DSB-SC (Double Sideband Suppressed Carrier)**. It is a system of combining the message signal with the carrier wave frequency so that only the sidebands are produced. It consists of two identical AM modulators arranged in a balanced configuration, with the same carrier input applied to both modulators.

When the carrier is eliminated or suppressed, the system becomes **suppressed carrier DSB-SC**. Because reinserting the carrier at the receiver is complicated and costly, the DSB-SC system is typically used in point-to-point communication systems.

### Types of Balanced Modulators
Generation of suppressed carrier amplitude modulated voltage using a balanced modulator may be of the following types:
1. Using transistors or FET
2. Using Diodes

### Mathematical Representation
From the modulation model used in the program:
- **Message (modulating) signal:** $m(t) = V_m \sin(2\pi f_m t)$
- **Carrier signal:** $c(t) = V_c \sin(2\pi f_c t)$
- **DSB-SC modulated signal:**
  $$s(t) = m(t) \cdot c(t)$$
- **Coherent demodulation (product detector + low-pass filter):**
  $$r(t) = s(t) \cdot c(t)$$
  Passing $r(t)$ through a low-pass Butterworth filter recovers the message signal $m_r(t)$.

---

## 3. Block Diagram

### Modulation
```mermaid
flowchart LR
    M["Modulating Signal Generator"] --> BM["Balanced Modulator"]
    C["Carrier Generator"] --> BM
    BM --> OUT["Output"]
```

### Demodulation
```mermaid
flowchart LR
    M["Modulating Signal Generator"] --> BM["Balanced Modulator"]
    C["Carrier Generator"] --> BM
    BM --> DEM["Demodulator"]
    DEM --> OUT["Output"]
```

---

## 4. MATLAB Program

```matlab
% program for dsbsc modulation and demodulation
close all
clear all
clc

t = 0:0.000001:.001;
Vm = 1;
Vc = 1;
fm = 2000;
fc = 50000;

% Modulating signal
m_t = Vm*sin(2*pi*fm*t);
subplot(4,1,1);
plot(t, m_t);
title('Modulating Signal');

% Carrier signal
c_t = Vc*sin(2*pi*fc*t);
subplot(4,1,2);
plot(t, c_t);
title('Carrier Signal');

% DSB-SC Modulated signal
subplot(4,1,3);
s_t = m_t.*c_t;
hold on;
plot(t, s_t);
plot(t, m_t, 'r:');
plot(t, -m_t, 'r:');
title('DSB-SC Modulated Signal');
hold off;

% Demodulation
r = s_t.*c_t;
[b, a] = butter(1, 0.01);
mr = filter(b, a, r);
subplot(4,1,4);
plot(t, mr);
title('Demodulated Signal');
```

---

## 5. Procedure

1. Connect the circuit as per the given circuit diagram.
2. Switch on the power to the trainer kit.
3. Apply a **100 kHz, 0.1 peak** sinusoidal signal to the carrier input and a **5 kHz, 0.1 peak** sinusoidal signal to the modulation input.
4. Measure the output signal frequency and amplitude by connecting the output to the **CRO**.
5. Note down the output signals.

---

## 6. Expected Waveforms (Sine & DSB-SC Waves)

### Carrier Signal & Modulating Wave
<svg viewBox="0 0 700 180" width="100%" xmlns="http://www.w3.org/2000/svg" shape-rendering="geometricPrecision" style="background:transparent;">
  <defs>
    <marker id="arrow-dsb-1" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor" opacity="0.7"/>
    </marker>
  </defs>
  <text x="175" y="20" text-anchor="middle" font-size="13" font-family="sans-serif" fill="currentColor" font-weight="bold">CARRIER SIGNAL (High Frequency)</text>
  <line x1="35" y1="50" x2="315" y2="50" stroke="currentColor" stroke-width="0.5" stroke-dasharray="3,3" opacity="0.2"/>
  <line x1="35" y1="140" x2="315" y2="140" stroke="currentColor" stroke-width="0.5" stroke-dasharray="3,3" opacity="0.2"/>
  <line x1="30" y1="95" x2="322" y2="95" stroke="currentColor" stroke-width="1.2" opacity="0.7" marker-end="url(#arrow-dsb-1)"/>
  <line x1="40" y1="158" x2="40" y2="32" stroke="currentColor" stroke-width="1.2" opacity="0.7" marker-end="url(#arrow-dsb-1)"/>
  <path d="M 40 95 Q 47.5 22, 55 95 T 70 95 T 85 95 T 100 95 T 115 95 T 130 95 T 145 95 T 160 95 T 175 95 T 190 95 T 205 95 T 220 95 T 235 95 T 250 95 T 265 95 T 280 95 T 295 95 T 310 95" fill="none" stroke="#e53935" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
  <text x="315" y="113" text-anchor="end" font-size="11" font-family="sans-serif" fill="currentColor" opacity="0.85">Time (T)</text>
  <text x="10" y="99" font-size="10" font-family="sans-serif" fill="currentColor" opacity="0.85">Vp-p</text>
  <text x="520" y="20" text-anchor="middle" font-size="13" font-family="sans-serif" fill="currentColor" font-weight="bold">MODULATING WAVE (Low Frequency)</text>
  <line x1="375" y1="50" x2="660" y2="50" stroke="currentColor" stroke-width="0.5" stroke-dasharray="3,3" opacity="0.2"/>
  <line x1="375" y1="140" x2="660" y2="140" stroke="currentColor" stroke-width="0.5" stroke-dasharray="3,3" opacity="0.2"/>
  <line x1="370" y1="95" x2="668" y2="95" stroke="currentColor" stroke-width="1.2" opacity="0.7" marker-end="url(#arrow-dsb-1)"/>
  <line x1="380" y1="158" x2="380" y2="32" stroke="currentColor" stroke-width="1.2" opacity="0.7" marker-end="url(#arrow-dsb-1)"/>
  <path d="M 380 95 C 425 8, 465 8, 510 95 C 555 182, 595 182, 640 95" fill="none" stroke="#1e88e5" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
  <text x="660" y="113" text-anchor="end" font-size="11" font-family="sans-serif" fill="currentColor" opacity="0.85">Time (T)</text>
  <text x="350" y="99" font-size="10" font-family="sans-serif" fill="currentColor" opacity="0.85">Vp-p</text>
</svg>

### DSB-SC Output (with Envelope & 180° Phase Reversal)
<svg viewBox="0 0 700 165" width="100%" xmlns="http://www.w3.org/2000/svg" shape-rendering="geometricPrecision" style="background:transparent;">
  <defs>
    <marker id="arrow-dsb-2" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor" opacity="0.7"/>
    </marker>
  </defs>
  <line x1="40" y1="24" x2="640" y2="24" stroke="currentColor" stroke-width="0.5" stroke-dasharray="3,3" opacity="0.18"/>
  <line x1="40" y1="140" x2="640" y2="140" stroke="currentColor" stroke-width="0.5" stroke-dasharray="3,3" opacity="0.18"/>
  <line x1="340" y1="18" x2="340" y2="146" stroke="currentColor" stroke-width="0.7" stroke-dasharray="3,3" opacity="0.35"/>
  <line x1="30" y1="82" x2="665" y2="82" stroke="currentColor" stroke-width="1.1" opacity="0.65" marker-end="url(#arrow-dsb-2)"/>
  <line x1="40" y1="152" x2="40" y2="12" stroke="currentColor" stroke-width="1.1" opacity="0.65" marker-end="url(#arrow-dsb-2)"/>
  <path d="M 40 82 C 140 5, 240 5, 340 82 C 440 159, 540 159, 640 82" fill="none" stroke="#e53935" stroke-width="1.1" stroke-dasharray="4,4" opacity="0.5"/>
  <path d="M 40 82 C 140 159, 240 159, 340 82 C 440 5, 540 5, 640 82" fill="none" stroke="#e53935" stroke-width="1.1" stroke-dasharray="4,4" opacity="0.5"/>
  <path d="M 40 82 Q 47.5 73, 55 82 Q 62.5 109, 70 82 Q 77.5 38, 85 82 Q 92.5 143, 100 82 Q 107.5 7, 115 82 Q 122.5 170, 130 82 Q 137.5 -17, 145 82 Q 152.5 189, 160 82 Q 167.5 -31, 175 82 Q 182.5 198, 190 82 Q 197.5 -34, 205 82 Q 212.5 195, 220 82 Q 227.5 -25, 235 82 Q 242.5 181, 250 82 Q 257.5 -6, 265 82 Q 272.5 157, 280 82 Q 287.5 21, 295 82 Q 302.5 126, 310 82 Q 317.5 55, 325 82 Q 332.5 91, 340 82 Q 347.5 91, 355 82 Q 362.5 55, 370 82 Q 377.5 126, 385 82 Q 392.5 21, 400 82 Q 407.5 157, 415 82 Q 422.5 -6, 430 82 Q 437.5 181, 445 82 Q 452.5 -25, 460 82 Q 467.5 195, 475 82 Q 482.5 -34, 490 82 Q 497.5 198, 505 82 Q 512.5 -31, 520 82 Q 527.5 189, 535 82 Q 542.5 -17, 550 82 Q 557.5 170, 565 82 Q 572.5 7, 580 82 Q 587.5 143, 595 82 Q 602.5 38, 610 82 Q 617.5 109, 625 82 Q 632.5 73, 640 82" fill="none" stroke="#e53935" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>
  <text x="340" y="16" text-anchor="middle" font-size="10.5" font-family="sans-serif" font-weight="bold" fill="currentColor">180° Phase Reversal</text>
  <text x="640" y="154" text-anchor="end" font-size="11" font-family="sans-serif" fill="currentColor" opacity="0.85">TIME (T)</text>
  <text x="15" y="86" font-size="10" font-family="sans-serif" fill="currentColor" opacity="0.85">V</text>
</svg>

### Demodulated Signal (Recovered Message)
<svg viewBox="0 0 700 145" width="100%" xmlns="http://www.w3.org/2000/svg" shape-rendering="geometricPrecision" style="background:transparent;">
  <defs>
    <marker id="arrow-dsb-3" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor" opacity="0.7"/>
    </marker>
  </defs>
  <line x1="40" y1="22" x2="640" y2="22" stroke="currentColor" stroke-width="0.5" stroke-dasharray="3,3" opacity="0.18"/>
  <line x1="40" y1="124" x2="640" y2="124" stroke="currentColor" stroke-width="0.5" stroke-dasharray="3,3" opacity="0.18"/>
  <line x1="30" y1="73" x2="665" y2="73" stroke="currentColor" stroke-width="1.1" opacity="0.65" marker-end="url(#arrow-dsb-3)"/>
  <line x1="40" y1="134" x2="40" y2="12" stroke="currentColor" stroke-width="1.1" opacity="0.65" marker-end="url(#arrow-dsb-3)"/>
  <path d="M 40 73 C 140 5, 240 5, 340 73 C 440 141, 540 141, 640 73" fill="none" stroke="#8e24aa" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <text x="640" y="92" text-anchor="end" font-size="11" font-family="sans-serif" fill="currentColor" opacity="0.85">Time (T)</text>
  <text x="15" y="77" font-size="10" font-family="sans-serif" fill="currentColor" opacity="0.85">V</text>
</svg>


## 7. Observation Table

| Signal | Frequency (kHz) | Amplitude ($V_{p-p}$ or Peak) |
| :--- | :---: | :---: |
| Modulating Signal ($m(t)$) | | |
| Carrier Signal ($c(t)$) | | |
| DSB-SC Output ($s(t)$) | | |
| Demodulated Output ($m_r(t)$) | | |

---

## 8. Result

The working of the **Balanced Modulator (DSB-SC)** and **Demodulator** was successfully studied using both the hardware trainer kit and MATLAB simulation, and the corresponding output waveforms were observed and recorded.