---
title: "Experiment 04: Frequency Modulation and Demodulation"
course: "Analog Communication / Signal Lab"
experiment_no: 4
date: 2026-12-23
tags:
  - lab-report
  - signal-lab
  - frequency-modulation
  - fm
  - matlab
status: prepared
---

# Experiment No-4: Frequency Modulation and Demodulation

> [!info] **AIM**
> To study the process of **frequency modulation and demodulation** and calculate the **depth of modulation** by varying the modulating voltage.

---

## 1. Apparatus

1. FM modulation and demodulation kit
2. Dual trace CRO
3. CRO probes
4. Patch cords
5. PC with Windows (95/98/XP/NT/2000)
6. MATLAB Software with Communication Toolbox

---

## 2. Theory

**Frequency Modulation (FM)** is a modulation system in which the modulator output has a **constant amplitude**, while the signal information is superimposed on the carrier through **variations of the carrier frequency**.

Frequency modulation is a **non-linear modulation process**. Each spectral component of the baseband signal gives rise to spectral components in the modulated signal separated from the carrier by multiples of the baseband frequency. The spectral components in the modulated waveform depend on the amplitude of the modulating signal.

### Modulation Index for FM
$$M_f = \frac{\text{Maximum Frequency Deviation}}{\text{Modulating Frequency}} = \frac{\Delta f}{f_m}$$

### Mathematical Representation
From the MATLAB simulation model:
- **Modulating (Message) signal:** $m(t) = A_m \cos(\omega_m t)$
- **Carrier signal:** $c(t) = A_c \cos(\omega_c t)$
- **Frequency Modulated (FM) signal:**
  $$s(t) = A_c \cos\!\left(\omega_c t + \beta \sin(\omega_m t)\right)$$
  Where $\beta$ (or $M_f$) is the modulation index.

---

## 3. Block Diagram

### Modulation
```mermaid
flowchart LR
    M["Modulating Signal Generator"] --> FM["FM Modulator"]
    FM --> OUT["FM Output"]
```

### Demodulation
```mermaid
flowchart LR
    M["Modulating Signal Generator"] --> FM["FM Modulator"]
    FM --> DEM["FM Demodulator"]
    DEM --> OUT["Modulating Signal"]
```

---

## 4. MATLAB Program

```matlab
% program for fm modulation and demodulation
close all
clear all
clc

% fm=35Hz, fc=500Hz, Am=1V, Ac=1V, B=10
fs = 10000;
Ac = 1;
Am = 1;
fm = 35;
fc = 500;
B = 10;
t = (0:0.1*fs)/fs;

wc = 2*pi*fc;
wm = 2*pi*fm;

% Modulating or Message signal
m_t = Am*cos(wm*t);
subplot(4,1,1);
plot(t, m_t);
title('Modulating or Message signal (fm=35Hz)');

% Carrier signal
c_t = Ac*cos(wc*t);
subplot(4,1,2);
plot(t, c_t);
title('Carrier signal (fc=500Hz)');

% Modulated (FM) signal
s_t = Ac*cos((wc*t) + B*sin(wm*t));
subplot(4,1,3);
plot(t, s_t);
title('Modulated signal');

% Demodulated signal
d = demod(s_t, fc, fs, 'fm');
subplot(4,1,4);
plot(t, d);
title('Demodulated signal');
```

---

## 5. Procedure

1. Switch on the experimental board.
2. Observe the FM modulator output without any modulator input, which is the **carrier signal**, and note down its frequency and amplitude.
3. Connect the modulating signal to the FM modulator input and observe the modulating signal and FM output on two channels of the **CRO** simultaneously.
4. Adjust the amplitude of the modulating signal until we get a less distorted FM output.
5. Apply the FM output to the FM demodulator and adjust the potentiometer in demodulation until we get the demodulated output.

---

## 6. Observations

### Modulation

| $V_m$ | $F_1$ | $F_2$ | Frequency Deviation $F_d = (F_1 - F_2)$ | Modulation Index $\frac{F_1 - F_2}{F_m}$ | Bandwidth $= 2(F_d + F_m)$ |
| :---: | :---: | :---: | :-------------------------------------: | :--------------------------------------: | :------------------------: |
|       |       |       |                                         |                                          |                            |

### Demodulation

| Modulating Signal Frequency | Demodulating Signal Frequency |
| :-------------------------: | :---------------------------: |
|                             |                               |

---

## 7. Expected Waveforms (Smooth Vector Plots)

