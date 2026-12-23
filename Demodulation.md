---
title: "Demodulation: Fundamentals, Theory & MATLAB Implementation"
course: "Analog Communication / Signal Lab"
date: 2026-12-23
tags:
  - signal-lab
  - demodulation
  - matlab
  - communication-theory
  - study-note
status: complete
---

# Demodulation: Fundamentals, Theory & MATLAB Guide

> [!info] **Core Definition**
> **Demodulation** (also called **Detection**) is the process of recovering the original **low-frequency message (baseband) signal** $m(t)$ from a **high-frequency modulated carrier signal** $s(t)$ at the receiver end.

---

## 1. Why Do We Need Demodulation?

At the transmitter, the message signal $m(t)$ is shifted to a high carrier frequency $f_c$ so it can travel long distances efficiently (using smaller antennas and avoiding interference). At the receiver, we **cannot** hear or directly use that high-frequency wave. Demodulation reverses this process by shifting the signal back down to its original baseband frequency.

```mermaid
flowchart LR
    TX["Modulated Signal<br/>(High Frequency)"] --> DEM["Demodulator<br/>(Detector)"]
    DEM --> RX["Recovered Message<br/>(Low Frequency)"]
```

---

## 2. Two Main Types of Demodulation

| Feature | Non-Coherent (Envelope Detector) | Coherent (Synchronous Detector) |
| :--- | :--- | :--- |
| **Local Carrier Needed?** | No | Yes (same frequency $f_c$ & phase as transmitter) |
| **Circuit Complexity** | Simple & cheap (Diode + RC filter) | Complex & costly (Multiplier + Oscillator + LPF) |
| **Works For** | Standard AM ($M_a \le 1$) | AM, DSB-SC, and SSB-SC |
| **Used in Our MATLAB Lab?** | No (used in hardware AM kit) | Yes (`s.*c` + `butter` + `filter`) |

---

## 3. Coherent (Synchronous) Demodulation — Academic Derivation

This is the exact principle behind the MATLAB code in Experiments 1, 2, and 3.

```mermaid
flowchart LR
    S["Modulated Signal s(t)"] --> X(("×"))
    C["Local Carrier c(t)"] --> X
    X -->|"r(t) = s(t) · c(t)"| LPF["Low-Pass Filter<br/>(butter + filter)"]
    LPF --> OUT["Recovered Message m_r(t)"]
```

### Step 1: Multiply by the Local Carrier (Product Detector)
Let the message signal be $m(t) = A_m \cos(\omega_m t)$ and the carrier be $c(t) = A_c \cos(\omega_c t)$.

#### Case A: Standard AM
$$s(t) = A_c \big[1 + k_a m(t)\big] \cos(\omega_c t)$$
Multiplying by $c(t) = A_c \cos(\omega_c t)$:
$$r(t) = s(t) \cdot c(t) = A_c^2 \big[1 + k_a m(t)\big] \cos^2(\omega_c t)$$

Using the trigonometric identity:
$$\cos^2(\omega_c t) = \frac{1 + \cos(2\omega_c t)}{2}$$

We get:
$$r(t) = \underbrace{\frac{A_c^2}{2}}_{\text{DC Offset}} + \underbrace{\frac{A_c^2 k_a}{2} m(t)}_{\text{Desired Message (Low Freq)}} + \underbrace{\frac{A_c^2}{2}\big[1 + k_a m(t)\big]\cos(2\omega_c t)}_{\text{Unwanted High Freq } (2f_c)}$$

#### Case B: DSB-SC
$$s(t) = m(t) \cdot c(t)$$
Multiplying by $c(t)$ again:
$$r(t) = m(t) \cdot A_c^2 \cos^2(\omega_c t) = \underbrace{\frac{A_c^2}{2} m(t)}_{\text{Desired Message}} + \underbrace{\frac{A_c^2}{2} m(t)\cos(2\omega_c t)}_{\text{Unwanted High Freq } (2f_c)}$$

