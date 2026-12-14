---
department: Department of Electrical and Electronic Engineering
course_name: Computer Programming
course_code: CSE 116
lab_report: 1
experiment_name: Introduction to C Programming
submitted_to: Md. Mohsin Sarker Raihan (Assistant Professor, Dept. of EEE, USTC)
submitted_by: Anower Hossen
roll: 26070351
section: A
submission_date: 24/08/2026
marks: 08/10
tags:
  - lab-report
  - c-programming
  - CSE116
  - USTC
---

# Lab Report – 01
**University of Science and Technology Chittagong**  
**Department of Electrical and Electronic Engineering**

---

## 📋 Report Information
* **Course Name:** Computer Programming
* **Course Code:** CSE 116
* **Experiment Name:** Introduction to C Programming
* **Submitted To:** Md. Mohsin Sarker Raihan *(Assistant Professor, Dept. of EEE, USTC)*
* **Submitted By:** Anower Hossen
* **Roll:** 26070351
* **Section:** A
* **Submission Date:** 24/08/2026
* **Obtained Marks:** 08/10 *(Checked Date: 06.09.26)*

> [!note] Teacher's Feedback / Remarks
> * Follow the template.
> * Font style: Times New Roman
> * Font size: 12

---

## 💻 Lab Problems & Solutions

### Problem 1
**Create your first C program that display the message "Hello World!!!"**

#### Code:
```c
#include <stdio.h>

int main()
{
    printf("Hello, World!!!");
    return 0;
}
```

#### Output:
```text
.o
Hello, World!!!
```

---

### Problem 2
**Develop a C program that prints the following output on two separate lines:**
> "Hello World"  
> "Hello World"

#### Code:
```c
#include <stdio.h>

int main()
{
    printf("Hello World\n");
    printf("Hello World");

    return 0;
}
```

#### Output:
```text
.o
Hello World
Hello World
```

---

### Problem 3
**Design a C program that displays your university name followed by your department name on separate lines.**

**Example Output:**  
University of Science and Technology Chittagong  
Department of Electrical and Electronic Engineering

#### Code:
```c
#include <stdio.h>

int main()
{
    printf("University of Science And Technology Chittagong\n");
    printf("Department of Electrical and Engineering");

    return 0;
}
```

#### Output:
```text
.o
University of Science And Technology Chittagong
Department of Electrical and Engineering
```

---

## 📝 Overall Discussion
The **"Introduction to C Programming"** experiment was carried out to explore the core architecture and fundamental principles of the C language. Various basic programs were created to output text, separate lines, present academic details, and format personal information cleanly. 

During the lab, we practiced using the `#include <stdio.h>` library, the `main()` function, and the `printf()` command. We also applied the newline symbol `\n` to organize output across multiple lines. Furthermore, the practice highlighted how proper alignment improves code readability and presentation. 

Ultimately, this session established a solid groundwork in C programming by building practical skills in writing, compiling, and executing simple code. These core lessons will serve as an essential stepping stone for mastering advanced programming topics.



---
university: University of Science and Technology Chittagong (USTC)
department: Department of Electrical and Electronic Engineering
course_name: Computer Programming
course_code: CSE 116
lab_report: 02
experiment_name: Variables in C Programming
submitted_to: Md. Mohsin Sarker Raihan (Assistant Professor, Dept. of EEE, USTC)
submitted_by: Anowar hossen
roll: 26070351
section: A
submission_date: 24/08/2026
marks: 05/10
tags:
  - lab-report
  - c-programming
  - variables
  - CSE116
  - USTC
---

# Lab Report – 02
**University of Science and Technology Chittagong**  
**Department of Electrical and Electronic Engineering**

---

## 📋 Report Information
* **Course Name:** Computer Programming
* **Course Code:** CSE 116
* **Experiment Name:** Variables in C Programming
* **Submitted To:** Md. Mohsin Sarker Raihan *(Assistant Professor, Dept. of EEE, USTC)*
* **Submitted By:** Anowar hossen
* **Roll:** 26070351
* **Section:** A
* **Submission Date:** 24/08/2026
* **Obtained Marks:** 05/10 *(Checked Date: 06.09.26)*

> [!warning] Teacher's Feedback / Remarks
> * Follow the template.
> * Copy *(Noted on Overall Discussion)*

---

## 💻 Lab Problems & Solutions

### Experiment No 1
**Create an integer variable named x, assign the value 35 to it, and display the value on the screen.**

#### Source Code:
```c
#include <stdio.h>

int main()
{
    int x;
    x=35;
    printf("x=%d",x);
    return 0;
}
```

#### Output:
```text
.o
x=35
```

---

### Experiment No 2
**Declare three integer variables named a, b, and c. Assign the values 5, 25, and 13.**

#### Source Code:
```c
#include <stdio.h>
int main(){
    int a,b,c;
    a=5;
    b=25;
    c=13;
    printf("a=%d b=%d c=%d",a,b,c);
    return 0;
}
```

#### Output:
```text
.o
a=5 b=25 c=13
```

---

### Experiment No 3
**Declare a floating-point variable named b, assign the value 9.6657, and display the value on the screen.**

#### Source Code:
```c
#include <stdio.h>
int main()
{
    float b;
        b=9.6657;
    printf("b=%f",b);
    return 0;
}
```

#### Output:
```text
.o
b=9.665700
```

---

### Experiment No 4
**Declare a character variable named y, assign the character 'T' to it, and display the character.**

#### Source Code:
```c
#include <stdio.h>
int main(){
    char y;
        y= 'T';
    printf("y=%c",y);
    return 0;
}
```

#### Output:
```text
.o
y=T
```

---

### Experiment No 5
**Declare one integer, one floating-point, and one character variable. Assign appropriate values to each variable and display them. Format the floating-point value to show three digits after the decimal point.**

