# UNIVERSITY OF SCIENCE AND TECHNOLOGY CHITTAGONG (USTC)
### Department of Electrical and Electronic Engineering (EEE)

---

## Assignment 01

* **Course Code:** CSE 115
* **Course Title:** Computer Programming
* **Topic Name:** Student Academic Performance Analysis and Grade Classification Using 1D Arrays in C
* **Semester:** 1st
* **Year:** 2026 (Jul–Dec)
* **Total Marks:** 20
* **Submission Date:** 30 December 2026

**Submitted By:**
* **Name:** [তোমার নাম লিখো]
* **Student ID:** [তোমার আইডি লিখো]
* **Section / Batch:** [তোমার সেকশন/ব্যাচ লিখো]

**Submitted To:**
* **Course Instructor:** [শিক্ষকের নাম লিখো]
* **Department:** Department of EEE, USTC

---

<div style="page-break-after: always;"></div>

## 1. Objective & Description
The objective of this assignment is to design and implement a C program using **1D Arrays** to analyze a student's academic performance across $N$ subjects. The program automates the process of storing marks, calculating statistical summaries (total, average, highest, and lowest marks), assigning grades based on the university's grading policy, counting the distribution of grades, and evaluating the final pass/fail status.

---

## 2. University Grading System

| Grade | Marks Range |
| :---: | :---: |
| **A+** | 80 – 100 |
| **A**  | 75 – 79 |
| **A-** | 70 – 74 |
| **B+** | 65 – 69 |
| **B**  | 60 – 64 |
| **B-** | 55 – 59 |
| **C+** | 50 – 54 |
| **C**  | 45 – 49 |
| **D**  | 40 – 44 |
| **F**  | 00 – 39 |

---

## 3. C Program Source Code

```c
#include <stdio.h>

int main() {
    int n, i;
    float total = 0, average, highest, lowest;
    int passed = 0, failed = 0;

    // Grade counters: A+, A, A-, B+, B, B-, C+, C, D, F
    int gradeCount[10] = {0};

    // Input total number of subjects
    printf("Enter the total number of subjects: ");
    scanf("%d", &n);

    float marks[n];

    // Input marks for each subject
    printf("Enter marks for each subject:\n");
    for (i = 0; i < n; i++) {
        printf("Subject %d: ", i + 1);
        scanf("%f", &marks[i]);
    }

    // Initialize highest and lowest with the first subject's mark
    highest = marks[0];
    lowest = marks[0];

    printf("\n========== SUBJECT-WISE GRADES ==========\n");

    // Process marks, calculate statistics, and classify grades
    for (i = 0; i < n; i++) {
        total += marks[i];

        if (marks[i] > highest) {
            highest = marks[i];
        }
        if (marks[i] < lowest) {
            lowest = marks[i];
        }

        // Check Pass/Fail status (Minimum passing mark: 40)
        if (marks[i] >= 40) {
            passed++;
        } else {
            failed++;
        }

        // Classify grade and update grade distribution
        printf("Subject %d (%.2f): ", i + 1, marks[i]);
        if (marks[i] >= 80 && marks[i] <= 100) {
            printf("A+\n");
            gradeCount[0]++;
        } else if (marks[i] >= 75) {
            printf("A\n");
            gradeCount[1]++;
        } else if (marks[i] >= 70) {
            printf("A-\n");
            gradeCount[2]++;
        } else if (marks[i] >= 65) {
            printf("B+\n");
            gradeCount[3]++;
        } else if (marks[i] >= 60) {
            printf("B\n");
            gradeCount[4]++;
        } else if (marks[i] >= 55) {
            printf("B-\n");
            gradeCount[5]++;
        } else if (marks[i] >= 50) {
            printf("C+\n");
            gradeCount[6]++;
        } else if (marks[i] >= 45) {
            printf("C\n");
            gradeCount[7]++;
        } else if (marks[i] >= 40) {
            printf("D\n");
            gradeCount[8]++;
        } else {
            printf("F\n");
            gradeCount[9]++;
        }
    }

    // Calculate average marks
    average = total / n;

    // Display Academic Performance Report
    printf("\nACADEMIC PERFORMANCE REPORT\n");
    printf("Total Marks   : %.0f\n", total);
    printf("Average Marks : %.2f\n", average);
    printf("Highest Marks : %.0f\n", highest);
    printf("Lowest Marks  : %.0f\n", lowest);

    printf("========== GRADE DISTRIBUTION ==========\n");
    printf("A+: %d\n", gradeCount[0]);
    printf("A : %d\n", gradeCount[1]);
    printf("A-: %d\n", gradeCount[2]);
    printf("B+: %d\n", gradeCount[3]);
    printf("B : %d\n", gradeCount[4]);
    printf("B-: %d\n", gradeCount[5]);
    printf("C+: %d\n", gradeCount[6]);
    printf("C : %d\n", gradeCount[7]);
    printf("D : %d\n", gradeCount[8]);
    printf("F : %d\n", gradeCount[9]);

    printf("----------------------------------------\n");
    printf("Total Subjects  : %d\n", n);
    printf("Passed Subjects : %d\n", passed);
    printf("Failed Subjects : %d\n", failed);

    if (failed == 0) {
        printf("Final Result: Pass\n");
        printf("Congratulations! The student has passed all subjects.\n");
    } else {
        printf("Final Result: FAIL\n");
        printf("Reason: The student failed in %d subject(s).\n", failed);
    }

    printf("END OF REPORT\n");

    return 0;
}
```

