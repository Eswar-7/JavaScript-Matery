SECTION 1: FUNDAMENTAL QUESTIONS

Q1. What are operators in JavaScript?

Answer:

Operators are special symbols or keywords that perform operations on operands. They are used for calculations, comparisons, assignments, logical operations and other tasks.

Example:

let a = 10;
let b = 20;

console.log(a + b); // 30

Q2. What are operands?

Answer:

Operands are values or variables on which an operator performs an operation.

Example:

10 + 20

Here, 10 and 20 are operands, and + is the operator.

Q3. What is an expression?

Answer:

An expression is a combination of values, variables, operators and function calls that evaluates to a value.

Example:

let result = 10 + 20 * 2;

The expression evaluates to 50.

Q4. What are the different types of JavaScript operators?

Answer:

Arithmetic operators

Assignment operators

Comparison operators

Equality operators

Logical operators

Increment and decrement operators

Conditional operator

Unary operators

Bitwise operators

Special operators

SECTION 2: ARITHMETIC OPERATORS

Q5. What is the difference between / and %?

Answer:

The division operator returns the quotient, whereas the remainder operator returns the remainder after division.

console.log(10 / 3); // 3.3333333333333335
console.log(10 % 3); // 1

Q6. What is the difference between + and other arithmetic operators?

Answer:

The + operator can perform both numeric addition and string concatenation.

Other arithmetic operators generally convert numeric strings into numbers when necessary.

console.log("10" + 5); // "105"
console.log("10" - 5); // 5
console.log("10" * 5); // 50
console.log("10" / 5); // 2

Q7. What happens when a number is divided by zero?

Answer:

console.log(10 / 0);  // Infinity
console.log(-10 / 0); // -Infinity
console.log(0 / 0);   // NaN

Q8. What is NaN?

Answer:

NaN means Not-a-Number. It represents an invalid numeric result.

console.log("Hello" * 5); // NaN
console.log(Number.isNaN(NaN)); // true

Q9. Why does 0.1 + 0.2 not equal exactly 0.3?

Answer:

JavaScript uses IEEE 754 double-precision floating-point representation. Some decimal values cannot be represented exactly in binary.

console.log(0.1 + 0.2);
// 0.30000000000000004

SECTION 3: ASSIGNMENT OPERATORS

Q10. What are assignment operators?

Answer:

Assignment operators assign values to variables. Compound assignment operators combine an arithmetic or other operation with assignment.

Q11. What is the difference between = and ==?

Answer:

= assigns a value to a variable.

== compares two values using loose equality and may perform type coercion.

let a = 10;

console.log(10 == "10"); // true

Q12. What is the difference between x = x + 5 and x += 5?

Answer:

Both increase x by 5.

let x = 10;

x = x + 5;
console.log(x); // 15

x += 5;
console.log(x); // 20

The second is a compound assignment shorthand.

Q13. What is the output?

let a = 10;

a += 5;
a *= 2;
a -= 10;

console.log(a);

Answer: 20

Explanation:

10 + 5 = 15

15 × 2 = 30

30 - 10 = 20

SECTION 4: COMPARISON AND EQUALITY OPERATORS

Q14. What are comparison operators?

Answer:

Comparison operators compare two values and return a Boolean value: true or false.

Examples:

console.log(10 > 5);  // true
console.log(10 < 5);  // false
console.log(10 >= 10); // true
console.log(5 <= 3);  // false

Q15. What is the difference between == and ===?

Answer:

== performs loose equality and may convert types before comparing.

=== performs strict equality and checks both value and type without coercion.

console.log(10 == "10");  // true
console.log(10 === "10"); // false

Q16. What is the difference between != and !==?

Answer:

!= checks inequality after possible type conversion.

!== checks inequality without type conversion.

console.log(10 != "10");  // false
console.log(10 !== "10"); // true

Q17. What is the output?

console.log(null == undefined);
console.log(null === undefined);

Answer:

true
false

Explanation:

Loose equality treats null and undefined as equal to each other. Strict equality considers their types different.

Q18. Why is === generally preferred over ==?

Answer:

Strict equality avoids unexpected type coercion, making comparisons more predictable and reducing bugs.

SECTION 5: LOGICAL OPERATORS

Q19. What are logical operators?

Answer:

Logical operators combine or reverse conditions.

&& Logical AND

|| Logical OR

! Logical NOT

Q20. What is the difference between && and ||?

Answer:

Logical AND returns the first falsy operand, or the last operand if all are truthy.

Logical OR returns the first truthy operand, or the last operand if all are falsy.

console.log(10 && 20); // 20
console.log(0 && 20);  // 0

console.log(10 || 20); // 10
console.log(0 || 20);  // 20

Q21. What is short-circuit evaluation?

Answer:

Short-circuit evaluation means JavaScript stops evaluating the remaining operands when the result is already determined.

For AND:

false && console.log("Hello");

The second expression is not executed because the first operand is falsy.

For OR:

true || console.log("Hello");

The second expression is not executed because the first operand is truthy.

Q22. What is the output?

console.log(true && false || true);

Answer: true

Explanation:

AND has higher precedence than OR.

(true && false) || true
false || true
true

Q23. What are truthy and falsy values?

Answer:

Truthy values are values that behave like true in Boolean contexts.

Falsy values are values that behave like false.

JavaScript falsy values:

false

0

-0

0n

""

null

undefined

NaN

All other values are truthy, including empty arrays and empty objects.

console.log(Boolean([]));  // true
console.log(Boolean({}));  // true
console.log(Boolean(""));  // false
console.log(Boolean(0));   // false

SECTION 6: INCREMENT AND DECREMENT

Q24. What is the difference between prefix and postfix increment?

Answer:

Prefix increment (++x) increments the variable first and returns the updated value.

Postfix increment (x++) returns the original value first and then increments the variable.

let a = 5;
console.log(++a); // 6

let b = 5;
console.log(b++); // 5
console.log(b);   // 6

Q25. What is the output?

let a = 5;

console.log(a++);
console.log(++a);

Answer:

5
7

Explanation:

Postfix returns 5, then a becomes 6.

Prefix increments a to 7, then returns 7.

Q26. Can const variables be incremented?

Answer:

No. A const variable cannot be reassigned.

const a = 10;
a++; // TypeError

SECTION 7: CONDITIONAL (TERNARY) OPERATOR

Q27. What is the ternary operator?

Answer:

The ternary operator is a conditional operator that evaluates a condition and selects one of two expressions.

Syntax:

condition ? expression1 : expression2;

Example:

let age = 20;

let result = age >= 18 ? "Adult" : "Minor";

console.log(result); // Adult

Q28. What is the difference between if-else and the ternary operator?

Answer:

Both can perform conditional selection.

if-else is suitable for multiple statements and complex logic.

Ternary is suitable for short conditional expressions that return a value.

Q29. Can we use nested ternary operators?

Answer:

Yes. Multiple conditions can be evaluated using nested ternary expressions.

let marks = 85;

let grade = marks >= 90 ? "A" :
            marks >= 75 ? "B" :
            marks >= 50 ? "C" : "Fail";

console.log(grade); // B

However, excessive nesting should be avoided because it reduces readability.

SECTION 8: UNARY OPERATORS

Q30. What are unary operators?

Answer:

Unary operators perform an operation on a single operand.

Examples include:

Unary plus (+)

Unary minus (-)

Logical NOT (!)

typeof

void

delete

Q31. What does typeof do?

Answer:

The typeof operator returns a string indicating the type of a value.

console.log(typeof 10);        // "number"
console.log(typeof "Hello");   // "string"
console.log(typeof true);      // "boolean"
console.log(typeof undefined); // "undefined"
console.log(typeof {});        // "object"

Q32. Why does typeof null return object?

Answer:

It is a historical JavaScript behavior originating from the language's early implementation. It is retained for backward compatibility.

console.log(typeof null); // "object"

Q33. What is the difference between unary plus and addition?

Answer:

Unary plus attempts to convert one operand into a number.

Binary addition adds two operands or performs string concatenation.

console.log(+"10"); // 10
console.log(10 + 20); // 30
console.log("10" + 20); // "1020"

Q34. What does the delete operator do?

Answer:

The delete operator removes a configurable property from an object.

let user = {
    name: "Eswar",
    age: 22
};

delete user.age;

console.log(user); // { name: "Eswar" }

It does not directly delete variables declared using let, const or var.

SECTION 9: BITWISE OPERATORS

Q35. What are bitwise operators?

Answer:

Bitwise operators perform operations on the binary representation of numbers.

Common operators:

& AND

| OR

^ XOR

~ NOT

<< Left shift

>> Signed right shift

>>> Unsigned right shift

Q36. What is the output?

console.log(5 & 3);

Answer: 1

Explanation:

5 = 0101
3 = 0011

    0001 = 1

Q37. What is the difference between & and &&?

Answer:

& is a bitwise AND operator that operates on binary representations.

&& is a logical AND operator that evaluates truthiness and short-circuits.

console.log(5 & 3); // 1
console.log(true && false); // false

SECTION 10: SPECIAL OPERATORS

Q38. What is the in operator?

Answer:

The in operator checks whether a property exists in an object or its prototype chain.

let user = {
    name: "Eswar"
};

console.log("name" in user); // true
console.log("age" in user);  // false

Q39. What is instanceof?

Answer:

The instanceof operator checks whether an object's prototype chain contains the prototype of a specified constructor.