#### Source Code:
```c
#include <stdio.h>
int main(){
    int     x;
    float   y;
    char    z;
    x= 5;
    y= 3.1416;
    z= 'F';
    printf("x=%d\n",x);
    printf("y=%.3f\n",y);
    printf("z='F'\n",z);

    return 0;
}
```

#### Output:
```text
.o
x=5
y=3.142
z='F'
```

---

### Experiment No 6
**Design a program that accepts an integer, a floating-point number, and a character from the user. Store the values in appropriate variables and display all the entered values.**

#### Source Code:
```c
#include <stdio.h>

int main() {
    int a;
    float b;
    char c;

    printf("Enter an integer: ");
    scanf("%d", &a);

    printf("Enter a floating-point number: ");
    scanf("%f", &b);

    printf("Enter a character: ");
    scanf(" %c", &c);

    return 0;
}
```

#### Output:
```text
.o
Enter an integer: 3
Enter a floating-point number: 2.33
Enter a character: T
```

---

### Experiment No 7
**Write a C program that displays the characters 'X', 'Y', and 'Z' in reverse order.**

**Expected Output:**  
The reverse of XYZ is ZYX

#### Source Code:
```c

#include <stdio.h>

int main() {
    char x = 'X', y = 'Y', z = 'Z';

    printf("The reverse of XYZ is %c%c%c\n", z, y, x);

    return 0;
}
```

#### Output:
```text
.o
The reverse of XYZ is ZYX
```

---

## 📝 Overall Discussion of 7 Task
The Seven programs were executed successfully and all produced the expected inputs. For Running these program I need a text editor, like Notepad, to write code then a compiler, like GCC, to translate the C code into a language that computer understanding. For the 1st program I had to first declarar a header function like `include<stdio.h>` and then main function, the function must be `int main()` because it's help to assigned a value or display after instruction as a output when it's time to asinged 2 or 3 values I had to declare 2 or 3 number as it is assigned value which I had to apply in task 2. After integer for run a floating value or assigning a floating values I had to declarar a another main function which is float and a format specifiers like `%f` for understandind to computer that the number or values assigned as a floating value. And after decimal how many value will be show this instruction should be gives to the computer into the format specifier. In the project of 4 for assigned character value I had to declared a Character function and format specifier like `%ch` and reference single cottation mark for understanding computer for took the value. In the program of 6 I had to mention a function `scanf` for designed a program that accepts an integer, a floating-point number, and a character from the user, where Store the values in appropriate variables and display all the entered values. This is overall summary of 7 programmes.



---
university: University of Science and Technology Chittagong (USTC)
department: Department of Electrical and Electronic Engineering
course_name: Computer Programming
course_code: CSE 116
lab_report: 03
experiment_name: Mathematical Operation in C.
submitted_to: Md. Mohsin Sarker Raihan (Assistant Professor, Dept. of EEE, USTC)
submitted_by: Anowar Hossen
roll: 26070351
section: A
submission_date: 06/09/2026
marks: 08/10
tags:
  - lab-report
  - c-programming
  - math-operations
  - CSE116
  - USTC
---

# Lab Report – 03
**University of Science and Technology Chittagong**  
**Department of Electrical and Electronic Engineering**

---

## 📋 Report Information
* **Course Name:** Computer Programming
* **Course Code:** CSE 116
* **Experiment Name:** Mathematical Operation in C.
* **Submitted To:** Md. Mohsin Sarker Raihan *(Assistant Professor, Dept. of EEE, USTC)*
* **Submitted By:** Anowar Hossen
* **Roll:** 26070351
* **Section:** A
* **Submission Date:** 06/09/2026
* **Obtained Marks:** 08/10 *(Checked Date: 20.09.26)*

> [!note] Teacher's Feedback / Remarks
> * Follow the formate *(Noted on Problem 1)*

---

## 💻 Lab Problems & Solutions

### Problem 1
**Write a C program to find the Sum of following series:**  
`1 + 2 + 3 + ......... + n =`

#### Code:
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

#### Output:
```text
.o
Enter the value of n: 50
Sum = 1275
```

**Discussion:** This program calculates the sum of the series $1 + 2 + 3 + \dots + n$. It takes the value of $n$ from the user. The formula $n * (n + 1) / 2$ is used to calculate the sum. Finally, the calculated sum is displayed on the screen.

---

### Problem 2
**Write a c program to find the Area of a triangle.**

#### Code:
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

#### Output:
```text
.o
Enter the base of the triangle: 4
Enter the height of the triangle: 3
Area of the triangle = 6.00
```

**Discussion:** This program is designed to calculate the area of a triangle. It takes the base and height of the triangle as input from the user and calculates the area using the formula $\frac{1}{2} \times \text{base} \times \text{height}$. The calculated result is stored in a floating-point variable to handle decimal values. Finally, the program displays the calculated area of the triangle on the screen.

---

### Problem 3
**Write a c program to find the area of a Rectangular.**

#### Code:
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

#### Output:
```text
.o
Enter length: 3
Enter width: 4
Area of the rectangle = 12.00
```

**Discussion:** This program is used to calculate the area of a rectangle. It takes the length and width of the rectangle as input from the user. The area is calculated using the formula, $\text{Area} = \text{Length} \times \text{Width}$. The calculated result is then displayed on the screen with two decimal places.

---

### Problem 4
**Write a c program to find the Area of Square.**

#### Code:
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

#### Output:
```text
.o
Enter the side of the square: 4
Area of the square = 16.00
```

**Discussion:** This program is designed to calculate the area of a square using the side length. It takes the side length as input from the user using the `scanf()` function. The area is calculated using the formula, $\text{Area} = \text{Side} \times \text{Side}$. The calculated result is displayed using the `printf()` function.

---

### Problem 5
**Write a c program to find the Area of a Circle.**

#### Code:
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

#### Output:
```text
.o
Enter the radius of the circle: 3
Area of the circle = 28.27
```