### Carrier Signal
<svg viewBox="0 0 600 120" width="100%" xmlns="http://www.w3.org/2000/svg" style="background:transparent;">
  <line x1="20" y1="60" x2="585" y2="60" stroke="#e53935" stroke-width="1" opacity="0.65"/>
  <path d="M 20 18
    C 25 18, 29 102, 34 102 C 39 102, 43 18, 48 18
    C 53 18, 57 102, 62 102 C 67 102, 71 18, 76 18
    C 81 18, 85 102, 90 102 C 95 102, 99 18, 104 18
    C 109 18, 113 102, 118 102 C 123 102, 127 18, 132 18
    C 137 18, 141 102, 146 102 C 151 102, 155 18, 160 18
    C 165 18, 169 102, 174 102 C 179 102, 183 18, 188 18
    C 193 18, 197 102, 202 102 C 207 102, 211 18, 216 18
    C 221 18, 225 102, 230 102 C 235 102, 239 18, 244 18
    C 249 18, 253 102, 258 102 C 263 102, 267 18, 272 18
    C 277 18, 281 102, 286 102 C 291 102, 295 18, 300 18
    C 305 18, 309 102, 314 102 C 319 102, 323 18, 328 18
    C 333 18, 337 102, 342 102 C 347 102, 351 18, 356 18
    C 361 18, 365 102, 370 102 C 375 102, 379 18, 384 18
    C 389 18, 393 102, 398 102 C 403 102, 407 18, 412 18
    C 417 18, 421 102, 426 102 C 431 102, 435 18, 440 18
    C 445 18, 449 102, 454 102 C 459 102, 463 18, 468 18
    C 473 18, 477 102, 482 102 C 487 102, 491 18, 496 18
    C 501 18, 505 102, 510 102 C 515 102, 519 18, 524 18
    C 529 18, 533 102, 538 102 C 543 102, 547 18, 552 18
    C 557 18, 561 102, 566 102 C 571 102, 575 18, 580 18"
    fill="none" stroke="#1e88e5" stroke-width="1.8" stroke-linecap="round"/>
</svg>

### Modulating Wave
<svg viewBox="0 0 600 120" width="100%" xmlns="http://www.w3.org/2000/svg" style="background:transparent;">
  <line x1="20" y1="60" x2="585" y2="60" stroke="#e53935" stroke-width="1" opacity="0.65"/>
  <path d="M 20 102
    C 71 102, 109 18, 160 18
    C 211 18, 249 102, 300 102
    C 351 102, 389 18, 440 18
    C 491 18, 529 102, 580 102"
    fill="none" stroke="#2e7d32" stroke-width="2.2" stroke-linecap="round"/>
</svg>

### Modulated Wave (FM — Constant Amplitude, Varying Frequency)
<svg viewBox="0 0 600 120" width="100%" xmlns="http://www.w3.org/2000/svg" style="background:transparent;">
  <line x1="20" y1="60" x2="585" y2="60" stroke="#e53935" stroke-width="1" opacity="0.65"/>
  <path d="M 20 102
    C 30 102, 38 18, 48 18
    C 58 18, 66 102, 76 102
    C 84 102, 90 18, 98 18
    C 104 18, 109 102, 115 102
    C 120 102, 123 18, 128 18
    C 132 18, 134 102, 138 102
    C 141 102, 143 18, 146 18
    C 149 18, 151 102, 154 102
    C 157 102, 159 18, 162 18
    C 165 18, 167 102, 170 102
    C 173 102, 175 18, 178 18
    C 181 18, 183 102, 186 102
    C 190 102, 192 18, 196 18
    C 201 18, 204 102, 209 102
    C 215 102, 220 18, 226 18
    C 234 18, 240 102, 248 102
    C 258 102, 266 18, 276 18
    C 286 18, 294 102, 304 102
    C 314 102, 322 18, 332 18
    C 340 18, 346 102, 354 102
    C 360 102, 365 18, 371 18
    C 376 18, 379 102, 384 102
    C 388 102, 390 18, 394 18
    C 397 18, 399 102, 402 102
    C 405 102, 407 18, 410 18
    C 413 18, 415 102, 418 102
    C 421 102, 423 18, 426 18
    C 429 18, 431 102, 434 102
    C 437 102, 439 18, 442 18
    C 446 18, 448 102, 452 102
    C 457 102, 460 18, 465 18
    C 471 18, 476 102, 482 102
    C 490 102, 496 18, 504 18
    C 514 18, 522 102, 532 102
    C 542 102, 550 18, 560 18
    C 568 18, 574 102, 580 102"
    fill="none" stroke="#1565c0" stroke-width="1.8" stroke-linecap="round"/>
</svg>

### Demodulated Signal (Recovered Modulating Wave)
<svg viewBox="0 0 600 130" width="100%" xmlns="http://www.w3.org/2000/svg" style="background:transparent;">
  <line x1="25" y1="65" x2="575" y2="65" stroke="currentColor" stroke-width="1" opacity="0.55"/>
  <line x1="30" y1="15" x2="30" y2="115" stroke="currentColor" stroke-width="1" opacity="0.55"/>
  <path d="M 30 65
    C 75 65, 110 15, 165 15
    C 220 15, 255 115, 310 115
    C 365 115, 400 15, 455 15
    C 510 15, 535 65, 565 65"
    fill="none" stroke="#e53935" stroke-width="2.2" stroke-linecap="round"/>
  <text x="565" y="82" text-anchor="end" font-size="11" fill="currentColor" opacity="0.8">TIME (T)</text>
  <text x="10" y="69" font-size="10" fill="currentColor" opacity="0.8">Vp-p</text>
</svg>

---

## 8. Result

Frequency Modulation (**FM**) and Demodulation were successfully studied using both the hardware trainer kit and MATLAB simulation, and the modulation index and bandwidth were determined from the observed waveforms.

---

## 9. Questions

1. Define FM & PM.
2. What are the advantages of Angle modulation over amplitude modulation?
3. What is the relationship between PM and FM?
4. With a neat block diagram explain how PM is generated using FM.