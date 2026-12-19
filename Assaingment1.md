
--- 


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


---
---
---

## Introduction to 2D Arrays
A **Two-Dimensional (2D) Array** in C is a collection of elements organized in a grid of **rows** and **columns**, commonly referred to as a **matrix**. Every element is accessed using two indices: `matrix[row][column]`, where indexing always starts from `0`.

In memory, a 2D array is stored sequentially row by row (Row-Major Order). Understanding how nested loops traverse these rows and columns is the key to mastering matrix operations in C.

---

<div style="page-break-after: always;"></div>

## Example 01: Initialize and Display a Pre-filled Matrix

### Concept
A 2D array can be initialized at the time of declaration by grouping row values inside nested curly braces `{ }`. To print the matrix in a grid format, two nested `for` loops are used: the outer loop iterates through each **row**, and the inner loop iterates through each **column**.

### C Source Code
```c
#include <stdio.h>

int main() {
    int matrix[3][4] = {
        {1, 5, 6, 8},
        {6, 7, 9, 0},
        {8, 5, 3, 1}
    };

    printf("Pre-filled Matrix (3x4):\n");
    for (int i = 0; i < 3; i++) {
        for (int j = 0; j < 4; j++) {
            printf("%d\t", matrix[i][j]);
        }
        printf("\n");
    }

    return 0;
}
```

### Output
```text
Pre-filled Matrix (3x4):
1	5	6	8	
6	7	9	0	
8	5	3	1	
```

---

## Example 02: Read and Display a User-Input Matrix

### Concept
To take dynamic input from the user, `scanf()` is placed inside nested loops. During each iteration `(i, j)`, the program reads an integer and stores it at the memory address `&matrix[i][j]`.

### C Source Code
```c
#include <stdio.h>

int main() {
    int rows, cols;
    printf("Enter number of rows and columns: ");
    scanf("%d %d", &rows, &cols);

    int matrix[rows][cols];

    printf("Enter the elements of the matrix:\n");
    for (int i = 0; i < rows; i++) {
        for (int j = 0; j < cols; j++) {
            printf("Element [%d][%d]: ", i, j);
            scanf("%d", &matrix[i][j]);
        }
    }

    printf("\nEntered Matrix:\n");
    for (int i = 0; i < rows; i++) {
        for (int j = 0; j < cols; j++) {
            printf("%d\t", matrix[i][j]);
        }
        printf("\n");
    }

    return 0;
}
```

### Sample Input & Output
```text
Enter number of rows and columns: 2 3
Enter the elements of the matrix:
Element [0][0]: 10
Element [0][1]: 20
Element [0][2]: 30
Element [1][0]: 40
Element [1][1]: 50
Element [1][2]: 60

Entered Matrix:
10	20	30	
40	50	60	
```

---

<div style="page-break-after: always;"></div>

## Example 03: Compute the Sum of All Matrix Elements

### Concept
An accumulator variable (`sum = 0`) is initialized before the loops begin. As the nested loops visit every cell `[i][j]`, its value is added to `sum`.

### C Source Code
```c
#include <stdio.h>

int main() {
    int matrix[3][4] = {
        {1, 5, 6, 8},
        {6, 7, 9, 0},
        {8, 5, 3, 1}
    };
    int sum = 0;

    for (int i = 0; i < 3; i++) {
        for (int j = 0; j < 4; j++) {
            sum += matrix[i][j];
        }
    }

    printf("Sum of all matrix elements = %d\n", sum);

    return 0;
}
```

### Output
```text
Sum of all matrix elements = 59
```

---

## Example 04: Calculate the Sum of Each Row

### Concept
To calculate the sum of individual rows, the variable `rowSum` must be reset to `0` at the **start of each outer loop iteration** (before entering the column loop). Once the inner loop finishes scanning a row, `rowSum` holds the total for that specific row.

### C Source Code
```c
#include <stdio.h>

int main() {
    int matrix[3][4] = {
        {1, 5, 6, 8},
        {6, 7, 9, 0},
        {8, 5, 3, 1}
    };

    for (int i = 0; i < 3; i++) {
        int rowSum = 0;
        for (int j = 0; j < 4; j++) {
            rowSum += matrix[i][j];
        }
        printf("Sum of Row %d = %d\n", i + 1, rowSum);
    }

    return 0;
}
```