**Discussion:** This program is used to calculate the area of a circle using the formula $A = \pi r^2$. It takes the radius of the circle as input from the user. The value of $\pi$ is defined as $3.1416$ in the program.

---

### Problem 6
**Write a c program to find the Area of Cube.**

#### Code:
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

#### Output:
```text
.o
Enter the side of the cube: 2
Area of the cube = 24.00
```

**Discussion:** This program is used to calculate the total surface area of a cube. It takes the length of one side of the cube as input from the user. The formula used is $\text{Area} = 6 \times \text{side} \times \text{side}$. The calculated area is stored in a variable and displayed as the output.

---

### Problem 7
**Write a c program to find the Area Of Trapezium.**

#### Code:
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

#### Output:
```text
.o
Enter the first parallel side: 5
Enter the second parallel side: 4
Enter the height: 3
Area of the trapezium = 13.50
```

**Discussion:** This program is used to calculate the area of a trapezium using its two parallel sides and height. The user provides the values of the first parallel side, second parallel side, and height as input. The program applies the formula $\text{Area} = \frac{1}{2} \times (a + b) \times h$ to calculate the area. The calculated result is stored in a floating-point variable and displayed with two decimal places.

---

### Problem 8
**Write a c program to find the Area Of Rhombus.**

#### Code:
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

#### Output:
```text
.o
Enter the first diagonal: 5
Enter the second diagonal: 4
Area of the Rhombus = 10.00
```

**Discussion:** This program is designed to calculate the area of a rhombus using its two diagonals. It takes the first and second diagonal as input from the user. The formula $\text{Area} = \frac{1}{2} \times d1 \times d2$. The program uses floating-point variables to obtain accurate results.

---

### Problem 9
**Write a c program to find the Volume Of Cone.**

#### Code:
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

#### Output:
```text
.o
Enter radius of cone: 5
Enter height of cone: 4
Volume of Cone = 104.72
```

**Discussion:** This program is used to calculate the volume of a cone using its radius and height. It takes the radius and height as input from the user using the `scanf()` function. The volume is calculated using the formula $V = \frac{1}{3} \times \pi \times r^2 \times h$. The calculated result is displayed using the `printf()` function with two decimal places.

---

### Problem 10
**A car starts from rest and accelerates at $2\text{ m/s}^2$ for $5$ seconds. Find its final velocity.**  
Using the equation: $v = u + at$, Given: $u = 0, a = 2\text{ m/s}^2, t = 5\text{ s}$

#### Code:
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

#### Output:
```text
.o
Enter initial velocity: 0
Enter acceleration: 2
Enter time: 5
Final Velocity = 10.00 m/s
```

**Discussion:** This program calculates the final velocity of a car using the equation $v = u + at$. The initial velocity, acceleration, and time are taken as input from the user. The program then applies the formula to calculate the final velocity. For the given values, the final velocity of the car is $10\text{ m/s}$.

---

### Problem 11
**A train is moving at $10\text{ m/s}$ and accelerates at $1\text{ m/s}^2$ until it covers $50$ meters. Find its final velocity.**  
Using the equation: $v^2 = u^2 + 2as$  
Given: $u = 10\text{ m/s}, a = 1\text{ m/s}^2, s = 50\text{ m}$

#### Code:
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

#### Output:
```text
.o
Enter initial velocity: 10
Enter acceleration: 1
Enter distance: 50
Final Velocity = 14.14 m/s
```

**Discussion:** This program calculates the final velocity of a train using the equation $v^2 = u^2 + 2as$. The initial velocity, acceleration, and distance are taken as input from the user. The `sqrt()` function is used to find the final velocity from the calculated value of $v^2$. For the given values, the final velocity of the train is $14.14\text{ m/s}$.

---

### Problem 12
**A cyclist starts from rest and accelerates at $1.5\text{ m/s}^2$ for $6$ seconds. Find the distance traveled.**  
Using the equation: $s = ut + \frac{1}{2}at^2$  
Given: $u = 0, a = 1.5\text{ m/s}^2, t = 6\text{ s}$

#### Code:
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

#### Output:
```text
.o
Enter initial velocity: 0
Enter acceleration: 1.5
Enter time: 6
Distance Traveled = 27.00 m
```

**Discussion:** This program calculates the distance traveled by a cyclist using the equation $s = ut + \frac{1}{2}at^2$. The initial velocity, acceleration, and time are taken as input from the user. The formula is then applied to calculate the distance traveled. For the given values, the cyclist travels a distance of $27$ meters.

---

### Problem 13
**To find the distance between two points $(x_1, y_1)$ and $(x_2, y_2)$ in a 2D plane, we use the distance formula:** $d = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$

#### Code:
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

    d = sqrt((x2 - x1) * (x2 - x1) + 
             (y2 - y1) * (y2 - y1));

    printf("Distance = %.2f", d);

    return 0;
}
```

#### Output:
```text
.o
Enter x1 and y1: 4
Enter x2 and y2: 3
2
Distance = 2.24
```

**Discussion:** This program calculates the distance between two points in a 2D plane using the distance formula. The coordinates of the two points are taken as input from the user. The `sqrt()` function is used to calculate the square root of the sum of the squared. For the given values, the output distance of $2.24$ meters.



---
university: University of Science and Technology Chittagong (USTC)
department: Department of Electrical and Electronic Engineering
course_name: Computer Programming
course_code: CSE 116
lab_report: 06
experiment_name: Loops in C
submitted_to: Md. Mohsin Sarker Raihan (Assistant Professor, Dept. of EEE, USTC)
submitted_by: Anowar Hossen
roll: 26070351
section: A
submission_date: 08/10/2026
marks: 08/10
tags:
  - lab-report
  - c-programming
  - loops
  - CSE116
  - USTC
---

# Lab Report – 06
**University of Science and Technology Chittagong**  
**Department of Electrical and Electronic Engineering**

---

## 📋 Report Information
* **Course Name:** Computer Programming
* **Course Code:** CSE 116
* **Experiment Name:** Loops in C
* **Submitted To:** Md. Mohsin Sarker Raihan *(Assistant Professor, Dept. of EEE, USTC)*
* **Submitted By:** Anowar Hossen
* **Roll:** 26070351
* **Section:** A
* **Submission Date:** 08/10/2026
* **Obtained Marks:** 08/10 *(Checked Date: 08.11.26)*

---

## 💻 Lab Problems & Solutions

### Problem 1
**Write a C program that takes an integer `n` as input and prints all numbers from `1` to `n` using both a `for` loop and a `while` loop.**

#### Code (Using `for` loop):
```c
#include <stdio.h>

