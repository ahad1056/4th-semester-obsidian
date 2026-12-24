
# 8 November class 1 

   ![[IMG_20261110_112229.webp|130]]     
     ![[IMG_20261110_112233.webp|124]]

Class Notes: Statistics Fundamentals

📌 Core Definitions

- Population: The totality of all elements under study.
- Sample: The portion or the representative part of the population.
- Variable: The changing characteristic of the population which varies from person to person or phenomenon to phenomenon.
- Data (Observation): The numerical expression of a variable.
  - For example, if height is the variable, then 6 feet 0 inches is the data.

📊 Variables & Scales of Measurement

Types of Variables: ==🔴There are 2 type of variables== 

- Qualitative: Does not represent by number. Includes [^2]Nominal and [^3]Ordinal.
- Quantitative: Represents by number. Includes Ratio and Interval.
  - Continuous: Can include fractions.
  - Discrete: Integer numbers only.

Scales of Measurement:

1. [^2]Nominal
2. [^3]Ordinal
3. Interval: Described as a "Weak Scale" (Example: Temperature).
4. Ratio: Described as a "Strong scale".

📂 Data Sources & Distribution

- Source of Data:
  - Primary Data: Can be grouped or ungrouped.
  - Secondary Data.
-[^4] Frequency Distribution Table: Consists of columns for Class Interval, Tally range, and Frequency.

🎯 Central Tendency

- Central tendency refers to the central value of the data.
- Measures include:
  - [^5]Mean
  - [^6]Median
  - [^7]Mode
- differences : [^8]x 
- Types of Mean: A.M ([^9]Arithmetic Mean), G.M ([^10]Geometric Mean), and H.M ([^11]Harmonic Mean).
- Important Relationship: A.M is greater than or equal to G.M, which is greater than or equal to H.M.

---

Tags: #statistics #data #variables #central-tendency #measurement-scales #class-notes



# 10 November class 2
![[JPEG_20261111_055659_8646015617116971960.webp|105]]    ![[JPEG_20261111_055804_3730326127798271696.webp|96]]   


## Topic: 
### Today's Class Notes: Basic Statistics

## 📌 Main Topics
- Frequency Distribution Table
- Mean Calculation
- Median & Quartiles
- Measures of Central Tendency
---

## 📝 Summary

**1. Frequency Distribution:**
- The notes demonstrate how to create a frequency distribution table by determining the class interval, frequency ($f_i$), mid-value ($x$), and cumulative frequency ($cf$)
- [^12]Sturges' formula for calculating the number of classes ($k$) is given: 
  $$ k = 1 + 3.225 \log_{10}(N) $$
- The formula for finding the Class Interval ($I$) is: 
  $$ I = \frac{\text{Range}}{k} $$
- The concepts of [^14]"closed interval" , "[^15]open interval" and "[^16]semi-open interval"are also mentioned

**2. Mean:**
- The formula for calculating the mean of grouped data is provided as:
  $$ \bar{x} = \frac{\sum fx}{\sum f} $$
- A solved example shows $\sum fx = 87$ and $\sum f = 15$, resulting in a mean of $5.8$


**3. Median:**
- The algorithm for finding the median class depends on the total observation: use position $\frac{n}{2}$ for even numbers, and position $\frac{n+1}{2}$ for odd numbers
- The main formula for calculating the median is:
  $$ Me = L + \frac{\frac{N}{2} - cf}{f} \times c $$
  *(Here, $L$ = lower limit, $cf$ = cumulative frequency just above the median class, $f$ = frequency of the median class, and $c$ = class interval)

**4. [^17]Quartile & [^18]Quantile:**
- The formula for calculating the $i$-th Quartile ($Q_i$) is:
  $$ Q_i = L + \frac{\frac{iN}{4} - cf}{f_{Qi}} \times c $$
- A diagram illustrates that the 2nd quartile ($Q_2$) is equal to the median.
- The topics of "Inter quartile Range" and "Quartile deviation" are listed.
- The "Quantile family" is categorized under central tendency measurement[^19]

---
**Tags:** #statistics #class-notes #math #frequency-distribution #mean #median



# 12 November Class 3
   ![[IMG_20261112_114640.webp|100]]   ![[IMG_20261112_114645.webp|100]]    ![[IMG_20261112_114650.webp|100]]    ![[IMG_20261112_114653.webp|100]]

### Class Notes: Statistics - Central Tendency & Dispersion

## 📌 Frequency Distribution & Mode
- **FDT (Frequency Distribution Table):** A table is shown to explain how to arrange class intervals, mid-values, and frequencies, where the total frequency (Sum of f) = 15.
- **Mode:** The value that occurs most frequently in a dataset is called the mode.
- **Types of Mode:**
  - Unimodal.
  - Bimodal (Example: 2, 2, 4, 5, 6, 6).
  - Multimodal (Example: 2, 2, 4, 5, 6, 6, 7, 7).
- **Formula for Mode:** For grouped data:
  $$Mo = L + \left(\frac{\Delta_1}{\Delta_1 + \Delta_2}\right) \times c$$
  - $L$ = Lower limit of the modal class.
  - $f_0$ = Frequency of the modal class.
  - $f_1$ = Frequency of the pre-modal class (the class preceding the modal class).
  - $\Delta_1 = f_1 - f_0$ 
  - $\Delta_2 = f_2 - f_0$ 

## 📌 Mean & Symmetric Distribution
- **Symmetric Distribution:** In this type of distribution, mean = mode = median.
- **Shortcut / Coded Method[^20] for Mean:**
  - $A$ = Assumed mean or arbitrary origin.
  - $C$ = Scale (class interval width).
  - Formula:
    $$\bar{x} = A + c\bar{u}$$
    where,
    $$\bar{u} = \frac{\sum fu}{\sum f}$$
  - An example[^21] was solved where the mean, $\bar{x} = 37$.
- **Note:** Arithmetic mean depends on the scale and origin.

## 📌 Measures of Dispersion
- **What is Dispersion?** Dispersion[^22]   is the measure of how far an observation is spread out from its central value.
- **Types of Dispersion:**
  ###  **Absolute Measures:** 
  1. Range[^23]
  2. Quartile Deviation (QD) [^24]
  3. Mean Deviation (MD)[^25]
  4. Variance, 
  5. Standard Deviation.

  ###  **Relative Measures:** 
  6. Coefficient of Range
  7. Coefficient of QD, 
  8. Coefficient of MD, 
  9. Coefficient of Variation.

- Two additional topics were mentioned: Sampling Fluctuation and Extreme Value.

## 📐 Important Formulas of Dispersion
- **Mean Deviation (M.D):**
  $$M.D = \frac{\sum |D_i|}{N}$$
  - Where $|D_i| = |x_i - \bar{x}|$ (absolute deviation).
   - ### Example math [^26]
- **Important Proof Topic:** The sum of the deviations of all observations from their arithmetic mean is always zero.
  $$\sum (x_i - \bar{x}) = 0$$
- **Variance:** Variance is the average of the squared deviations of all observations from their arithmetic mean.
  $$\text{Variance} = \frac{\sum (x_i - \bar{x})^2}{N}$$
- **Standard Deviation (SD):** Standard deviation is the positive square root of the variance.
  $$SD = \sigma = \sqrt{V(x)}$$

---
**Tags:** #statistics #mean #mode #dispersion #variance #standard-deviation #class-notes



# 16 November class 4

![[JPEG_20261117_071018_2994899854395004895.webp|140]] ![[JPEG_20261117_071100_2301076191623287475.webp|139]] ![[IMG_20261116_113401.webp|247]]

## Class Notes: Statistics - Measures of Dispersion

## 📌 Main Concepts

### 1. Mean Deviation (M.D.)
- **For raw data (ungrouped):** If $x_1, x_2, \dots, x_n$ are observations, the mean deviation about the mean is defined as:
  $$M.D. = \frac{\sum_{i=1}^{n} |x_i - \bar{x}|}{N}$$
  Where $\bar{x} = \frac{\sum_{i=1}^{n} x_i}{N}$ .
     - EXAMPLE MATH[^27]



- **For grouped data (with frequency):** If $x_1, x_2, \dots$ have corresponding frequencies $f_1, f_2, \dots$, the mean deviation is:
  $$MD = \frac{\sum_{i=1}^{n} f_i |x_i - \bar{x}|}{N}$$
  Where $N = \sum f_i$ .
 -  EXAMPLE MATH [^28]
### 2. Variance ($V(x)$ or $\sigma^2$)
- **For raw data:**
  $$V(x) = \frac{\sum_{i=1}^{n} (x_i - \bar{x})^2}{N}$$
- EXAMPLE MATH [^29]
- **For grouped data:**
- EXAMPLE MATH[^30]
  $$\sigma^2 = \text{Variance} = \frac{\sum_{i=1}^{n} f_i(x_i - \bar{x})^2}{N}$$ 
- **Alternative Variance Formula:**
- EXAMPLE MATH[^31]
  $$V(x) = \frac{1}{n} \left[ \sum f_i x_i^2 - \frac{(\sum f_i x_i)^2}{N} \right]$$
- derivation [^32]

### 3. Standard Deviation (S.D. or $\sigma$)
- The standard deviation is the square root of the variance:
  $$\sigma = S.D = \sqrt{V(x)}$$ 

---

## 📊 Example: Frequency Distribution Table (FDT) & Calculations
The class worked through a full example to calculate these values .

**Given Data Table:**
- Class intervals: 2-4, 4-6, 6-8, 8-10, 10-12 
- Mid-values ($x_i$): 3, 5, 7, 9, 11 
- Frequencies ($f_i$): 1, 2, 5, 4, 3 

**Calculated Totals from the Board:**
- $n = \sum f_i = 15$ 
- $\sum f_i x_i = 117$ 
- $\sum f_i x_i^2 = 991$ 
- $\sum f_i |x_i - \bar{x}| = 28.8$ 
- $\sum f_i (x_i - \bar{x})^2 = 78.4$ 

**Final Calculated Results:**
- **Mean Deviation (M.D.):** $M.D. = \frac{28.8}{15} = 1.92$ 
- **Variance ($V(x)$):** $V(x) = \sigma^2 = \frac{78.4}{15} = 5.22$ 
  - *(Using the alternative formula: $\frac{1}{15} [991 - \frac{(117)^2}{15}] = 5.22$)* 
- **Standard Deviation (S.D.):** $\sigma = \sqrt{5.22} = 2.28$ 

---

## 💡 Exam Tip (Note from Khata)
- **Probable Question Pattern:** You may be asked to write the definition of all dispersion terms, followed by their formulas, and then list their Advantages and Disadvantages (সবগুলো dispersion এর সংজ্ঞা লিখতে হবে, তারপর সূত্র, তারপর Advantage, and Disadvantage) .

---
**Tags:** #statistics #dispersion #mean-deviation #variance #standard-deviation #class-notes


















































































































































































































---

[^2]: যে উপাত্তগুলোকে বিভিন্ন নাম বা শ্রেণিতে ভাগ করা যায়, কিন্তু তাদের মধ্যে কোনো নির্দিষ্ট ক্রম বা Ranking থাকে না, তাকে Nominal Data বলে।

[^3]: যে উপাত্তগুলোকে বিভিন্ন শ্রেণিতে ভাগ করার পাশাপাশি একটি নির্দিষ্ট ক্রম বা Ranking-এ সাজানো যায়, তাকে Ordinal Data বলে।
	

[^4]: **Frequency Distribution Table:** এটি এমন একটি পরিসংখ্যানগত ছক, যেখানে এলোমেলো ডেটাকে নির্দিষ্ট শ্রেণী ব্যবধানে (Class Interval) ভাগ করে ট্যালি (Tally) এবং গণসংখ্যার (Frequency) মাধ্যমে গুছিয়ে উপস্থাপন করা হয়, যাতে একনজরেই ডেটার মূল চিত্র বোঝা যায়।

[^5]: সবগুলো ডেটার যোগফলকে মোট ডেটার সংখ্যা দিয়ে ভাগ করলে যা পাওয়া যায়। এটি ডেটাসেটের একটি সাধারণ বা অ্যাভারেজ মান দেখায়।

[^6]: সবগুলো ডেটাকে ছোট থেকে বড় (বা বড় থেকে ছোট) সাজানোর পর ঠিক মাঝখানে যে মানটি থাকে, সেটিই হলো Median। এটি ডেটাসেটকে সমান দুই ভাগে ভাগ করে।
	
	**উদাহরণের সাহায্যে:** প্রথমে নম্বরগুলোকে ছোট থেকে বড় সাজাই: ১২, ১৮, ২২, ২৩, ২৫, ২৫, ২৮, ২৮, ৩১, **৩২, ৩৪**, ৩৫, ৩৬, ৩৮, ৩৯, ৪১, ৪২, ৪৪, ৪৫, ৪৭
	
	যেহেতু এখানে মোট ২০টি নম্বর (জোড় সংখ্যা), তাই ঠিক মাঝখানে একটি মাত্র সংখ্যা নেই। মাঝখানে আছে দশম (৩২) এবং একাদশ (৩৪) সংখ্যাটি।
	
	- **Median:** এই মাঝের দুটি সংখ্যার গড় = (৩২ + ৩৪) ÷ ২ = **৩৩**
	    
	
	অর্থাৎ, ক্লাসের ঠিক অর্ধেক ছাত্র ৩৩-এর কম পেয়েছে এবং অর্ধেক ছাত্র ৩৩-এর বেশি পেয়েছে।

[^7]: একটি ডেটাসেটে যে মানটি সবচেয়ে বেশিবার (highest frequency) এসেছে বা রিপিট হয়েছে, সেটিই হলো Mode।
	
	**উদাহরণের সাহায্যে:** 
	১২, ১৮, ২২, ২৩, ২৫, ২৫, ২৮, ২৮, ৩১, **৩২, ৩৪**, ৩৫, ৩৬, ৩৮, ৩৯, ৪১, ৪২, ৪৪, ৪৫, ৪৭ 
	নম্বরগুলোর দিকে লক্ষ্য করলে দেখা যায়:
	
	- **২৫** নম্বরটি ২ বার এসেছে।
	    
	- **২৮** নম্বরটি ২ বার এসেছে।
	    
	- বাকি সবগুলো নম্বর মাত্র ১ বার করে এসেছে।
	    
	
	যেহেতু ২৫ এবং ২৮ সবচেয়ে বেশিবার (২ বার) এসেছে, তাই এই ডেটাসেটের **Mode হলো ২৫ এবং ২৮**। (এ ধরনের ডেটাকে Bimodal বা দ্বি-প্রচুরক বলা হয়)।

[^8]: **একনজরে পার্থক্য:**
	
	- **Mean:** গাণিতিক গড় (৩২.২৫)
	    
	- **Median:** পজিশনাল বা ঠিক মাঝের মান (৩৩)
	    
	- **Mode:** সবচেয়ে জনপ্রিয় বা বহুল ব্যবহৃত মান (২৫ এবং ২৮)

[^9]: ### ১. A.M (Arithmetic Mean) - গাণিতিক গড়
	
	**কী:** এটি আমাদের সবচেয়ে পরিচিত সাধারণ গড়। সবগুলো মান যোগ করে মোট সংখ্যা দিয়ে ভাগ করলে এটি পাওয়া যায়। **হিসাব (২ এবং ৮ এর জন্য):**
	
	- যোগফল: ২ + ৮ = ১০
	    
	- মোট সংখ্যা: ২ টি
	    
	- **A.M:** ১০ ÷ ২ = **৫**
	    
	
	**কখন ব্যবহার করা হয়?** সাধারণ দৈনন্দিন হিসাবে। যেমন: ছাত্রদের পরীক্ষার নম্বর, গড় ওজন, বা গড় আয় বের করতে।

[^10]: ### ২. G.M (Geometric Mean) - জ্যামিতিক গড়
	
	**কী:** এখানে সংখ্যাগুলোকে যোগ না করে **গুণ** করতে হয়। তারপর যতগুলো সংখ্যা, তার তততম Root (মূল) বের করতে হয়। (২টি সংখ্যা থাকলে Square Root বা বর্গমূল, ৩টি সংখ্যা থাকলে Cube Root বা ঘনমূল)। **হিসাব (২ এবং ৮ এর জন্য):**
	
	- গুণফল: ২ × ৮ = ১৬
	    
	- যেহেতু সংখ্যা ২টি, তাই বর্গমূল (Square Root): $\sqrt{16}$ = **৪**
	    
	- **G.M:** **৪**
	    
	
	**কখন ব্যবহার করা হয়?** যখন ডেটাগুলো শতাংশ, অনুপাত বা বৃদ্ধির হার (Growth rate) বোঝায়। যেমন: জনসংখ্যার বৃদ্ধির হার, শেয়ার বাজারের রিটার্ন বা চক্রবৃদ্ধি সুদ হিসাব করতে এটি সবচেয়ে নির্ভুল।

[^11]: ### ৩. H.M (Harmonic Mean) - উল্টানো গড় (তরঙ্গ গড়)
	
	**কী:** এটি একটু ব্যতিক্রম। এখানে প্রথমে সংখ্যাগুলোর উল্টো মান (Reciprocal, যেমন ২-এর উল্টো ১/২) নিতে হয়। এরপর সেই উল্টো মানগুলোর যোগফল দিয়ে মোট সংখ্যাকে ভাগ করতে হয়। **হিসাব (২ এবং ৮ এর জন্য):**
	
	- সংখ্যা ২টির উল্টো মান: $\frac{1}{2}$ এবং $\frac{1}{8}$
	    
	- তাদের যোগফল: $\frac{1}{2} + \frac{1}{8} = \frac{5}{8}$
	    
	- এবার মোট সংখ্যা (২) কে এই যোগফল দিয়ে ভাগ:
	    
	- **H.M:** $\frac{2}{5/8} = \frac{16}{5}$ = **৩.২**
	    
	
	**কখন ব্যবহার করা হয়?** যখন কোনো কিছুর হার (Rate) বা গতি (Speed) হিসাব করতে হয়। _উদাহরণ:_ আপনি যদি ২০ কিমি/ঘণ্টা বেগে কোথাও যান এবং ৩০ কিমি/ঘণ্টা বেগে ফিরে আসেন, তবে আপনার গড় গতি A.M দিয়ে বের করলে ভুল হবে, সঠিক গড় গতি বের করতে H.M ব্যবহার করতে হয়।

[^12]: স্টার্জেস লক্ষ্য করেছিলেন যে, একটি আদর্শ বা স্বাভাবিক ডেটাসেট ঘণ্টা আকৃতির (Bell curve) আচরণ করে।
	
	তার ধারণা অনুযায়ী, যদি ডেটাকে $k$ সংখ্যক শ্রেণীতে ভাগ করা হয়, তবে মোট ডেটার সংখ্যা ($N$) হবে ২-এর ঘাতের (power) সমান। গাণিতিকভাবে তিনি এটি এভাবে লেখেন:
	
	$$N = 2^{k-1}$$
	
	এই সমীকরণটি সমাধান করেই মূলত সূত্রটি এসেছে:
	$$\log_2(N) = k - 1$$
$$k = 1 + \log_2(N)$$
$$\log_2(N) = \frac{\log_{10}(N)}{\log_{10}(2)}$$
	$$k = 1 + 3.322 \log_{10}(N)$$

[^13]: কোনো ডেটাসেটের **সবচেয়ে বড় মান (Maximum Value)** এবং **সবচেয়ে ছোট মানের (Minimum Value)** মধ্যকার পার্থক্যকেই **Range** বলা হয়।
	
	### সূত্র:
	
	$$\text{Range} = \text{সর্বোচ্চ মান (Highest Value)} - \text{সর্বনিম্ন মান (Lowest Value)}$$