### Output
```text
Sum of Row 1 = 20
Sum of Row 2 = 22
Sum of Row 3 = 17
```

---

<div style="page-break-after: always;"></div>

## Example 05: Determine the Sum of Each Column

### Concept
To sum vertically down each column, the loop order is reversed: the **outer loop controls the columns (`j`)** and the **inner loop iterates through the rows (`i`)**. `colSum` is reset to `0` for each new column.

### C Source Code
```c
#include <stdio.h>

int main() {
    int matrix[3][4] = {
        {1, 5, 6, 8},
        {6, 7, 9, 0},
        {8, 5, 3, 1}
    };

    for (int j = 0; j < 4; j++) {
        int colSum = 0;
        for (int i = 0; i < 3; i++) {
            colSum += matrix[i][j];
        }
        printf("Sum of Column %d = %d\n", j + 1, colSum);
    }

    return 0;
}
```

### Output
```text
Sum of Column 1 = 15
Sum of Column 2 = 17
Sum of Column 3 = 18
Sum of Column 4 = 9
```

---

## Example 06: Evaluate the Average of All Matrix Values

### Concept
The average is obtained by dividing the total sum of elements by the total number of elements (`rows * columns`). Typecasting `(float)sum` ensures floating-point division so fractional precision is not lost.

### C Source Code
```c
#include <stdio.h>

int main() {
    int matrix[3][4] = {
        {1, 5, 6, 8},
        {6, 7, 9, 0},
        {8, 5, 3, 1}
    };
    int sum = 0, totalElements = 3 * 4;

    for (int i = 0; i < 3; i++) {
        for (int j = 0; j < 4; j++) {
            sum += matrix[i][j];
        }
    }

    float average = (float)sum / totalElements;
    printf("Total Sum = %d\n", sum);
    printf("Average of all values = %.2f\n", average);

    return 0;
}
```

### Output
```text
Total Sum = 59
Average of all values = 4.92
```

---

<div style="page-break-after: always;"></div>

## Example 07: Identify the Largest and Smallest Values

### Concept
Both `largest` and `smallest` are initialized with the very first element of the matrix (`matrix[0][0]`). Every subsequent element is compared against them, updating the variables whenever a strictly greater or smaller value is encountered.

### C Source Code
```c
#include <stdio.h>

int main() {
    int matrix[3][4] = {
        {1, 5, 6, 8},
        {6, 7, 9, 0},
        {8, 5, 3, 1}
    };

    int largest = matrix[0][0];
    int smallest = matrix[0][0];

    for (int i = 0; i < 3; i++) {
        for (int j = 0; j < 4; j++) {
            if (matrix[i][j] > largest) {
                largest = matrix[i][j];
            }
            if (matrix[i][j] < smallest) {
                smallest = matrix[i][j];
            }
        }
    }

    printf("Largest Value  = %d\n", largest);
    printf("Smallest Value = %d\n", smallest);

    return 0;
}
```

### Output
```text
Largest Value  = 9
Smallest Value = 0
```

---

## Example 08: Locate a Specific Value in a Matrix

### Concept
Linear search across a 2D array checks every cell `[i][j]` against a `target` value. Whenever a match occurs, the row and column coordinates are printed, and a flag variable (`found = 1`) records that the element exists.

### C Source Code
```c
#include <stdio.h>

int main() {
    int matrix[3][4] = {
        {1, 5, 6, 8},
        {6, 7, 9, 0},
        {8, 5, 3, 1}
    };
    int target, found = 0;

    printf("Enter the value to search: ");
    scanf("%d", &target);

    for (int i = 0; i < 3; i++) {
        for (int j = 0; j < 4; j++) {
            if (matrix[i][j] == target) {
                printf("Value %d found at Row %d, Column %d (Index [%d][%d])\n", 
                       target, i + 1, j + 1, i, j);
                found = 1;
            }
        }
    }

    if (!found) {
        printf("Value %d was not found in the matrix.\n", target);
    }

    return 0;
}
```

### Sample Input & Output
```text
Enter the value to search: 6
Value 6 found at Row 1, Column 3 (Index [0][2])
Value 6 found at Row 2, Column 1 (Index [1][0])
```