#### Case C: SSB-SC (USB)
$$s_{usb}(t) = \frac{1}{2} m(t)\cos(\omega_c t) - \frac{1}{2} \hat{m}(t)\sin(\omega_c t)$$
Multiplying by $\cos(\omega_c t)$ shifts the spectrum back to baseband plus a double-frequency term around $2f_c$.

### Step 2: Low-Pass Filtering (LPF)
A **Low-Pass Filter** allows frequencies **below** a cutoff frequency $f_{cutoff}$ to pass and blocks frequencies **above** it.
- The **message signal** ($f_m$) has a low frequency → **PASSES**.
- The **double-carrier term** ($2f_c$) has a very high frequency → **BLOCKED**.

Result after LPF:
$$m_r(t) \propto m(t)$$

> [!note] **What about Over-Modulation ($k_a A_m > 1$)?**
> In an **envelope detector**, over-modulation causes severe distortion (clipping). In a **synchronous detector**, multiplying by the exact carrier preserves the polarity, so the message can still be recovered accurately (though phase reversal appears in the modulated wave).

---

## 4. Deep Dive: MATLAB Demodulation Syntax

Here is the core snippet used in our lab reports:

```matlab
r1 = s1.*c;
[b, a] = butter(1, 0.01);
mr1 = filter(b, a, r1);
subplot(4,3,10);
plot(t, mr1);
title('Demodulated signal for (ka.Am=0.5)');
```

### Line-by-Line Breakdown

#### 1. `r1 = s1.*c;` — Element-wise Multiplication
- **`s1`** and **`c`** are vectors (arrays of signal samples over time `t`).
- **`.` (dot) before `*`** tells MATLAB to multiply **element by element** (index 1 with index 1, index 2 with index 2, etc.).
- Writing `s1*c` without the dot causes a **matrix multiplication error**.
- **Purpose:** Acts as the **Product Detector** (Mixer) to shift the message signal back to low frequency.

#### 2. `[b, a] = butter(1, 0.01);` — Designing the Butterworth Low-Pass Filter
- **`butter(n, Wn)`** creates a digital **Butterworth Low-Pass Filter** (flat frequency response in the passband).
- **First argument `1` (`n`)** = **Filter Order**.
  - Higher order → sharper cutoff (removes $2f_c$ more cleanly).
  - Order `1` behaves like a simple first-order **RC low-pass filter**.
- **Second argument `0.01` (`Wn`)** = **Normalized Cutoff Frequency** (must be between `0` and `1`).
  - In MATLAB, `Wn = 1` corresponds to the **Nyquist frequency** ($f_s / 2$).
  - Formula to convert actual cutoff frequency $f_{cutoff}$ (in Hz) to `Wn`:
    $$W_n = \frac{f_{cutoff}}{f_s / 2}$$
  - *Example from Exp 1:* With $f_s = 8000\text{ Hz}$, Nyquist is $4000\text{ Hz}$. So `Wn = 0.01` means:
    $$f_{cutoff} = 0.01 \times 4000 = 40\text{ Hz}$$
    Since $f_m = 20\text{ Hz} < 40\text{ Hz}$ (passes!) and $2f_c = 1000\text{ Hz} \gg 40\text{ Hz}$ (blocked!), it separates the message cleanly.
- **Outputs `b` and `a`**: These are the filter's **transfer function coefficients**:
  $$H(z) = \frac{b_0 + b_1 z^{-1} + \dots + b_n z^{-n}}{a_0 + a_1 z^{-1} + \dots + a_n z^{-n}}$$
  - `b` = numerator (feedforward) coefficients
  - `a` = denominator (feedback) coefficients

#### 3. `mr1 = filter(b, a, r1);` — Applying the Filter
- Passes the mixed signal `r1` through the digital filter defined by `b` and `a`.
- Internally, it computes a difference equation sample-by-sample, smoothing out all rapid high-frequency oscillations ($2f_c$).
- The output `mr1` is the recovered low-frequency message signal.