int main()
{
    int n, i;

    printf("Enter a number: ");
    scanf("%d", &n);

    printf("Using for loop:\n");
    for (i = 1; i <= n; i++)
    {
        printf("%d ", i);
    }

    return 0;
}
```

#### Output:
```text
Enter a number: 5
Using for loop:
1 2 3 4 5
```

#### Code (Using `while` loop):
```c
#include <stdio.h>

int main()
{
    int n, i = 1;

    printf("Enter a number: ");
    scanf("%d", &n);

    printf("Using while loop:\n");
    while (i <= n)
    {
        printf("%d ", i);
        i++;
    }

    return 0;
}
```

#### Output:
```text
Enter a number: 5
Using while loop:
1 2 3 4 5
```

---

### Problem 2
**Write a C program to calculate the sum of the first `n` natural numbers using both a `for` loop and a `while` loop.**

#### Code (Using `for` loop):
```c
#include <stdio.h>

int main()
{
    int n, i, sum = 0;

    printf("Enter n: ");
    scanf("%d", &n);

    for (i = 1; i <= n; i++)
    {
        sum += i;
    }

    printf("Sum (for loop) = %d\n", sum);

    return 0;
}
```

#### Output:
```text
Enter n: 10
Sum (for loop) = 55
```

#### Code (Using `while` loop):
```c
#include <stdio.h>

int main()
{
    int n, i = 1, sum = 0;

    printf("Enter n: ");
    scanf("%d", &n);

    while (i <= n)
    {
        sum += i;
        i++;
    }

    printf("Sum (while loop) = %d\n", sum);

    return 0;
}
```

#### Output:
```text
Enter n: 10
Sum (while loop) = 55
```

---

### Problem 3
**Write a C program to print the multiplication table of a given number `n` using both a `for` loop and a `while` loop.**

#### Code (Using `for` loop):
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

    return 0;
}
```

#### Output:
```text
Enter a number: 5
Multiplication table (for loop):
5 x 1 = 5
5 x 2 = 10
5 x 3 = 15
5 x 4 = 20
5 x 5 = 25
5 x 6 = 30
5 x 7 = 35
5 x 8 = 40
5 x 9 = 45
5 x 10 = 50
```

#### Code (Using `while` loop):
```c
#include <stdio.h>

int main()
{
    int n, i = 1;

    printf("Enter a number: ");
    scanf("%d", &n);

    printf("Multiplication table (while loop):\n");
    while (i <= 10)
    {
        printf("%d x %d = %d\n", n, i, n * i);
        i++;
    }

    return 0;
}
```

#### Output:
```text
Enter a number: 5
Multiplication table (while loop):
5 x 1 = 5
5 x 2 = 10
5 x 3 = 15
5 x 4 = 20
5 x 5 = 25
5 x 6 = 30
5 x 7 = 35
5 x 8 = 40
5 x 9 = 45
5 x 10 = 50
```

---

### Problem 4
**Write a C program to find the factorial of a given number `n` using both a `for` loop and a `while` loop.**

#### Code (Using `for` loop):
```c
#include <stdio.h>

int main()
{
    int n, i;
    long long fact = 1;

    printf("Enter a number: ");
    scanf("%d", &n);

    for (i = 1; i <= n; i++)
    {
        fact *= i;
    }

    printf("Factorial (for loop) = %lld\n", fact);

    return 0;
}
```

#### Output:
```text
Enter a number: 5
Factorial (for loop) = 120
```

#### Code (Using `while` loop):
```c
#include <stdio.h>

int main()
{
    int n, i = 1;
    long long fact = 1;

    printf("Enter a number: ");
    scanf("%d", &n);

    while (i <= n)
    {
        fact *= i;
        i++;
    }

    printf("Factorial (while loop) = %lld\n", fact);

    return 0;
}
```

#### Output:
```text
Enter a number: 5
Factorial (while loop) = 120
```

---

### Problem 5
**Write a C program to print all even numbers from `1` to `n` using both a `for` loop and a `while` loop.**

#### Code (Using `for` loop):
```c
#include <stdio.h>

int main()
{
    int n, i;

    printf("Enter n: ");
    scanf("%d", &n);

    printf("Even numbers (for loop):\n");
    for (i = 2; i <= n; i += 2)
    {
        printf("%d ", i);
    }

    return 0;
}
```

#### Output:
```text
Enter n: 10
Even numbers (for loop):
2 4 6 8 10
```

#### Code (Using `while` loop):
```c
#include <stdio.h>

int main()
{
    int n, i = 2;

    printf("Enter n: ");
    scanf("%d", &n);

    printf("Even numbers (while loop):\n");
    while (i <= n)
    {
        printf("%d ", i);
        i += 2;
    }

    return 0;
}
```

#### Output:
```text
Enter n: 10
Even numbers (while loop):
2 4 6 8 10
```

---

### Problem 6
**Write a C program to reverse the digits of a given integer using a `while` loop.**

#### Code:
```c
#include <stdio.h>

int main()
{
    int n, rev = 0, rem;

    printf("Enter an integer: ");
    scanf("%d", &n);

    while (n != 0)
    {
        rem = n % 10;
        rev = rev * 10 + rem;
        n /= 10;
    }

    printf("Reversed number = %d\n", rev);

    return 0;
}
```