---

<div style="page-break-after: always;"></div>

## Example 09: Classify and Count Even and Odd Elements

### Concept
Using the modulus operator (`%`), each element is tested for divisibility by `2`. If `matrix[i][j] % 2 == 0`, the `even` counter increments; otherwise, the `odd` counter increments.

### C Source Code
```c
#include <stdio.h>

int main() {
    int matrix[3][4] = {
        {1, 5, 6, 8},
        {6, 7, 9, 0},
        {8, 5, 3, 1}
    };
    int evenCount = 0, oddCount = 0;

    for (int i = 0; i < 3; i++) {
        for (int j = 0; j < 4; j++) {
            if (matrix[i][j] % 2 == 0) {
                evenCount++;
            } else {
                oddCount++;
            }
        }
    }

    printf("Total Even Elements = %d\n", evenCount);
    printf("Total Odd Elements  = %d\n", oddCount);

    return 0;
}
```

### Output
```text
Total Even Elements = 5
Total Odd Elements  = 7
```

---

## Example 10: Compute the Sum of the Main Diagonal Elements

### Concept
Diagonal operations apply to **square matrices** ($N \times N$). Along the **main (primary) diagonal**, the row index is always equal to the column index (`i == j`), covering elements `[0][0]`, `[1][1]`, and `[2][2]`.

### C Source Code
```c
#include <stdio.h>

int main() {
    int matrix[3][3] = {
        {1, 5, 6},
        {6, 7, 9},
        {8, 5, 3}
    };
    int mainDiagSum = 0;

    for (int i = 0; i < 3; i++) {
        mainDiagSum += matrix[i][i];
    }

    printf("Main Diagonal Elements: %d, %d, %d\n", matrix[0][0], matrix[1][1], matrix[2][2]);
    printf("Sum of Main Diagonal = %d\n", mainDiagSum);

    return 0;
}
```

### Output
```text
Main Diagonal Elements: 1, 7, 3
Sum of Main Diagonal = 11
```

---

<div style="page-break-after: always;"></div>

## Example 11: Calculate the Sum of the Secondary Diagonal Elements

### Concept
In an $N \times N$ square matrix, the **secondary (anti) diagonal** runs from the top-right corner to the bottom-left corner. For any row `i`, the corresponding column index is `N - 1 - i` (i.e., `[0][2]`, `[1][1]`, and `[2][0]`).

### C Source Code
```c
#include <stdio.h>

int main() {
    int n = 3;
    int matrix[3][3] = {
        {1, 5, 6},
        {6, 7, 9},
        {8, 5, 3}
    };
    int secDiagSum = 0;

    for (int i = 0; i < n; i++) {
        secDiagSum += matrix[i][n - 1 - i];
    }

    printf("Secondary Diagonal Elements: %d, %d, %d\n", matrix[0][2], matrix[1][1], matrix[2][0]);
    printf("Sum of Secondary Diagonal = %d\n", secDiagSum);

    return 0;
}
```

### Output
```text
Secondary Diagonal Elements: 6, 7, 8
Sum of Secondary Diagonal = 21
```

---

## Example 12: Construct the Transpose of a Matrix

### Concept
The **transpose** of a matrix is formed by interchanging its rows and columns. If the original matrix has dimensions $R \times C$, its transpose will have dimensions $C \times R$, where every element at `matrix[i][j]` moves to `transpose[j][i]`.

### C Source Code
```c
#include <stdio.h>

int main() {
    int rows = 3, cols = 4;
    int matrix[3][4] = {
        {1, 5, 6, 8},
        {6, 7, 9, 0},
        {8, 5, 3, 1}
    };
    int transpose[4][3];

    // Constructing the transpose
    for (int i = 0; i < rows; i++) {
        for (int j = 0; j < cols; j++) {
            transpose[j][i] = matrix[i][j];
        }
    }

    printf("Original Matrix (3x4):\n");
    for (int i = 0; i < rows; i++) {
        for (int j = 0; j < cols; j++) {
            printf("%d\t", matrix[i][j]);
        }
        printf("\n");
    }

    printf("\nTransposed Matrix (4x3):\n");
    for (int i = 0; i < cols; i++) {
        for (int j = 0; j < rows; j++) {
            printf("%d\t", transpose[i][j]);
        }
        printf("\n");
    }

    return 0;
}
```

