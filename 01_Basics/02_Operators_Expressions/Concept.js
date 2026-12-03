/*
========================================================
       JAVASCRIPT OPERATORS AND EXPRESSIONS
========================================================

CONTENTS:

1. Introduction to Operators
2. Arithmetic Operators
3. Assignment Operators
4. Comparison Operators
5. Equality Operators
6. Logical Operators
7. Increment and Decrement Operators
8. Conditional (Ternary) Operator
9. Unary Operators
10. Bitwise Operators
11. Special Operators
12. Nullish Coalescing Operator
13. Optional Chaining Operator
14. Operator Precedence
15. Associativity
========================================================
*/


// ======================================================
// 1. INTRODUCTION TO OPERATORS
// ======================================================

/*
Definition:

An operator is a symbol or keyword that performs an
operation on one or more values called operands.

Operands are the values or variables on which operators
perform operations.

An expression is a combination of values, variables,
operators, and function calls that produces a value.

Example:
*/

let a = 10;
let b = 20;

let result = a + b;

console.log(result); // 30

/*
Here:
+       = Operator
a, b    = Operands
a + b   = Expression
30      = Result


Types of operators:

1. Arithmetic
2. Assignment
3. Comparison
4. Equality
5. Logical
6. Increment and Decrement
7. Conditional (Ternary)
8. Unary
9. Bitwise
10. Special operators
*/


// ======================================================
// 2. ARITHMETIC OPERATORS
// ======================================================

/*
Definition:

Arithmetic operators perform mathematical operations
on numeric operands.

Operators:

+   Addition
-   Subtraction
*   Multiplication
/   Division
%   Remainder (modulus)
**  Exponentiation
*/

// Addition
console.log(10 + 5); // 15

// Subtraction
console.log(10 - 5); // 5

// Multiplication
console.log(10 * 5); // 50

// Division
console.log(10 / 2); // 5
console.log(7 / 2);  // 3.5

// Remainder
console.log(10 % 3); // 1

// Exponentiation
console.log(2 ** 3); // 8


/*
Important points:

1. The + operator can perform addition and string
   concatenation.

2. The - operator performs subtraction and can convert
   numeric strings into numbers.

3. Division can return decimal values.

4. Division by zero produces Infinity or -Infinity
   depending on the operands.

5. 0 / 0 produces NaN.

6. The % operator returns the remainder.

7. The ** operator calculates powers.

8. JavaScript uses floating-point numbers, so some
   decimal calculations have precision issues.
*/

console.log("10" + 5); // "105"
console.log("10" - 5); // 5
console.log(10 / 0);   // Infinity
console.log(0 / 0);    // NaN
console.log(0.1 + 0.2); // 0.30000000000000004


// ======================================================
// 3. ASSIGNMENT OPERATORS
// ======================================================

/*
Definition:

Assignment operators assign values to variables.

The simple assignment operator (=) assigns the value
on the right to the variable on the left.

Compound assignment operators perform an operation
and assign the resulting value back to the variable.

Operators:

=     Simple assignment
+=    Addition assignment
-=    Subtraction assignment
*=    Multiplication assignment
/=    Division assignment
%=    Remainder assignment
**=   Exponentiation assignment
*/

// Simple assignment
let x = 10;

// Addition assignment
x += 5;  // x = x + 5
console.log(x); // 15

// Subtraction assignment
x -= 3;  // x = x - 3
console.log(x); // 12

// Multiplication assignment
x *= 2;  // x = x * 2
console.log(x); // 24

// Division assignment
x /= 4;  // x = x / 4
console.log(x); // 6

// Remainder assignment
x %= 4;  // x = x % 4
console.log(x); // 2

// Exponentiation assignment
x **= 3; // x = x ** 3
console.log(x); // 8


/*
Additional assignment operators:

&=    Bitwise AND assignment
|=    Bitwise OR assignment
^=    Bitwise XOR assignment
<<=   Left shift assignment
>>=   Signed right shift assignment
>>>=  Unsigned right shift assignment
&&=   Logical AND assignment
||=   Logical OR assignment
??=   Nullish coalescing assignment
*/


// ======================================================
// 4. COMPARISON OPERATORS
// ======================================================

/*
Definition:

Comparison operators compare two values and return
a Boolean result: true or false.

Operators:

>    Greater than
<    Less than
>=   Greater than or equal to
<=   Less than or equal to
*/

// Greater than
console.log(10 > 5); // true

// Less than
console.log(10 < 5); // false