let arr = [];

console.log(arr instanceof Array);  // true
console.log(arr instanceof Object); // true

Q40. What is the nullish coalescing operator (??)?

Answer:

The nullish coalescing operator returns the right-hand operand only when the left-hand operand is null or undefined.

let username = null;

console.log(username ?? "Guest"); // Guest

Q41. What is the difference between || and ???

Answer:

Logical OR uses the right-hand value when the left-hand value is falsy.

Nullish coalescing uses the right-hand value only when the left-hand value is null or undefined.

console.log(0 || 100); // 100
console.log(0 ?? 100); // 0

Q42. What is optional chaining (?.)?

Answer:

Optional chaining safely accesses nested object properties or methods when an intermediate value might be null or undefined.

let user = {};

console.log(user.address?.city); // undefined

Without optional chaining, attempting to access city through an undefined address would throw an error.

SECTION 11: PRECEDENCE AND ASSOCIATIVITY

Q43. What is operator precedence?

Answer:

Operator precedence determines which operator is evaluated first when an expression contains multiple operators.

console.log(10 + 5 * 2); // 20

Multiplication has higher precedence than addition.

Q44. What is associativity?

Answer:

Associativity determines how operators with the same precedence are grouped.

It can be left-to-right or right-to-left.

Left-to-right:

console.log(20 - 5 - 3); // 12

Right-to-left:

console.log(2 ** 3 ** 2); // 512

Q45. How can we change operator evaluation order?

Answer:

Parentheses can explicitly control grouping and evaluation order.

console.log(10 + 5 * 2);   // 20
console.log((10 + 5) * 2); // 30

SECTION 12: TRICKY OUTPUT-BASED QUESTIONS

Q46. Predict the output.

console.log(10 + "5" - 2);

Answer: 103

Explanation:

10 + "5" produces "105".

"105" - 2 converts the string into a number.

Result is 103.

Q47. Predict the output.

console.log(1 + 2 + "3");
console.log("1" + 2 + 3);

Answer:

33
123

Explanation:

The plus operations are evaluated from left to right.

Q48. Predict the output.

let a = 10;

console.log(a++ + ++a);

Answer: 22

Explanation:

a++ returns 10, then a becomes 11.

++a increments a to 12 and returns 12.

10 + 12 = 22.

Q49. Predict the output.

console.log(true + true);
console.log(false + true);

Answer:

2
1

Explanation:

During numeric conversion:

true becomes 1.

false becomes 0.

Q50. Predict the output.

console.log(null == undefined);
console.log(null === undefined);
console.log(null == 0);

Answer:

true
false
false

Q51. Predict the output.

console.log(!"Hello");
console.log(!0);
console.log(!!"JavaScript");

Answer:

false
true
true

Q52. Predict the output.

console.log(5 > 3 && 10 < 20);
console.log(5 > 10 || 10 < 20);

Answer:

true
true

Q53. Predict the output.

let x = 10;

console.log(x += 5);
console.log(x *= 2);
console.log(x -= 10);

Answer:

15
30
20

Q54. Predict the output.

console.log(2 ** 3 ** 2);
console.log((2 ** 3) ** 2);

Answer:

512
64

Explanation:

Exponentiation is right-associative. Parentheses change the grouping.

Q55. Predict the output.

console.log(0 || "Hello");
console.log(0 ?? "Hello");
console.log(null ?? "Hello");

Answer:

Hello
0
Hello

SECTION 13: PRACTICAL CODING INTERVIEW QUESTIONS

Q56. Write a program to check whether a number is even or odd.

let num = 15;

if (num % 2 === 0) {
    console.log("Even");
} else {
    console.log("Odd");
}

Q57. Find the largest of two numbers using the ternary operator.

let a = 10;
let b = 20;

let largest = a > b ? a : b;

console.log(largest); // 20

Q58. Check whether a person is eligible to vote.

let age = 20;

let result = age >= 18 ? "Eligible" : "Not eligible";

console.log(result);

Q59. Check whether a number is divisible by both 3 and 5.

let num = 30;

if (num % 3 === 0 && num % 5 === 0) {
    console.log("Divisible by both");
} else {
    console.log("Not divisible by both");
}

Q60. Find the last digit of a positive integer.

let num = 12345;

console.log(num % 10); // 5

Q61. Remove the last digit of a positive integer.

let num = 12345;

console.log(Math.floor(num / 10)); // 1234

Q62. Find the square and cube of a number.

let num = 5;

console.log(num ** 2); // 25
console.log(num ** 3); // 125

Q63. Find the largest of three numbers using the ternary operator.

let a = 10;
let b = 20;
let c = 15;

let largest = a > b
    ? (a > c ? a : c)
    : (b > c ? b : c);

console.log(largest); // 20