[^14]: ### Closed Interval (বদ্ধ ব্যবধান)
	
	যে ইন্টারভ্যালে সীমানার সর্বনিম্ন এবং সর্বোচ্চ—**দুটি মানই অন্তর্ভুক্ত থাকে**, তাকে **Closed Interval** বলে।
	
	- **গণিতিক চিহ্ন:** এটি থার্ড ব্র্যাকেট `[ ]` দিয়ে লেখা হয়।
	    
	- **সহজ উদাহরণ:** $[10, 20]$
	    
	    - এর মানে হলো ১০ থেকে ২০ পর্যন্ত **সব সংখ্যা**, এবং **১০ ও ২০ দুটি সংখ্যাই এর অন্তর্ভুক্ত**।
	        
	    - যদি কেউ ১০ পায়, তবে সে এই ঘরে গণনা হবে। যদি কেউ ঠিক ২০-ও পায়, তবে সে-ও এই ঘরেই গণনায় আসবে।

[^15]: ### Open Interval (মুক্ত ব্যবধান)
	
	যে ইন্টারভ্যালে সীমানার মান দুটি **বাদ পড়ে** (অন্তর্ভুক্ত থাকে না), কিন্তু তাদের মধ্যবর্তী সমস্ত মান অন্তর্ভুক্ত থাকে, তাকে **Open Interval** বলে।
	
	- **গাণিতিক চিহ্ন:** এটি ফার্স্ট ব্র্যাকেট `( )` দিয়ে লেখা হয়।
	    
	- **সহজ উদাহরণ:** $(10, 20)$
	    
	    - এর মানে হলো ১০-এর চেয়ে বড় এবং ২০-এর চেয়ে ছোট সব সংখ্যা (যেমন: ১০.১, ১৫, ১৯.৯৯)।
	        
	    - কিন্তু **১০ এবং ২০ নিজে এই ঘরে অন্তর্ভুক্ত হবে না**।

[^16]: ### Semi-Open / Semi-Closed Interval (অর্ধ-মুক্ত ব্যবধান)
	
	পরিসংখ্যানে শ্রেণী ব্যবধান তৈরিতে এটিই সবচেয়ে বেশি ব্যবহৃত হয়, যেখানে একপাশ খোলা এবং অন্যপাশ বন্ধ থাকে:
	
	- **$[10, 20)$** $\to$ ১০ অন্তর্ভুক্ত হবে, কিন্তু ২০ বাদ যাবে (১০ থেকে ১৯.৯৯ পর্যন্ত)।
	    
	- **$(10, 20]$** $\to$ ১০ বাদ যাবে, কিন্তু ২০ অন্তর্ভুক্ত হবে (১০.০১ থেকে ২০ পর্যন্ত)।

[^17]: **Quartile (চতুর্থক)** হলো এমন কিছু মান বা পয়েন্ট, যা সাজানো কোনো ডেটাসেটকে সমান **৪টি ভাগে** ভাগ করে।
	
	যেমন—Median (মধ্যক) একটি ডেটাসেটকে সমান ২ ভাগ করে, ঠিক তেমনি Quartile পুরো ডেটাসেটকে ৪ ভাগ করতে **৩টি পয়েন্ট** ব্যবহার করে। এই ৩টি পয়েন্টকে **$Q_1$, $Q_2$, এবং $Q_3$** বলা হয়।
	
	### Quartile-এর গুরুত্ব
	
	- ডেটাগুলো কীভাবে ছড়িয়ে আছে (Data Distribution) তা বুঝতে এটি সাহায্য করে।
	    
	- **Interquartile Range (IQR = $Q_3 - Q_1$)** বের করে ডেটাসেটের চরম বা অস্বাভাবিক মানগুলো (Outliers) সহজে চিহ্নিত করা যায়।
	
	### ৩টি Quartile-এর পরিচয়
	
	১. **$Q_1$ (First Quartile / Lower Quartile):**
	
	- এটি প্রথম **২৫%** ডেটাকে নির্দেশ করে। অর্থাৎ, ২৫% ডেটা এই মানের নিচে থাকে এবং ৭৫% ডেটা এর ওপরে থাকে।
	    
	
	২. **$Q_2$ (Second Quartile / Middle Quartile):**
	
	- এটি ঠিক মাঝখানের **৫০%** ডেটাকে নির্দেশ করে। **$Q_2$ আর Median (মধ্যক) একই কথা।** ৫০% ডেটা এর নিচে এবং ৫০% ডেটা এর ওপরে থাকে।
	    
	
	৩. **$Q_3$ (Third Quartile / Upper Quartile):**
	
	- এটি **৭৫%** ডেটাকে নির্দেশ করে। অর্থাৎ, ৭৫% ডেটা এই মানের নিচে থাকে এবং বাকি ২৫% ডেটা এর ওপরে থাকে।

[^18]: **Quantile (কোয়ান্টাইল)** হলো পরিসংখ্যানের একটি সার্বিক ধারণা, যা সাজানো কোনো ডেটাসেটকে নির্দিষ্ট সংখ্যক **সমান অংশে** ভাগ করার কাট-অফ পয়েন্ট বা সীমানাগুলোকে বোঝায়।
	
	সহজ কথায়, আপনি যদি একটি ডেটাসেটকে ছোট থেকে বড় সাজিয়ে সেটিকে কয়েকটি সমান টুকরো করতে চান, তবে যেই পয়েন্টগুলোতে ভাগ করবেন, সেগুলোকে বলা হয় Quantile।
[^20]: **Proof of Coded Method for Mean:**
	
	ধরি, $u_i = \frac{x_i - A}{c}$$\Rightarrow x_i = A + c u_i$
	
	উভয়পাশে ফ্রিকোয়েন্সি $f_i$ দ্বারা গুণ করে সমষ্টি (summation) নিলে:$\sum f_i x_i = \sum f_i (A + c u_i)$$\Rightarrow \sum f_i x_i = A \sum f_i + c \sum f_i u_i$
	
	উভয়পক্ষকে মোট ফ্রিকোয়েন্সি $N$ (যেখানে $N = \sum f_i$) দিয়ে ভাগ করে পাই:$\frac{\sum f_i x_i}{N} = A \frac{\sum f_i}{N} + c \frac{\sum f_i u_i}{N}$
	
	যেহেতু, $\frac{\sum f_i x_i}{N} = \bar{x}$, $\frac{\sum f_i u_i}{N} = \bar{u}$ এবং $\frac{\sum f_i}{N} = 1$ অতএব, $\bar{x} = A + c\bar{u}$ (প্রমাণিত)
[^21]: **প্রশ্ন:** নিচের ডেটাসেট থেকে শর্টকাট পদ্ধতিতে গড় (Mean) নির্ণয় করো।
	
	- শ্রেণী (Class): ১০-২০, ২০-৩০, ৩০-৪০, ৪০-৫০, ৫০-৬০
	    
	- ফ্রিকোয়েন্সি ($f$): ২, ৮, ১৫, ১০, ৫
	    
	
	**সমাধান:** প্রথমে আমাদের শ্রেণীগুলোর মধ্যবিন্দু ($x$) বের করতে হবে। এরপর হিসাবের সুবিধার জন্য মাঝামাঝি একটি মানকে Assumed Mean ($A$) হিসেবে ধরে নেব।
	
	ধরি, Assumed Mean, $A = 35$ (কারণ এটি ডেটার মাঝামাঝি আছে) শ্রেণী ব্যবধান, $c = 10$
	
	এবার নিচের টেবিলটি তৈরি করি:
	
	| **শ্রেণী (Class)** | **ফ্রিকোয়েন্সি (f)** | **মধ্যবিন্দু (x)** | **u=cx−A​**               | **fu**            |
	| ------------------ | -------------------- | ------------------ | ------------------------- | ----------------- |
	| ১০-২০              | ২                    | ১৫                 | $\frac{15 - 35}{10} = -2$ | ২ × (-২) = -৪     |
	| ২০-৩০              | ৮                    | ২৫                 | $\frac{25 - 35}{10} = -1$ | ৮ × (-১) = -৮     |
	| **৩০-৪০**          | **১৫**               | **৩৫ ($A$)**       | $\frac{35 - 35}{10} = 0$  | ১৫ × ০ = ০        |
	| ৪০-৫০              | ১০                   | ৪৫                 | $\frac{45 - 35}{10} = 1$  | ১০ × ১ = ১০       |
	| ৫০-৬০              | ৫                    | ৫৫                 | $\frac{55 - 35}{10} = 2$  | ৫ × ২ = ১০        |
	| **মোট**            | **$\sum f = 40$**    |                    |                           | **$\sum fu = 8$** |
	
	**হিসাব:** আমরা জানি, শর্টকাট পদ্ধতির সূত্র হলো:
	
	$$\bar{x} = A + c\bar{u}$$
	
	যেখানে, $\bar{u} = \frac{\sum fu}{\sum f}$
	
	তাহলে,$\bar{u} = \frac{8}{40} = 0.2$
	
	এবার গড়ের মূল সূত্রে মানগুলো বসাই:$\bar{x} = 35 + 10 \times (0.2)$$\bar{x} = 35 + 2$$\bar{x} = 37$
	
	**উত্তর:** নির্ণেয় গড় ($\bar{x}$) = ৩৭।


[^22]: ### Dispersion (বিস্তার) কী?
	
	সহজ কথায়, একটি ডেটাসেটের মানগুলো তার কেন্দ্রীয় মান (যেমন: গড় বা Mean) থেকে কতটুকু দূরে ছড়িয়ে-ছিটিয়ে আছে, তার পরিমাপকেই **Dispersion** বলে।
	
	- **উদাহরণ:** ধরুন, দুজন ব্যাটসম্যানের ৫টি ম্যাচের গড় রান ৫০। প্রথমজন করেছেন: ৪৮, ৫০, ৫২, ৪৯, ৫১। দ্বিতীয়জন করেছেন: ০, ১০০, ০, ১৫০, ০। দুজনের গড় ৫০ হলেও দ্বিতীয়জনের রানের **Dispersion** অনেক বেশি (খুব অনিয়মিত), আর প্রথমজনের কম (ধারাবাহিক)।
[^23]: ### ১. Range (পরিসর) ও Coefficient of Range
	
	বিস্তার মাপার সবচেয়ে সহজ ও প্রাথমিক পদ্ধতি হলো **Range**।
	
	- **মূল ধারণা:** একটি ডেটাসেটের একদম সর্বোচ্চ মান ($X_{\max}$) এবং সর্বনিম্ন মান ($X_{\min}$)-এর মধ্যকার পার্থক্যই হলো Range। এটি বলে দেয় ডেটাটি সর্বনিম্ন কত থেকে সর্বোচ্চ কত পর্যন্ত বিস্তৃত।
	    
	- **সূত্রসমূহ:**
	    
	    - **Range (Absolute Measure):** $R = X_{\max} - X_{\min}$
	        
	    - **Coefficient of Range (Relative Measure):** $\text{Coefficient of Range} = \frac{X_{\max} - X_{\min}}{X_{\max} + X_{\min}}$
	        
	
	**সীমাবদ্ধতা (বিজ্ঞানীরা কেন পরের ধাপে গেলেন?):**
	
	Range শুধু ডেটার দুই প্রান্তের দুটি সংখ্যাকে দেখে, মাঝের সংখ্যাগুলোর কোনো খবর রাখে না। ধরুন, একটি রুমে ১০ জন সাধারণ চাকরিজীবী আছেন যাদের বেতন ২০ থেকে ৩০ হাজার টাকার মধ্যে। হঠাৎ সেখানে একজন বিলিয়নিয়ার ঢুকলেন। এতে ওই রুমের বেতনের Range আকাশচুম্বী হয়ে যাবে, যা সাধারণ মানুষগুলোর প্রকৃত অবস্থার ভুল চিত্র দেবে। এই চরম মান বা **Outlier**-এর প্রভাব কাটানোর জন্যই বিজ্ঞানীরা নিয়ে এলেন **Quartile Deviation**।
[^24]: ### ২. Quartile Deviation (QD) ও Coefficient of QD
	
	Outlier বা অস্বাভাবিক বড়/ছোট মানগুলোর ঝামেলা এড়াতে পরিসংখ্যানবিদরা চিন্তা করলেন—ডেটাকে ছোট থেকে বড় সাজিয়ে এর **শুরুর ২৫% এবং শেষের ২৫% বাদ দিয়ে শুধু মাঝের ৫০% ডেটার বিস্তার** মাপলে কেমন হয়? এখান থেকেই আসে Quartile Deviation (চতুর্থক ব্যবধান)।
	
	- **মূল ধারণা:** কোনো সাজানো ডেটাসেটকে সমান ৪ ভাগে ভাগ করলে তিনটি বিন্দু পাওয়া যায়: $Q_1$ (২৫% বিন্দু), $Q_2$ (৫০% বিন্দু বা Median), এবং $Q_3$ (৭৫% বিন্দু)। তৃতীয় চতুর্থক ($Q_3$) ও প্রথম চতুর্থক ($Q_1$)-এর ব্যবধানের অর্ধেককেই **Quartile Deviation (QD)** বা Semi-Interquartile Range বলে।
	    
	- **সূত্রসমূহ:**
	    
	    - **Quartile Deviation (Absolute Measure):** $QD = \frac{Q_3 - Q_1}{2}$
	        
	    - **Coefficient of QD (Relative Measure):** $\text{Coefficient of QD} = \frac{Q_3 - Q_1}{Q_3 + Q_1}$
	        
	
	### ছোট একটি উদাহরণে পার্থক্যটি দেখুন
	
	ধরুন, ৭ জন শিক্ষার্থীর নম্বর হলো (ছোট থেকে বড় সাজানো):
	
	`১০, ১৫, ২০, ২৫, ৩০, ৩৫, ১০০` _(এখানে ১০০ একটি অস্বাভাবিক বড় মান বা Outlier)_
	
	১. **Range-এর হিসাব:**
	
	- $R = 100 - 10 = 90$
	    
	- $\text{Coefficient of Range} = \frac{100 - 10}{100 + 10} = \frac{90}{110} \approx 0.82$
	    
	    _(দেখুন, শুধু ১০০ থাকার কারণে বিস্তার অনেক বেশি দেখাচ্ছে)_
	    
	
	২. **Quartile Deviation-এর হিসাব:**
	
	এখানে মোট সংখ্যা $n = 7$।
	
	- $Q_1$ এর অবস্থান $= \frac{n+1}{4} = \frac{7+1}{4} = 2\text{তম পদ} = 15$
	    
	- $Q_3$ এর অবস্থান $= \frac{3(n+1)}{4} = \frac{3(7+1)}{4} = 6\text{তম পদ} = 35$
	    
	- $QD = \frac{35 - 15}{2} = 10$
	    
	- $\text{Coefficient of QD} = \frac{35 - 15}{35 + 15} = \frac{20}{50} = 0.40$
	    
	    _(লক্ষ্য করুন, ১০০ থাকা সত্ত্বেও QD মাঝের ডেটাগুলোর প্রকৃত ও স্থিতিশীল বিস্তার ১০ দেখাল)_
[^25]: **Coefficient of Range (Relative Measure):** $\text{Coefficient of Range} = \frac{X_{\max} - X_{\min}}{X_{\max} + X_{\min}}$
[^26]: 
	        
	

[^25]: ### ১. গাণিতিক সংজ্ঞা (Formal Definition)
	
	কোনো ডেটাসেটের প্রতিটি মান তার কেন্দ্রীয় মান (গাণিতিক গড়, মধ্যমা বা প্রচুরক) থেকে গড়ে কতটুকু দূরে অবস্থান করছে, তার পরম দূরত্বের (Absolute Distance) গাণিতিক গড়কে **Mean Deviation (MD)** বলা হয়। এটি বিস্তারের একটি পরিমাপক (Measure of Dispersion), যা ডেটার প্রতিটি পর্যবেক্ষণকে গণনায় অন্তর্ভুক্ত করে।
	
	### ২. সাধারণ সূত্রসমূহ (General Formulas)
	
	ধরি, একটি ডেটাসেটের চলকগুলো হলো $x_1, x_2, ..., x_n$ এবং $A$ হলো যেকোনো একটি কেন্দ্রীয় মান (সাধারণত Mean বা Median)।
	
	**অবিন্যস্ত ডেটার (Ungrouped Data) ক্ষেত্রে:**
	
	$$MD_A = \frac{1}{n} \sum_{i=1}^{n} \vert{}x_i - A\vert{}$$
	
	যেখানে, $n$ = মোট পর্যবেক্ষণের সংখ্যা।
	
	**বিন্যস্ত বা ফ্রিকোয়েন্সি ডেটার (Grouped Data) ক্ষেত্রে:**
	
	$$MD_A = \frac{1}{N} \sum_{i=1}^{n} f_i \vert{}x_i - A\vert{}$$
	
	যেখানে, $f_i$ = প্রতিটি শ্রেণীর গণসংখ্যা এবং $N = \sum f_i$ (মোট গণসংখ্যা)।
	
	**আপেক্ষিক পরিমাপ (Relative Measure):** দুটি ভিন্ন ডেটাসেটের বিস্তারের তুলনার জন্য Coefficient বা সহগ ব্যবহার করা হয়:
	
	$$\text{Coefficient of MD} = \frac{MD_A}{A}$$
	
	_(যে কেন্দ্রীয় মান $A$ থেকে MD বের করা হয়েছে, তাকে দিয়েই ভাগ করতে হবে।)_

[^26]: **প্রশ্ন:** নিচের ডেটাসেট থেকে গাণিতিক গড় ব্যবহার করে Mean Deviation এবং এর Coefficient নির্ণয় করুন।
	
	- শ্রেণী (Class): ০-১০, ১০-২০, ২০-৩০
	    
	- ফ্রিকোয়েন্সি ($f_i$): ২, ৩, ৫
	    
	
	**সমাধানের টেবিল:**
	
	|**শ্রেণী**|**ফ্রিকোয়েন্সি (fi​)**|**মধ্যবিন্দু (xi​)**|**fi​xi​**|**∣xi​−xˉ∣**|**fi​∣xi​−xˉ∣**|
	|---|---|---|---|---|---|
	|০-১০|২|৫|১০|$\vert{}5 - 18\vert{} = 13$|$2 \times 13 = 26$|
	|১০-২০|৩|১৫|৪৫|$\vert{}15 - 18\vert{} = 3$|$3 \times 3 = 9$|
	|২০-৩০|৫|২৫|১২৫|$\vert{}25 - 18\vert{} = 7$|$5 \times 7 = 35$|
	|**মোট**|**$N = 10$**||**$\sum f_i x_i = 180$**||**$\sum f_i \vert{}x_i - \bar{x}\vert{} = 70$**|
	
	**ধাপ ১: গাণিতিক গড় ($\bar{x}$) নির্ণয়**
	
	$$\bar{x} = \frac{\sum f_i x_i}{N} = \frac{180}{10} = 18$$
	
	**ধাপ ২: Mean Deviation ($MD$) নির্ণয়**
	
	$$MD = \frac{\sum f_i \vert{}x_i - \bar{x}\vert{}}{N} = \frac{70}{10} = 7$$
	
	**ধাপ ৩: Coefficient of MD নির্ণয়**
	
	$$\text{Coefficient of MD} = \frac{MD}{\bar{x}} = \frac{7}{18} \approx 0.3889$$
	
	**চূড়ান্ত উত্তর:** Mean Deviation হলো $7$ এবং Coefficient of Mean Deviation হলো $0.3889$।: 