// Greater than or equal to
console.log(10 >= 10); // true

// Less than or equal to
console.log(5 <= 10); // true

/*
Comparison operators are commonly used in:

1. if statements
2. Loops
3. Conditional expressions
4. Input validation
*/


// ======================================================
// 5. EQUALITY OPERATORS
// ======================================================

/*
Definition:

Equality operators check whether two values are equal
or not equal.

Operators:

==    Loose equality
===   Strict equality
!=    Loose inequality
!==   Strict inequality

Loose equality (==):

Compares values after performing type conversion
when necessary.

Strict equality (===):

Compares both value and data type without converting
one operand to match the other.
*/

console.log(10 == "10");  // true
console.log(10 === "10"); // false

console.log(10 != "10");  // false
console.log(10 !== "10"); // true

/*
Best practice:

Prefer === and !== in normal JavaScript code because
they avoid unexpected type coercion.
*/


// ======================================================
// 6. LOGICAL OPERATORS
// ======================================================

/*
Definition:

Logical operators combine, evaluate, or reverse
conditions and Boolean expressions.

Operators:

&&    Logical AND
||    Logical OR
!     Logical NOT
*/


// Logical AND (&&)

/*
Returns the first falsy operand.
If all operands are truthy, returns the last operand.

In Boolean conditions, both conditions must be true.
*/

console.log(true && true);   // true
console.log(true && false);  // false
console.log(10 && 20);       // 20
console.log(0 && 20);        // 0


// Logical OR (||)

/*
Returns the first truthy operand.
If all operands are falsy, returns the last operand.

In Boolean conditions, at least one condition must be true.
*/

console.log(true || false); // true
console.log(false || false); // false
console.log(10 || 20); // 10
console.log(0 || 20);  // 20


// Logical NOT (!)

/*
Converts a value to Boolean and reverses its truthiness.
*/

console.log(!true);  // false
console.log(!false); // true
console.log(!0);     // true
console.log(!10);    // false

/*
Short-circuit evaluation:

&& stops when it finds the first falsy operand.

|| stops when it finds the first truthy operand.

The remaining operands are not evaluated.
*/

let value = false && console.log("Not executed");

let result2 = true || console.log("Not executed");


// ======================================================
// 7. INCREMENT AND DECREMENT OPERATORS
// ======================================================

/*
Definition:

Increment (++) increases a variable's value by 1.

Decrement (--) decreases a variable's value by 1.

Two forms:

1. Prefix
2. Postfix
*/


// Prefix increment (++x)

/*
Increments first, then returns the updated value.
*/

let p = 5;

console.log(++p); // 6
console.log(p);   // 6


// Postfix increment (x++)

/*
Returns the original value first, then increments.
*/

let q = 5;

console.log(q++); // 5
console.log(q);   // 6


// Prefix decrement (--x)

let r = 5;

console.log(--r); // 4


// Postfix decrement (x--)

let s = 5;

console.log(s--); // 5
console.log(s);   // 4


// ======================================================
// 8. CONDITIONAL (TERNARY) OPERATOR
// ======================================================

/*
Definition:

The ternary operator is a conditional operator used
to select one of two expressions based on a condition.

It is a shorter alternative to a simple if-else statement.

Syntax:

condition ? expressionIfTrue : expressionIfFalse
*/

let age = 20;

let message = age >= 18 ? "Eligible" : "Not eligible";

console.log(message); // Eligible

/*
Explanation:

If age >= 18 is true, "Eligible" is selected.

Otherwise, "Not eligible" is selected.

Nested ternary operators are possible, but excessive
nesting can reduce readability.
*/


// ======================================================
// 9. UNARY OPERATORS
// ======================================================

/*
Definition:

Unary operators perform operations on a single operand.

Common unary operators:

+       Unary plus
-       Unary negation
!       Logical NOT
typeof  Returns the type of a value
void    Evaluates an expression and returns undefined
delete  Deletes an object property
*/


// Unary plus

/*
Converts its operand into a number when possible.
*/

console.log(+"10");   // 10
console.log(+true);   // 1
console.log(+"hello"); // NaN


// Unary negation

/*
Converts the operand into a number and changes its sign.
*/

console.log(-10);    // -10
console.log(-"10");  // -10


// typeof

/*
Returns a string representing the type of a value.
*/

console.log(typeof 10);       // "number"
console.log(typeof "Hello");  // "string"
console.log(typeof true);     // "boolean"
console.log(typeof undefined); // "undefined"
console.log(typeof {});       // "object"
console.log(typeof function() {}); // "function"

