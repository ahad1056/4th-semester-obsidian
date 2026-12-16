[[raw file ]]
[[Assaingment1]]
[[Assaingment2]]
[[CT1]]

#  Module 1: Introduction to C Programming & Output Formatting

Before solving the problems, master these 4 building blocks of every C program:
1. **Header File (`#include <stdio.h>`):** Stands for *Standard Input Output*. It tells the compiler to include tools for printing (`printf`) and taking user input (`scanf`).
2. **Main Function (`int main()`):** The entry point where program execution begins. Everything inside `{ ... }` runs sequentially.
3. **Output Function (`printf("...");`):** Displays text or variables on the screen. Every statement **must** end with a semicolon (`;`).
4. **Escape Sequences:** Special characters inside quotes starting with a backslash (`\`):
   * `\n` $\rightarrow$ Moves cursor to a **new line**.
   * `\t` $\rightarrow$ Inserts a horizontal **tab space**.
5. **Return Statement (`return 0;`):** Signals to the operating system that the program finished successfully.

```c
// Basic Skeleton of a C Program

#include <stdio.h>

int main() {
    // Your code goes here
    return 0;
}
```

---

##  Practice Problems (Module 1)

### Problem 1.1: Print a Simple Message
**Task:** Create a C program that displays the message `"Hello, World!!!"`.

```c
#include <stdio.h>

int main()
{
    printf("Hello, World!!!");
    return 0;
}
```
> **Output:**
> ```text
> Hello, World!!!
> ```

---

### Problem 1.2: Print on Two Separate Lines
**Task:** Print `"Hello World"` twice on two separate lines.

```c
#include <stdio.h>

int main()
{
    printf("Hello World\n");
    printf("Hello World");

    return 0;
}
```
> **Output:**
> ```text
> Hello World
> Hello World
> ```

---

### Problem 1.3: Display University & Department Name
**Task:** Display your university name followed by your department name on separate lines.

```c
#include <stdio.h>

int main()
{
    printf("University of Science And Technology Chittagong\n");
    printf("Department of Electrical and Electronic Engineering");

    return 0;
}
```
> **Output:**
> ```text
> University of Science And Technology Chittagong
> Department of Electrical and Electronic Engineering
> ```

---
---

#  Module 2: Variables, Data Types & User Input (`scanf`)

1. **Variables:** Containers in memory used to store data. You must declare a variable's **data type** before using it.
2. **Essential Data Types & Format Specifiers:**

| Data Type                       | Keyword     | Example Value                  | Format Specifier | Memory Size |
| :------------------------------ | :---------- | :----------------------------- | :--------------- | :---------- |
| **Integer** (whole numbers)     | `int`       | `35`, `-10`                    | `%d`             | 4 bytes     |
| **Floating-point** (decimals)   | `float`     | `3.1416`, `9.66`               | `%f`             | 4 bytes     |
| **Double** (large decimals)     | `double`    | `3.14159265`                   | `%lf`            | 8 bytes     |
| **Character** (single letter)   | `char`      | `'T'`, `'A'` *(single quotes)* | `%c`             | 1 byte      |
| **Long Integer** (huge numbers) | `long long` | `12000000000`                  | `%lld`           | 8 bytes     |

3. **Decimal Precision Formatting:**
   * `%f` prints 6 decimal places by default (e.g., `9.665700`).
   * `%.2f` rounds and prints **2 decimal places** (e.g., `9.67`).
   * `%.3f` rounds and prints **3 decimal places** (e.g., `3.142`).

3. **Taking User Input (`scanf`):**
   * Syntax: `scanf("format_specifier", &variable_name);`

   *  Always put the **address-of operator (`&`)** before the variable name inside `scanf()`.


---

##  Practice Problems (Module 2)

### Problem 2.1: Declare and Print an Integer
**Task:** Create an integer variable named `x`, assign the value `35` to it, and display it.

```c
#include <stdio.h>

int main()
{
    int x;
    x = 35;
    printf("x=%d", x);
    return 0;
}
```
> **Output:** `x=35`

---

### Problem 2.2: Multiple Integer Variables
**Task:** Declare three integer variables named `a`, `b`, and `c`. Assign values `5`, `25`, and `13` and display them.

```c
#include <stdio.h>

int main()
{
    int a, b, c;
    a = 5;
    b = 25;
    c = 13;
    printf("a=%d b=%d c=%d", a, b, c);
    return 0;
}
```
> **Output:** `a=5 b=25 c=13`

---

### Problem 2.3: Floating-Point Variable
**Task:** Declare a float variable named `b`, assign `9.6657` to it, and display it.

```c
#include <stdio.h>

int main()
{
    float b;
    b = 9.6657;
    printf("b=%f", b);
    return 0;
}
```
> **Output:** `b=9.665700` *(Note: `%f` adds trailing zeros up to 6 decimal places)*

---

### Problem 2.4: Character Variable
**Task:** Declare a character variable named `y`, assign `'T'` to it, and display it.

```c
#include <stdio.h>

int main()
{
    char y;
    y = 'T';
    printf("y=%c", y);
    return 0;
}
```
> **Output:** `y=T`

---

### Problem 2.5: Mixed Data Types & Decimal Precision
**Task:** Declare one `int`, one `float`, and one `char`. Assign values and display them, formatting the float to show **3 digits** after the decimal point.

```c
#include <stdio.h>

int main()
{
    int x = 5;
    float y = 3.1416;
    char z = 'F';

    printf("x=%d\n", x);
    printf("y=%.3f\n", y);
    printf("z='%c'\n", z);

    return 0;
}
```
> **Output:**
> ```text
> x=5
> y=3.142
> z='F'
> ```

---

### Problem 2.6: User Input (`scanf`) for Multiple Data Types
**Task:** Accept an integer, a floating-point number, and a character from the user, store them, and display all entered values.

```c
#include <stdio.h>

int main()
{
    int a;
    float b;
    char c;

    printf("Enter an integer: ");
    scanf("%d", &a);

    printf("Enter a floating-point number: ");
    scanf("%f", &b);

    printf("Enter a character: ");
    scanf(" %c", &c); // Space before %c prevents skipping input

    printf("\nYou entered: %d, %.2f, %c\n", a, b, c);

    return 0;
}
```
> **Output:**
> ```text
> Enter an integer: 3
> Enter a floating-point number: 2.33
> Enter a character: T
> 
> You entered: 3, 2.33, T
> ```

---

### Problem 2.7: Reverse Characters
**Task:** Display the characters `'X'`, `'Y'`, and `'Z'` in reverse order (`ZYX`).

```c
#include <stdio.h>

int main()
{
    char x = 'X', y = 'Y', z = 'Z';

    printf("The reverse of XYZ is %c%c%c\n", z, y, x);

    return 0;
}
```
> **Output:** `The reverse of XYZ is ZYX`


---

# Module 3: Mathematical Operations, Geometry & Physics

Before coding math problems in C, remember these **4 golden rules** to avoid losing exam marks:

0. **Arithmetic Operators in C:**
   * Never write `2a`, always write `2 * a`
   * Division: `/`                   | Modulus : `%` 
1. **No Power Operator (`^`):**
   * C does **not** use `x^2` for squares. Write `x * x` (or use `pow(x, 2)` from `<math.h>`).
2. **Using `<math.h>` for Square Roots:**
   * Whenever a formula has $\sqrt{\dots}$, add `#include <math.h>` at the top and use `sqrt(...)`.
3. **Constants (`const`):**
   * To lock a value like $\pi$, use `const float PI = 3.1416;` or simply type `3.1416` in the formula.

### 📋 Quick Formula Cheat Sheet (All 14 Problems)
| Problem | Topic | Math Formula | C Expression |
| :--- | :--- | :--- | :--- |
| **3.1** | Sum of Series ($1 + 2 + \dots + n$) | $\frac{n(n+1)}{2}$ | `n * (n + 1) / 2` |
| **3.2** | Area of Triangle | $\frac{1}{2} \times b \times h$ | `0.5 * base * height` |
| **3.3** | Area of Rectangle | $l \times w$ | `length * width` |
| **3.4** | Area of Square | $s^2$ | `side * side` |
| **3.5** | Area of Circle | $\pi r^2$ | `PI * radius * radius` |
| **3.6** | Surface Area of Cube | $6s^2$ | `6 * side * side` |
| **3.7** | Area of Trapezium | $\frac{1}{2}(a + b)h$ | `0.5 * (a + b) * h` |
| **3.8** | Area of Rhombus | $\frac{1}{2} d_1 d_2$ | `0.5 * d1 * d2` |
| **3.9** | Volume of Cone | $\frac{1}{3} \pi r^2 h$ | `(1.0 / 3.0) * 3.1416 * r * r * h` |
| **3.10** | Final Velocity (Time) | $v = u + at$ | `u + a * t` |
| **3.11** | Final Velocity (Distance) | $v = \sqrt{u^2 + 2as}$ | `sqrt(u * u + 2 * a * s)` |
| **3.12** | Distance Traveled | $s = ut + \frac{1}{2}at^2$ | `u * t + 0.5 * a * t * t` |
| **3.13** | 2D Coordinate Distance | $d = \sqrt{(x_2-x_1)^2 + (y_2-y_1)^2}$ | `sqrt((x2-x1)*(x2-x1) + (y2-y1)*(y2-y1))` |
| **3.14** | Hypotenuse (Pythagoras) | $c = \sqrt{a^2 + b^2}$ | `sqrt(a * a + b * b)` |

---

##  Practice Problems (Module 3)

### Problem 3.1: Sum of Series ($1 + 2 + 3 + \dots + n$)
**Task:** Write a C program to find the sum of the series $1 + 2 + 3 + \dots + n$.

```c
#include <stdio.h>

int main()
{
    int n, sum;

    printf("Enter the value of n: ");
    scanf("%d", &n);

    sum = n * (n + 1) / 2;

    printf("Sum = %d", sum);

    return 0;
}
```
> **Output:**
> ```text
> Enter the value of n: 50
> Sum = 1275
> ```

---

### Problem 3.2: Area of a Triangle
**Task:** Write a C program to find the area of a triangle.

```c
#include <stdio.h>

int main()
{
    float base, height, area;

    printf("Enter the base of the triangle: ");
    scanf("%f", &base);

    printf("Enter the height of the triangle: ");
    scanf("%f", &height);

    area = 0.5 * base * height;

    printf("Area of the triangle = %.2f\n", area);

    return 0;
}
```
> **Output:**
> ```text
> Enter the base of the triangle: 4
> Enter the height of the triangle: 3
> Area of the triangle = 6.00
> ```

---

### Problem 3.3: Area of a Rectangle
**Task:** Write a C program to find the area of a rectangle.

```c
#include <stdio.h>

int main()
{
    float length, width, area;

    printf("Enter length: ");
    scanf("%f", &length);

    printf("Enter width: ");
    scanf("%f", &width);

    area = length * width;

    printf("Area of the rectangle = %.2f", area);

    return 0;
}
```
> **Output:**
> ```text
> Enter length: 3
> Enter width: 4
> Area of the rectangle = 12.00
> ```

---

### Problem 3.4: Area of a Square
**Task:** Write a C program to find the area of a square.

```c
#include <stdio.h>

int main()
{
    float side, area;

    printf("Enter the side of the square: ");
    scanf("%f", &side);

    area = side * side;

    printf("Area of the square = %.2f", area);

    return 0;
}
```
> **Output:**
> ```text
> Enter the side of the square: 4
> Area of the square = 16.00
> ```

---

### Problem 3.5: Area of a Circle
**Task:** Write a C program to find the area of a circle.

```c
#include <stdio.h>

int main()
{
    float radius, area;
    const float PI = 3.1416;

    printf("Enter the radius of the circle: ");
    scanf("%f", &radius);

    area = PI * radius * radius;

    printf("Area of the circle = %.2f\n", area);

    return 0;
}
```
> **Output:**
> ```text
> Enter the radius of the circle: 3
> Area of the circle = 28.27
> ```

---

### Problem 3.6: Surface Area of a Cube
**Task:** Write a C program to find the total surface area of a cube.

```c
#include <stdio.h>

int main()
{
    float side, area;

    printf("Enter the side of the cube: ");
    scanf("%f", &side);

    area = 6 * side * side;

    printf("Area of the cube = %.2f", area);

    return 0;
}
```
> **Output:**
> ```text
> Enter the side of the cube: 2
> Area of the cube = 24.00
> ```

---

### Problem 3.7: Area of a Trapezium
**Task:** Write a C program to find the area of a trapezium using its two parallel sides and height.

```c
#include <stdio.h>

int main()
{
    float a, b, h, area;

    printf("Enter the first parallel side: ");
    scanf("%f", &a);

    printf("Enter the second parallel side: ");
    scanf("%f", &b);

    printf("Enter the height: ");
    scanf("%f", &h);

    area = 0.5 * (a + b) * h;

    printf("Area of the trapezium = %.2f", area);

    return 0;
}
```
> **Output:**
> ```text
> Enter the first parallel side: 5
> Enter the second parallel side: 4
> Enter the height: 3
> Area of the trapezium = 13.50
> ```

---

### Problem 3.8: Area of a Rhombus
**Task:** Write a C program to find the area of a rhombus using its two diagonals.

```c
#include <stdio.h>

int main()
{
    float d1, d2, area;

    printf("Enter the first diagonal: ");
    scanf("%f", &d1);

    printf("Enter the second diagonal: ");
    scanf("%f", &d2);

    area = 0.5 * d1 * d2;

    printf("Area of the Rhombus = %.2f\n", area);

    return 0;
}
```
> **Output:**
> ```text
> Enter the first diagonal: 5
> Enter the second diagonal: 4
> Area of the Rhombus = 10.00
> ```

---

### Problem 3.9: Volume of a Cone
**Task:** Write a C program to find the volume of a cone.

```c
#include <stdio.h>

int main()
{
    float r, h, volume;

    printf("Enter radius of cone: ");
    scanf("%f", &r);

    printf("Enter height of cone: ");
    scanf("%f", &h);

    volume = (1.0 / 3.0) * 3.1416 * r * r * h;

    printf("Volume of Cone = %.2f", volume);

    return 0;
}
```
> **Output:**
> ```text
> Enter radius of cone: 5
> Enter height of cone: 4
> Volume of Cone = 104.72
> ```

---

### Problem 3.10: Final Velocity Using Time ($v = u + at$)
**Task:** A car starts from rest and accelerates at $2\text{ m/s}^2$ for $5$ seconds. Find its final velocity.

```c
#include <stdio.h>

int main()
{
    float u, a, t, v;

    printf("Enter initial velocity: ");
    scanf("%f", &u);

    printf("Enter acceleration: ");
    scanf("%f", &a);

    printf("Enter time: ");
    scanf("%f", &t);

    v = u + a * t;

    printf("Final Velocity = %.2f m/s", v);

    return 0;
}
```
> **Output:**
> ```text
> Enter initial velocity: 0
> Enter acceleration: 2
> Enter time: 5
> Final Velocity = 10.00 m/s
> ```

---

### Problem 3.11: Final Velocity Using Distance ($v^2 = u^2 + 2as$)
**Task:** A train moving at $10\text{ m/s}$ accelerates at $1\text{ m/s}^2$ over $50\text{ m}$. Find its final velocity.

```c
#include <stdio.h>
#include <math.h>

int main()
{
    float u, a, s, v;

    printf("Enter initial velocity: ");
    scanf("%f", &u);

    printf("Enter acceleration: ");
    scanf("%f", &a);

    printf("Enter distance: ");
    scanf("%f", &s);

    v = sqrt(u * u + 2 * a * s);

    printf("Final Velocity = %.2f m/s", v);

    return 0;
}
```
> **Output:**
> ```text
> Enter initial velocity: 10
> Enter acceleration: 1
> Enter distance: 50
> Final Velocity = 14.14 m/s
> ```

---

### Problem 3.12: Distance Traveled ($s = ut + \frac{1}{2}at^2$)
**Task:** A cyclist starts from rest and accelerates at $1.5\text{ m/s}^2$ for $6$ seconds. Find the distance traveled.

```c
#include <stdio.h>

int main()
{
    float u, a, t, s;

    printf("Enter initial velocity: ");
    scanf("%f", &u);

    printf("Enter acceleration: ");
    scanf("%f", &a);

    printf("Enter time: ");
    scanf("%f", &t);

    s = u * t + 0.5 * a * t * t;

    printf("Distance Traveled = %.2f m", s);

    return 0;
}
```
> **Output:**
> ```text
> Enter initial velocity: 0
> Enter acceleration: 1.5
> Enter time: 6
> Distance Traveled = 27.00 m
> ```

---

### Problem 3.13: Distance Between Two 2D Points
**Task:** Find the distance between two points $(x_1, y_1)$ and $(x_2, y_2)$ using $d = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$.

```c
#include <stdio.h>
#include <math.h>

int main()
{
    float x1, y1, x2, y2, d;

    printf("Enter x1 and y1: ");
    scanf("%f %f", &x1, &y1);

    printf("Enter x2 and y2: ");
    scanf("%f %f", &x2, &y2);

    d = sqrt((x2 - x1) * (x2 - x1) + (y2 - y1) * (y2 - y1));

    printf("Distance = %.2f", d);

    return 0;
}
```
> **Output:**
> ```text
> Enter x1 and y1: 4 3
> Enter x2 and y2: 2 2
> Distance = 2.24
> ```

---

### Problem 3.14: Hypotenuse of a Right-Angled Triangle
**Task:** A right-angled triangle has legs $3\text{ cm}$ and $4\text{ cm}$. Find the hypotenuse using $c^2 = a^2 + b^2$.

```c
#include <stdio.h>
#include <math.h>

int main()
{
    float a, b, c;

    printf("Enter first side: ");
    scanf("%f", &a);

    printf("Enter second side: ");
    scanf("%f", &b);

    c = sqrt(a * a + b * b);

    printf("Hypotenuse = %.2f cm", c);

    return 0;
}
```
> **Output:**
> ```text
> Enter first side: 3
> Enter second side: 4
> Hypotenuse = 5.00 cm
> ```





---

#  Module 4: Conditional Statements (`if-else` & `switch`)

Conditional statements let your program make decisions based on whether a condition is **True (non-zero)** or **False (`0`)**.

1. **Relational & Logical Operators:**
   * Equal to: `==`
   * Not equal: `!=` |                   Greater/Less than: `>`, `<`, `>=`, `<=`
   * Logical **AND** (`&&`): Both conditions must be true (e.g., `marks >= 80 && marks <= 100`).
   * Logical **OR** (`||`): At least one condition must be true.
2. **The `if ,  else if ,  else` Ladder:**
   * Checks conditions from top to bottom. As soon as **one** condition is true, it executes that block and skips the rest
3. **The `switch - case` Statement:**
   * Best used when checking a single integer/character variable against exact constant values (`case 17:`, `case 18:`).
   * **CRITICAL EXAM RULE:** Always put `break;` at the end of each case block; otherwise, execution "falls through" into the next case!

---

##  Practice Problems (Module 4)

### Problem 4.1: Positive, Negative, or Zero
**Task:** Write a C program to check if a number is positive, negative, or zero.

```c
#include <stdio.h>

int main()
{
    int n;

    printf("Enter a number: ");
    scanf("%d", &n);

    if (n > 0)
        printf("Positive");
    else if (n < 0)
        printf("Negative");
    else
        printf("Zero");

    return 0;
}
```
> **Output:**
> ```text
> Enter a number: 0
> Zero
> ```

---

### Problem 4.2: Even or Odd Number
**Task:** Write a C program to determine whether a given number is even or odd.

```c
#include <stdio.h>

int main()
{
    int n;

    printf("Enter a number: ");
    scanf("%d", &n);

    if (n % 2 == 0)
        printf("Even");
    else
        printf("Odd");

    return 0;
}
```
> **Output:**
> ```text
> Enter a number: 5
> Odd
> ```

---

### Problem 4.3: Maximum of Three Numbers
**Task:** Write a C program to find the largest among three input integers.

```c
#include <stdio.h>

int main()
{
    int a, b, c, max;

    printf("Enter three numbers: ");
    scanf("%d %d %d", &a, &b, &c);

    if (a >= b && a >= c)
        max = a;
    else if (b >= a && b >= c)
        max = b;
    else
        max = c;

    printf("Maximum = %d", max);

    return 0;
}
```
> **Output:**
> ```text
> Enter three numbers: 7 5 9
> Maximum = 9
> ```

---

### Problem 4.4: Minimum of Three Numbers
**Task:** Write a C program to find the smallest among three input integers.

```c
#include <stdio.h>

int main()
{
    int a, b, c, min;

    printf("Enter three numbers: ");
    scanf("%d %d %d", &a, &b, &c);

    if (a <= b && a <= c)
        min = a;
    else if (b <= a && b <= c)
        min = b;
    else
        min = c;

    printf("Minimum = %d", min);

    return 0;
}
```
> **Output:**
> ```text
> Enter three numbers: 5 6 9
> Minimum = 5
> ```

---

### Problem 4.5: Student Grading System (`if-else if` Ladder)
**Task:** Write a C program to calculate a student's letter grade based on marks (0–100).

```c
#include <stdio.h>

int main()
{
    int marks;

    printf("Enter marks: ");
    scanf("%d", &marks);

    if (marks >= 80 && marks <= 100)
        printf("Grade = A+");
    else if (marks >= 75)
        printf("Grade = A");
    else if (marks >= 70)
        printf("Grade = A-");
    else if (marks >= 65)
        printf("Grade = B+");
    else if (marks >= 60)
        printf("Grade = B");
    else if (marks >= 55)
        printf("Grade = B-");
    else if (marks >= 50)
        printf("Grade = C+");
    else if (marks >= 45)
        printf("Grade = C");
    else if (marks >= 40)
        printf("Grade = D");
    else if (marks >= 0)
        printf("Grade = F");
    else
        printf("Invalid marks");

    return 0;
}
```
> **Output:**
> ```text
> Enter marks: 75
> Grade = A
> ```

---

### Problem 4.6: Detect Mobile Operator of Bangladesh (`switch-case`)
**Task:** Write a C program using `switch` to detect the mobile operator name from its 2-digit prefix code (e.g., `17` $\rightarrow$ Grameenphone, `18` $\rightarrow$ Robi). *(Note: Leading `0` in `014` is automatically ignored by `%d`, storing `14`).*

```c
#include <stdio.h>

int main()
{
    int code;

    printf("Enter mobile operator code: ");
    scanf("%d", &code);

    switch(code)
    {
        case 13:
        case 17:
            printf("Operator: Grameenphone");
            break;

        case 14:
        case 19:
            printf("Operator: Banglalink");
            break;

        case 15:
            printf("Operator: Teletalk");
            break;

        case 18:
            printf("Operator: Robi");
            break;

        default:
            printf("Unknown Operator");
    }

    return 0;
}
```
> **Output:**
> ```text
> Enter mobile operator code: 014
> Operator: Banglalink
> ```

---
---

# 🟣 Module 5: Basic Loops (`for` & `while`)


Loops repeat a block of code as long as a condition remains true. Every loop has **3 essential parts**:
1. **Initialization** (Where to start, e.g., `i = 1`)
2. **Condition** (When to keep going, e.g., `i <= n`)
3. **Update** (How to step forward/backward, e.g., `i++`, `i--`, `i += 2`)

### Side-by-Side Comparison: `for` vs `while`
```c
// FOR LOOP (Best when start & end are known)
for (int i = 1; i <= n; i++) {
    // body
}

// WHILE LOOP (Best when repetition depends on a condition)
int i = 1;
while (i <= n) {
    // body
    i++;
}
```

###  3 Exam Must-Knows for Loops:
* **Accumulator Pattern (`sum = 0`):** Always initialize `sum = 0` before adding inside a loop (`sum += i;`).
* **Product/Factorial Pattern (`fact = 1`):** Always initialize `fact = 1` (never `0`, or everything multiplies to `0`!), and use `long long` because factorials grow huge fast!
* **Digit Extraction Trick (`while (n != 0)`):**
  * `digit = n % 10;` $\rightarrow$ Extracts the **last digit** (e.g., `1234 % 10` = `4`).
  * `n = n / 10;` $\rightarrow$ Removes the **last digit** (e.g., `1234 / 10` = `123`).

---

##  Practice Problems (Module 5)

### Problem 5.1: Print Numbers from `0` to `15` (Fixed Range)
**Task:** Print numbers from `0` to `15` using both `for` and `while` loops.

```c
#include <stdio.h>

int main()
{
    int i;

    printf("Using for loop:\n");
    for (i = 0; i <= 15; i++)
    {
        printf("%d ", i);
    }

    printf("\n\nUsing while loop:\n");
    i = 0;
    while (i <= 15)
    {
        printf("%d ", i);
        i++;
    }

    return 0;
}
```
> **Output:** `0 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15`

---

### Problem 5.2: Print Numbers in Reverse (`10` down to `0`)
**Task:** Print numbers in descending order from `10` to `0` using `for` and `while` loops.

```c
#include <stdio.h>

int main()
{
    int i;

    printf("Using for loop:\n");
    for (i = 10; i >= 0; i--)
    {
        printf("%d ", i);
    }

    printf("\n\nUsing while loop:\n");
    i = 10;
    while (i >= 0)
    {
        printf("%d ", i);
        i--;
    }

    return 0;
}
```
> **Output:** `10 9 8 7 6 5 4 3 2 1 0`

---

### Problem 5.3: Print Numbers from `1` to `n`
**Task:** Take an integer `n` as input and print all numbers from `1` to `n` using `for` and `while` loops.

```c
#include <stdio.h>

int main()
{
    int n, i;

    printf("Enter a number: ");
    scanf("%d", &n);

    printf("Using for loop: ");
    for (i = 1; i <= n; i++)
    {
        printf("%d ", i);
    }

    printf("\nUsing while loop: ");
    i = 1;
    while (i <= n)
    {
        printf("%d ", i);
        i++;
    }

    return 0;
}
```
> **Output:**
> ```text
> Enter a number: 5
> Using for loop: 1 2 3 4 5 
> Using while loop: 1 2 3 4 5
> ```

---

### Problem 5.4: Print Even Numbers (`1` to `n` and `0` to `20`)
**Task:** Print all even numbers up to `n` (or `20`) by incrementing by `2` (`i += 2`).

```c
#include <stdio.h>

int main()
{
    int n, i;

    printf("Enter n: ");
    scanf("%d", &n);

    printf("Even numbers (for loop): ");
    for (i = 2; i <= n; i += 2) // Start at i = 0 if you want 0 included
    {
        printf("%d ", i);
    }

    printf("\nEven numbers (while loop): ");
    i = 2;
    while (i <= n)
    {
        printf("%d ", i);
        i += 2;
    }

    return 0;
}
```
> **Output:**
> ```text
> Enter n: 10
> Even numbers (for loop): 2 4 6 8 10
> Even numbers (while loop): 2 4 6 8 10
> ```

---

### Problem 5.5: Print Odd Numbers (`0` to `20`)
**Task:** Print all odd numbers from `0` to `20` using `for` and `while` loops.

```c
#include <stdio.h>

int main()
{
    int i;

    printf("Odd numbers (for loop): ");
    for (i = 1; i <= 20; i += 2)
    {
        printf("%d ", i);
    }

    printf("\nOdd numbers (while loop): ");
    i = 1;
    while (i <= 20)
    {
        printf("%d ", i);
        i += 2;
    }

    return 0;
}
```
> **Output:** `1 3 5 7 9 11 13 15 17 19`

---

### Problem 5.6: Sum of First `n` Natural Numbers
**Task:** Calculate $1 + 2 + 3 + \dots + n$ using `for` and `while` loops.

```c
#include <stdio.h>

int main()
{
    int n, i, sum = 0;

    printf("Enter n: ");
    scanf("%d", &n);

    // Using for loop
    for (i = 1; i <= n; i++)
    {
        sum += i;
    }
    printf("Sum (for loop) = %d\n", sum);

    // Reset sum and i for while loop
    sum = 0;
    i = 1;
    while (i <= n)
    {
        sum += i;
        i++;
    }
    printf("Sum (while loop) = %d\n", sum);

    return 0;
}
```
> **Output:**
> ```text
> Enter n: 10
> Sum (for loop) = 55
> Sum (while loop) = 55
> ```

---

### Problem 5.7: Multiplication Table of `n`
**Task:** Print the multiplication table (`1` to `10`) of a given number `n` using `for` and `while` loops.

```c
#include <stdio.h>

int main()
{
    int n, i;

    printf("Enter a number: ");
    scanf("%d", &n);

    printf("Multiplication table (for loop):\n");
    for (i = 1; i <= 10; i++)
    {
        printf("%d x %d = %d\n", n, i, n * i);
    }

    printf("\nMultiplication table (while loop):\n");
    i = 1;
    while (i <= 10)
    {
        printf("%d x %d = %d\n", n, i, n * i);
        i++;
    }

    return 0;
}
```
> **Output:**
> ```text
> Enter a number: 5
> 5 x 1 = 5
> 5 x 2 = 10
> ...
> 5 x 10 = 50
> ```

---

### Problem 5.8: Factorial of `n` ($n!$)
**Task:** Calculate $n! = 1 \times 2 \times 3 \times \dots \times n$ using `for` and `while` loops.

```c
#include <stdio.h>

int main()
{
    int n, i;
    long long fact = 1;

    printf("Enter a number: ");
    scanf("%d", &n);

    // Using for loop
    for (i = 1; i <= n; i++)
    {
        fact *= i;
    }
    printf("Factorial (for loop) = %lld\n", fact);

    // Reset fact and i for while loop
    fact = 1;
    i = 1;
    while (i <= n)
    {
        fact *= i;
        i++;
    }
    printf("Factorial (while loop) = %lld\n", fact);

    return 0;
}
```
> **Output:**
> ```text
> Enter a number: 5
> Factorial (for loop) = 120
> Factorial (while loop) = 120
> ```

---

### Problem 5.9: Reverse the Digits of an Integer
**Task:** Reverse a given integer using a `while` loop (e.g., `1234` $\rightarrow$ `4321`).

```c
#include <stdio.h>

int main()
{
    int n, rev = 0, rem;

    printf("Enter an integer: ");
    scanf("%d", &n);

    while (n != 0)
    {
        rem = n % 10;          // Extract last digit
        rev = rev * 10 + rem;  // Shift existing digits left & add new digit
        n /= 10;               // Remove last digit
    }

    printf("Reversed number = %d\n", rev);

    return 0;
}
```
> **Output:**
> ```text
> Enter an integer: 1234
> Reversed number = 4321
> ```






---

#  Module 6: Nested Loops & Pattern Printing

## 
A **nested loop** is simply one loop inside another loop. For every single step of the **outer loop**, the **inner loop** runs completely from start to finish.

### The Golden Rules of Pattern Printing:
1. **Outer Loop (`i`) = Rows:** Controls how many lines are printed vertically (top to bottom).
2. **Inner Loop (`j`) = Columns:** Controls what gets printed horizontally on each line (left to right).
   * In a **Half Pyramid / Triangle**, row `1` has `1` item, row `2` has `2` items, ..., row `i` has `i` items. Therefore, the inner loop condition is almost always `j <= i`.
3. **New Line (`printf("\n");`):** Always place `printf("\n");` **inside** the outer loop, right **after** the inner loop finishes, so the next row starts on a fresh line.
4. **Character Math (ASCII Trick):**
   * Characters in C have numeric ASCII values (`'A'` = 65, `'B'` = 66, etc.).
   * Writing `'A' + i - 1` gives `'A'` when `i = 1`, `'B'` when `i = 2`, `'C'` when `i = 3`, and so on!

---

##  Practice Problems (Module 6)

### Problem 6.1: Half Pyramid of Stars (`*`)
**Task:** Write a C program to print a 7-row half pyramid of `*`.

```c
#include <stdio.h>

int main()
{
    int i, j;

    for (i = 1; i <= 7; i++)
    {
        for (j = 1; j <= i; j++)
        {
            printf("* ");
        }
        printf("\n");
    }

    return 0;
}
```
> **Output:**
> ```text
> * 
> * * 
> * * * 
> * * * * 
> * * * * * 
> * * * * * * 
> * * * * * * * 
> ```

---

### Problem 6.2: Half Pyramid of Increasing Numbers (`1` to `5`)
**Task:** Print a number triangle where each row prints `1` up to the current row number `i`.

```c
#include <stdio.h>

int main()
{
    int i, j;

    for (i = 1; i <= 5; i++)
    {
        for (j = 1; j <= i; j++)
        {
            printf("%d ", j);
        }
        printf("\n");
    }

    return 0;
}
```
> **Output:**
> ```text
> 1 
> 1 2 
> 1 2 3 
> 1 2 3 4 
> 1 2 3 4 5 
> ```

---

### Problem 6.3: Half Pyramid of Alphabets (`A` to `E`)
**Task:** Print an alphabet triangle where row 1 prints `A`, row 2 prints `B B`, up to row 5 (`E`).

```c
#include <stdio.h>

int main()
{
    int i, j;

    for (i = 1; i <= 5; i++)
    {
        for (j = 1; j <= i; j++)
        {
            printf("%c ", 'A' + i - 1);
        }
        printf("\n");
    }

    return 0;
}
```
> **Output:**
> ```text
> A 
> B B 
> C C C 
> D D D D 
> E E E E E 
> ```

---

### Problem 6.4: Floyd's Triangle (Consecutive Numbers `1` to `10`)
**Task:** Print a 4-row number triangle where numbers keep counting upward (`1`, `2 3`, `4 5 6`, `7 8 9 10`).

```c
#include <stdio.h>

int main()
{
    int i, j, n = 1;

    for (i = 1; i <= 4; i++)
    {
        for (j = 1; j <= i; j++)
        {
            printf("%d ", n);
            n++;
        }
        printf("\n");
    }

    return 0;
}
```
> **Output:**
> ```text
> 1 
> 2 3 
> 4 5 6 
> 7 8 9 10 
> ```

---

### Problem 6.5: Multiplication Tables from `5` to `10`
**Task:** Use nested `for` loops to print the complete multiplication tables for all numbers from `5` to `10`.

```c
#include <stdio.h>

int main()
{
    int i, j;

    for (i = 5; i <= 10; i++)
    {
        printf("\nMultiplication Table of %d\n", i);

        for (j = 1; j <= 10; j++)
        {
            printf("%d x %d = %d\n", i, j, i * j);
        }
    }

    return 0;
}
```
> **Output:**
> ```text
> Multiplication Table of 5
> 5 x 1 = 5
> ...
> 5 x 10 = 50
> 
> Multiplication Table of 6
> 6 x 1 = 6
> ...
> 10 x 10 = 100
> ```

---
---





```c
temp = n; // CRITICAL: Save original 'n' before the loop destroys it!
while (n > 0) {
    digit = n % 10;       // 1. Grab last digit
   
    n = n / 10;           // 2. Chop off last digit
}
// Compare your calculated result against 'temp' (not 'n', because 'n' is now 0!)
```

###  Quick Logic Comparison Table
| Problem | What to Check | Loop Action on Each `digit` | Final Comparison | Example (`True`) |
| :--- | :--- | :--- | :--- | :--- |
| **7.1 Prime** | Divisible only by `1` & itself | Count divisors (`n % i == 0`) | `count == 2` | `5`, `7`, `13` |
| **7.2 Sum of Digits** | Total of all digits | `sum = sum + digit` | Print `sum` | `12345` $\rightarrow$ `15` |
| **7.3 Armstrong** | Sum of **cubes** of digits equals original | `sum = sum + (digit*digit*digit)` | `sum == temp` | `153`, `370`, `371` |
| **7.4 Strong** | Sum of **factorials** of digits equals original | Calculate `fact` of `digit`, `sum += fact` | `sum == temp` | `145` ($1!+4!+5! = 145$) |
| **7.5 Palindrome** | Reads same forward & backward | `reverse = reverse * 10 + digit` | `reverse == temp` | `121`, `1331` |

---

##  Practice Problems (Module 7)

### Problem 7.1: Check Prime Number
**Task:** Write a C program to check whether a given number is a prime number or not.

```c
#include <stdio.h>

int main()
{
    int n, i, count = 0;

    printf("Enter a number: ");
    scanf("%d", &n);

    if (n <= 1)
    {
        printf("Not a Prime Number");
    }
    else
    {
        for (i = 1; i <= n; i++)
        {
            if (n % i == 0)
            {
                count++;
            }
        }

        if (count == 2)
            printf("Prime Number");
        else
            printf("Not a Prime Number");
    }

    return 0;
}
```
> **Output:**
> ```text
> Enter a number: 5
> Prime Number
> ```

---

### Problem 7.2: Sum of Digits of a Number
**Task:** Write a C program to calculate the sum of all digits of a given number.

```c
#include <stdio.h>

int main()
{
    int n, digit, sum = 0;

    printf("Enter a number: ");
    scanf("%d", &n);

    while (n > 0)
    {
        digit = n % 10;
        sum = sum + digit;
        n = n / 10;
    }

    printf("Sum of digits = %d", sum);

    return 0;
}
```
> **Output:**
> ```text
> Enter a number: 12345
> Sum of digits = 15
> ```

---

### Problem 7.3: Check Armstrong Number
**Task:** Write a C program to check if a 3-digit number is an Armstrong number (e.g., $153 = 1^3 + 5^3 + 3^3$).

```c
#include <stdio.h>

int main()
{
    int n, temp, digit, sum = 0;

    printf("Enter a number: ");
    scanf("%d", &n);

    temp = n; // Save original number

    while (n > 0)
    {
        digit = n % 10;
        sum = sum + (digit * digit * digit);
        n = n / 10;
    }

    if (sum == temp)
        printf("Armstrong Number");
    else
        printf("Not an Armstrong Number");

    return 0;
}
```
> **Output:**
> ```text
> Enter a number: 378
> Not an Armstrong Number
> ```

---

### Problem 7.4: Check Strong Number
**Task:** Write a C program to check if a number is a Strong number (sum of the factorial of each digit equals the number itself, e.g., $145 = 1! + 4! + 5!$).

```c
#include <stdio.h>

int main()
{
    int n, temp, digit, i;
    int fact, sum = 0;

    printf("Enter a number: ");
    scanf("%d", &n);

    temp = n; // Save original number

    while (n > 0)
    {
        digit = n % 10;
        fact = 1; // Reset factorial to 1 for every new digit!

        for (i = 1; i <= digit; i++)
        {
            fact = fact * i;
        }

        sum = sum + fact;
        n = n / 10;
    }

    if (sum == temp)
        printf("Strong Number");
    else
        printf("Not a Strong Number");

    return 0;
}
```
> **Output:**
> ```text
> Enter a number: 145
> Strong Number
> ```

---

### Problem 7.5: Check Palindrome Number
**Task:** Write a C program to check if a given number is a Palindrome (reads the same backward as forward, e.g., `121`). *(Note: Reversing a number was already covered in Problem 5.9, and this builds directly on it).*

```c
#include <stdio.h>

int main()
{
    int n, temp, digit, reverse = 0;

    printf("Enter a number: ");
    scanf("%d", &n);

    temp = n; // Save original number

    while (n > 0)
    {
        digit = n % 10;
        reverse = reverse * 10 + digit;
        n = n / 10;
    }

    if (temp == reverse)
        printf("Palindrome Number");
    else
        printf("Not a Palindrome Number");

    return 0;
}
```
> **Output:**
> ```text
> Enter a number: 121
> Palindrome Number
> ```