[^27]: ### প্রশ্ন:
	নিম্নলিখিত অবিন্যস্ত উপাত্তগুলো (Ungrouped Data) থেকে **গাণিতিক গড়ের সাপেক্ষে গড় ব্যবধান (Mean Deviation about Mean)** নির্ণয় করো:
	
	**উপাত্ত (Data):** $12, 15, 18, 20, 25$
	
	---
	
	### সমাধান:
	
	এখানে মোট উপাত্ত বা পর্যবেক্ষণের সংখ্যা, $N = 5$
	
	#### ধাপ ১: গাণিতিক গড় ($\bar{x}$) নির্ণয়
	আমরা জানি, গাণিতিক গড়:
	$$\bar{x} = \frac{\sum_{i=1}^{n} x_i}{N}$$
	
	$$\implies \bar{x} = \frac{12 + 15 + 18 + 20 + 25}{5}$$
	
	$$\implies \bar{x} = \frac{90}{5} = 18$$
	
	সুতরাং, গড় মান $\bar{x} = 18$।
	
	---
	
	#### ধাপ ২: প্রতিটি উপাত্ত থেকে গড়ের পরম ব্যবধান ($|x_i - \bar{x}|$) নির্ণয়
	
	| পর্যবেক্ষণ ($x_i$) | গড় ($\bar{x}$) | ব্যবধান ($x_i - \bar{x}$) | পরম ব্যবধান ($|x_i - \bar{x}|$) |
	| :---: | :---: | :---: | :---: |
	| $12$ | $18$ | $12 - 18 = -6$ | $6$ |
	| $15$ | $18$ | $15 - 18 = -3$ | $3$ |
	| $18$ | $18$ | $18 - 18 = 0$ | $0$ |
	| $20$ | $18$ | $20 - 18 = +2$ | $2$ |
	| $25$ | $18$ | $25 - 18 = +7$ | $7$ |
	| **মোট ($N = 5$)** | | | **$\sum |x_i - \bar{x}| = 18$** |
	
	---
	
	#### ধাপ ৩: গড় ব্যবধান (M.D.) নির্ণয়
	সূত্রানুযায়ী, গড়ের সাপেক্ষে গড় ব্যবধান:
	$$M.D. = \frac{\sum_{i=1}^{n} |x_i - \bar{x}|}{N}$$
	
	$$\implies M.D. = \frac{18}{5} = 3.6$$
	
	---
	
	### উত্তর:
	নির্ণেয় গড় ব্যবধান (Mean Deviation) = **$3.6$**
[^28]: 

[^28]: #### ধাপ ১: ছকের মাধ্যমে প্রয়োজনীয় মানসমূহ গণনা
	| শ্রেণি-ব্যাপ্তি | মধ্যবিন্দু ($x_i$) | গণসংখ্যা ($f_i$) | গুণফল ($f_i x_i$) | ব্যবধান ($\vert x_i - \bar{x} \vert$) | $f_i \vert x_i - \bar{x} \vert$ |
	| :---: | :---: | :---: | :---: | :---: | :---: |
	| 20 - 30 | 25 | 2 | $2 \times 25 = 50$ | $\vert 25 - 45 \vert = 20$ | $2 \times 20 = 40$ |
	| 30 - 40 | 35 | 3 | $3 \times 35 = 105$ | $\vert 35 - 45 \vert = 10$ | $3 \times 10 = 30$ |
	| 40 - 50 | 45 | 10 | $10 \times 45 = 450$ | $\vert 45 - 45 \vert = 0$ | $10 \times 0 = 0$ |
	| 50 - 60 | 55 | 3 | $3 \times 55 = 165$ | $\vert 55 - 45 \vert = 10$ | $3 \times 10 = 30$ |
	| 60 - 70 | 65 | 2 | $2 \times 65 = 130$ | $\vert 65 - 45 \vert = 20$ | $2 \times 20 = 40$ |
	| **মোট** | | **$N = \sum f_i = 20$** | **$\sum f_i x_i = 900$** | | **$\sum f_i \vert x_i - \bar{x} \vert = 140$** |
	
	#### ধাপ ২: গাণিতিক গড় ($\bar{x}$) নির্ণয়
	আমরা জানি, গাণিতিক গড়:
	$$\bar{x} = \frac{\sum f_i x_i}{N}$$
	
	$$\implies \bar{x} = \frac{900}{20} = 45$$
	
	#### ধাপ ৩: গড় ব্যবধান ($M.D.$) নির্ণয়
	সূত্রানুযায়ী:
	$$M.D. = \frac{\sum f_i \vert x_i - \bar{x} \vert}{N}$$
	
	$$\implies M.D. = \frac{140}{20} = 7$$
	
	### উত্তর:
	নির্ণেয় গড় ব্যবধান (Mean Deviation) = **$7$**

[^29]: ### উদাহরণ: অবিন্যস্ত উপাত্তের ভেদাঙ্ক (Variance) নির্ণয়
	মনে করি, একটি অবিন্যস্ত উপাত্তের (raw data) মানসমূহ হলো: $10, 12, 15, 18, 20$। 
	উপর্যুক্ত সূত্র ব্যবহার করে এর ভেদাঙ্ক বা Variance নির্ণয় করতে হবে।
	
	#### ধাপ ১: গাণিতিক গড় ($\bar{x}$) নির্ণয়
	এখানে, মোট উপাত্তের সংখ্যা, $N = 5$
	উপাত্তসমূহের সমষ্টি, $\sum x_i = 10 + 12 + 15 + 18 + 20 = 75$
	
	গাণিতিক গড়,
	$$\bar{x} = \frac{\sum x_i}{N}$$
	$$\implies \bar{x} = \frac{75}{5} = 15$$
	
	#### ধাপ ২: ছকের মাধ্যমে প্রয়োজনীয় মানসমূহ গণনা
	| উপাত্ত ($x_i$) | ব্যবধান ($x_i - \bar{x}$) | ব্যবধানের বর্গ $(x_i - \bar{x})^2$ |
	| :---: | :---: | :---: |
	| 10 | $10 - 15 = -5$ | $(-5)^2 = 25$ |
	| 12 | $12 - 15 = -3$ | $(-3)^2 = 9$ |
	| 15 | $15 - 15 = 0$ | $(0)^2 = 0$ |
	| 18 | $18 - 15 = 3$ | $(3)^2 = 9$ |
	| 20 | $20 - 15 = 5$ | $(5)^2 = 25$ |
	| **মোট** | | **$\sum (x_i - \bar{x})^2 = 68$** |
	
	#### ধাপ ৩: ভেদাঙ্ক ($V(x)$ বা $\sigma^2$) নির্ণয়
	অবিন্যস্ত উপাত্তের ভেদাঙ্কের সূত্রানুযায়ী:
	$$V(x) = \frac{\sum_{i=1}^{n} (x_i - \bar{x})^2}{N}$$
	
	$$\implies V(x) = \frac{68}{5}$$
	
	$$\implies V(x) = 13.6$$
	
	### উত্তর:
	নির্ণেয় ভেদাঙ্ক (Variance) = **$13.6$**

[^30]: ### উদাহরণ: বিন্যস্ত উপাত্তের ভেদাঙ্ক (Variance) নির্ণয়
	বিন্যস্ত উপাত্তের ক্ষেত্রে ভেদাঙ্কের সূত্রটি হলো: 
	$$\sigma^2 = \frac{\sum f_i (x_i - \bar{x})^2}{N}$$
	
	ধরি, নিচে একটি গণসংখ্যা নিবেশন সারণি দেওয়া আছে। এর ভেদাঙ্ক নির্ণয় করতে হবে।
	
	#### ধাপ ১: ছকের মাধ্যমে প্রয়োজনীয় মানসমূহ গণনা
	প্রথমে গাণিতিক গড় ($\bar{x}$) নির্ণয়ের জন্য প্রয়োজনীয় মান এবং পরে সূত্র অনুযায়ী ছক তৈরি করা হলো:
	
	| শ্রেণি-ব্যাপ্তি | মধ্যবিন্দু ($x_i$) | গণসংখ্যা ($f_i$) | $f_i x_i$ | ব্যবধান ($x_i - \bar{x}$) | ব্যবধানের বর্গ $(x_i - \bar{x})^2$ | $f_i (x_i - \bar{x})^2$ |
	| :---: | :---: | :---: | :---: | :---: | :---: | :---: |
	| 0 - 10 | 5 | 2 | $2 \times 5 = 10$ | $5 - 25 = -20$ | $(-20)^2 = 400$ | $2 \times 400 = 800$ |
	| 10 - 20 | 15 | 4 | $4 \times 15 = 60$ | $15 - 25 = -10$ | $(-10)^2 = 100$ | $4 \times 100 = 400$ |
	| 20 - 30 | 25 | 8 | $8 \times 25 = 200$ | $25 - 25 = 0$ | $(0)^2 = 0$ | $8 \times 0 = 0$ |
	| 30 - 40 | 35 | 4 | $4 \times 35 = 140$ | $35 - 25 = 10$ | $(10)^2 = 100$ | $4 \times 100 = 400$ |
	| 40 - 50 | 45 | 2 | $2 \times 45 = 90$ | $45 - 25 = 20$ | $(20)^2 = 400$ | $2 \times 400 = 800$ |
	| **মোট** | | **$N = 20$** | **$\sum f_i x_i = 500$** | | | **$\sum f_i(x_i - \bar{x})^2 = 2400$** |
	
	#### ধাপ ২: গাণিতিক গড় ($\bar{x}$) নির্ণয়
	আমরা জানি, বিন্যস্ত উপাত্তের ক্ষেত্রে গাণিতিক গড়:
	$$\bar{x} = \frac{\sum f_i x_i}{N}$$
	
	$$\implies \bar{x} = \frac{500}{20} = 25$$
	*(এই মানটি ব্যবহার করেই ছকের পঞ্চম ও ষষ্ঠ কলামের হিসাব করা হয়েছে)*
	
	#### ধাপ ৩: ভেদাঙ্ক ($\sigma^2$ বা Variance) নির্ণয়
	সূত্রানুযায়ী:
	$$\sigma^2 = \frac{\sum f_i (x_i - \bar{x})^2}{N}$$
	
	$$\implies \sigma^2 = \frac{2400}{20}$$
	
	$$\implies \sigma^2 = 120$$
	
	### উত্তর:
	নির্ণেয় ভেদাঙ্ক (Variance, $\sigma^2$) = **$120$**

[^31]: ### উদাহরণ: বিকল্প সূত্রের সাহায্যে বিন্যস্ত উপাত্তের ভেদাঙ্ক (Variance) নির্ণয়
	বিকল্প সূত্রটি হলো: 
	$$V(x) = \frac{1}{N} \left[ \sum f_i x_i^2 - \frac{(\sum f_i x_i)^2}{N} \right]$$
	*(এখানে $N = \sum f_i$ বা মোট গণসংখ্যা)*
	
	পূর্বের উদাহরণের উপাত্তটিই এখানে ব্যবহার করা হলো:
	
	#### ধাপ ১: ছকের মাধ্যমে প্রয়োজনীয় মানসমূহ গণনা
	এই সূত্রের জন্য আমাদের $f_i x_i$ এবং $f_i x_i^2$ এর মান প্রয়োজন। 
	
	| শ্রেণি-ব্যাপ্তি | মধ্যবিন্দু ($x_i$) | গণসংখ্যা ($f_i$) | $f_i x_i$ | $x_i^2$ (মধ্যবিন্দুর বর্গ) | $f_i x_i^2$ |
	| :---: | :---: | :---: | :---: | :---: | :---: |
	| 0 - 10 | 5 | 2 | $2 \times 5 = 10$ | $5^2 = 25$ | $2 \times 25 = 50$ |
	| 10 - 20 | 15 | 4 | $4 \times 15 = 60$ | $15^2 = 225$ | $4 \times 225 = 900$ |
	| 20 - 30 | 25 | 8 | $8 \times 25 = 200$ | $25^2 = 625$ | $8 \times 625 = 5000$ |
	| 30 - 40 | 35 | 4 | $4 \times 35 = 140$ | $35^2 = 1225$ | $4 \times 1225 = 4900$ |
	| 40 - 50 | 45 | 2 | $2 \times 45 = 90$ | $45^2 = 2025$ | $2 \times 2025 = 4050$ |
	| **মোট** | | **$N = 20$** | **$\sum f_i x_i = 500$** | | **$\sum f_i x_i^2 = 14900$** |
	
	#### ধাপ ২: ভেদাঙ্ক ($V(x)$ বা $\sigma^2$) নির্ণয়
	বিকল্প সূত্রানুযায়ী:
	$$V(x) = \frac{1}{N} \left[ \sum f_i x_i^2 - \frac{(\sum f_i x_i)^2}{N} \right]$$
	
	মান বসিয়ে পাই:
	$$V(x) = \frac{1}{20} \left[ 14900 - \frac{(500)^2}{20} \right]$$
	
	$$V(x) = \frac{1}{20} \left[ 14900 - \frac{250000}{20} \right]$$
	
	$$V(x) = \frac{1}{20} \left[ 14900 - 12500 \right]$$
	
	$$V(x) = \frac{1}{20} \times 2400$$
	
	$$V(x) = 120$$
	
	### উত্তর:
	বিকল্প সূত্রের সাহায্যে নির্ণেয় ভেদাঙ্ক (Variance, $\sigma^2$) = **$120$**
[^32]: 

[^32]: ### ভেদাঙ্কের (Variance) বিকল্প সূত্রের প্রতিপাদন (Derivation)
	
	আমরা জানি, বিন্যস্ত উপাত্তের ক্ষেত্রে ভেদাঙ্কের মূল সূত্রটি হলো:
	$$V(x) = \frac{\sum f_i (x_i - \bar{x})^2}{N}$$
	
	যেখানে, 
	$N = \sum f_i$ (মোট গণসংখ্যা)
	$\bar{x} = \frac{\sum f_i x_i}{N}$ (গাণিতিক গড়) $\implies \sum f_i x_i = N\bar{x}$
	
	#### প্রতিপাদনের ধাপসমূহ:
	
	**ধাপ ১:** প্রথমে মূল সূত্রের লবের (numerator) অংশটি নিয়ে কাজ করি:
	$$\sum f_i (x_i - \bar{x})^2$$
	
	**ধাপ ২:** বর্গের সূত্র $(a - b)^2 = a^2 - 2ab + b^2$ প্রয়োগ করে পাই:
	$$= \sum f_i (x_i^2 - 2x_i\bar{x} + \bar{x}^2)$$
	
	**ধাপ ৩:** এবার $f_i$ দ্বারা গুণ করে $\sum$ (সামেশন) আলাদা করে দিই:
	$$= \sum (f_i x_i^2) - \sum (2\bar{x} f_i x_i) + \sum (\bar{x}^2 f_i)$$
	
	**ধাপ ৪:** ধ্রুবক পদগুলোকে (যেমন $\bar{x}$ এবং $2$) সামেশন চিহ্নের বাইরে নিয়ে আসি:
	$$= \sum f_i x_i^2 - 2\bar{x} \sum f_i x_i + \bar{x}^2 \sum f_i$$
	
	**ধাপ ৫:** আমরা জানি, $\sum f_i = N$ এবং $\sum f_i x_i = N\bar{x}$। এই মানগুলো সমীকরণে বসিয়ে পাই:
	$$= \sum f_i x_i^2 - 2\bar{x} (N\bar{x}) + \bar{x}^2 (N)$$
	$$= \sum f_i x_i^2 - 2N\bar{x}^2 + N\bar{x}^2$$
	$$= \sum f_i x_i^2 - N\bar{x}^2$$
	
	**ধাপ ৬:** এবার লবের এই প্রাপ্ত মানটি ভেদাঙ্কের মূল সূত্রে ($V(x)$) বসাই:
	$$V(x) = \frac{1}{N} \left( \sum f_i x_i^2 - N\bar{x}^2 \right)$$
	
	**ধাপ ৭:** সমীকরণটি ভেঙে লিখলে $N$ কাটা যায়:
	$$V(x) = \frac{\sum f_i x_i^2}{N} - \frac{N\bar{x}^2}{N}$$
	$$V(x) = \frac{\sum f_i x_i^2}{N} - \bar{x}^2$$
	
	**ধাপ ৮:** এখন গাণিতিক গড় $\bar{x} = \frac{\sum f_i x_i}{N}$ এর মানটি পুনরায় সমীকরণে বসাই:
	$$V(x) = \frac{\sum f_i x_i^2}{N} - \left( \frac{\sum f_i x_i}{N} \right)^2$$
	$$V(x) = \frac{\sum f_i x_i^2}{N} - \frac{(\sum f_i x_i)^2}{N^2}$$
	
	**ধাপ ৯:** সবশেষে সমীকরণটি থেকে $\frac{1}{N}$ কমন নিলেই আমাদের কাঙ্ক্ষিত বিকল্প সূত্রটি পাওয়া যায়:
	$$V(x) = \frac{1}{N} \left[ \sum f_i x_i^2 - \frac{(\sum f_i x_i)^2}{N} \right]$$
	
	**(প্রমাণিত)**

# 17 November class 5
![[Stat Daily Class Note-1794905586071.webp|157]] ![[Stat Daily Class Note-1794905605442.webp|157]]  ![[Stat Daily Class Note-1794905624858.webp|158]]  

## Class Notes: Statistics - Relative Measures & Variation

## 📌 Relative Measures of Dispersion
- **Coefficient of Range:** $\frac{L - S}{L + S} \times 100\%$
- **Mid Range:** The average of the largest observation and the smallest observation.
- **Coefficient of Quartile Deviation:** $\frac{Q_3 - Q_1}{Q_3 + Q_1} \times 100\%$
- **Coefficient of Mean Deviation:** $\frac{MD \text{ of } (\bar{x})}{\bar{x}} \times 100$
- **Coefficient of Variation (C.V.):** $\frac{\sigma}{\bar{x}} \times 100\%$
  - *Definition:* The percentage ratio of the standard deviation (SD) to the arithmetic mean.

---

## ⚖️ Distinction: Standard Deviation vs. Coefficient of Variation

| Feature              | Standard Deviation (S.D.)                                     | Coefficient of Variation (Coff. of Variation)                                   |
| :------------------- | :------------------------------------------------------------ | :------------------------------------------------------------------------------ |
| **Type of Measure**  | It is an absolute measure.                                    | It is a relative measure.                                                       |
| **Units**            | It has a unit.                                                | It has no unit.                                                                 |
| **Ratio/Percentage** | It is not a ratio. It is not a percentage.                    | It is a ratio. It is a percentage.                                              |
| **Value Range**      | (Not specified in notes)                                      | Since it is a ratio, it lies between 0 - 1.                                     |
| **Comparability**    | It can be compared between 2 sets of data with the same unit. | It can be compared between 2 or more different datasets having different units. |

---

## 📝 Practice Example
**Problem Statement:**
Suppose we have the following values for salaries in thousands of dollars, shown in increasing order:
$30, 36, 47, 50, 52, 52, 56, 60, 63, 70, 70, 110$

**Find the following:**
- Maximum and minimum value
- Range
- Mean
- Median
- Mode
- $Q_1$, $Q_3$
- IQR (Interquartile Range)
- MD (Mean Deviation)
- Variance
- Coefficient of Variance (Variation)
- 5-number summary
- Mid range

---
**Tags:** #statistics #dispersion #coefficient-of-variation #standard-deviation #class-notes

# 23 November class 6


![[JPEG_20261123_230436_4816754204847746212.webp|190]]![[JPEG_20261123_230539_9056416652506753446.webp|142]]![[JPEG_20261123_230606_2307739748382005720.webp|145]]![[JPEG_20261123_230646_2387467597871336865.webp|144]]![[JPEG_20261123_230704_2981202689339178074.webp|170]]![[JPEG_20261123_230725_8535476066596916059.webp|174]] 


## Class Notes: Statistics - Dispersion, Deviation Properties & Probability

## 📐 Empirical Relations Between Measures of Dispersion
For a symmetrical or moderately skewed distribution[^33], empirical relationships connect Quartile Deviation ($QD$)[^34], Mean Deviation ($MD$)[^35], and Standard Deviation ($SD$ or $\sigma$)[^36]:

$$QD = \frac{2}{3} SD = \frac{2}{3} \sigma = \frac{2}{3} \cdot \frac{5}{4} MD$$

$$MD = \frac{4}{5} SD = \frac{4}{5} \sigma$$

$$SD = \frac{3}{2} QD = \frac{5}{4} MD$$

*(Correction Note: One line in the handwritten note repeats `SD` on the right side of the second equals sign as `= 5/4 SD`; the standard empirical relation in terms of $MD$ is $SD = \frac{5}{4} MD$.)*

### Solved Example: Finding $QD$, $MD$, and $SD$
**Given:** $Q_1 = 15$ and $Q_3 = 40$ for a symmetrical distribution.

1. **Interquartile Range ($IQR$) & Quartile Deviation ($QD$):**
   $$IQR = Q_3 - Q_1 = 40 - 15 = 25$$
   $$QD = \frac{IQR}{2} = \frac{25}{2} = 12.5$$