/*
Important:

typeof null returns "object".
This is a historical JavaScript behavior.
*/


// void

/*
Evaluates an expression and returns undefined.
*/

console.log(void 0); // undefined


// delete

/*
Deletes a configurable property from an object.
It does not directly delete a variable declared with let,
const, or var.
*/

let user = {
    name: "Eswar",
    age: 22
};

delete user.age;

console.log(user); // { name: "Eswar" }


// ======================================================
// 10. BITWISE OPERATORS
// ======================================================

/*
Definition:

Bitwise operators perform operations on the binary
representations of numbers.

JavaScript converts Number operands to 32-bit integers
for these operations.

Operators:

&     Bitwise AND
|     Bitwise OR
^     Bitwise XOR
~     Bitwise NOT
<<    Left shift
>>    Signed right shift
>>>   Unsigned right shift
*/


// Bitwise AND (&)

console.log(5 & 3); // 1

// Binary:
// 5 = 0101
// 3 = 0011
//     ----
//     0001 = 1


// Bitwise OR (|)

console.log(5 | 3); // 7


// Bitwise XOR (^)

console.log(5 ^ 3); // 6


// Bitwise NOT (~)

console.log(~5); // -6


// Left shift (<<)

console.log(5 << 1); // 10


// Signed right shift (>>)

console.log(5 >> 1); // 2


// Unsigned right shift (>>>)

console.log(5 >>> 1); // 2


// ======================================================
// 11. SPECIAL OPERATORS
// ======================================================


// in operator

/*
Definition:

Checks whether a property exists in an object or
its prototype chain.
*/

let person = {
    name: "Eswar",
    age: 22
};

console.log("name" in person); // true
console.log("salary" in person); // false


// instanceof operator

/*
Definition:

Checks whether an object's prototype chain contains
the prototype of a specified constructor.
*/

let arr = [];

console.log(arr instanceof Array);  // true
console.log(arr instanceof Object); // true


// ======================================================
// 12. NULLISH COALESCING OPERATOR (??)
// ======================================================

/*
Definition:

Returns the right-hand operand only when the
left-hand operand is null or undefined.

Syntax:

value ?? defaultValue
*/

let username = null;

console.log(username ?? "Guest"); // Guest

console.log(0 ?? 100);        // 0
console.log(false ?? true);   // false
console.log("" ?? "Default"); // ""


/*
Difference between || and ??:

|| uses the default for any falsy value.

?? uses the default only for null or undefined.
*/

console.log(0 || 100); // 100
console.log(0 ?? 100); // 0


// ======================================================
// 13. OPTIONAL CHAINING OPERATOR (?.)
// ======================================================

/*
Definition:

Optional chaining safely accesses a property or method
when the value before ?. is null or undefined.

It returns undefined instead of throwing an error.
*/

let student = {
    name: "Eswar",
    address: {
        city: "Adoni"
    }
};

console.log(student.address?.city); // Adoni
console.log(student.contact?.phone); // undefined


/*
Optional chaining is useful when working with:
1. API responses
2. Nested objects
3. Optional properties
4. Data that may be missing
*/


// ======================================================
// 14. OPERATOR PRECEDENCE
// ======================================================

/*
Definition:

Operator precedence determines which operator is
evaluated first when an expression contains multiple
operators.

Operators with higher precedence are evaluated before
operators with lower precedence.

Example:
*/

console.log(10 + 5 * 2); // 20

/*
Multiplication has higher precedence than addition.

First: 5 * 2 = 10
Then: 10 + 10 = 20

Parentheses can change the evaluation order.
*/

console.log((10 + 5) * 2); // 30


// ======================================================
// 15. ASSOCIATIVITY
// ======================================================

/*
Definition:

Associativity determines the direction in which
operators of the same precedence are grouped.

Types:

1. Left-to-right associativity
2. Right-to-left associativity
*/


// Left-to-right example

console.log(20 - 5 - 3); // 12

/*
Evaluated as:

(20 - 5) - 3
15 - 3
12
*/


// Right-to-left example

console.log(2 ** 3 ** 2); // 512

/*
Evaluated as:

2 ** (3 ** 2)
2 ** 9
512
*/


/*
Important:

Assignment operators and the conditional operator
are also right-associative.

Use parentheses when an expression is difficult
to understand.
*/


// ======================================================
// END OF OPERATORS AND EXPRESSIONS
// ======================================================