### Output
```text
Original Matrix (3x4):
1	5	6	8	
6	7	9	0	
8	5	3	1	

Transposed Matrix (4x3):
1	6	8	
5	7	5	
6	9	3	
8	0	1	
```


---
---
---


CT1

---

## Question 01

> [!question] Scenario & Prompts
> Rahim is a first-year programming student. His teacher has assigned him to develop a C program that performs different mathematical operations. To make the program organized, reusable, and easy to understand, Rahim decides to use **user-defined functions**. He also wants to calculate the **factorial** of a given number.
> 
> **i)** Explain the importance of using functions in Rahim's program and describe three advantages of functions in C. **[3]**  
> **ii)** Explain the function declaration, function definition, and function call with suitable examples. **[3]**  
> **iii)** Develop a C program using a user-defined function to calculate the factorial of a given positive integer. Use a loop instead of recursion. **[4]**

---

### Answer to 01 (i): Importance & Advantages of Functions

> [!note] Importance in Rahim's Program
> In a program that performs multiple mathematical operations (such as addition, subtraction, multiplication, and factorial calculation), writing all logic inside `main()` makes the code lengthy, cluttered, and difficult to maintain. Using **user-defined functions** allows Rahim to divide his large program into small, independent, and manageable blocks—each dedicated to a specific mathematical task.

> [!tip] Three Key Advantages of Functions in C
> 1. **Code Reusability:** Once a function is written and tested, it can be called multiple times from different parts of the program without rewriting the same code.
> 2. **Modularity & Readability:** Complex problems are broken down into smaller, logical modules, making the source code clean, structured, and easy to understand.
> 3. **Easy Debugging & Maintenance:** Since each function operates independently, isolating and fixing errors (bugs) or updating a specific feature becomes much faster without affecting the rest of the program.

---

### Answer to 01 (ii): Function Declaration, Definition, and Call

> [!abstract] Core Components of a C Function
> 
> **1. Function Declaration (Prototype):**  
> Informs the compiler about the function's name, return type, and the number/types of parameters before it is used. It ends with a semicolon (`;`).
> ```c
> int add(int a, int b); // Function Declaration
> ```
> 
> **2. Function Definition:**  
> Contains the actual block of statements (body) that executes when the function is invoked.
> ```c
> int add(int a, int b) {  // Function Header
>     return a + b;        // Function Body
> }
> ```
> 
> **3. Function Call:**  
> Transfers program control from the calling function (such as `main()`) to the called function to execute its task and return a result.
> ```c
> int result = add(5, 10); // Function Call
> ```

---

### Answer to 01 (iii): Factorial Program Using User-Defined Function (Loop)

> [!example] C Source Code
> ```c
> #include <stdio.h>
> 
> // Function Declaration
> long long calculateFactorial(int n);
> 
> int main() {
>     int num;
>     printf("Enter a positive integer: ");
>     scanf("%d", &num);
> 
>     if (num < 0) {
>         printf("Factorial is not defined for negative numbers.\n");
>     } else {
>         // Function Call
>         long long result = calculateFactorial(num);
>         printf("Factorial of %d = %lld\n", num, result);
>     }
> 
>     return 0;
> }
> 
> // Function Definition using a loop
> long long calculateFactorial(int n) {
>     long long fact = 1;
>     for (int i = 1; i <= n; i++) {
>         fact *= i;
>     }
>     return fact;
> }
> ```

> [!success] Sample Input & Output
> ```text
> Enter a positive integer: 5
> Factorial of 5 = 120
> ```

---

<div style="page-break-after: always;"></div>

## Question 02

> [!question] Scenario & Prompts
> Karim is developing a mathematical calculator using C programming. The calculator needs to perform multiplication of two numbers and exchange the values of two variables. He plans to use different types of functions to perform these operations efficiently. He also uses some built-in library functions in his program.
> 
> **i)** Compare call by value and call by reference in C, highlighting their differences with suitable examples. **[5]**  
> **ii)** Construct a C program using a user-defined function that takes two integers as arguments and returns their multiplication. **[5]**

---

### Answer to 02 (i): Call by Value vs. Call by Reference