#### 4. `subplot(4,3,10);` & `plot(t, mr1);` — Visualizing
- **`subplot(rows, cols, position)`**: Divides the figure window into a 4×3 grid (12 plots) and selects the **10th slot**.
- **`plot(t, mr1)`**: Draws amplitude `mr1` on the Y-axis against time `t` on the X-axis.

---

## 5. Summary of Demodulation Across Our Lab Experiments

| Experiment | Modulation Type | Demodulation Method in MATLAB | Key MATLAB Line |
| :---: | :--- | :--- | :--- |
| **Exp 01** | AM | Coherent (Product + Butterworth LPF) | `r1 = s1.*c; [b,a]=butter(1,0.01); mr1=filter(b,a,r1);` |
| **Exp 02** | DSB-SC | Coherent (Product + Butterworth LPF) | `r = s_t.*c_t; [b,a]=butter(1,0.01); mr=filter(b,a,r);` |
| **Exp 03** | SSB-SC | Coherent (Synchronous + Butterworth LPF) | `r = Susb.*c1; [b,a]=butter(1,0.0001); mr=filter(b,a,r);` |
| **Exp 04** | FM | Built-in FM Demodulator | `d = demod(s_t, fc, fs, 'fm');` |

---

## 6. Clean Runnable Practice Script

```matlab
close all; clear all; clc;

% 1. Parameters
fs = 8000;          % Sampling frequency (Hz)
fm = 20;            % Message frequency (Hz)
fc = 500;           % Carrier frequency (Hz)
t  = (0:0.1*fs)/fs; % Time vector (0 to 0.1 seconds)

% 2. Original Signals
m = cos(2*pi*fm*t);
c = cos(2*pi*fc*t);

% 3. AM Modulated Signal (u = 0.5 -> Under Modulation)
s = (1 + 0.5*m).*c;

% 4. Demodulation Step-by-Step
r = s.*c;                     % Step A: Multiply by carrier (creates message + 2*fc)
Wn = (2*fm)/(fs/2);           % Step B: Cutoff = 40 Hz normalized by Nyquist (4000 Hz)
[b, a] = butter(1, Wn);       % Step C: Design 1st-order Butterworth LPF
mr = filter(b, a, r);         % Step D: Filter out high-frequency (2*fc) component

% 5. Plot Comparison
subplot(3,1,1); plot(t, m);  title('Original Message Signal (m)');
subplot(3,1,2); plot(t, r);  title('After Multiplying with Carrier (r = s.*c)');
subplot(3,1,3); plot(t, mr); title('After Low-Pass Filter (Recovered Signal mr)');
```




---
## Demodulation Syntax — Step-by-Step Guide (Filter Analogy)

> [!info] **Core Idea**
> Demodulation separates the **original low-frequency message signal ($f_m$)** from the **unwanted high-frequency component ($2f_c$)** using a **Low-Pass Filter (LPF)**—just like a sieve that lets small grains pass and blocks large ones.

```matlab
r = s.*c;                % Step 1: Mix signal with carrier (message + 2*fc)
Wn = (2*fm)/(fs/2);      % Step 2: Set normalized cutoff frequency (40 / 4000 = 0.01)
[b, a] = butter(1, Wn);  % Step 3: Design the Low-Pass Filter
mr = filter(b, a, r);    % Step 4: Apply the filter to recover the clean message
```

---

### Step 1: `r = s.*c;` (`creates message + 2*fc`)
- **`fm = 20 Hz` (Message):** Low-frequency wave carrying the actual information.
- **`fc = 500 Hz` (Carrier):** High-frequency wave used for long-distance transmission.
- Multiplying the modulated signal (`s`) by the carrier (`c`) again applies the trigonometric identity $\cos^2\theta = \frac{1 + \cos 2\theta}{2}$, splitting `r` into two main components:
  1. **Low-frequency message:** $20\text{ Hz}$ *(desired signal)*
  2. **Double-carrier frequency:** $2 \times f_c = 2 \times 500 = 1000\text{ Hz}$ *(unwanted high-frequency component)*