#### Output:
```text
Enter an integer: 1234
Reversed number = 4321
```

---

## 📝 Overall Discussion
In this lab experiment, we practiced using `for` and `while` loops in C programming to perform repetitive tasks efficiently. By implementing problems such as printing number sequences, calculating sums, generating multiplication tables, finding factorials, filtering even numbers, and reversing digits, we learned how loop initialization, condition checking, and increment/decrement operations control program flow.



---
university: University of Science and Technology Chittagong (USTC)
department: Department of Electrical and Electronic Engineering
course_name: Control Structures in C
course_code: CSE 116
lab_report: 06
experiment_name: Loops in C
submitted_to: Md. Mohsin Sarker Raihan (Assistant Professor, Dept. of EEE, USTC)
submitted_by: Anowar Hossen
roll: 26070351
section: A
submission_date: 09/11/2026
marks: 10/10
tags:
  - lab-report
  - c-programming
  - loops
  - CSE116
  - USTC
---

# Lab Report – 06 (Loops in C)
**University of Science and Technology Chittagong**  
**Department of Electrical and Electronic Engineering**

---

## 📋 Report Information
* **Course Name:** Control Structures in C
* **Course Code:** CSE 116
* **Experiment Name:** Loops in C
* **Submitted To:** Md. Mohsin Sarker Raihan *(Assistant Professor, Dept. of EEE, USTC)*
* **Submitted By:** Anowar Hossen
* **Roll:** 26070351
* **Section:** A
* **Submission Date:** 09/11/2026
* **Obtained Marks:** 10/10 *(Checked Date: 24.11.26)*

---

## 💻 Lab Problems & Solutions

### Problem 1
**Write a C program to print 0-15 using `for` and `while` loops.**

#### Code (Using `for` loop):
```c
#include <stdio.h>

int main()
{
    int i;
    for(i=0; i<=15; i++)
    {
        printf("%d\n", i);
    }
    return 0;
}
```

#### Output:
```text
.o
0
1
2
3
4
5
6
7
8
9
10
11
12
13
14
15
```

#### Code (Using `while` loop):
```c
#include <stdio.h>

int main()
{
    int i=0;
    while(i<=15)
    {
        printf("%d\n", i);
        i++;
    }
    return 0;
}
```

#### Output:
```text
.o
0
1
2
3
4
5
6
7
8
9
10
11
12
13
14
15
```

**Discussion:** In this program, we used `for` and `while` loops to print numbers from 0 to 15. The loop starts from 0 and continues until the value reaches 15. The value of the variable increases by 1. Both loops produce the same output. Thus, we learned how to use `for` and `while` loops in C programming.

---

### Problem 2
**Write a program to print 10 to 0 using `for` and `while` loops.**

#### Code (Using `for` loop):
```c
#include <stdio.h>

int main()
{
    int i;
    for(i=10; i>=0; i--)
    {
        printf("%d\n", i);
    }
    return 0;
}
```

#### Output:
```text
.o
10
9
8
7
6
5
4
3
2
1
0
```

#### Code (Using `while` loop):
```c
#include <stdio.h>

int main()
{
    int i=10;
    while(i>=0)
    {
        printf("%d\n", i);
        i--;
    }
    return 0;
}
```

#### Output:
```text
.o
10
9
8
7
6
5
4
3
2
1
0
```

**Discussion:** In this program, we used `for` and `while` loops to print numbers from 10 to 0. The loop starts from 10 and continues until the value reaches 0. The value of the variable decreases by 1. Both loops produce the same output. Thus, we learned how to use `for` and `while` loops to print numbers in descending order in C programming.

---

### Problem 3
**Write a program to print Even numbers 0 to 20 using `for` and `while` loops.**

#### Code (Using `for` loop):
```c
#include <stdio.h>

int main()
{
    int i;
    for(i=0; i<=20; i+=2)
    {
        printf("%d\n", i);
    }
    return 0;
}
```

#### Output:
```text
.o
0
2
4
6
8
10
12
14
16
18
20
```

#### Code (Using `while` loop):
```c
#include <stdio.h>

int main()
{
    int i=0;
    while(i<=20)
    {
        printf("%d\n", i);
        i+=2;
    }
    return 0;
}
```

#### Output:
```text
.o
0
2
4
6
8
10
12
14
16
18
20
```

**Discussion:** In this program, we used `for` and `while` loops to print even numbers from 0 to 20. The loop starts from 0 and continues until the value reaches 20. The value of the variable increases by 2. Both loops produce the same output.

---

### Problem 4
**Write a program to print Odd numbers 0 to 20 using `for` and `while` loops.**

#### Code (Using `for` loop):
```c
#include <stdio.h>

int main()
{
    int i;
    for(i=1; i<=20; i+=2)
    {
        printf("%d\n", i);
    }
    return 0;
}
```

#### Output:
```text
.o
1
3
5
7
9
11
13
15
17
19
```

*(Note: The `while` loop version uses `int i=1; while(i<=20) { printf("%d\n", i); i+=2; }` and produces the exact same output.)*

---

### Problem 5
**Write a C program to print the Sum of Nth Natural Number using `for` and `while` loops.**

#### Code (Using `for` loop):
```c
#include <stdio.h>

int main()
{
    int n, i, sum=0;
    printf("Enter N: ");
    scanf("%d", &n);

    for(i=1; i<=n; i++)
    {
        sum=sum+i;
    }

    printf("Sum = %d", sum);
    return 0;
}
```

#### Output:
```text
.o
Enter N: 3
Sum = 6
```

#### Code (Using `while` loop):
```c
#include <stdio.h>

int main()
{
    int n, i=1, sum=0;
    printf("Enter N: ");
    scanf("%d", &n);

    while(i<=n)
    {
        sum=sum+i;
        i++;
    }

    printf("Sum = %d", sum);
    return 0;
}
```

