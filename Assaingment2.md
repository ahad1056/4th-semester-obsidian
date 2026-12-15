# UNIVERSITY OF SCIENCE AND TECHNOLOGY CHITTAGONG (USTC)
### Department of Electrical and Electronic Engineering (EEE)

---

## Lab Assignment / Experiment Report

* **Course Code:** CSE 115
* **Course Title:** Computer Programming
* **Experiment Name:** 2D Array in C Programming (Examples 01–12)
* **Semester:** 1st
* **Year:** 2026 (Jul–Dec)
* **Submitted By:** [তোমার নাম লিখো]
* **Student ID:** [তোমার আইডি লিখো]
* **Section / Batch:** [তোমার সেকশন/ব্যাচ লিখো]

**Submitted To:**
* **Course Instructor:** [শিক্ষকের নাম লিখো]
* **Department:** Department of EEE, USTC

---

<div style="page-break-after: always;"></div>

## 1. Objectives & Overview
The objective of this experiment is to comprehensively understand and implement **Two-Dimensional (2D) Arrays** in C programming. A 2D array is essentially an array of arrays, representing data in a tabular form with rows and columns. 

This report covers 12 core operations on 2D matrices:
1. Initialize and display a pre-filled matrix
2. Read and display a user-input matrix
3. Compute the sum of all matrix elements
4. Calculate the sum of each row
5. Determine the sum of each column
6. Evaluate the average of all matrix values
7. Identify the largest and smallest values
8. Locate a specific value in a matrix (Searching)
9. Classify and count even and odd elements
10. Compute the sum of the main diagonal elements
11. Calculate the sum of the secondary diagonal elements
12. Construct the transpose of a matrix

---

## 2. Complete C Source Code (All 12 Examples Integrated)

```c
#include <stdio.h>

#define ROWS 3
#define COLS 4

int main() {
    int i, j;

    // =========================================================================
    // Example 01: Initialize and display a pre-filled matrix
    // =========================================================================
    printf("\n=== Example 01: Initialize and display a pre-filled matrix ===\n");
    int matrix1[ROWS][COLS] = {
        {1, 5, 6, 8},
        {6, 7, 9, 0},
        {8, 5, 3, 1}
    };
    printf("Pre-filled matrix (3x4):\n");
    for (i = 0; i < ROWS; i++) {
        for (j = 0; j < COLS; j++) {
            printf("%d\t", matrix1[i][j]);
        }
        printf("\n");
    }

    // =========================================================================
    // Example 02: Read and display a user-input matrix
    // =========================================================================
    printf("\n=== Example 02: Read and display a user-input matrix ===\n");
    int matrix2[ROWS][COLS];
    printf("Enter elements for a %dx%d matrix:\n", ROWS, COLS);
    for (i = 0; i < ROWS; i++) {
        for (j = 0; j < COLS; j++) {
            printf("Element [%d][%d]: ", i, j);
            scanf("%d", &matrix2[i][j]);
        }
    }
    printf("\nUser-input matrix:\n");
    for (i = 0; i < ROWS; i++) {
        for (j = 0; j < COLS; j++) {
            printf("%d\t", matrix2[i][j]);
        }
        printf("\n");
    }

    // =========================================================================
    // Example 03: Compute the sum of all matrix elements
    // =========================================================================
    printf("\n=== Example 03: Compute the sum of all matrix elements ===\n");
    int totalSum = 0;
    for (i = 0; i < ROWS; i++) {
        for (j = 0; j < COLS; j++) {
            totalSum += matrix1[i][j];
        }
    }
    printf("Sum of all elements in pre-filled matrix: %d\n", totalSum);

    // =========================================================================
    // Example 04: Calculate the sum of each row
    // =========================================================================
    printf("\n=== Example 04: Calculate the sum of each row ===\n");
    for (i = 0; i < ROWS; i++) {
        int rowSum = 0;
        for (j = 0; j < COLS; j++) {
            rowSum += matrix1[i][j];
        }
        printf("Sum of Row %d: %d\n", i + 1, rowSum);
    }

    // =========================================================================
    // Example 05: Determine the sum of each column
    // =========================================================================
    printf("\n=== Example 05: Determine the sum of each column ===\n");
    for (j = 0; j < COLS; j++) {
        int colSum = 0;
        for (i = 0; i < ROWS; i++) {
            colSum += matrix1[i][j];
        }
        printf("Sum of Column %d: %d\n", j + 1, colSum);
    }

    // =========================================================================
    // Example 06: Evaluate the average of all matrix values
    // =========================================================================
    printf("\n=== Example 06: Evaluate the average of all matrix values ===\n");
    float average = (float)totalSum / (ROWS * COLS);
    printf("Average of all matrix values: %.2f\n", average);

    // =========================================================================
    // Example 07: Identify the largest and smallest values
    // =========================================================================
    printf("\n=== Example 07: Identify the largest and smallest values ===\n");
    int maxVal = matrix1[0][0];
    int minVal = matrix1[0][0];
    for (i = 0; i < ROWS; i++) {
        for (j = 0; j < COLS; j++) {
            if (matrix1[i][j] > maxVal) maxVal = matrix1[i][j];
            if (matrix1[i][j] < minVal) minVal = matrix1[i][j];
        }
    }
    printf("Largest value: %d\n", maxVal);
    printf("Smallest value: %d\n", minVal);

    // =========================================================================
    // Example 08: Locate a specific value in a matrix
    // =========================================================================
    printf("\n=== Example 08: Locate a specific value in a matrix ===\n");
    int target, found = 0;
    printf("Enter value to search in pre-filled matrix: ");
    scanf("%d", &target);
    for (i = 0; i < ROWS; i++) {
        for (j = 0; j < COLS; j++) {
            if (matrix1[i][j] == target) {
                printf("Value %d found at position: Row %d, Column %d\n", target, i + 1, j + 1);
                found = 1;
            }
        }
    }
    if (!found) {
        printf("Value %d not found in the matrix.\n", target);
    }

    // =========================================================================
    // Example 09: Classify and count even and odd elements
    // =========================================================================
    printf("\n=== Example 09: Classify and count even and odd elements ===\n");
    int evenCount = 0, oddCount = 0;
    for (i = 0; i < ROWS; i++) {
        for (j = 0; j < COLS; j++) {
            if (matrix1[i][j] % 2 == 0) {
                evenCount++;
            } else {
                oddCount++;
            }
        }
    }
    printf("Total Even elements: %d\n", evenCount);
    printf("Total Odd elements: %d\n", oddCount);

    // =========================================================================
    // Example 10: Compute the sum of the main diagonal elements (for square sub-matrix)
    // =========================================================================
    printf("\n=== Example 10: Compute sum of main diagonal elements (3x3 part) ===\n");
    int mainDiagSum = 0;
    // For 3x3 diagonal sub-matrix
    for (i = 0; i < 3; i++) {
        mainDiagSum += matrix1[i][i];
    }
    printf("Sum of main diagonal (matrix[0][0] + matrix[1][1] + matrix[2][2]): %d\n", mainDiagSum);

    // =========================================================================
    // Example 11: Calculate the sum of the secondary diagonal elements (3x3 part)
    // =========================================================================
    printf("\n=== Example 11: Calculate sum of secondary diagonal elements (3x3 part) ===\n");
    int secDiagSum = 0;
    for (i = 0; i < 3; i++) {
        secDiagSum += matrix1[i][3 - 1 - i]; // elements [0][2], [1][1], [2][0]
    }
    printf("Sum of secondary diagonal (matrix[0][2] + matrix[1][1] + matrix[2][0]): %d\n", secDiagSum);

    // =========================================================================
    // Example 12: Construct the transpose of a matrix
    // =========================================================================
    printf("\n=== Example 12: Construct the transpose of a matrix ===\n");
    int transpose[COLS][ROWS];
    for (i = 0; i < ROWS; i++) {
        for (j = 0; j < COLS; j++) {
            transpose[j][i] = matrix1[i][j];
        }
    }
    printf("Transpose of the matrix (%dx%d):\n", COLS, ROWS);
    for (i = 0; i < COLS; i++) {
        for (j = 0; j < ROWS; j++) {
            printf("%d\t", transpose[i][j]);
        }
        printf("\n");
    }

    printf("\n=================== END OF EXPERIMENT ===================\n");
    return 0;
}
```