> [!important] Key Differences
> 
> | Basis of Comparison | Call by Value | Call by Reference |
> | :--- | :--- | :--- |
> | **What is Passed?** | A **copy** of the actual argument's value is passed to the function. | The **memory address (pointer)** of the actual argument is passed to the function. |
> | **Effect on Original Data** | Changes made to formal parameters inside the function **do not affect** the actual variables. | Changes made via pointers inside the function **directly modify** the original variables. |
> | **Memory Usage** | Separate memory locations are created for actual and formal parameters. | Both actual and formal parameters refer to the **same memory location**. |
> | **Use Case** | Used when the original data needs to stay safe and unmodified (e.g., calculating a sum or product). | Used when a function needs to modify original variables or return multiple values (e.g., swapping two numbers). |

> [!example] Comparative Code Examples
> 
> **1. Call by Value Example (Original values remain unchanged):**
> ```c
> #include <stdio.h>
> 
> void modifyValue(int x) {
>     x = 50; // Modifies only the local copy
> }
> 
> int main() {
>     int a = 10;
>     modifyValue(a);
>     printf("After Call by Value, a = %d\n", a); // Output: 10
>     return 0;
> }
> ```
> 
> **2. Call by Reference Example (Exchanging/Swapping values using pointers):**
> ```c
> #include <stdio.h>
> 
> void swap(int *x, int *y) {
>     int temp = *x;
>     *x = *y;
>     *y = temp; // Directly swaps values at original memory addresses
> }
> 
> int main() {
>     int a = 10, b = 20;
>     swap(&a, &b);
>     printf("After Call by Reference: a = %d, b = %d\n", a, b); // Output: a = 20, b = 10
>     return 0;
> }
> ```

---

### Answer to 02 (ii): Multiplication Using User-Defined Function

> [!example] C Source Code
> ```c
> #include <stdio.h>
> 
> // Function Declaration (takes two integers, returns an integer)
> int multiply(int a, int b);
> 
> int main() {
>     int num1, num2, product;
> 
>     printf("Enter two integers: ");
>     scanf("%d %d", &num1, &num2);
> 
>     // Function Call
>     product = multiply(num1, num2);
> 
>     printf("Multiplication of %d and %d = %d\n", num1, num2, product);
> 
>     return 0;
> }
> 
> // Function Definition
> int multiply(int a, int b) {
>     return a * b;
> }
> ```

> [!success] Sample Input & Output
> ```text
> Enter two integers: 12 8
> Multiplication of 12 and 8 = 96
> ```

# Module 8: User-Defined Functions in C

Before solving the problems, master these core concepts of user-defined functions:

1. Definition: A **User-Defined Function (UDF)** is a self-contained block of code created by the programmer (not built into C libraries like `printf()` or `scanf()`) to perform a specific, reusable task.

2. Key Advantages:
   - **Code Reusability:** Write the logic once and call it anywhere, any number of times.
   - **Modularity:** Breaks a large, complex program into smaller, manageable parts.
   - **Easy Debugging & Maintenance:** Errors are easier to find and fix inside a single function.
   - **Improved Readability:** Makes the `main()` function clean, short, and easy to understand.

1. Three Building Blocks of a Function:
   - **Function Declaration (Prototype):** Tells the compiler the function's name, return type, and parameters before `main()`.
   - **Function Call:** Executes the function inside `main()` (or another function).
   - **Function Definition:** Contains the actual body/logic of the function.
4. Basic Syntax:
```c
return_type function_name(data_type param1, data_type param2) {
    // Function body (code to execute)
    return value; // Omit if return_type is void
}
```
5. Parameter Passing Methods:
   - **Call by Value:** Passes a *copy* of the variable. Changes inside the function do **not** affect the original variable.
   - **Call by Reference:** Passes the *memory address* (`&`) using pointers (`*`). Changes inside the function **directly modify** the original variable.

// Basic Skeleton of a C Program with a User-Defined Function

```c
#include <stdio.h>

// 1. Function Declaration
return_type myFunction(int a, int b);

int main() {
    // 2. Function Call
    myFunction(x, y);
    return 0;
}

// 3. Function Definition
return_type myFunction(int a, int b) {
    // Your logic goes here
}
```