#### Output:
```text
.o
Enter N: 3
Sum = 6
```

**Discussion:** In this program, we used `for` and `while` loops to calculate the sum of N natural numbers. The program takes a number N as input from the user. The loop starts from 1 and continues until it reaches N. The current number is added to the sum.

---

### Problem 6
**Write a program of Nth Multiplication Table using `for` and `while` loops.**

#### Code (Using `while` loop):
```c
#include <stdio.h>

int main()
{
    int n, i=1;
    printf("Enter a number: ");
    scanf("%d", &n);

    while(i<=10)
    {
        printf("%d x %d = %d\n", n, i, n*i);
        i++;
    }

    return 0;
}
```

#### Output:
```text
.o
Enter a number: 3
3 x 1 = 3
3 x 2 = 6
3 x 3 = 9
3 x 4 = 12
3 x 5 = 15
3 x 6 = 18
3 x 7 = 21
3 x 8 = 24
3 x 9 = 27
3 x 10 = 30
```

**Discussion:** In this program, we used `for` and `while` loops to print the multiplication table of a given number. The program takes a number as input from the user. The loop starts from 1 and continues up to 10. The given number is multiplied by the loop variable.

---

### ২. Lab Report – 06: Nested loop in C

````markdown
---
university: University of Science and Technology Chittagong (USTC)
department: Department of Electrical and Electronic Engineering
course_name: Control Structures in C
course_code: CSE 116
lab_report: 06
experiment_name: Nested loop in C.
submitted_to: Md. Mohsin Sarker Raihan (Assistant Professor, Dept. of EEE, USTC)
submitted_by: Anowar Hossen
roll: 26070351
section: A
submission_date: 23/11/2026
marks: 08/10
tags:
  - lab-report
  - c-programming
  - nested-loop
  - CSE116
  - USTC
---

# Lab Report – 06 (Nested loop in C)
**University of Science and Technology Chittagong**  
**Department of Electrical and Electronic Engineering**

---

## 📋 Report Information
* **Course Name:** Control Structures in C
* **Course Code:** CSE 116
* **Experiment Name:** Nested loop in C.
* **Submitted To:** Md. Mohsin Sarker Raihan *(Assistant Professor, Dept. of EEE, USTC)*
* **Submitted By:** Anowar Hossen
* **Roll:** 26070351
* **Section:** A
* **Submission Date:** 23/11/2026
* **Obtained Marks:** 08/10 *(Checked Date: 24.11.26)*

---

## 💻 Lab Problems & Solutions

### Problem 2
**Write a program to print the following pattern.**

#### Code:
```c
#include <stdio.h>

int main()
{
    int i, j;

    for(i = 1; i <= 5; i++)
    {
        for(j = 1; j <= i; j++)
        {
            printf("%d ", j);
        }
        printf("\n");
    }

    return 0;
}
```

#### Output:
```text
.o
1
1 2
1 2 3
1 2 3 4
1 2 3 4 5
```

**Discussion:** We used a nested `for` loop to print a number pattern from 1 to 5. The outer loop controls the number of rows, and the inner loop prints numbers in each row. The number of printed values increases by one in every new row.

---

### Problem 3
**Write a program to print the following pattern.**

#### Code:
```c
#include <stdio.h>

int main()
{
    int i, j;

    for(i = 1; i <= 5; i++)
    {
        for(j = 1; j <= i; j++)
        {
            printf("%c ", 'A' + i - 1);
        }
        printf("\n");
    }

    return 0;
}
```

#### Output:
```text
.o
A
B B
C C C
D D D D
E E E E E
```

**Discussion:** We used a nested `for` loop to print an alphabet pattern from A to E. The outer loop controls the number of rows, and the inner loop prints the same alphabet in each row. The number of alphabets increases by one in every new row.

---

### Problem 4
**Write a program to print the following pattern.**

#### Code:
```c
#include <stdio.h>

int main()
{
    int i, j, n = 1;

    for(i = 1; i <= 4; i++)
    {
        for(j = 1; j <= i; j++)
        {
            printf("%d ", n);
            n++;
        }
        printf("\n");
    }

    return 0;
}
```

#### Output:
```text
.o
1
2 3
4 5 6
7 8 9 10
```

**Discussion:** We used a nested `for` loop to print a number triangle pattern. The outer loop controls the number of rows, and the inner loop prints consecutive numbers in each row. The value of the number increases by one after each print!

---

### Problem 5
**Write a program to print multiplication table [5 to 10].**

#### Code:
```c
#include <stdio.h>

int main()
{
    int i, j;

    for(i = 5; i <= 10; i++)
    {
        printf("\nMultiplication Table of %d\n", i);

        for(j = 1; j <= 10; j++)
        {
            printf("%d x %d = %d\n", i, j, i*j);
        }
    }

    return 0;
}



#### Output:
```text
.o
Multiplication Table of 5
5 x 1 = 5
5 x 2 = 10
5 x 3 = 15
5 x 4 = 20
5 x 5 = 25
5 x 6 = 30
5 x 7 = 35
5 x 8 = 40
5 x 9 = 45
5 x 10 = 50

Multiplication Table of 6
6 x 1 = 6
6 x 2 = 12
6 x 3 = 18
6 x 4 = 24
6 x 5 = 30
6 x 6 = 36
6 x 7 = 42
6 x 8 = 48
6 x 9 = 54
6 x 10 = 60

Multiplication Table of 7
7 x 1 = 7
7 x 2 = 14
7 x 3 = 21
7 x 4 = 28
7 x 5 = 35
7 x 6 = 42
7 x 7 = 49
7 x 8 = 56
7 x 9 = 63
7 x 10 = 70

