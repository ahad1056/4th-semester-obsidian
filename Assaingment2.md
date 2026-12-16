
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