---

## 4. Sample Input & Output

### Case 1: Student Fails in One Subject

**Input:**
```text
Enter the total number of subjects: 8
Enter marks for each subject:
Subject 1: 85
Subject 2: 78
Subject 3: 72
Subject 4: 68
Subject 5: 63
Subject 6: 52
Subject 7: 38
Subject 8: 90
```

**Output:**
```text
========== SUBJECT-WISE GRADES ==========
Subject 1 (85.00): A+
Subject 2 (78.00): A
Subject 3 (72.00): A-
Subject 4 (68.00): B+
Subject 5 (63.00): B
Subject 6 (52.00): C+
Subject 7 (38.00): F
Subject 8 (90.00): A+

ACADEMIC PERFORMANCE REPORT
Total Marks   : 546
Average Marks : 68.25
Highest Marks : 90
Lowest Marks  : 38
========== GRADE DISTRIBUTION ==========
A+: 2
A : 1
A-: 1
B+: 1
B : 1
B-: 0
C+: 1
C : 0
D : 0
F : 1
----------------------------------------
Total Subjects  : 8
Passed Subjects : 7
Failed Subjects : 1
Final Result: FAIL
Reason: The student failed in 1 subject(s).
END OF REPORT
```

---

### Case 2: Student Passes All Subjects

**Input:**
```text
Enter the total number of subjects: 8
Enter marks for each subject:
Subject 1: 85
Subject 2: 78
Subject 3: 72
Subject 4: 68
Subject 5: 63
Subject 6: 52
Subject 7: 45
Subject 8: 90
```

**Output:**
```text
========== SUBJECT-WISE GRADES ==========
Subject 1 (85.00): A+
Subject 2 (78.00): A
Subject 3 (72.00): A-
Subject 4 (68.00): B+
Subject 5 (63.00): B
Subject 6 (52.00): C+
Subject 7 (45.00): C
Subject 8 (90.00): A+

ACADEMIC PERFORMANCE REPORT
Total Marks   : 553
Average Marks : 69.13
Highest Marks : 90
Lowest Marks  : 45
========== GRADE DISTRIBUTION ==========
A+: 2
A : 1
A-: 1
B+: 1
B : 1
B-: 0
C+: 1
C : 1
D : 0
F : 0
----------------------------------------
Total Subjects  : 8
Passed Subjects : 8
Failed Subjects : 0
Final Result: Pass
Congratulations! The student has passed all subjects.
END OF REPORT
``` 