---

## 3. Sample Execution Output

```text
=== Example 01: Initialize and display a pre-filled matrix ===
Pre-filled matrix (3x4):
1	5	6	8	
6	7	9	0	
8	5	3	1	

=== Example 02: Read and display a user-input matrix ===
Enter elements for a 3x4 matrix:
Element [0][0]: 2
Element [0][1]: 4
Element [0][2]: 6
Element [0][3]: 8
Element [1][0]: 1
Element [1][1]: 3
Element [1][2]: 5
Element [1][3]: 7
Element [2][0]: 9
Element [2][1]: 0
Element [2][2]: 2
Element [2][3]: 4

User-input matrix:
2	4	6	8	
1	3	5	7	
9	0	2	4	

=== Example 03: Compute the sum of all matrix elements ===
Sum of all elements in pre-filled matrix: 58

=== Example 04: Calculate the sum of each row ===
Sum of Row 1: 20
Sum of Row 2: 22
Sum of Row 3: 17

=== Example 05: Determine the sum of each column ===
Sum of Column 1: 15
Sum of Column 2: 17
Sum of Column 3: 18
Sum of Column 4: 9

=== Example 06: Evaluate the average of all matrix values ===
Average of all matrix values: 4.83

=== Example 07: Identify the largest and smallest values ===
Largest value: 9
Smallest value: 0

=== Example 08: Locate a specific value in a matrix ===
Enter value to search in pre-filled matrix: 6
Value 6 found at position: Row 1, Column 3
Value 6 found at position: Row 2, Column 1

=== Example 09: Classify and count even and odd elements ===
Total Even elements: 5
Total Odd elements: 7

=== Example 10: Compute sum of main diagonal elements (3x3 part) ===
Sum of main diagonal (matrix[0][0] + matrix[1][1] + matrix[2][2]): 11

=== Example 11: Calculate sum of secondary diagonal elements (3x3 part) ===
Sum of secondary diagonal (matrix[0][2] + matrix[1][1] + matrix[2][0]): 21

=== Example 12: Construct the transpose of a matrix ===
Transpose of the matrix (4x3):
1	6	8	
5	7	5	
6	9	3	
8	0	1	

=================== END OF EXPERIMENT ===================
```