---

### Step 2: `Wn = (2*fm)/(fs/2);` (Cutoff & Nyquist Frequency)
To keep **$20\text{ Hz}$** and remove **$1000\text{ Hz}$**, we define a frequency limit for the filter:

- **Cutoff Frequency ($2 \times f_m = 40\text{ Hz}$):** The threshold of the filter. *Frequencies below 40 Hz pass through; frequencies above 40 Hz are attenuated.*
- **Nyquist Frequency ($f_s / 2 = 4000\text{ Hz}$):** With a sampling rate of `fs = 8000 Hz`, the highest frequency the system can represent without aliasing is half of `fs` (`8000 / 2 = 4000 Hz`).
- **Normalized Cutoff (`Wn`):** MATLAB expects the cutoff frequency as a fraction of the Nyquist frequency ($0 < W_n < 1$) rather than in Hz:
  $$W_n = \frac{40}{4000} = 0.01$$

---

### Step 3: `[b, a] = butter(1, Wn);` (Designing the Filter)
> [!note] **Important**
> This line **only designs the filter**—no signal has been filtered yet.

- **`butter`:** MATLAB function for designing a Butterworth Low-Pass Filter.
- **`1` (Order):** Filter order (a 1st-order filter behaves like a basic RC low-pass filter).
- **`Wn` (`0.01`):** Normalized cutoff frequency (corresponding to 40 Hz).
- **`b` & `a`:** Vectors storing the filter's mathematical transfer function coefficients (numerator `b` and denominator `a`).

---

### Step 4: `mr = filter(b, a, r);` (Applying the Filter)
Now the actual filtering takes place:
- **`r`:** Combined signal (`20 Hz` message + `1000 Hz` unwanted component).
- **`b, a`:** The Butterworth filter designed in Step 3.
- **Output (`mr`):** The `1000 Hz` component is blocked, leaving the recovered **`20 Hz` message signal** stored in `mr`.

---

### Quick Revision Table

| MATLAB Line | Simple Meaning | Academic Term |
| :--- | :--- | :--- |
| `r = s.*c;` | Separates the message (20 Hz) and high-freq term (1000 Hz) | Product Detector / Mixing |
| `Wn = (2*fm)/(fs/2);` | Sets the filter limit as a ratio (0.01) | Normalized Cutoff Frequency |
| `[b, a] = butter(1, Wn);` | Creates the filter formula (no filtering yet) | 1st-Order Butterworth LPF Design |
| `mr = filter(b, a, r);` | Passes `r` through the filter to get the clean message | Digital Low-Pass Filtering |
---
## 7. Quick Viva & Exam Questions

> [!question] **Q1: Why is `s1.*c` used instead of `s1*c`?**
> Because `s1` and `c` are 1D time-series row vectors of the same length. We need point-by-point multiplication (`.*`), not matrix multiplication (`*`).

> [!question] **Q2: Why do we use a Low-Pass Filter after multiplying by the carrier?**
> Multiplying by $\cos(\omega_c t)$ produces both the desired baseband signal ($f_m$) and an unwanted high-frequency signal at twice the carrier frequency ($2f_c$). The LPF blocks $2f_c$ and passes only the baseband signal.

> [!question] **Q3: What is the Nyquist frequency in `butter(n, Wn)`?**
> It is half of the sampling frequency ($f_s / 2$). In MATLAB, `Wn` must be normalized relative to $f_s / 2$ so that $0 < W_n < 1$.

> [!question] **Q4: What happens if we increase the filter order `n` in `butter(n, Wn)`?**
> The cutoff becomes steeper, removing the high-frequency carrier ripple more cleanly, though it introduces slightly more phase delay.

> [!question] **Q5: Why does the demodulated output in hardware/simulation have a slight phase delay?**
> Because of the RC time constant (in hardware circuits) or the recursive IIR filtering (in `filter(b, a, r)`), which shifts the output waveform slightly in time relative to the original message.