Multiplication Table of 8
8 x 1 = 8
8 x 2 = 16
8 x 3 = 24
8 x 4 = 32
8 x 5 = 40
8 x 6 = 48
8 x 7 = 56
8 x 8 = 64
8 x 9 = 72
8 x 10 = 80

Multiplication Table of 9
9 x 1 = 9
9 x 2 = 18
9 x 3 = 27
9 x 4 = 36
9 x 5 = 45
9 x 6 = 54
9 x 7 = 63
9 x 8 = 72
9 x 9 = 81
9 x 10 = 90

Multiplication Table of 10
10 x 1 = 10
10 x 2 = 20
10 x 3 = 30
10 x 4 = 40
10 x 5 = 50
10 x 6 = 60
10 x 7 = 70
10 x 8 = 80
10 x 9 = 90
10 x 10 = 100


- 
  
  
```````
```````

---
university: University of Science and Technology Chittagong (USTC)
department: Department of Electrical and Electronic Engineering
course_name: Control Structures in C
course_code: CSE 116
lab_report: 07
experiment_name: Advanced Conditional Statement of C Programming
submitted_to: Md. Mohsin Sarker Raihan (Assistant Professor, Dept. of EEE, USTC)
submitted_by: Anowar Hossen
roll: 26070351
section: A
submission_date: 23/11/2026
marks: 09/10
tags:
  - lab-report
  - c-programming
  - conditional-statement
  - CSE116
  - USTC
---

# Lab Report – 07
**University of Science and Technology Chittagong**  
**Department of Electrical and Electronic Engineering**

---

## 📋 Report Information
* **Course Name:** Control Structures in C
* **Course Code:** CSE 116
* **Experiment Name:** Advanced Conditional Statement of C Programming
* **Submitted To:** Md. Mohsin Sarker Raihan *(Assistant Professor, Dept. of EEE, USTC)*
* **Submitted By:** Anowar Hossen
* **Roll:** 26070351
* **Section:** A
* **Submission Date:** 23/11/2026
* **Obtained Marks:** 09/10 *(Checked Date: 24.11.26)*

> [!note] Teacher's Feedback / Remarks
> * Recheck & Alignment *(Noted on Problem 1 & 3)*

---

## 💻 Lab Problems & Solutions

### Problem 1
**Write a C program to find the prime number.**

#### Code:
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

#### Output:
```text
.o
Enter a number: 5
Prime Number
```

**Discussion:** In this program, we find whether a given number is prime or not. First, we take an integer input from the user. Then, we use a `for` loop to check how many numbers can divide it completely. If the number has exactly two factors, it is a prime number. Otherwise, it is not a prime number.

---

### Problem 2
**Write a c Program to calculate the Sum of digits of a number.**

#### Code:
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

#### Output:
```text
.o
Enter a number: 12345
Sum of digits = 15
```

**Discussion:** In this program, we calculate the sum of the digits of a given number. First, we take an integer input from the user. Then, we use a `while` loop to separate each digit using the modulus operator (`%`). After that, we add all the digits and divide the number by 10 repeatedly. Finally, the program displays the sum of all digits.

---

### Problem 3
**Write a program in C to check if the number is Armstrong or not.**

#### Code:
```c
#include <stdio.h>

int main()
{
    int n, temp, digit, sum = 0;

    printf("Enter a number: ");
    scanf("%d", &n);

    temp = n;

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

#### Output:
```text
.o
Enter a number: 378
Not an Armstrong Number
```

**Discussion:** First, we take an integer input from the user and store it in a temporary variable. Then, we use a `while` loop to separate each digit and calculate the sum of their cubes. After that, we compare the sum with the original number. Finally, the program displays whether the number is an Armstrong number or not.

---

### Problem 5
**Write a C Program to Reverse The Number.**

#### Code:
```c
#include <stdio.h>

int main()
{
    int n, digit, reverse = 0;

    printf("Enter a number: ");
    scanf("%d", &n);

    while (n > 0)
    {
        digit = n % 10;
        reverse = reverse * 10 + digit;
        n = n / 10;
    }

    printf("Reverse Number = %d", reverse);

    return 0;
}
```

#### Output:
```text
.o
Enter a number: 12345
Reverse Number = 54321
```

**Discussion:** First, we take an integer input from the user. Then, we use the modulus operator (`%`) to separate the last digit of the number. After that, we add the digit to the `reverse` variable and divide the number by 10 repeatedly. Finally, the program displays the reversed number.

---

### Problem 6
**Write a program in C to check if the number is Palindrome Number or not.**

#### Code:
```c
#include <stdio.h>