2. **Standard Deviation ($SD$):**
   $$SD = \frac{3}{2} \times QD = \frac{3}{2} \times 12.5 = \frac{75}{4} = 18.75$$

3. **Mean Deviation ($MD$):** *(completed)*
   Since $MD = \frac{4}{5} SD$:
   $$MD = \frac{4}{5} \times \frac{75}{4} = 15$$

---

## ➕ Summation & Deviation Identities
For $n$ observations $x_1, x_2, \dots, x_n$ with arithmetic mean $\bar{x} = \frac{1}{n}\sum_{i=1}^n x_i$:

1. **Sum of Deviations from Arithmetic Mean:**
   $$\sum_{i=1}^n (x_i - \bar{x}) = \sum_{i=1}^n x_i - \bar{x}\sum_{i=1}^n 1 = \sum_{i=1}^n x_i - \left(\frac{\sum_{i=1}^n x_i}{n}\right)n = 0$$

2. **Sum of Squared Deviations & Raw Sum of Squares ($RSS - CT$):**
   Expanding $\sum_{i=1}^n (x_i - \bar{x})^2$ gives:
   $$\sum_{i=1}^n (x_i - \bar{x})^2 = \sum_{i=1}^n (x_i^2 - 2x_i\bar{x} + \bar{x}^2) = \sum_{i=1}^n x_i^2 - 2\bar{x}\sum_{i=1}^n x_i + n\bar{x}^2$$
   Since $\sum_{i=1}^n x_i = n\bar{x}$, this simplifies to the **Raw Sum of Squares minus Correction Term ($CT$)**[^37]:
   $$\sum_{i=1}^n (x_i - \bar{x})^2 = \sum_{i=1}^n x_i^2 - \frac{\left(\sum_{i=1}^n x_i\right)^2}{n}$$
   *(Correction Note: The handwritten expansion has stray/miswritten terms in the intermediate lines marked `"Compleat the math, maybe worng written"`; the algebraic steps above show the exact derivation.)*

   - **Variance ($V(x)$ or $\sigma^2$):**
     $$V(x) = \frac{1}{n}\sum_{i=1}^n (x_i - \bar{x})^2 = \frac{1}{n}\left[\sum_{i=1}^n x_i^2 - \frac{\left(\sum_{i=1}^n x_i\right)^2}{n}\right]$$

3. **Mean Deviation Least About Median:**
   Mean deviation is least when measured from the median ($Me$) rather than another reference point such as the arithmetic mean ($\bar{x}$). Writing $|x_i - \bar{x}| = |(x_i - Me) + (Me - \bar{x})|$ shows the shift between $MD(\bar{x})$ and $MD(Me)$ (noting that $|a + b| \le |a| + |b|$ in general, so $\frac{1}{n}\sum_{i=1}^n |x_i - \bar{x}| \ge \frac{1}{n}\sum_{i=1}^n |x_i - Me|$).

---

## 🔢 First $n$ Natural Numbers: Mean, Variance, SD & CV
For the first $n$ natural numbers $1, 2, 3, \dots, n$:

- **Sum of First $n$ Natural Numbers:**
  $$\sum_{i=1}^n x_i = 1 + 2 + 3 + \dots + n = \frac{n(n+1)}{2}$$

- **Sum of Squares of First $n$ Natural Numbers:**
  $$\sum_{i=1}^n x_i^2 = 1^2 + 2^2 + 3^2 + \dots + n^2 = \frac{n(n+1)(2n+1)}{6}$$

- **Arithmetic Mean ($\bar{x}$):**
  $$\bar{x} = \frac{\sum_{i=1}^n x_i}{n} = \frac{n(n+1)}{2} \cdot \frac{1}{n} = \frac{n+1}{2}$$

- **Variance ($V(x)$):**
  $$V(x) = \frac{1}{n}\left[\frac{n(n+1)(2n+1)}{6} - \frac{\left(\frac{n(n+1)}{2}\right)^2}{n}\right] = \frac{(n+1)(n-1)}{12} = \frac{n^2 - 1}{12}$$

- **Standard Deviation ($SD$) & Coefficient of Variation ($CV$)[^38]:** *(completed)*
  $$SD = \sqrt{V(x)} = \sqrt{\frac{n^2 - 1}{12}}$$
  $$CV = \frac{SD}{\bar{x}} \times 100\% = \frac{\sqrt{\frac{n^2 - 1}{12}}}{\frac{n+1}{2}} \times 100\% = \sqrt{\frac{n-1}{3(n+1)}} \times 100\%$$

---

## 📊 Key Properties of Absolute Dispersion & Symmetrical Distribution
- **Larger vs. Smaller Spread:** Greater spread/variation in data produces larger dispersion values ($QD$, variance, $SD$), whereas high concentration or homogeneity yields smaller values ($QD$, range, variance, $SD$).
- **Identical Observations:** If all observations in a dataset are equal, there is zero variation, so every absolute measure of dispersion is **zero**.
- **Non-Negativity:** Absolute measures of dispersion are always **non-negative** ($\ge 0$; written as `"alwes posetive"` in the notes).
- **Symmetrical / Bell-Shaped Distribution:** For a bell-shaped symmetrical distribution, **$\text{Mean} = \text{Median} = \text{Mode}$**.

---

## 🎲 Introduction to Probability
Three types of probability[^39] are listed in the notes:
1. **Subjective probability** *(spelled `"Subjective prob..."`)*
2. **Empirical probability** *(spelled `"Empanical prob..."`)*
3. **Axiomatic probability** *(spelled `"Axiomatic"`)*

---

## 📌 Exam & Viva Focus
- **Must-Know Derivations:** Prove $\sum (x_i - \bar{x}) = 0$, derive the variance shortcut formula ($\text{RSS} - \text{CT}$), and derive the mean and variance of the first $n$ natural numbers ($\frac{n+1}{2}$ and $\frac{n^2-1}{12}$).
- **Conceptual Viva Points:** Why is $\sum (x_i - \bar{x}) = 0$? Why are absolute dispersion measures zero when all values are identical? What holds for $\text{Mean}$, $\text{Median}$, and $\text{Mode}$ in a symmetric bell-shaped curve?

---

## 📖 Key Definitions (Footnotes)
[^33]: **Symmetrical / Moderately Skewed Distribution:** A probability or frequency distribution that is balanced around its central peak (symmetrical, where mean, median, and mode coincide) or has mild asymmetry (moderately skewed) where standard empirical ratios among $QD$, $MD$, and $SD$ apply approximately.
[^34]: **Quartile Deviation ($QD$):** Semi-interquartile range, defined as half the difference between the third quartile ($Q_3$, 75th percentile) and first quartile ($Q_1$, 25th percentile): $QD = \frac{Q_3 - Q_1}{2}$.
[^35]: **Mean Deviation ($MD$):** The arithmetic mean of the absolute deviations of observations from a central value (such as the mean or median), measuring average distance from the center.
[^36]: **Standard Deviation ($SD$ or $\sigma$):** The positive square root of variance, measuring data spread in the same units as the original observations.
[^37]: **Correction Term ($CT$):** The adjustment term $\frac{(\sum x_i)^2}{n} = n\bar{x}^2$ subtracted from the raw sum of squares $\sum x_i^2$ to obtain the centered sum of squares $\sum (x_i - \bar{x})^2$.
[^38]: **Coefficient of Variation ($CV$):** A relative measure of dispersion expressing standard deviation as a percentage of the mean ($CV = \frac{SD}{\bar{x}} \times 100\%$), useful for comparing variability across datasets with different units or scales.
[^39]: **Probability (Subjective, Empirical, Axiomatic):** Quantitative measure of likelihood: *subjective* reflects personal judgment/belief; *empirical* comes from relative frequency in repeated experiments; *axiomatic* is defined rigorously via Kolmogorov's probability axioms.

---
**Tags:** #statistics #dispersion #variance #standard-deviation #quartile-deviation #probability #class-notes







# 24 November class 7
![[JPEG_20261124_205253_5401005581551023649.webp|146]]![[JPEG_20261124_205326_6290289306506491772.webp|142]]![[JPEG_20261124_205342_337986836068993449.webp|144]]![[JPEG_20261124_205359_5671629252352652905.webp|132]]
## Class Notes: Statistics - Curve Shape, Dispersion Formulas & Probability Fundamentals (Nov 24, 2026)

**Book Reference:** *Fundamentals of Probability* by Monoranjan / Monendra Kumar Roy (written as `"Fundamental of probability - monendro kumer roy"`)

---

## 📈 Curve Shape Characteristics & Empirical Intervals
For a normal / bell-shaped distribution, symmetric intervals around the mean ($\bar{x}$) capture approximate proportions of observations:
- $\bar{x} \pm QD$ includes **$50\%$** of observations (corresponding to quartiles $Q_1$ and $Q_3$).
- $\bar{x} \pm MD$ includes approximately **$57.51\%$** of observations.
- $\bar{x} \pm SD$ includes approximately **$68.27\%$** of observations.


**Empirical Rule (68–95–99.7 / "Almost All"):**
- $\bar{x} \pm \sigma$ contains approximately **$68\%$** of observations.
- $\bar{x} \pm 2\sigma$ contains approximately **$95\%$** of observations.
- $\bar{x} \pm 3\sigma$ contains **almost all** ($\approx 99.7\%$) of observations.
![[Stat Daily Class Note-1796661899209.webp|236]]
### Symmetry vs. Skewness ($\beta_1$)
- **Symmetrical Distribution:** $\text{Mean} = \text{Median} = \text{Mode}$ (and $Q_1, Q_3$ are equidistant from $Me, Q_2$).
- **Negatively Skewed ($-$ skewed, $\beta_1 < 0$):** Tail extends to the left; $\text{Mode} > \text{Median} > \text{Mean}$. *(Correction note: Handwritten arrow in the diagram shows $\beta_1 < 0$ for negative skewness.)*
- **Positively Skewed ($+$ skewed, $\beta_1 > 0$):** Tail extends to the right; $\text{Mean} > \text{Median} > \text{Mode}$.

---

## 🧮 Dispersion & Variance Summary Formulas
- **Coefficient of Variation ($CV$):**
  $$CV = \frac{\sigma}{\bar{x}} \times 100\%$$
  *(Note: In the handwritten note, `x 100` is written without the `%` symbol; multiplying by $100$ expresses $CV$ as a percentage.)*
- **Population / Unbiased-by-$n$ Variance ($\sigma^2$):**
  $$\sigma^2 = \frac{1}{n}\sum_{i=1}^n (x_i - \bar{x})^2 = \frac{1}{n}\left[\sum_{i=1}^n x_i^2 - \frac{\left(\sum_{i=1}^n x_i\right)^2}{n}\right]$$
- **Summary Calculation Checklist:** To compute variance using the shortcut formula, find $\sum x_i^2$, $\sum x_i$, and $n$.

---

## 🎲 Probability: Core Concepts & Approaches

### Probability vs. Possibility
- **Probability:** Quantitative measure of how likely an event is to occur; it *may or may not happen* (`may be happne or not`).
- **Possibility:** Conceptual feasibility of an outcome occurring (*must happen* / logically possible outcome in the sample space, written as `"must happne"` in the note).

