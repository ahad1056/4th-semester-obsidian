# UNIVERSITY OF SCIENCE AND TECHNOLOGY CHITTAGONG (USTC)
### Department of Electrical and Electronic Engineering (EEE)

> [!info] Class Test Solution Guide
> * **Course Code:** CSE 115
> * **Course Title:** Computer Programming
> * **Topic:** Functions in C Programming
> * **Semester:** 1st | **Year:** 2026 (July–December)
> * **Total Marks:** 20 | **CLO:** CLO 3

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