int main()
{
    int n, temp, digit, reverse = 0;

    printf("Enter a number: ");
    scanf("%d", &n);

    temp = n;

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

#### Output:
```text
.o
Enter a number: 121
Palindrome Number
```

**Discussion:** First, we take an integer input from the user and store it in a temporary variable. Then, we use a `while` loop to reverse the number by separating its digits. After that, we compare the reversed number with the original number. Finally, the program displays whether the number is a Palindrome or not.
---

### Problem 14
**A right-angled triangle has legs 3 cm and 4 cm. Find the hypotenuse. Using $c^2 = a^2 + b^2$, Given: $a = 3\text{ cm}, b = 4\text{ cm}$**

#### Code:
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

#### Output:
```text
.o
Enter first side: 3
Enter second side: 4
Hypotenuse = 5.00 cm
```

**Discussion:** This program calculates the hypotenuse of a right-angled triangle using the Pythagorean theorem. The lengths of the two perpendicular sides are taken as input from the user. The `sqrt()` function is used to calculate the square root of the sum of their squares. For the given values, the hypotenuse is 5 cm.
````[cite: 90]

---

### ২. Lab Report – 04 (সম্পূর্ণ নতুন রিপোর্ট: Control Structures in C)

````markdown
---
university: University of Science and Technology Chittagong (USTC)
department: Department of Electrical and Electronic Engineering
course_name: Control Structures in C
course_code: CSE 116
lab_report: 04
experiment_name: Variables in C Programming
submitted_to: Md. Mohsin Sarker Raihan (Assistant Professor, Dept. of EEE, USTC)
submitted_by: Anowar hossen
roll: 26070351
section: A
submission_date: 21/09/2026
tags:
  - lab-report
  - c-programming
  - conditional-statement
  - CSE116
  - USTC
---

# Lab Report – 04
**University of Science and Technology Chittagong**  
**Department of Electrical and Electronic Engineering**

---

## 📋 Report Information
* **Course Name:** Control Structures in C
* **Course Code:** CSE 116
* **Experiment Name:** Variables in C Programming
* **Submitted To:** Md. Mohsin Sarker Raihan *(Assistant Professor, Dept. of EEE, USTC)*
* **Submitted By:** Anowar hossen
* **Roll:** 26070351
* **Section:** A
* **Submission Date:** 21/09/2026

---

## 💻 Lab Problems & Solutions

### Problem 1
**Write a C program to find a number is positive, negative or zero.**

#### Code:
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

#### Output:
```text
.o
Enter a number: 0
Zero
```

**Discussion:** This program is used to determine whether a given number is positive, negative, or zero. It takes an integer as input from the user using the `scanf()` function. The `if-else` statement is used to check the value of the number. If the number is greater than zero, it is positive; if less than zero, it is negative. If the number is equal to zero, the program displays that the number is zero.

---

### Problem 2
**Write a C program to find a number is even or odd.**

#### Code:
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

#### Output:
```text
.o
Enter a number: 5
Odd
```

**Discussion:** This program is used to determine whether a given number is even or odd. It takes an integer as input from the user using the `scanf()` function. The modulus `%` operator is used to find the remainder after division by 2. If the remainder is zero, the number is even; otherwise, the number is odd. The program uses an `if-else` statement to display the appropriate result.

---

### Problem 3
**Write a C program to find the maximum number of three inputs.**

#### Code:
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

#### Output:
```text
.o
Enter three numbers: 7
5
9
Maximum = 9
```

**Discussion:** This program is used to find the maximum number among three given numbers. It takes three integer values as input from the user using the `scanf()` function. The program uses `if-else` conditions to compare the three numbers. The largest number is stored in the `max` variable and displayed as the maximum value.

---

### Problem 4
**Write a C program to find the minimum number of three inputs.**

#### Code:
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

#### Output:
```text
.o
Enter three numbers: 5
6
9
Minimum = 5
```

**Discussion:** This program is used to find the minimum number among three given numbers. It takes three integer values as input from the user using the `scanf()` function. The program uses `if-else` conditions to compare the three numbers. The smallest number is stored in the `min` variable and displayed as the minimum value.

---

### Problem 5
**Write a C program to find the grade of the following question.**

#### Code:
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

#### Output:
```text
.o
Enter marks: 75
Grade = A
```

**Discussion:** This program is used to determine the grade of a student based on the marks obtained. It takes the student's marks as input using the `scanf()` function. The program uses `if-else` conditions to check the marks and assign the appropriate grade. It also checks whether the entered marks are within the valid range.

---

### Problem 6
**Write a C program to detect the mobile operator name of Bangladesh.**

#### Code:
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
    }

    return 0;
}
```

#### Output:
```text
.o
Enter mobile operator code: 014
Operator: Banglalink
```

**Discussion:** This program is used to identify the mobile operator from a given operator code. It takes the operator code as input from the user using the `scanf()` function. The `switch` statement is used to match the code with the corresponding mobile operator.
````[cite: 104, 105, 106, 107, 108, 109, 110]

---

### ৩. Lab Report – 06: Nested loop in C (শুধুমাত্র বাদ পড়া Problem 1)
আপনি আপনার Lab Report – 06 (Nested loop in C) নোটের Problem 2-এর ঠিক আগে এটি যুক্ত করে দিন:

````markdown
### Problem 1
**Write a C program to print Half Pyramid of `*`**

#### Code:
```c
#include <stdio.h>

int main()
{
    int i, j;

    for(i = 1; i <= 7; i++)
    {
        for(j = 1; j <= i; j++)
        {
            printf("* ");
        }
        printf("\n");
    }

    return 0;
}
```

#### Output:
```text
.o
*
* *
* * *
* * * *
* * * * *
* * * * * *
* * * * * * *
```

**Discussion:** We used a nested `for` loop to print a half pyramid pattern using stars (`*`). The outer loop controls the number of rows, and the inner loop prints the stars in each row. The number of stars increases by one in every new row.

---
````[cite: 112]

---

### ৪. Lab Report – 07 (শুধুমাত্র বাদ পড়া Problem 4)
আপনি আপনার Lab Report – 07 নোটের Problem 3 এবং Problem 5-এর মাঝখানে এটি যুক্ত করে দিন:

````markdown
### Problem 4
**Write a C Program to find if the given number is strong or not.**

#### Code:
```c
#include <stdio.h>

int main()
{
    int n, temp, digit, i;
    int fact, sum = 0;

    printf("Enter a number: ");
    scanf("%d", &n);

    temp = n;

    while (n > 0)
    {
        digit = n % 10;
        fact = 1;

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

#### Output:
```text
.o
Enter a number: 145
Strong Number
```

**Discussion:** We take an integer input from the user and store it in a temporary variable. Then, we use a `while` loop to separate each digit and calculate its factorial using a `for` loop. After that, we add all the factorials and compare the sum with the original number. Finally, the program displays whether the number is a Strong number or not.

---
````[cite: 123]

এখন আপনার **Lab Report 01, 02, 03, 04, 06 এবং 07**—সবগুলোর একটিও প্রবলেম আর বাকি রইল না! যদি Lab Report 05 বা অন্য কোনো ফাইল থাকে, তবে জানাতে পারেন।