### Approaches to Defining Probability
1. **Classical Probability** (also called *a priori* / statistical or frequency probability under equally likely outcomes)[^40]
2. **Empirical Probability** (experimental / relative-frequency approach)[^41]
3. **Subjective Probability** (degree of personal belief / judgment)[^42]
4. **Axiomatic Probability** (formal set-theoretic foundation using Kolmogorov's axioms)[^43]

### Experiments, Trials & Sample Space
- **Types of Experiment:**
  - *Absolute experiment*
  - *Comparative experiment*
  - *Random experiment*[^44]
- **Trial vs. Experiment:** A *trial* is a single performance/execution of an experiment, whereas an *experiment* is a process generating well-defined outcomes.
- **Sample Space ($\Omega$ or $S$):** The set of all possible sample points ($\{\omega_1, \omega_2, \omega_3, \omega_4, \dots\}$)[^45]:
  - **1 Coin Throw:** $\Omega = \{H, T\}$ ($2$ outcomes)
  - **2 Coin Throws:** $\Omega = \{HH, HT, TH, TT\}$ ($4$ outcomes)
  - **Die Throw** *(written as `"Dies throw"`)*: $\Omega = \{1, 2, 3, 4, 5, 6\}$ ($6$ outcomes)
  - **Drawing a Marble** from a bag
  - **Drawing a Card** from a standard deck ($52$ cards)

---

## 📌 Events & Properties of Probability
- **Simple vs. Compound Event:** A *simple (elementary) event* consists of a single sample point, while a *compound (composite) event* consists of two or more sample points.
- **Types of Events:**
  - **Mutually Exclusive Events:** Two events $A$ and $B$ are mutually exclusive if they cannot occur simultaneously ($A \cap B = \emptyset$, so $P(A \cap B) = 0$)[^46].
  - **Equally Likely Events:** Two or more events are equally likely if they have the same probability of occurring[^47].
  - **Independent Events:** Events where the occurrence of one does not affect the probability of the other ($P(A \cap B) = P(A)P(B)$)[^48].
  - **Exhaustive Events:** A set of events whose union covers the entire sample space ($\bigcup A_i = \Omega$)[^49].

### Fundamental Properties of Probability
For any event $A$:
1. **Non-negativity:** Probability cannot be negative ($P(A) \ge 0$).
2. **Boundedness:** Probability lies between $0$ and $1$:
   $$0 \le P(A) \le 1$$
3. **Total Probability:** The probability of the sure/certain event (entire sample space) equals unity ($1$):
   $$P(\Omega) = 1$$

---

## 📌 Exam & Viva Focus
- **Study Checklist (`সংজ্ঞা, example, সুবিধা, অসুবিধা`):** For every probability definition and approach (classical, empirical, subjective, axiomatic) and event type, prepare: **(1) formal definition, (2) concrete example, (3) advantages/merits, and (4) limitations/demerits**.
- **Skewness Ordering:** Be careful not to mix up left/negative skew ($\text{Mean} < \text{Median} < \text{Mode}$, $\beta_1 < 0$) and right/positive skew ($\text{Mean} > \text{Median} > \text{Mode}$, $\beta_1 > 0$).
- **Core Probability Bounds:** Always state $0 \le P(A) \le 1$ and $P(\text{Sample Space}) = 1$.

---

## 📖 Key Definitions (Footnotes)
[^40]: **Classical Probability:** Defines the probability of an event $A$ as the ratio of the number of favorable outcomes ($n_A$) to the total number of equally likely, mutually exclusive outcomes ($N$) in the sample space: $P(A) = \frac{n_A}{N}$.
[^41]: **Empirical (Experimental) Probability:** Estimates the probability of an event as the limiting relative frequency $\frac{n_A}{n}$ when a random experiment is repeated a large number of times ($n$) under identical conditions.
[^42]: **Subjective Probability:** A probability assignment based on an individual's personal judgment, experience, or expert opinion rather than repeatable frequencies or symmetry.
[^43]: **Axiomatic Probability:** A rigorous mathematical framework introduced by Andrey Kolmogorov where probability is a set function $P$ defined on events satisfying non-negativity, unit total measure ($P(\Omega)=1$), and countable additivity for mutually exclusive events.
[^44]: **Random Experiment:** A repeatable process or observation whose outcome cannot be predicted with certainty in advance, although the set of all possible outcomes (sample space) is known.
[^45]: **Sample Space ($\Omega$):** The set of all possible elementary outcomes of a random experiment.
[^46]: **Mutually Exclusive Events:** Events that share no common outcomes ($A \cap B = \emptyset$), meaning if one happens, the other cannot happen in the same trial.
[^47]: **Equally Likely Events:** Outcomes or events that have the exact same chance of occurring given the available evidence or symmetry.
[^48]: **Independent Events:** Events where knowing one occurred does not change the probability of the other ($P(A \mid B) = P(A)$).
[^49]: **Exhaustive Events:** A collection of events whose union accounts for every possible outcome in the sample space.

---
**Tags:** #statistics #probability #skewness #empirical-rule #variance #sample-space #events #class-notes

# 26 November class 8
![[IMG_20261128_062135.webp|189]]![[IMG_20261128_062144.webp|189]]![[IMG_20261128_062152.webp|190]] 

## Class Notes: Statistics - Dispersion of Two Values, Probability & Random Variables (Nov 26, 2026)

## 📏 Range, Mean Deviation & Standard Deviation for Two Values
Consider two non-negative observations $x_1$ and $x_2$ such that $x_2 > x_1$:

1. **Range ($R$):**
   $$R = x_2 - x_1$$

2. **Arithmetic Mean ($\bar{x}$) & Mean Deviation ($MD$):**
   $$\bar{x} = \frac{x_1 + x_2}{2}$$
   $$MD(\bar{x}) = \frac{1}{2}\left(|x_1 - \bar{x}| + |x_2 - \bar{x}|\right) = \frac{1}{2}\left(\left|\frac{x_1 - x_2}{2}\right| + \left|\frac{x_2 - x_1}{2}\right|\right) = \frac{|x_1 - x_2|}{2} = \frac{R}{2}$$
   *(Correction note: Because $x_2 > x_1$, $x_1 - \bar{x} = -\frac{x_2 - x_1}{2}$ and $x_2 - \bar{x} = +\frac{x_2 - x_1}{2}$; taking absolute values gives $\frac{R}{2}$ cleanly.)*

3. **Variance ($\sigma^2$) & Standard Deviation ($\sigma$):**
   $$\sigma^2 = \frac{1}{2}\left[(x_1 - \bar{x})^2 + (x_2 - \bar{x})^2\right] = \frac{1}{2}\left[\left(-\frac{R}{2}\right)^2 + \left(\frac{R}{2}\right)^2\right] = \frac{1}{2}\left(\frac{R^2}{4} + \frac{R^2}{4}\right) = \frac{R^2}{4}$$
   $$\sigma = \sqrt{\frac{R^2}{4}} = \frac{R}{2}$$

- **Comment on the Two-Observation Result:** For any two distinct observations, the mean deviation about the mean and the standard deviation are both equal to **half of the range** ($\frac{R}{2}$), and their squared deviations about the mean are equal in magnitude ($\frac{R^2}{4}$ each).

---

## 🎲 Sample Spaces, Exhaustive Events & Classical Probability

### Coin-Toss Outcomes & Sample Space Size ($2^k$)
The notes tabulate outcomes for coin throws (written as $2^0$, $2^1$, $2^2$ in the third column, representing $1$, $2$, and $3$ coins):
- **1 Coin ($2^1 = 2$ outcomes):** $\{H, T\}$
- **2 Coins ($2^2 = 4$ outcomes):** $\{HH, HT, TH, TT\}$
- **3 Coins ($2^3 = 8$ outcomes):** $\{HHH, HHT, HTH, HTT, THH, THT, TTH, TTT\}$

### Exhaustive Events & Classical Definition of Probability
- **Exhaustive Event :** The totality of all possible outcomes/events in a sample space.
- **Classical Probability Formula:** Let $A$ be an event, $m$ be the number of favorable cases, and $n$ be the total number of equally likely, mutually exclusive cases:
  $$P(A) = \frac{m}{n}$$
- **Validity Conditions for a Probability Function:**
  1. $P(x) \ge 0$ (non-negativity; note: in the handwritten box the inequality sign is slightly overdrawn, but valid probabilities are always $\ge 0$)
  2. $\sum P(x_i) = 1$ (total probability across all mutually exclusive, exhaustive outcomes equals $1$)

---

## 📊 Random Variables & Binomial Distribution

### Types of Random Variables ($X$)
- **Discrete Random Variable:** Takes countable values; described by a **Probability Mass Function (PMF)**, $P(x)$.
- **Continuous Random Variable:** Takes values over a continuous interval; described by a **Probability Density Function (PDF)**, $f(x)$.
### Bernoulli Trials & Binomial Probability Formula
For $n$ independent **Bernoulli trials** (`Barnuli trail` in the notes), each with probability of success $p$ and probability of failure $q = 1 - p$:
- **Binomial Expansion Identity:**
  $$(p + q)^n = q^n + \binom{n}{1}q^{n-1}p + \binom{n}{2}q^{n-2}p^2 + \dots + p^n$$
 
- **Binomial PMF (Probability of $x$ successes in $n$ trials):**
  $$P(x) = \binom{n}{x} p^x q^{n-x} \quad (\text{written as } {}^nC_x p^x q^{n-x})$$
- **Note on Handwritten Lines:** For a binomial distribution, $P(1) = \binom{n}{1}p^1 q^{n-1} = n p q^{n-1}$ (probability of $1$ success) and $P(2) = \binom{n}{2}p^2 q^{n-2}$ (probability of $2$ successes).

- **Drawback Noted (`Drawback: only for fabourable cases`):** Classical probability (`m/n`) requires identifying favorable and total equally likely outcomes explicitly, which becomes impractical or inapplicable when outcomes are not equally likely or cannot be enumerated cleanly.

---

## 📌 Exam, Viva & Actionable Study Tips
- **High-Yield Proof:** Practice proving that for two observations $x_2 > x_1$, $MD(\bar{x}) = \frac{R}{2}$ and $\sigma = \frac{R}{2}$.
- **Viva Question:** *Why is $\sum P(x_i) = 1$ required for a valid discrete probability distribution?* Because the sample space is exhaustive—every trial must result in one of the mutually exclusive elementary outcomes, so the sum of their probabilities must equal $1$.
- **Actionable Study Tip:** Write out the binomial probability formula $P(x) = \binom{n}{x} p^x q^{n-x}$ alongside the expansion $(q+p)^n$ and verify that for $p + q = 1$, $\sum_{x=0}^n P(x) = (p+q)^n = 1^n = 1$.

---

## 📖 Key Definitions (Footnotes)
[^50]: **Range ($R$):** The difference between the largest and smallest observations in a dataset ($R = x_{\max} - x_{\min}$), measuring total spread.
[^51]: **Exhaustive Events:** A set of events whose union includes every possible outcome of a random experiment so that at least one event in the collection is guaranteed to occur.
[^52]: **Random Variable ($X$):** A real-valued function defined on a sample space that assigns a numerical value to each outcome of a random experiment.
[^53]: **Probability Mass Function (PMF):** A function $P(x) = P(X = x)$ giving the exact probability that a discrete random variable equals a specific value $x$, satisfying $P(x) \ge 0$ and $\sum_x P(x) = 1$.
[^54]: **Probability Density Function (PDF):** A non-negative function $f(x)$ describing a continuous random variable such that the area under $f(x)$ over an interval $[a, b]$ equals $P(a \le X \le b)$ and $\int_{-\infty}^{\infty} f(x)\,dx = 1$.
[^55]: **Bernoulli Trial:** A random experiment with exactly two mutually exclusive possible outcomes—typically termed "success" (with probability $p$) and "failure" (with probability $q = 1 - p$).
[^56]: **Binomial Distribution:** The discrete probability distribution of the number of successes $x$ in $n$ independent, identical Bernoulli trials, given by $P(x) = \binom{n}{x}p^x q^{n-x}$ for $x = 0, 1, \dots, n$.

---
**Tags:** #statistics #dispersion #range #standard-deviation #probability #random-variable #binomial-distribution #class-notes

# 30 November class 9
![[Stat Daily Class Note-1796135168519.webp|149]]![[Stat Daily Class Note-1796135198591.webp|142]] ![[Stat Daily Class Note-1796135223097.webp|141]] ![[Stat Daily Class Note-1796135398492.webp|303]] ![[Stat Daily Class Note-1796135438102.webp|358]] 
## Class Notes: Statistics - Expectation, Variance, Conditional Probability & 3-Child Family Example

## 📐 Probability Functions & Expectation
A probability function $f(x)$ (PMF for discrete $X$, PDF for continuous $X$)[^57] satisfies:
1. $f(x) \ge 0$ for all $x$
2. $\sum_x P(x) = 1$ (discrete) or $\int_{-\infty}^{\infty} f(x)\,dx = 1$ (continuous)

### Mathematical Expectation ($E(X)$) & Variance ($V(X)$)
- **Discrete Random Variable $X$** with values $x_1, x_2, \dots, x_n$ and probabilities $P(x_1), P(x_2), \dots, P(x_n)$:
  $$E(X) = \sum_{i=1}^{n} x_i P(x_i)$$
  For a function $g(X)$:
  $$E[g(X)] = \sum g(x) P(x)$$
  *(Note: The handwritten formula $E(g(x)) = \sum g(x) P(x)$ is a function of a random variable, written as $E[g(X)]$.)*

- **Continuous Random Variable $X$** with PDF $f(x)$ on $[a, b]$:
  $$E(X) = \int_{a}^{b} x\,f(x)\,dx \quad \left(\text{or } \int_{-\infty}^{\infty} x\,f(x)\,dx \text{ over the full support}\right)$$

- **Variance ($V(X)$):**
  $$V(X) = E(X^2) - [E(X)]^2$$
  *(provided the expectations exist)*

---

## 🔗 Conditional Probability & Independence
For two events $A$ and $B$ with $P(B) > 0$ and $P(A) > 0$
- **Conditional Probability of $A$ given $B$:**
  $$P(A \mid B) = \frac{P(A \cap B)}{P(B)} = \frac{P(AB)}{P(B)}$$
- **Conditional Probability of $B$ given $A$:**
  $$P(B \mid A) = \frac{P(A \cap B)}{P(A)} = \frac{P(AB)}{P(A)}$$
- **Independent Events:** If $A$ and $B$ are independent, $P(AB) = P(A \cap B) = P(A)P(B)$, so $P(B \mid A) = \frac{P(A)P(B)}{P(A)} = P(B)$. *(Correction note: On the handwritten sheet, the top-right box shows `P(AB) = P(A \cap B) = P(A) \cdot P(B)` as a general independence relation; conditional probability `P(A|B) = P(AB)/P(B)` holds generally whenever $P(B) > 0$.)*

- **Joint / Marginal Context on Board:** For a joint density $f(x, y) \ge 0$ with $\iint f(x, y)\,dx\,dy = 1$, marginal densities are obtained by integrating over the other variable, e.g., $g(x) = \int f(x, y)\,dy$.

---

## 👨‍👩‍👧‍👦 Solved Problem: Family with $3$ Children (`3 children` / `No. of boy`)
Consider a family with **$3$ children** (each child equally likely to be a Boy `B` or Girl `G`, so $2^3 = 8$ equally likely sample points, each with probability $\frac{1}{8}$)

1. **Sample Space ($\Omega$):**
   $$\Omega = \{BBB, BBG, BGB, GBB, GBG, GGB, BGG, GGG\}$$
   *(Note: In the handwritten problem text, `"3 children"` is slightly smudged/written near `"5 children"`, while the sample space and table explicitly list all **$8$** outcomes of **$3$ children**—`BBB` through `GGG`.)*

2. **Random Variable $X$ = Number of Boys in the Family ($x \in \{0, 1, 2, 3\}$):**

| Sample Point ($\omega_i$) | $P(\omega_i)$ | No. of Boys ($X$) | $x$ | $P(X = x)$ | $x \cdot P(X = x)$ | $x^2 \cdot P(X = x)$ |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| $\omega_1: BBB$ | $1/8$ | $3$ | $3$ | $1/8$ | $3 \times \frac{1}{8} = \frac{3}{8}$ | $9 \times \frac{1}{8} = \frac{9}{8}$ |
| $\omega_2: BBG$ | $1/8$ | $2$ | $2$ | $3/8$ | $2 \times \frac{3}{8} = \frac{6}{8}$ | $4 \times \frac{3}{8} = \frac{12}{8}$ |
| $\omega_3: BGB$ | $1/8$ | $2$ | — | — | — | — |
| $\omega_4: GBB$ | $1/8$ | $2$ | — | — | — | — |
| $\omega_5: GBG$ | $1/8$ | $1$ | $1$ | $3/8$ | $1 \times \frac{3}{8} = \frac{3}{8}$ | $1 \times \frac{3}{8} = \frac{3}{8}$ |
| $\omega_6: GGB$ | $1/8$ | $1$ | — | — | — | — |
| $\omega_7: BGG$ | $1/8$ | $1$ | — | — | — | — |
| $\omega_8: GGG$ | $1/8$ | $0$ | $0$ | $1/8$ | $0 \times \frac{1}{8} = 0$ | $0 \times \frac{1}{8} = 0$ |
| **Total** | **$1$** | — | — | **$\sum P(x) = 1$** | **$\sum x P(x) = \frac{12}{8} = 1.5$** | **$\sum x^2 P(x) = \frac{24}{8} = 3$** |[cite: 40, 42]

*(Correction note: On the whiteboard in the last image, the first row of $P(X=x)$ is temporarily written as `1/8` in one column and `2` has `1/8` next to it, while the `x \cdot P(x)` column (`3/8`, `6/8`, `3/8`, `0`) and `x^2 \cdot P(x)` column (`9/8`, `12/8`, `3/8`, `0`) properly use $P(X=2) = \frac{3}{8}$ and $P(X=1) = \frac{3}{8}$, giving $\sum x P(x) = \frac{12}{8}$ and $\sum x^2 P(x) = \frac{24}{8} = 3$.)*

3. **Expectation & Variance of $X$:**
   - **Expectation:**
     $$E(X) = \sum x P(x) = \frac{12}{8} = 1.5$$
   - **Second Moment:**
     $$E(X^2) = \sum x^2 P(x) = \frac{9}{8} + \frac{12}{8} + \frac{3}{8} + 0 = \frac{24}{8} = 3$$
   - **Variance:**
     $$V(X) = E(X^2) - [E(X)]^2 = 3 - (1.5)^2 = 3 - 2.25 = 0.75 \quad \left(\text{or } \frac{3}{4}\right)$$

---

## 📌 Exam, Viva & Actionable Study Tips
- **High-Yield Exam Problem:** Be able to construct the full PMF table for $X$ = number of boys/heads in $3$ trials and compute $E(X) = 1.5$, $E(X^2) = 3$, and $V(X) = 0.75$.
- **Viva Questions:**
  - *State the formula for variance in terms of expectation:* $V(X) = E(X^2) - [E(X)]^2$.
  - *Define conditional probability $P(A \mid B)$:* It is the probability of event $A$ occurring given that event $B$ has already occurred, equal to $\frac{P(A \cap B)}{P(B)}$ for $P(B) > 0$.
- **Actionable Study Tip:** Practice building PMF tables from scratch by listing all sample points first, assigning $P(\omega_i)$, grouping by $X = x$, and verifying $\sum P(x) = 1$ before computing $E(X)$ and $V(X)$.

---

## 📖 Key Definitions (Footnotes)
[^57]: **Probability Function (PMF / PDF):** A non-negative function describing how probability is distributed across values of a random variable—as a Probability Mass Function $P(x)$ for discrete variables (summing to $1$) or a Probability Density Function $f(x)$ for continuous variables (integrating to $1$).
[^58]: **Mathematical Expectation ($E(X)$):** The probability-weighted average (mean) of a random variable $X$, given by $\sum x P(x)$ for discrete $X$ and $\int x f(x)\,dx$ for continuous $X$.
[^59]: **Conditional Probability ($P(A \mid B)$):** The probability that event $A$ occurs given that event $B$ has occurred, defined as $\frac{P(A \cap B)}{P(B)}$ when $P(B) > 0$.

---
**Tags:** #statistics #expectation #variance #conditional-probability #probability-distribution #random-variable #class-notes






# 1 December class 10
![[Stat Daily Class Note-1796135950732.webp|154]] ![[Stat Daily Class Note-1796136003166.webp|150]] ![[Stat Daily Class Note-1796136027503.webp|143]] ![[Stat Daily Class Note-1796136071788.webp|154]] ![[Stat Daily Class Note-1796136093789.webp|156]]

## Class Notes: Statistics - Probability Laws, Two-Dice Experiment, Expectation & Variance

## 📐 Empirical / Limiting Probability & Subjective Notes
- **Limiting Relative Frequency:**
  $$P(A) = \lim_{n \to \infty} \frac{m}{n} < \infty$$
  where $m$ is the number of occurrences of event $A$ in $n$ trials.
- **Subjective Probability & Inequalities:** Subjective probability reflects personal judgment/belief. The inequalities shown ($A + B > C$, $B + C > A$, $P + C > B$, along with `{1, 2}` under `Adjustic / Total Probability`) serve as general relational/consistency inequalities or notation notes from lecture.

---

## ➕ Laws of Probability (Addition & Multiplication)

### 1. Law of Addition
- **General Addition Rule (Any Two Events $A$ and $B$):**
  $$P(A \cup B) = P(A) + P(B) - P(A \cap B)$$
  *(Correction note: The first image states `"suppose A and B are two mutually exclusive events"` before writing `P(A \cup B) = P(A) + P(B) - P(A \cap B)`. For **mutually exclusive** events, $P(A \cap B) = 0$, so $P(A \cup B) = P(A) + P(B)$. The subtraction term $-P(A \cap B)$ applies when events are **not** mutually exclusive.)*
- **Addition Rule for Three Events ($A, B, C$):**
  $$P(A \cup B \cup C) = P(A) + P(B) + P(C) - P(A \cap B) - P(B \cap C) - P(A \cap C) + P(A \cap B \cap C)$$
  *(Correction note: In the top line of the second image, `+ P(C)` has a pen stroke over the plus sign; the standard inclusion–exclusion formula includes $+ P(C)$.)*
- **Set / Venn Diagram Derivation:**
  From a Venn diagram in sample space $S$:
  $$n(A \cup B) = n(A) + n(B) - n(A \cap B)$$
  *(Correction note: The handwritten line `n(A \cup B) = n(A) + n(B) + (A \cap B)` has `+` before `(A \cap B)` and omits `n( )` on the intersection term, whereas the subsequent division line shows subtraction leading to $P(A \cup B) = P(A) + P(B) - P(A \cap B)$.)*
  Dividing both sides by $N(S)$ (total number of equally likely outcomes):
  $$\frac{n(A \cup B)}{N(S)} = \frac{n(A)}{N(S)} + \frac{n(B)}{N(S)} - \frac{n(A \cap B)}{N(S)} \implies P(A \cup B) = P(A) + P(B) - P(A \cap B)$$

### 2. Law of Multiplication
- **Conditional Probability Forms:**
  $$P(A \mid B) = \frac{P(A \cap B)}{P(B)} \quad (P(B) > 0), \qquad P(B \mid A) = \frac{P(A \cap B)}{P(A)} \quad (P(A) > 0)$$
- **Multiplicative Law:**
  - For dependent events: $P(A \cap B) = P(A)\,P(B \mid A) = P(B)\,P(A \mid B)$.
  - For **independent** events: $P(A \cap B) = P(A)\,P(B)$.
  - *(Note on sample values written beside the formulas: `P(A) = 0.7`, `P(B) = 0.4`, `P(AB) = 0.6` are inconsistent for independent events since $0.7 \times 0.4 = 0.28 \neq 0.6$, and also exceed $\min(P(A), P(B)) = 0.4$; for any valid events $A$ and $B$, $P(A \cap B) \le \min[P(A), P(B)]$.)*

---

## 🎲 Experiment: Throwing Two Dice (`Red (R)` & `White (W)`)
When $n$ fair six-sided dice are thrown, the total number of outcomes is $6^n$. For **two dice** ($n = 2$), there are $6^2 = 36$ equally likely sample points:
$$S = \{(i, j) : i, j \in \{1, 2, 3, 4, 5, 6\}\}$$
Let $X$ = uppermost face of the red die ($R$) and $Y$ = uppermost face of the white die ($W$).

1. **Same Face ($X = Y$):**
   - Outcomes: $\{(1,1), (2,2), (3,3), (4,4), (5,5), (6,6)\}$ — **$6$** outcomes
   - Probability:
     $$P(X = Y) = \frac{6}{36} = \frac{1}{6}$$

2. **Red Die Greater Than White Die ($X > Y$):**
   - Favorable pairs $(X, Y)$ with $X > Y$:
     - $X=2$: $(2,1)$ [1]
     - $X=3$: $(3,1), (3,2)$ [2]
     - $X=4$: $(4,1), (4,2), (4,3)$ [3]
     - $X=5$: $(5,1), (5,2), (5,3), (5,4)$ [4]
     - $X=6$: $(6,1), (6,2), (6,3), (6,4), (6,5)$ [5]
   - Total favorable outcomes = $1 + 2 + 3 + 4 + 5 = \mathbf{15}$.
   - Probability:
     $$P(X > Y) = \frac{15}{36} = \frac{5}{12}$$

3. **Sum At Least $7$ ($X + Y \ge 7$) *(Completed)*:**
   - Favorable pairs with $X + Y \ge 7$:
     $(1,6), (2,5), (2,6), (3,4), (3,5), (3,6), (4,3), (4,4), (4,5), (4,6), (5,2), (5,3), (5,4), (5,5), (5,6), (6,1), (6,2), (6,3), (6,4), (6,5), (6,6)$ — **$21$** outcomes.
   - Probability:
     $$P(X + Y \ge 7) = \frac{21}{36} = \frac{7}{12}$$

### Expectation & Variance of a Single Die ($X \in \{1, 2, 3, 4, 5, 6\}$, each with $P(x) = \frac{1}{6}$)
- **Expectation ($E(X)$):**
  $$E(X) = \sum_{x=1}^{6} x\,P(x) = \frac{1}{6}(1 + 2 + 3 + 4 + 5 + 6) = \frac{1}{6} \cdot \frac{6(7)}{2} = \frac{21}{6} = 3.5$$
- **Second Moment ($E(X^2)$):**
  $$E(X^2) = \sum_{x=1}^{6} x^2\,P(x) = \frac{1}{6}(1^2 + 2^2 + 3^2 + 4^2 + 5^2 + 6^2) = \frac{1}{6} \cdot \frac{6(6+1)(2\times 6 + 1)}{6} = \frac{7 \times 13}{6} = \frac{91}{6} \approx 15.1667$$
  *(Correction note: In the handwritten calculation, the numerator is written as `(2n + 1) x 21` instead of `(2n + 1) x 7` or `n(n+1)(2n+1)/6`; the exact value of $\frac{1^2+2^2+3^2+4^2+5^2+6^2}{6} = \frac{91}{6}$ is **$15.1667$** ($\approx 15.17$)).*
- **Variance ($V(X)$):**
  $$V(X) = E(X^2) - [E(X)]^2 = \frac{91}{6} - (3.5)^2 = 15.1667 - 12.25 = 2.9167 \quad \left(\frac{35}{12} \approx 2.92\right)$$

---

## 📋 Contingency Table Example, Urn/Ball Probability & Bayes' Theorem

### 1. $2 \times 2$ Contingency Table ($F, \bar{F}$ vs. $C, \bar{C}$)
From the table with total $N = 100$:

| Event | $C$ | $\bar{C}$ | Row Total |
| :--- | :---: | :---: | :---: |
| **$F$** | $40$ | $10$ | **$50$** |
| **$\bar{F}$** | $20$ | $30$ | **$50$** |
| **Column Total** | **$60$** | **$40$** | **$100$** |

- $P(F) = \frac{50}{100} = 0.5$
- $P(C) = \frac{60}{100} = 0.6$ *(Correction note: The handwritten note writes `P(C) = 50/100`, whereas the `C` column total in the table is **$60$**, giving $P(C) = \frac{60}{100} = 0.6$.)*
- $P(\bar{F} \cap \bar{C}) = \frac{30}{100} = 0.3$
- **Complement / Union Note:** By De Morgan's law, $\overline{F \cap C} = \bar{F} \cup \bar{C}$, so $P(F \cap C) = 1 - P(\overline{F \cap C}) = 1 - P(\bar{F} \cup \bar{C})$. In the table directly, $n(F \cap C) = 40$, so the exact value of $P(F \cap C)$ is $\frac{40}{100} = 0.4$ (whereas $1 - P(\bar{F} \cap \bar{C}) = 1 - 0.3 = 0.7$ equals $P(\overline{\bar{F} \cap \bar{C}}) = P(F \cup C)$).

### 2. Drawing $1$ Ball from a Box (`3R, 4W, 3B`)
- Total balls = $3\text{ Red} + 4\text{ White} + 3\text{ Blue} = 10$ balls.
- Probability of drawing $1$ Blue ball (`P(1B)`):
  $$P(1B) = \frac{\binom{3}{1}}{\binom{10}{1}} = \frac{3}{10} = 0.3$$

### 3. Bayes' Theorem Overview
- **Bayes' Theorem**[^60] updates probabilities when new evidence is observed, connecting **Prior Probability**[^61] (initial probability before new data) to **Posterior Probability**[^62] (revised probability after accounting for evidence).

---

## 📌 Exam, Viva & Actionable Study Tips
- **High-Priority Exam Topics:** Addition rule ($P(A \cup B) = P(A) + P(B) - P(A \cap B)$ and 3-event form), conditional/multiplicative probability, two-dice outcome probabilities, expectation & variance of a die ($E(X) = 3.5$, $V(X) = \frac{35}{12} \approx 2.92$), and prior vs. posterior probability in Bayes' theorem.
- **Actionable Study Tip:** Always verify marginal totals from a contingency table before computing probabilities ($P(C) = 60/100 = 0.6$) and double-check fraction arithmetic on a single die ($\frac{91}{6} - \frac{49}{4} = \frac{182 - 147}{12} = \frac{35}{12} \approx 2.9167$).

---

## 📖 Key Definitions (Footnotes)
[^60]: **Bayes' Theorem:** A fundamental probability rule expressing the conditional probability of an event given observed evidence in terms of prior probabilities and likelihoods: $P(A_i \mid B) = \frac{P(A_i)\,P(B \mid A_i)}{\sum_j P(A_j)\,P(B \mid A_j)}$.
[^61]: **Prior Probability:** The initial probability assigned to an event or hypothesis before taking new experimental or observational evidence into account.
[^62]: **Posterior Probability:** The updated probability of an event or hypothesis calculated after incorporating new evidence via Bayes' theorem.

---
**Tags:** #statistics #probability #addition-rule #multiplication-rule #two-dice #expectation #variance #contingency-table #bayes-theorem #class-notes

# 6 December class 11 
![[IMG_20261207_093242.webp|155]]![[IMG_20261207_093229.webp|161]]![[IMG_20261207_093222.webp|167]]

## Class Notes: Statistics - Total Probability, Conditional Probability & Bayes' Theorem (Ch. 4 / p. 117)

## 🌐 Law of Total Probability
Suppose $B_1, B_2, \dots, B_n$ form a partition of the sample space $\Omega$ (mutually exclusive and exhaustive events with $P(B_i) > 0$). For any event $A$ in $\Omega$, $A$ can be decomposed across the partition[cite: 45]:
$$A = A \cap \Omega = A \cap \left(\bigcup_{i=1}^{n} B_i\right) = \bigcup_{i=1}^{n} (A \cap B_i)$$
*(Note: The handwritten derivation writes $A=A\Omega = A \cup \Omega$ on the second line before substituting $\Omega = B_1 \cup B_2 \cup \dots \cup B_n$; in set theory, $A = A \cap \Omega$, and intersecting $A$ with the union $\bigcup_{i=1}^n B_i$ gives $\bigcup_{i=1}^n (A \cap B_i)$.)*[cite: 45]

Since the events $A \cap B_i$ are mutually exclusive, taking probabilities gives:
$$P(A) = \sum_{i=1}^{n} P(A \cap B_i) = \sum_{i=1}^{n} P(B_i)\,P(A \mid B_i)$$[cite: 45]

---

## 🔗 Conditional Probability, Multiplication Rule & Probability Space

### Core Conditional & Multiplication Formulas
For two events $A$ and $B$:
- **Conditional Probability:**
  $$P(A \mid B) = \frac{P(A \cap B)}{P(B)} \quad (P(B) > 0), \qquad P(B \mid A) = \frac{P(A \cap B)}{P(A)} \quad (P(A) > 0)$$
- **Multiplicative Law (Product Rule):**
  $$P(A \cap B) = P(A \mid B)\,P(B) = P(B \mid A)\,P(A)$$[cite: 46]

### Probability Space Notation
- **Sample Space:** $\Omega$ (written as `= \omega` in the notes)[cite: 46]
- **Event:** A subset of the sample space (written as `= A`)[cite: 46]
- **Probability Space:** A triple $(\Omega, \mathcal{F}, P)$ (written in the notes as `\{\omega, A, P[\cdot]\}` where $\mathcal{F}$ is the event $\sigma$-algebra)[cite: 46]

---

## 🎯 Bayes' Theorem
Let $B_1, B_2, \dots, B_n$ be a partition of a probability space into $n$ mutually exclusive and exhaustive events with $P(B_i) > 0$, and let $A$ be any event with $P(A) > 0$. The posterior probability of $B_k$ given $A$ is[cite: 46]:
$$P(B_k \mid A) = \frac{P(B_k \cap A)}{P(A)} = \frac{P(B_k)\,P(A \mid B_k)}{\sum_{i=1}^{n} P(B_i)\,P(A \mid B_i)}$$[cite: 46]

---

## 📚 Solved Problem: Class of $120$ Students (English & French)

**Problem Statement:** In a class of $120$ students, $60$ are studying English ($E$), $50$ are studying French ($F$), and $20$ are studying both English and French ($E \cap F$). If a student is selected at random, find the probability that the student is studying **English**, given that they are studying **French**—i.e., $P(E \mid F)$[cite: 47].

### Counts & $2 \times 2$ Contingency Table
Total students $N = 120$[cite: 47].
- $n(E) = 60 \implies n(\bar{E}) = 120 - 60 = 60$[cite: 47]
- $n(F) = 50 \implies n(\bar{F}) = 120 - 50 = 70$[cite: 47]
- $n(E \cap F) = 20$[cite: 47]
- Remaining cells from inclusion–exclusion:
  - $n(E \cap \bar{F}) = n(E) - n(E \cap F) = 60 - 20 = 40$[cite: 47]
  - $n(\bar{E} \cap F) = n(F) - n(E \cap F) = 50 - 20 = 30$[cite: 47]
  - $n(\bar{E} \cap \bar{F}) = N - [n(E \cap F) + n(E \cap \bar{F}) + n(\bar{E} \cap F)] = 120 - (20 + 40 + 30) = 30$[cite: 47]

| English \ French | $F$ (French) | $\bar{F}$ (No French) | Row Total |
| :--- | :---: | :---: | :---: |
| **$E$ (English)** | $20$ | $40$ | **$60$** |
| **$\bar{E}$ (No English)** | $30$ | $30$ | **$60$** |
| **Column Total** | **$50$** | **$70$** | **$120$** |[cite: 47]

*(Correction note: In the handwritten summary list, `EF = 100` is written beside `\bar{F} = 70`; `100` is the number of students studying at least one language, $n(E \cup F) = 60 + 50 - 20 = 90$ or $120 - 30 = 90$, whereas $n(E \cap F) = 20$.)*[cite: 47]

### Step-by-Step Calculation
- **Marginal Probabilities:**
  $$P(E) = \frac{60}{120} = \frac{1}{2}, \qquad P(F) = \frac{50}{120} = \frac{5}{12}, \qquad P(E \cap F) = \frac{20}{120} = \frac{1}{6}$$[cite: 47]
- **Conditional Probability $P(E \mid F)$:**
  $$P(E \mid F) = \frac{P(E \cap F)}{P(F)} = \frac{\frac{1}{6}}{\frac{5}{12}} = \frac{1}{6} \times \frac{12}{5} = \frac{2}{5} = 0.4 = 40\%$$
  *(Equivalently, directly from the $F$ column: $\frac{n(E \cap F)}{n(F)} = \frac{20}{50} = \frac{2}{5} = 40\%$.)*[cite: 47]

---

## 📌 Exam, Viva & Actionable Study Tips
- **High-Probability Exam Questions:** Be ready to derive the **Law of Total Probability** $P(A) = \sum_{i=1}^n P(B_i)P(A \mid B_i)$, state **Bayes' Theorem**, and solve conditional probability word problems using either probabilities or contingency table counts[cite: 45, 46, 47].
- **Viva Question:** *What is the difference between $P(E \mid F)$ and $P(E \cap F)$?* $P(E \cap F)$ is the joint probability of both events occurring out of the entire sample space ($20/120 = 1/6$), whereas $P(E \mid F)$ restricts the sample space to event $F$ ($20/50 = 2/5$)[cite: 47].
- **Actionable Study Tip:** Always draw a $2 \times 2$ table for two-event word problems—it makes spotting errors like `EF = 100` vs. `n(E \cap F) = 20` immediate and lets you cross-check $\frac{P(E \cap F)}{P(F)}$ against $\frac{n(E \cap F)}{n(F)}$[cite: 47].

---

## 📖 Key Definitions (Footnotes)
[^63]: **Law of Total Probability:** A rule expressing the unconditional probability of an event $A$ as a weighted sum of conditional probabilities $P(A \mid B_i)$ over a mutually exclusive, exhaustive partition $\{B_i\}$ of the sample space: $P(A) = \sum_{i=1}^n P(B_i)\,P(A \mid B_i)$[cite: 45].
[^64]: **Multiplication Rule of Probability:** A formula giving the probability of the intersection of two events as the product of one event's probability and the conditional probability of the other: $P(A \cap B) = P(A)\,P(B \mid A) = P(B)\,P(A \mid B)$[cite: 46].
[^65]: **Bayes' Theorem:** A theorem giving the conditional probability of a partition event $B_k$ given an observed event $A$ via $P(B_k \mid A) = \frac{P(B_k)\,P(A \mid B_k)}{\sum_{i=1}^n P(B_i)\,P(A \mid B_i)}$, updating prior beliefs into posterior probabilities[cite: 46].

---
**Tags:** #statistics #probability #total-probability #conditional-probability #bayes-theorem #contingency-table #class-notes
# 7 December class 12
![[Screenshot_2026-12-07-11-02-10-107_com.android.chrome.webp|143]]![[Screenshot_2026-12-07-11-02-17-700_com.android.chrome.webp|141]]![[Screenshot_2026-12-07-15-38-26-402_com.flyersoft.moonreaderp.webp|163]]![[IMG_20261207_113606.webp|251]]![[IMG_20261207_113617.webp|102]]![[IMG_20261207_113623.webp|105]]

## Class Notes: Statistics - Bayes' Theorem Worked Examples, Probability Distributions & Binomial PMF

## 🎯 Worked Examples on Bayes' Theorem

### Example 5.5.6: Municipality Engineers from Countries A, B, and C
**Problem:** Mr. Karim appoints $30\%$, $50\%$, and $20\%$ of engineers from countries $A$, $B$, and $C$, respectively. The proportions of inefficient engineers from countries $A$, $B$, and $C$ are $0.02\%$, $0.01\%$, and $0.05\%$, respectively. Given that an appointed engineer (Mr. Zack) is found to be inefficient, find:
1. The probability that he is from country $C$, i.e., $P(B_3 \mid A)$.
2. The probability that he is from country $A$ or $B$, i.e., $P[(B_1 \cup B_2) \mid A]$.

**Event Definitions & Given Probabilities:**
- $B_1$: engineer is from country $A \implies P(B_1) = 0.30$
- $B_2$: engineer is from country $B \implies P(B_2) = 0.50$
- $B_3$: engineer is from country $C \implies P(B_3) = 0.20$
- $A$: engineer is inefficient
  - $P(A \mid B_1) = 0.02\% = 0.0002$
  - $P(A \mid B_2) = 0.01\% = 0.0001$
  - $P(A \mid B_3) = 0.05\% = 0.0005$

**Step-by-Step Solution:**
1. **Total Probability of an Inefficient Engineer ($P(A)$):**
   $$P(A) = \sum_{i=1}^{3} P(B_i)\,P(A \mid B_i) = (0.30)(0.0002) + (0.50)(0.0001) + (0.20)(0.0005) = 0.00006 + 0.00005 + 0.00010 = 0.00021$$
2. **Posterior Probability from Country $C$ ($P(B_3 \mid A)$):**
   $$P(B_3 \mid A) = \frac{P(B_3)\,P(A \mid B_3)}{P(A)} = \frac{(0.20)(0.0005)}{0.00021} = \frac{0.00010}{0.00021} = \frac{10}{21} \approx 0.4762$$
3. **Posterior Probability from Country $A$ or $B$ ($P[(B_1 \cup B_2) \mid A]$):**
   Since $B_1$ and $B_2$ are mutually exclusive:
   $$P(B_1 \mid A) = \frac{(0.30)(0.0002)}{0.00021} = \frac{6}{21}, \qquad P(B_2 \mid A) = \frac{(0.50)(0.0001)}{0.00021} = \frac{5}{21}$$
   $$P[(B_1 \cup B_2) \mid A] = P(B_1 \mid A) + P(B_2 \mid A) = \frac{6}{21} + \frac{5}{21} = \frac{11}{21} \approx 0.5238$$

---

### Example 5.5.12: Cancer Diagnosis by Dr. Salem
**Problem:** Dr. Salem diagnoses cancer correctly in $80\%$ of cases. The probability of patient death under treatment after a correct diagnosis is $30\%$, whereas after a wrong diagnosis it is $90\%$. Given that a cancer patient died, find the probability that the diagnosis was wrong.

**Event Definitions & Given Probabilities:**
- $B_1$: cancer is diagnosed correctly $\implies P(B_1) = 0.80$, $P(A \mid B_1) = 0.30$
- $B_2$: cancer is diagnosed wrongly $\implies P(B_2) = 0.20$, $P(A \mid B_2) = 0.90$
- $A$: cancer patient died

**Step-by-Step Solution:**
$$P(B_2 \mid A) = \frac{P(B_2)\,P(A \mid B_2)}{P(B_1)\,P(A \mid B_1) + P(B_2)\,P(A \mid B_2)} = \frac{(0.20)(0.90)}{(0.80)(0.30) + (0.20)(0.90)} = \frac{0.18}{0.24 + 0.18} = \frac{18}{42} = \frac{3}{7} \approx 0.4286$$

---

## 📊 Classification of Probability Distributions & Functions
- **Probability Function Branching:**
  - **Discrete Random Variable ($X$):** Described by a **Probability Mass Function (PMF)**, $P(x)$, satisfying $P(x) \ge 0$ and $\sum_x P(x) = 1$.
  - **Continuous Random Variable ($X$):** Described by a **Probability Density Function (PDF)**, $f(x)$, satisfying $f(x) \ge 0$ and $\int_{-\infty}^{\infty} f(x)\,dx = 1$.
- **Major Probability Distributions Listed in Class:**
  - **Discrete Distributions:**
    1. **Binomial Distribution**
    2. **Poisson Distribution** *(written as `"Prism"` in the handwritten tree; corrected to **Poisson**)*
  - **Continuous Distribution:**
    1. **Normal Distribution** *(written as `"Nominal"` in the handwritten tree; corrected to **Normal**)*

*(Note on class checklist items: Review merits/demerits (`সুবিধা অসুবিধা`), basic probability rules, conditional & independent events, and discrete vs. continuous random variables.)*

---

## 🎲 Bernoulli & Binomial Probability Mass Functions

### 1. Bernoulli Distribution ($n = 1$ trial)
For a single trial with success probability $p$ and failure probability $q = 1 - p$ ($p + q = 1$):
$$P(X = x) = p^x q^{1 - x}, \qquad x \in \{0, 1\}$$

### 2. Binomial Distribution ($n$ independent trials)
A discrete random variable $X$ follows a **Binomial distribution**[^66] with parameters $n$ (number of trials) and $p$ (probability of success) if its PMF is:
$$P(X = x) = \binom{n}{x} p^x q^{n - x}, \qquad x = 0, 1, 2, \dots, n$$
where $q = 1 - p$ ($p + q = 1$).

### Worked Example: Tossing $3$ Fair Coins ($n = 3$, $p = q = \frac{1}{2}$)
Sample space of $3$ coin tosses ($2^3 = 8$ equally likely outcomes):
$$\Omega = \{HHH, HHT, HTH, THH, HTT, THT, TTH, TTT\}$$

Let $X$ = number of Heads (or Tails; both have identical symmetric probabilities for a fair coin). Using $P(x) = \binom{3}{x}\left(\frac{1}{2}\right)^x \left(\frac{1}{2}\right)^{3-x} = \binom{3}{x}\left(\frac{1}{2}\right)^3$:
- $P(X = 0) = \binom{3}{0}\left(\frac{1}{2}\right)^3 = 1 \times \frac{1}{8} = \frac{1}{8}$
- $P(X = 1) = \binom{3}{1}\left(\frac{1}{2}\right)^3 = 3 \times \frac{1}{8} = \frac{3}{8}$
- $P(X = 2) = \binom{3}{2}\left(\frac{1}{2}\right)^3 = 3 \times \frac{1}{8} = \frac{3}{8}$
- $P(X = 3) = \binom{3}{3}\left(\frac{1}{2}\right)^3 = 1 \times \frac{1}{8} = \frac{1}{8}$

*(Check: $\sum_{x=0}^3 P(X = x) = \frac{1}{8} + \frac{3}{8} + \frac{3}{8} + \frac{1}{8} = 1$.)*

---

## 📌 Exam, Viva & Actionable Study Tips
- **High-Yield Exam Problems:** Bayes' theorem word problems (like Examples 5.5.6 and 5.5.12—always set up a clean denominator table $\sum P(B_i)P(A \mid B_i)$ first) and deriving/evaluating binomial probabilities for coin tosses.
- **Viva Questions:**
  - *What is the difference between Bernoulli and Binomial distributions?* Bernoulli is the special case of Binomial for a single trial ($n = 1$), whereas Binomial models the count of successes across $n$ independent identical Bernoulli trials.
  - *Name two discrete distributions and one continuous distribution:* Binomial and Poisson (discrete); Normal (continuous).
- **Actionable Study Tip:** Re-solve Examples 5.5.6 and 5.5.12 from scratch without looking at the solution, paying special attention to converting percentages like $0.02\%$ into decimals ($0.0002$) accurately.

---

## 📖 Key Definitions (Footnotes)
[^66]: **Binomial Distribution:** A discrete probability distribution modeling the number of successes $x$ in $n$ independent Bernoulli trials, each having constant success probability $p$ and failure probability $q = 1 - p$, defined by $P(X = x) = \binom{n}{x}p^x q^{n-x}$ for $x = 0, 1, \dots, n$.

---
**Tags:** #statistics #bayes-theorem #conditional-probability #probability-distribution #binomial-distribution #bernoulli-distribution #class-notes

# 8 December class 13
![[IMG_20261209_233414.webp|180]]  ![[IMG_20261209_233424.webp|179]] 

## Class Notes: Statistics - Properties of Binomial Distribution, MGF & CGF (Dec 8, 2026)

## 📊 Core Parameters & Shape Characteristics
For a Binomial distribution $B(n, p)$ with $n$ trials, probability of success $p$, and probability of failure $q = 1 - p$                   ;   ($p + q = 1$):
- **Mean ($\mu$):** $\mu = np$
- **Variance ($\sigma^2$):** $\sigma^2 = npq$
- **Mean vs. Variance Inequality:** Since $0 < q < 1$, multiplying $np$ by $q$ makes the variance strictly smaller than the mean:
  $$npq < np \implies \text{Mean} > \text{Variance}$$
- **Shape Characteristics:** Evaluated using **Moments**, **Skewness** ($\gamma_1 = \frac{q - p}{\sqrt{npq}}$), and **Kurtosis** ($\gamma_2 = \frac{1 - 6pq}{npq}$).
- **Uniqueness Property:** **Mean and variance specify a Binomial distribution uniquely** (since knowing $\mu = np$ and $\sigma^2 = npq$ uniquely determines $q = \frac{\sigma^2}{\mu}$, $p = 1 - q$, and $n = \frac{\mu}{p}$).

---

## 📋 Properties of the Binomial Distribution
1. **Total Probability is Unity:**
   For $P(x) = \binom{n}{x} p^x q^{n-x}$ ($x = 0, 1, 2, \dots, n$):
   $$\sum_{x=0}^{n} P(x) = \sum_{x=0}^{n} \binom{n}{x} p^x q^{n-x} = (p + q)^n = 1^n = 1$$
   *(Correction note: In the handwritten summation on page 2, the lower index is written as `n=0` instead of `x=0`; the summation runs over $x = 0$ to $n$.)*
2. **Mean:** The mean of the distribution is $np$.
3. **Variance:** The variance of the distribution is $npq$.
4. **Mean vs. Variance:** For a Binomial distribution, $\text{Mean} > \text{Variance}$ ($np > npq$ for $0 < q < 1$).
5. **Symmetry Condition:** If $p = q = \frac{1}{2}$, the distribution is **symmetrical** ($\text{Skewness} = 0$).
6. **Skewness Conditions:**
   - **Correction Note:** The handwritten note writes `p > q => positively skewed` and `p < q => negatively skewed`. In standard probability theory (since skewness is $\gamma_1 = \frac{q - p}{\sqrt{npq}}$):
     - When **$p < q$** ($p < 0.5$), $\gamma_1 > 0 \implies$ **positively skewed** (tail extends to the right, toward higher success counts).
     - When **$p > q$** ($p > 0.5$), $\gamma_1 < 0 \implies$ **negatively skewed** (tail extends to the left, toward lower success counts).
7. **Poisson Limiting Approximation:** As $n \to \infty$ and $p \to 0$ such that $np = \lambda$ remains finite and constant, the Binomial distribution tends to the **Poisson distribution**.
8. **Moment Generating Function (MGF)[^67]:**
   $$M_X(t) = E(e^{tX}) = (q + p e^t)^n$$
9. **Cumulant Generating Function (CGF)[^68]:** *(written as `Q.G.F or qumulative generative function` in the notes)*
   $$K_X(t) = \ln\big(M_X(t)\big) = n \ln(q + p e^t)$$

---

## 📌 Exam, Viva & Actionable Study Tips
- **High-Priority Exam Proofs:**
  1. Prove that total probability $\sum_{x=0}^n \binom{n}{x} p^x q^{n-x} = 1$.
  2. Derive the MGF $M_X(t) = (q + p e^t)^n$ and use it to obtain $\text{Mean} = np$ and $\text{Variance} = npq$.
- **Viva Questions:**
  - *Why is Mean always greater than Variance in a Binomial distribution?* Because $\text{Mean} = np$, $\text{Variance} = npq$, and $0 < q < 1$, so $npq < np$.
  - *Under what conditions does a Binomial distribution approximate a Poisson distribution?* When the number of trials $n$ is very large ($n \to \infty$), success probability $p$ is very small ($p \to 0$), and their product $np = \lambda$ is finite.
- **Actionable Study Tip:** Remember the skewness rule by plugging in a concrete example: if $p = 0.1$ ($p < q$), most values cluster near $0$ with a long tail to the right (**positively skewed**); if $p = 0.9$ ($p > q$), values cluster near $n$ with a tail to the left (**negatively skewed**).

---

## 📖 Key Definitions (Footnotes)
[^67]: **Moment Generating Function (MGF):** A function $M_X(t) = E(e^{tX})$ whose $r$-th derivative evaluated at $t = 0$ yields the $r$-th raw moment $E(X^r)$ of the random variable $X$; for a Binomial variable, $M_X(t) = (q + p e^t)^n$.
[^68]: **Cumulant Generating Function (CGF):** The natural logarithm of the moment generating function, $K_X(t) = \ln M_X(t)$, whose derivatives at $t = 0$ generate the cumulants (such as the mean $\kappa_1 = np$ and variance $\kappa_2 = npq$).

---
**Tags:** #statistics #binomial-distribution #mgf #cgf #skewness #mean-and-variance #poisson-approximation #class-notes

# 15 December class 14
![[IMG_20261215_123306.webp|139]]![[IMG_20261215_123312.webp|123]]![[IMG_20261215_123318.webp|136]]![[IMG_20261215_123326.webp|130]]![[IMG_20261215_123332.webp|140]]![[IMG_20261215_123341.webp|132]]![[IMG_20261215_123346.webp|140]] 

### Class Notes: Statistics - Binomial Variance, Recurrence & Poisson Distribution (Dec 15, 2026)

## 📊 Binomial Distribution: Derivation of PMF, Variance & Recurrence

### 1. Derivation of the Binomial PMF
Consider $n$ independent Bernoulli trials, where $x$ is the number of successes, $n - x$ is the number of failures, $P(S) = p$, and $P(F) = q = 1 - p$ *(note: in the handwritten derivation, $n$ is written as `"number of sucess"`, which should be **total number of trials**)*.
- The probability of one specific sequence containing $x$ successes and $n - x$ failures is:
  $$\underbrace{p \cdot p \cdots p}_{x\text{ times}} \cdot \underbrace{q \cdot q \cdots q}_{(n-x)\text{ times}} = p^x q^{n-x}$$
- Since $x$ successes can occur among $n$ trials in $\binom{n}{x}$ distinct ways (`^nC_x উপায়ে সাজানো যায়`), the Binomial PMF[^69] is:
  $$P(X = x) = \binom{n}{x} p^x q^{n-x}, \qquad x = 0, 1, 2, \dots, n \quad (p + q = 1)$$

### 2. Four Defining Conditions (Properties) of a Binomial Experiment
1. Each trial has **2** mutually exclusive outcomes (success and failure).
2. The number of trials ($n$) is fixed in advance.
3. The probability of success ($p$) remains constant from trial to trial.
4. All trials are statistically independent.

### 3. Derivation of Binomial Variance ($V(X) = npq$)
Given $E(X) = np$ and using $X^2 = X(X - 1) + X$:
1. **Factorial Moment $E[X(X - 1)]$:**
   $$E[X(X - 1)] $$ $$= \sum_{x=0}^{n} x(x - 1)\binom{n}{x} p^x q^{n-x}$$ $$= \sum_{x=2}^{n} x(x - 1)\frac{n(n - 1)(n - 2)!}{x(x - 1)(x - 2)!(n - x)!} p^x q^{n-x}$$
   $$= n(n - 1)p^2 \sum_{x=2}^{n} \binom{n - 2}{x - 2} p^{x - 2} q^{(n - 2) - (x - 2)}$$ $$= n(n - 1)p^2 (q + p)^{n - 2} = n(n - 1)p^2$$
   *(Correction note: In the final expanded bracket on page 1, the binomial coefficients are written as $^nC_0, ^nC_1, \dots$ instead of $^{n-2}C_0, ^{n-2}C_1, \dots, ^{n-2}C_{n-2}$; with $q + p = 1$, that sum equals $(q + p)^{n-2} = 1$.)*
2. **Second Raw Moment $E(X^2)$:**
   $$E(X^2) = E[X(X - 1)] + E(X) = n(n - 1)p^2 + np$$
3. **Variance $V(X)$:**
   $$V(X) = E(X^2) - [E(X)]^2 = n(n - 1)p^2 + np - (np)^2 = n^2 p^2 - np^2 + np - n^2 p^2 = np(1 - p) = npq$$
- **Mean vs. Variance Comparison:** Because $p + q = 1$ with $0 < p < 1$ and $0 < q < 1$, multiplying $np$ by $q$ yields $npq < np$, so **$\text{Mean } (np) > \text{Variance } (npq)$**.

### 4. Recurrence Formula for Binomial Distribution
Given $P(x) = \binom{n}{x} p^x q^{n-x}$ and $P(x + 1) = \binom{n}{x + 1} p^{x + 1} q^{n - x - 1}$:
$$\frac{P(x + 1)}{P(x)} = \frac{\binom{n}{x + 1} p^{x + 1} q^{n - x - 1}}{\binom{n}{x} p^x q^{n - x}} = \frac{\frac{n!}{(x + 1)!(n - x - 1)!}}{\frac{n!}{x!(n - x)!}} \cdot \frac{p}{q} = \frac{n - x}{x + 1}\cdot\frac{p}{q}$$
$$P(x + 1) = \left(\frac{n - x}{x + 1}\right)\frac{p}{q}\,P(x)$$

### 5. Solved Problem: Finding Binomial PMF from Mean and Variance
**Problem:** For a Binomial distribution, $\text{Mean} = 4$ and $\text{Variance} = 3$. Find the probability function $P(x)$.
- **Solution:**
  - Given $np = 4$ and $npq = 3$:
    $$q = \frac{npq}{np} = \frac{3}{4} \implies p = 1 - q = 1 - \frac{3}{4} = \frac{1}{4}$$
  - Substituting $p = \frac{1}{4}$ into $np = 4$:
    $$n = \frac{4}{1/4} = 16$$
  - Therefore, the probability mass function is:
    $$P(x) = \binom{16}{x}\left(\frac{1}{4}\right)^x \left(\frac{3}{4}\right)^{16 - x}, \qquad x = 0, 1, 2, \dots, 16$$

---

## 📈 Poisson Distribution: Limiting Derivation, Mean, Variance & Recurrence

### 1. Poisson Distribution as a Limiting Case of Binomial Distribution
When $n \to \infty$ and $p \to 0$ such that $\lambda = np$ remains finite and positive ($\lambda > 0$, representing the mean rate of occurrence—*corrected from `"np = \lambda (failure)"` in the notes*), $B(n, p) \to \text{Poisson}(\lambda)$.

**Step-by-Step Limit Proof:**
$$P(x) = \binom{n}{x} p^x (1 - p)^{n - x} = \frac{n(n - 1)(n - 2)\cdots(n - x + 1)}{x!} \left(\frac{p}{1 - p}\right)^x (1 - p)^n$$
Substitute $p = \frac{\lambda}{n}$:
$$\lim_{n \to \infty} P(x) = \lim_{n \to \infty} \frac{n^x\left(1 - \frac{1}{n}\right)\left(1 - \frac{2}{n}\right)\cdots\left(1 - \frac{x - 1}{n}\right)}{x!} \cdot \frac{\lambda^x}{n^x\left(1 - \frac{\lambda}{n}\right)^x} \left(1 - \frac{\lambda}{n}\right)^n$$
Cancel $n^x$ and apply the limits as $n \to \infty$ (where $\left(1 - \frac{k}{n}\right) \to 1$, $\left(1 - \frac{\lambda}{n}\right)^{-x} \to 1$, and $\left(1 - \frac{\lambda}{n}\right)^n \to e^{-\lambda}$):
$$P(X = x) = \frac{e^{-\lambda}\lambda^x}{x!}, \qquad x = 0, 1, 2, \dots, \infty \quad (\lambda > 0)$$

### 2. Mean of Poisson Distribution (`প্রমাণ করতে হবে` — Completed)
A discrete random variable $X$ following a Poisson distribution[^70] has PMF $P(X = x) = \frac{e^{-\lambda}\lambda^x}{x!}$ ($x = 0, 1, 2, \dots$).
$$\text{Mean} = E(X) = \sum_{x=0}^{\infty} x\,P(x) = \sum_{x=0}^{\infty} x \frac{e^{-\lambda}\lambda^x}{x!} = \sum_{x=1}^{\infty} x \frac{e^{-\lambda}\lambda^x}{x(x - 1)!}$$
$$= \lambda e^{-\lambda} \sum_{x=1}^{\infty} \frac{\lambda^{x - 1}}{(x - 1)!} = \lambda e^{-\lambda}\left(1 + \frac{\lambda}{1!} + \frac{\lambda^2}{2!} + \dots\right) = \lambda e^{-\lambda} \cdot e^{\lambda} = \lambda$$

### 3. Variance of Poisson Distribution (Completed)
Using $V(X) = E(X^2) - [E(X)]^2 = E[X(X - 1)] + E(X) - [E(X)]^2$:
1. **Factorial Moment $E[X(X - 1)]$:**
   $$E[X(X - 1)] = \sum_{x=0}^{\infty} x(x - 1)\frac{e^{-\lambda}\lambda^x}{x!} = \sum_{x=2}^{\infty} x(x - 1)\frac{e^{-\lambda}\lambda^x}{x(x - 1)(x - 2)!} = e^{-\lambda}\lambda^2 \sum_{x=2}^{\infty} \frac{\lambda^{x - 2}}{(x - 2)!} = e^{-\lambda}\lambda^2 e^{\lambda} = \lambda^2$$
2. **Final Variance Step:**
   $$V(X) = \lambda^2 + \lambda - \lambda^2 = \lambda$$
   Hence, for a Poisson distribution, **$\text{Mean} = \text{Variance} = \lambda$**.

### 4. Recurrence Formula for Poisson Distribution (`Derive করতে হবে` — Completed)
Given $P(x) = \frac{e^{-\lambda}\lambda^x}{x!}$ and $P(x + 1) = \frac{e^{-\lambda}\lambda^{x + 1}}{(x + 1)!}$:
$$\frac{P(x + 1)}{P(x)} = \frac{e^{-\lambda}\lambda^{x + 1}}{(x + 1)!} \cdot \frac{x!}{e^{-\lambda}\lambda^x} = \frac{\lambda \cdot x!}{(x + 1)\,x!} = \frac{\lambda}{x + 1}$$
$$P(x + 1) = \frac{\lambda}{x + 1}\,P(x)$$
*(Correction note: On the final handwritten page, the ratio is written as `\frac{P(x+1)}{P(x)} = \frac{\lambda}{x}`; because $(x+1)! = (x+1)x!$, the exact denominator is **$x + 1$**, not $x$.)*

---

## 📌 Exam, Viva & Actionable Study Tips
- **High-Priority Exam Derivations (`প্রমাণ করতে হবে` / `Derive করতে হবে`):**
  1. Derive $V(X) = npq$ for the Binomial distribution using $E[X(X-1)]$.
  2. Derive the Poisson PMF $P(x) = \frac{e^{-\lambda}\lambda^x}{x!}$ as the limit of the Binomial PMF as $n \to \infty, p \to 0, np = \lambda$.
  3. Prove $\text{Mean} = \lambda$, $\text{Variance} = \lambda$, and the recurrence relation $P(x + 1) = \frac{\lambda}{x + 1} P(x)$ for the Poisson distribution.
- **Viva Questions:**
  - *Compare Mean and Variance for Binomial vs. Poisson distributions:* For Binomial, $\text{Mean} = np > \text{Variance} = npq$; for Poisson, $\text{Mean} = \text{Variance} = \lambda$.
  - *Why are recurrence relations useful?* Recurrence relations ($P(x+1) = \frac{n-x}{x+1}\frac{p}{q}P(x)$ for Binomial and $P(x+1) = \frac{\lambda}{x+1}P(x)$ for Poisson) let you compute consecutive probabilities iteratively from $P(0)$ without evaluating large factorials repeatedly.
- **Actionable Study Tip:** Write out the factorial cancellation trick ($x(x-1)/x! = 1/(x-2)!$) side by side for both Binomial and Poisson variance proofs—they use the exact same technique!

---

## 📖 Key Definitions (Footnotes)
[^69]: **Recurrence Relation (Probability Distribution):** An equation expressing the probability at $x + 1$, $P(x + 1)$, as a direct multiple of the preceding probability $P(x)$, allowing sequential calculation of PMF values starting from $P(0)$.
[^70]: **Poisson Distribution:** A discrete probability distribution expressing the probability of $x$ events occurring in a fixed interval of time or space when events occur independently at a constant average rate $\lambda > 0$, given by $P(X = x) = \frac{e^{-\lambda}\lambda^x}{x!}$ for $x = 0, 1, 2, \dots$.

---
**Tags:** #statistics #binomial-distribution #poisson-distribution #variance-derivation #recurrence-formula #limiting-distribution #class-notes

# 20 December class 15
![[IMG_20261220_105848.webp|135]]![[IMG_20261220_105855.webp|138]]![[IMG_20261220_105818.webp|144]]![[IMG_20261220_105809.webp|140]]![[IMG_20261220_105755.webp|141]]
## Class Notes: Statistics - Poisson Recurrence & Problem, Normal Distribution, SND & MGF Comparison (Dec 20, 2026)

## 🔁 Poisson Distribution: Recurrence Formula & Worked Problem

### 1. Recurrence Relation (`!! Derive করতে হবে` — Completed)
Given the Poisson PMF:
$$P(x) = \frac{e^{-\lambda}\lambda^x}{x!}, \qquad P(x + 1) = \frac{e^{-\lambda}\lambda^{x + 1}}{(x + 1)!}$$
Dividing $P(x + 1)$ by $P(x)$:
$$\frac{P(x + 1)}{P(x)} = \frac{e^{-\lambda}\lambda^{x + 1}}{(x + 1)!} \cdot \frac{x!}{e^{-\lambda}\lambda^x} = \frac{\lambda \cdot x!}{(x + 1)\,x!} = \frac{\lambda}{x + 1}$$
$$\therefore P(x + 1) = \frac{\lambda}{x + 1}\,P(x)$$

### 2. Worked Problem: Finding $\lambda$, Mean, Variance & Probabilities
**Problem:** Let $X \sim \text{Poisson}(\lambda)$ satisfy $P(X = 2) = 9\,P(X = 4) + 90\,P(X = 6)$. Find the mean, variance, $P(X = 0)$, $P(X = 1)$, and $P(X \ge 2)$ *(note: the incomplete `P(X = )` in the prompt corresponds to $P(X \ge 2)$ solved on the next page)*.

**Step-by-Step Solution:**
1. Substitute the Poisson PMF into the given equation:
   $$\frac{e^{-\lambda}\lambda^2}{2!} = 9\,\frac{e^{-\lambda}\lambda^4}{4!} + 90\,\frac{e^{-\lambda}\lambda^6}{6!}$$
2. Since $\lambda > 0$ and $e^{-\lambda} > 0$, divide both sides by $e^{-\lambda}\lambda^2$:
   $$\frac{1}{2} = \frac{9}{24}\lambda^2 + \frac{90}{720}\lambda^4 = \frac{3}{8}\lambda^2 + \frac{1}{8}\lambda^4$$
3. Multiply through by $8$:
   $$4 = 3\lambda^2 + \lambda^4 \implies \lambda^4 + 3\lambda^2 - 4 = 0$$
4. Let $x = \lambda^2$:
   $$x^2 + 3x - 4 = 0 \implies (x + 4)(x - 1) = 0 \implies x = -4 \text{ or } x = 1$$
   - $\lambda^2 = -4 \implies \lambda = \pm 2i$ (rejected; $\lambda$ cannot be imaginary)
   - $\lambda^2 = 1 \implies \lambda = \pm 1$ (reject $-1$; $\lambda$ cannot be negative)
   $$\therefore \lambda = 1$$
5. **Mean & Variance:**
   Since $\text{Mean} = \text{Variance} = \lambda$ for a Poisson distribution:
   $$\text{Mean} = 1, \qquad \text{Variance} = 1$$
6. **Probabilities:**
   - $P(X = 0) = \dfrac{e^{-1}\cdot 1^0}{0!} = e^{-1} = \dfrac{1}{e} \approx 0.3679$ *(written as $0.367$ in the notes)*
   - $P(X = 1) = \dfrac{e^{-1}\cdot 1^1}{1!} = e^{-1} = \dfrac{1}{e} \approx 0.3679$
   - $P(X \ge 2) = 1 - P(X < 2) = 1 - [P(X = 0) + P(X = 1)] = 1 - 2e^{-1} = \dfrac{e - 2}{e} \approx 0.2642$

---

## 🔔 Normal Distribution (ND)
A continuous random variable $X$ is said to follow a **Normal distribution**[^71] with mean $\mu$ and variance $\sigma^2$, denoted $X \sim N(\mu, \sigma^2)$, if its probability density function (PDF) is:
$$f(x; \mu, \sigma^2) = \frac{1}{\sigma\sqrt{2\pi}}\,e^{-\frac{1}{2}\left(\frac{x - \mu}{\sigma}\right)^2}, \qquad -\infty < x < \infty, \quad -\infty < \mu < \infty, \quad \sigma^2 > 0$$

### Standard Normal Variate (SNV) & Distribution (SND)
If $X \sim N(\mu, \sigma^2)$, the **Standard Normal Variate**[^72] $Z$ is defined as:
$$Z = \frac{X - \text{mean}}{\sqrt{\text{variance}}} = \frac{X - E(X)}{\sqrt{V(X)}} = \frac{X - \mu}{\sigma}$$
A normal variate whose mean is $0$ and variance is $1$ is called a **Standard Normal Variate** ($Z \sim N(0, 1)$).

**Proof: Mean and Variance of SND are $0$ and $1$:**
- **Mean:**
  $$E(Z) = E\left(\frac{X - \mu}{\sigma}\right) = \frac{1}{\sigma}\,E(X - \mu) = \frac{1}{\sigma}\,[E(X) - \mu] = \frac{1}{\sigma}(\mu - \mu) = 0$$
- **Variance:**
  $$V(Z) = V\left(\frac{X - \mu}{\sigma}\right) = V\left(\frac{X}{\sigma} - \frac{\mu}{\sigma}\right) = V\left(\frac{X}{\sigma}\right) = \frac{1}{\sigma^2}\,V(X) = \frac{1}{\sigma^2}\cdot\sigma^2 = 1$$

### Proof: Mean & Variance of Normal Distribution (`!! prove করতে হবে` — Completed)
Let $z = \dfrac{x - \mu}{\sigma} \implies x = \mu + \sigma z$ and $dx = \sigma\,dz$ (limits remain $-\infty$ to $\infty$).
1. **Mean ($E(X) = \mu$):**
   $$E(X) = \int_{-\infty}^{\infty} x\,\frac{1}{\sigma\sqrt{2\pi}}\,e^{-\frac{1}{2}\left(\frac{x - \mu}{\sigma}\right)^2}\,dx = \frac{1}{\sqrt{2\pi}}\int_{-\infty}^{\infty} (\mu + \sigma z)\,e^{-\frac{z^2}{2}}\,dz$$
   $$= \mu \underbrace{\left[\frac{1}{\sqrt{2\pi}}\int_{-\infty}^{\infty} e^{-\frac{z^2}{2}}\,dz\right]}_{=\,1} + \frac{\sigma}{\sqrt{2\pi}}\underbrace{\int_{-\infty}^{\infty} z\,e^{-\frac{z^2}{2}}\,dz}_{=\,0\text{ (odd function)}} = \mu$$
2. **Variance ($V(X) = \sigma^2$):**
   $$V(X) = E\big[(X - \mu)^2\big] = \frac{1}{\sigma\sqrt{2\pi}}\int_{-\infty}^{\infty} (x - \mu)^2\,e^{-\frac{1}{2}\left(\frac{x - \mu}{\sigma}\right)^2}\,dx = \frac{\sigma^2}{\sqrt{2\pi}}\int_{-\infty}^{\infty} z^2\,e^{-\frac{z^2}{2}}\,dz$$
   Integrating by parts with $u = z$ and $dv = z\,e^{-\frac{z^2}{2}}\,dz$ (so $du = dz$ and $v = -e^{-\frac{z^2}{2}}$):
   $$= \frac{\sigma^2}{\sqrt{2\pi}}\left(\underbrace{\Big[-z\,e^{-\frac{z^2}{2}}\Big]_{-\infty}^{\infty}}_{=\,0} + \int_{-\infty}^{\infty} e^{-\frac{z^2}{2}}\,dz\right) = \sigma^2 \cdot \frac{\sqrt{2\pi}}{\sqrt{2\pi}} = \sigma^2$$
   *(Also note: $E(X^2) = V(X) + [E(X)]^2 = \sigma^2 + \mu^2$.)*

---

## 📊 Comparison Table: Binomial (B.D.) vs. Poisson (P.D.) vs. Normal (N.D.)

| Feature | Binomial (B.D.) | Poisson (P.D.) | Normal (N.D.) |
| :--- | :--- | :--- | :--- |
| **Random Variable** | Discrete | Discrete | Continuous |
| **Probability Function** | $P(X = x) = \binom{n}{x}p^x q^{n-x}$ | $P(X = x) = \frac{e^{-\lambda}\lambda^x}{x!}$ | $f(x) = \frac{1}{\sigma\sqrt{2\pi}}e^{-\frac{1}{2}\left(\frac{x-\mu}{\sigma}\right)^2}$ |
| **Parameters** | $n, p$ | $\lambda$ | $\mu, \sigma^2$ |
| **Mean** | $np$ | $\lambda$ | $\mu$ |
| **Variance** | $npq$ | $\lambda$ | $\sigma^2$ |
| **Shape / Skewness** | Symmetric if $p=q$; pos. if $p<q$; neg. if $p>q$ | Positively skewed | Symmetrical (bell-shaped) |
| **Mean vs. Variance** | $\text{Mean} > \text{Variance}$ ($np > npq$) | $\text{Mean} = \text{Variance}$ | No fixed relation between $\mu$ and $\sigma^2$ |
| **MGF $M_X(t)$** | $(q + pe^t)^n$ | $e^{\lambda(e^t - 1)}$ | $e^{\mu t + \frac{1}{2}\sigma^2 t^2}$ |
| **CGF $K_X(t) = \ln M_X(t)$** | $n\ln(q + pe^t)$ | $\lambda(e^t - 1)$ | $\mu t + \frac{1}{2}\sigma^2 t^2$ |
| **Moment Coefficients** | $\beta_1 = \frac{(q-p)^2}{npq}$, $\beta_2 = 3 + \frac{1-6pq}{npq}$ | $\beta_1 = \frac{1}{\lambda}$, $\beta_2 = 3 + \frac{1}{\lambda}$ | $\beta_1 = 0$, $\beta_2 = 3$ |

*(Note: Limiting relations shown in class — (1) As $n \to \infty$, $p \to 0$, $np \to \lambda$ (finite), **B.D. $\to$ P.D.**; (2) As $n \to \infty$ (with $p$ fixed, not too close to $0$ or $1$), **B.D. $\to$ Normal**.)*

---

## 📌 Exam, Viva & Actionable Study Tips
- **Must-Practice Proofs:**
  1. Poisson recurrence formula: $P(x + 1) = \frac{\lambda}{x + 1}P(x)$.
  2. Standard Normal Variate: prove $E(Z) = 0$ and $V(Z) = 1$.
  3. Normal distribution: prove $E(X) = \mu$ and $V(X) = \sigma^2$ using the substitution $z = \frac{x - \mu}{\sigma}$.
- **Viva Questions:**
  - *What are $\beta_1$ (skewness coefficient) and $\beta_2$ (kurtosis coefficient) for a Normal distribution?* $\beta_1 = 0$ (perfectly symmetric) and $\beta_2 = 3$ (mesokurtic).
  - *Under what condition does Binomial tend to Poisson vs. Normal?* To Poisson when $n \to \infty, p \to 0, np = \lambda$ (finite); to Normal when $n \to \infty$ with $p$ finite and neither very close to $0$ nor $1$.
- **Actionable Study Tip:** Memorize the **B.D. / P.D. / N.D. comparison table** (Parameters, Mean, Variance, MGF, $\beta_1, \beta_2$)—it directly answers short comparison questions and helps you spot mistakes quickly during exams.

---

## 📖 Key Definitions (Footnotes)
[^71]: **Normal Distribution:** A continuous, symmetric, bell-shaped probability distribution completely specified by its mean $\mu$ and variance $\sigma^2$, with PDF $f(x) = \frac{1}{\sigma\sqrt{2\pi}}e^{-\frac{1}{2}\left(\frac{x-\mu}{\sigma}\right)^2}$ for $-\infty < x < \infty$.
[^72]: **Standard Normal Variate ($Z$):** A transformed normal random variable $Z = \frac{X - \mu}{\sigma}$ that has mean $E(Z) = 0$ and variance $V(Z) = 1$, denoted $Z \sim N(0, 1)$.

---
**Tags:** #statistics #poisson-distribution #recurrence-formula #normal-distribution #standard-normal-distribution #mgf #cgf #class-notes

# 22 December class 16
![[Stat Daily Class Note-1798077552684.webp|194x252]]![[Stat Daily Class Note-1798077552681.webp|188]]![[Stat Daily Class Note-1798077552682.webp|174]]![[Stat Daily Class Note-1798077552680.webp|189]]![[Stat Daily Class Note-1798077552678.webp|199]] 

# Class Notes: Statistics - Mean, Median, Mode & Standardization of Normal Distribution (Dec 22, 2026)

## 1. Mean of the Normal Distribution
Let $X$ be a continuous random variable following a Normal distribution with mean $\mu$ and variance $\sigma^2$, whose PDF is :
$$f(x) = \frac{1}{\sigma\sqrt{2\pi}}\,e^{-\frac{1}{2}\left(\frac{x - \mu}{\sigma}\right)^2}, \qquad -\infty < x < \infty, \quad -\infty < \mu < \infty, \quad \sigma^2 > 0$$

### Proof: $E(X) = \mu$
$$E(X) = \int_{-\infty}^{\infty} x\,f(x)\,dx = \int_{-\infty}^{\infty} x\,\frac{1}{\sigma\sqrt{2\pi}}\,e^{-\frac{1}{2}\left(\frac{x - \mu}{\sigma}\right)^2}\,dx$$

Let $z = \dfrac{x - \mu}{\sigma} \implies x = \mu + \sigma z$ and $dx = \sigma\,dz$ (limits remain $-\infty$ to $\infty$) :
$$E(X) = \int_{-\infty}^{\infty} (\mu + \sigma z)\left(\frac{1}{\sigma\sqrt{2\pi}}\,e^{-\frac{1}{2}z^2}\right)\sigma\,dz = \frac{1}{\sqrt{2\pi}}\left[\mu\int_{-\infty}^{\infty} e^{-\frac{1}{2}z^2}\,dz + \sigma\int_{-\infty}^{\infty} z\,e^{-\frac{1}{2}z^2}\,dz\right]$$

- The second integral equals **$0$** because $z\,e^{-\frac{1}{2}z^2}$ is an **odd function** integrated over symmetric limits $(-\infty, \infty)$ .
- Since $e^{-\frac{1}{2}z^2}$ is an **even function**, $\int_{-\infty}^{\infty} e^{-\frac{1}{2}z^2}\,dz = 2\int_{0}^{\infty} e^{-\frac{1}{2}z^2}\,dz$ :
  $$E(X) = \frac{2\mu}{\sqrt{2\pi}}\int_{0}^{\infty} e^{-\frac{1}{2}z^2}\,dz$$

Now substitute $u = \dfrac{1}{2}z^2 \implies z = \sqrt{2}\,u^{\frac{1}{2}} \implies dz = \dfrac{1}{\sqrt{2}}\,u^{\frac{1}{2} - 1}\,du$[cite: 47].
*(Correction note: In the handwritten margin, the differential is written as `du = \frac{1}{\sqrt{2}} u^{\frac{1}{2}-1}`; it is **`dz`** $= \frac{1}{\sqrt{2}}\,u^{\frac{1}{2}-1}\,du$[cite: 47].)*

Using the **Gamma Function**[^73] $\Gamma\left(\frac{1}{2}\right) = \int_{0}^{\infty} e^{-u} u^{\frac{1}{2} - 1}\,du = \sqrt{\pi}$:
$$E(X) = \frac{2\mu}{\sqrt{2\pi}}\cdot\frac{1}{\sqrt{2}}\int_{0}^{\infty} e^{-u}\,u^{\frac{1}{2} - 1}\,du = \frac{2\mu}{2\sqrt{\pi}}\,\Gamma\!\left(\frac{1}{2}\right) = \frac{\mu}{\sqrt{\pi}}\cdot\sqrt{\pi} = \mu$$
$$\therefore E(X) = \mu \quad \text{(Proved)}$$[cite: 47]

---

## 2. Median of the Normal Distribution (`প্রমাণ করতে হবে!`)
Let $M$ be the **median** of the Normal distribution $X \sim N(\mu, \sigma^2)$[cite: 47]. Since total probability is $1$:
$$\int_{-\infty}^{\infty} f(x)\,dx = 1 \implies \int_{-\infty}^{M} f(x)\,dx + \int_{M}^{\infty} f(x)\,dx = 1$$
By definition of the median, each half equals $\dfrac{1}{2}$[cite: 50]:
$$\int_{-\infty}^{M} f(x)\,dx = \frac{1}{2}$$

Split the integral at $x = \mu$:
$$\int_{-\infty}^{\mu} f(x)\,dx + \int_{\mu}^{M} f(x)\,dx = \frac{1}{2}$$

Evaluate the first term using $z = \dfrac{x - \mu}{\sigma}$ ($dx = \sigma\,dz$; as $x \to -\infty,\, z \to -\infty$, and at $x = \mu,\, z = 0$):
$$\int_{-\infty}^{\mu} f(x)\,dx = \frac{1}{\sqrt{2\pi}}\int_{-\infty}^{0} e^{-\frac{1}{2}z^2}\,dz = \frac{1}{2}$$
*(Since the standard normal curve is symmetric about $z = 0$ and its total area is $1$, the area from $-\infty$ to $0$ is $\frac{1}{2}$.)*

Substituting back:
$$\frac{1}{2} + \int_{\mu}^{M} f(x)\,dx = \frac{1}{2} \implies \int_{\mu}^{M} f(x)\,dx = 0$$
Because $f(x) > 0$ for all finite $x$, the integral vanishes only when the upper and lower limits are equal:
$$M = \mu \implies \therefore \text{Mean} = \text{Median}$$[cite: 50]

*(Correction note: In the handwritten notes, the substitution says `\frac{x - m}{\sigma} = z` while solving with `x = \mu + \sigma z`; it should consistently be $z = \frac{x - \mu}{\sigma}$[cite: 50].)*

---

## 3. Mode of the Normal Distribution (`প্রমাণ করতে হবে`)
Let $k = \dfrac{1}{\sigma\sqrt{2\pi}}$, so the Normal PDF is written as[cite: 48]:
$$f(x) = k\,e^{-\frac{1}{2}\left(\frac{x - \mu}{\sigma}\right)^2}$$

1. **First Derivative ($f'(x)$):**
   $$f'(x) = k\,e^{-\frac{1}{2}\left(\frac{x - \mu}{\sigma}\right)^2}\left\{-\frac{1}{2}\cdot\frac{2(x - \mu)}{\sigma^2}\right\} = -\frac{1}{\sigma^2}(x - \mu)\,f(x)$$
   *(Correction note: The handwritten bracket misses the leading minus sign inside `{ }`, though the next line includes it properly[cite: 48].)*

2. **Find Critical Point ($f'(x) = 0$):**
   $$-\frac{1}{\sigma^2}(x - \mu)\,f(x) = 0$$
   Since $f(x) > 0$ ($f(x) \neq 0$) for all $x$:
   $$x - \mu = 0 \implies x = \mu$$

3. **Second Derivative Test ($f''(x)$):**
   $$f''(x) = -\frac{1}{\sigma^2}\big[f(x) + (x - \mu)\,f'(x)\big]$$
   At $x = \mu$, $(x - \mu)\,f'(\mu) = 0$, so:
   $$f''(\mu) = -\frac{1}{\sigma^2}\,f(\mu) < 0$$
   *(Correction note: The boxed result at the bottom of the handwritten page writes `f''(x) = -1/\sigma^2` without multiplying by $f(\mu)$; since $f(\mu) = \frac{1}{\sigma\sqrt{2\pi}} > 0$ and $\sigma^2 > 0$, $f''(\mu)$ is strictly negative[cite: 48].)*

Therefore, $f(x)$ attains its **maximum** at $x = \mu$, so **$\text{Mode} = \mu$**[cite: 48].

> **Key Property:** For a Normal distribution, **$\text{Mean} = \text{Median} = \text{Mode} = \mu$**[cite: 47, 48, 50].

---

## 4. Standardization & Standard Normal CDF ($\Phi(z)$)
For $X \sim N(\mu, \sigma^2)$, **Standardization**[^74] converts $X$ into the Standard Normal Variate $Z \sim N(0, 1)$:
$$Z = \frac{X - \text{Mean}}{\text{S.D.}} = \frac{X - \mu}{\sigma}$$
with Standard Normal PDF:
$$f(z) = \frac{1}{\sqrt{2\pi}}\,e^{-\frac{1}{2}z^2}, \qquad -\infty < z < \infty$$[cite: 49]

### Computing Interval Probabilities
To find $P(a \le X \le b)$:
$$P(a \le X \le b) = P\!\left(\frac{a - \mu}{\sigma} \le \frac{X - \mu}{\sigma} \le \frac{b - \mu}{\sigma}\right) = P(z_1 \le Z \le z_2) = \Phi(z_2) - \Phi(z_1)$$
where $z_1 = \dfrac{a - \mu}{\sigma}$ and $z_2 = \dfrac{b - \mu}{\sigma}$[cite: 49].

### Cumulative Distribution Function ($\Phi(z)$)[^75]
$$\Phi(z) = P(Z \le z) = \int_{-\infty}^{z} f(t)\,dt = \int_{-\infty}^{z} \frac{1}{\sqrt{2\pi}}\,e^{-\frac{1}{2}t^2}\,dt$$
*(Correction note: The handwritten notes write $\Phi(z) = \int_{-\infty}^{} f(z)\,dz$ without the upper limit $z$, and $\Phi(z) = \int_{0}^{\infty} f(z)\,dz$ underneath. Note that $\int_{0}^{\infty} f(z)\,dz = 0.5$ is a constant half-area, whereas the CDF $\Phi(z)$ integrates from $-\infty$ up to $z$[cite: 49].)*

---

## 📌 Exam, Viva & Actionable Study Tips
- **Must-Practice Proofs (`প্রমাণ করতে হবে`):**
  1. $E(X) = \mu$ using $z = \frac{x-\mu}{\sigma}$ and $u = \frac{1}{2}z^2$ with $\Gamma(\frac{1}{2}) = \sqrt{\pi}$[cite: 47, 51].
  2. $\text{Median} = \mu$ by splitting $\int_{-\infty}^{M} f(x)\,dx = \frac{1}{2}$ at $\mu$[cite: 50].
  3. $\text{Mode} = \mu$ using the first and second derivative tests ($f'(\mu) = 0$ and $f''(\mu) = -\frac{1}{\sigma^2}f(\mu) < 0$)[cite: 48].
- **Viva Questions:**
  - *What is the value of $\Gamma(\frac{1}{2})$?* $\sqrt{\pi}$[cite: 47].
  - *Why does the integral $\int_{-\infty}^{\infty} z e^{-z^2/2}\,dz$ vanish?* Because the integrand is an odd function integrated over symmetric limits $(-\infty, \infty)$ .
- **Actionable Study Tip:** Draw the standard normal bell curve with shaded area between $z_1$ and $z_2$ and memorize $P(a \le X \le b) = \Phi(z_2) - \Phi(z_1)$ for solving Z-table exam problems quickly[cite: 49].

---

## 📖 Key Definitions (Footnotes)
[^73]: **Gamma Function ($\Gamma(\alpha)$):** A generalization of the factorial function defined for $\alpha > 0$ as $\Gamma(\alpha) = \int_{0}^{\infty} e^{-u} u^{\alpha - 1}\,du$, with the important special value $\Gamma\!\left(\frac{1}{2}\right) = \sqrt{\pi}$.
[^74]: **Standardization:** The linear transformation $Z = \frac{X - \mu}{\sigma}$ that shifts and scales a normal random variable $X \sim N(\mu, \sigma^2)$ to a standard normal variable $Z \sim N(0, 1)$ with mean $0$ and standard deviation $1$.
[^75]: **Standard Normal CDF ($\Phi(z)$):** The cumulative probability function $\Phi(z) = P(Z \le z) = \int_{-\infty}^{z} \frac{1}{\sqrt{2\pi}} e^{-t^2/2}\,dt$, whose tabulated values are used to compute normal probabilities via $P(z_1 \le Z \le z_2) = \Phi(z_2) - \Phi(z_1)$.

---
**Tags:** #statistics #normal-distribution #mean #median #mode #gamma-function #standardization #cdf #class-notes