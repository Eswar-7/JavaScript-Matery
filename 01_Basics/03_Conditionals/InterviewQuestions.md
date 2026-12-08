# JavaScript Conditionals — Interview Questions and Answers

## SECTION 1: FUNDAMENTAL QUESTIONS

### Q1. What are conditional statements in JavaScript?

**Answer:**

Conditional statements control the execution of a program based on specified conditions.

They allow a program to make decisions and execute different blocks of code depending on whether a condition evaluates to true or false.

Examples include if, if-else, else-if and switch.

### Q2. Why do we use conditional statements?

**Answer:**

Conditional statements are used when a program needs to make decisions.

Examples:
- Checking whether a user is eligible to vote.
- Checking login credentials.
- Calculating grades based on marks.
- Checking whether a number is even or odd.
- Applying discounts based on purchase amounts.

### Q3. What are the different types of conditional statements in JavaScript?

**Answer:**

1. if
2. if-else
3. else-if ladder
4. Nested if
5. switch

The ternary operator is also used for conditional expressions.

### Q4. Can we use an if statement without an else statement?

**Answer:**

Yes. An if statement can be used independently. If the condition is false, its block is skipped.

```javascript
let age = 20;

if (age >= 18) {
    console.log("Eligible");
}
```

### Q5. Can we write an else statement without an if statement?

**Answer:**

No. An else statement must be associated with an if statement.

### Q6. What happens if an if condition is false?

**Answer:**

The code inside the if block is skipped, and execution continues with the next statement after the conditional block.

---

## SECTION 2: if-else AND else-if

### Q7. What is the difference between if and if-else?

**Answer:**

An if statement executes code only when its condition is true.

An if-else statement provides two execution paths: one when the condition is true and another when it is false.

### Q8. What is an else-if ladder?

**Answer:**

An else-if ladder is used to check multiple conditions in sequence.

JavaScript executes the block associated with the first true condition. If no condition is true, the optional else block executes.

### Q9. Can we use multiple else-if blocks?

**Answer:**

Yes. We can use multiple else-if blocks to check multiple conditions.

### Q10. What happens when multiple conditions in an else-if ladder are true?

**Answer:**

Only the first true condition is executed. The remaining conditions are skipped.

### Q11. Does the order of conditions matter in an else-if ladder?

**Answer:**

Yes. Conditions are evaluated from top to bottom. A broader condition placed before a more specific condition may prevent the specific condition from executing.

Example:

```javascript
let marks = 95;

if (marks >= 50) {
    console.log("Pass");
} else if (marks >= 90) {
    console.log("Excellent");
}
```

**Output:**
```text
Pass
```

The second condition is never checked because the first condition is already true.

Correct ordering:

```javascript
let marks = 95;

if (marks >= 90) {
    console.log("Excellent");
} else if (marks >= 50) {
    console.log("Pass");
} else {
    console.log("Fail");
}
```

### Q12. Is the final else block mandatory in an else-if ladder?

**Answer:**

No. The final else block is optional. It is used when we want to execute a default block if none of the conditions match.

---

## SECTION 3: NESTED CONDITIONALS

### Q13. What is a nested if statement?

**Answer:**

A nested if statement is an if statement placed inside another if or else block.

It is used when a condition must be checked only after another condition has been satisfied.

### Q14. What is the difference between an else-if ladder and nested if?

**Answer:**

An else-if ladder checks multiple alternative conditions in sequence.

A nested if checks a dependent condition inside another conditional block.

### Q15. Can we write an if statement inside an else block?

**Answer:**

Yes. An if statement can be placed inside either an if block or an else block.

### Q16. What is the disadvantage of excessive nesting?

**Answer:**

Excessive nesting makes code difficult to read, understand, test and maintain.

It is often better to use early returns, logical operators or separate functions when appropriate.

---

## SECTION 4: SWITCH STATEMENT

### Q17. What is a switch statement?

**Answer:**

A switch statement selects one block of code from multiple possible cases based on the value of an expression.

It compares the expression with case values using strict equality.

### Q18. What is the purpose of break in a switch statement?

**Answer:**

The break statement terminates the switch block and prevents execution from continuing into subsequent cases.

### Q19. What happens if we omit break?

**Answer:**

JavaScript continues executing the statements in the following cases until it encounters a break or reaches the end of the switch statement.

This behavior is called fall-through.

### Q20. What is the purpose of default in switch?

**Answer:**

The default block executes when none of the case values match the switch expression.

### Q21. Is default mandatory in a switch statement?

**Answer:**

No. The default block is optional.

### Q22. Can we use multiple cases for the same block?

**Answer:**

Yes. Multiple case labels can share the same execution block.

```javascript
let day = "Sunday";

switch (day) {
    case "Saturday":
    case "Sunday":
        console.log("Weekend");
        break;

    default:
        console.log("Weekday");
}
```

### Q23. What is the difference between switch and if-else?

**Answer:**

- if-else supports complex conditions, ranges and logical expressions.
- switch is useful when comparing one expression against several specific values.
- switch uses strict equality for matching cases.
- switch can have fall-through if break is omitted.

### Q24. Can switch compare strings?

**Answer:**

Yes. Switch can compare strings, numbers, Booleans and other values using strict equality.

```javascript
let role = "admin";

switch (role) {
    case "admin":
        console.log("Administrator");
        break;

    case "user":
        console.log("Regular user");
        break;

    default:
        console.log("Unknown role");
}
```

---

## SECTION 5: TRUTHY AND FALSY VALUES

### Q25. What are truthy values?

**Answer:**

Truthy values are values that behave like true when converted into Boolean or evaluated in a conditional context.

Examples:
- Non-zero numbers
- Non-empty strings
- Empty arrays
- Empty objects
- Functions
- true

### Q26. What are falsy values?

**Answer:**

Falsy values behave like false in Boolean contexts.

The falsy values are:

1. false
2. 0
3. -0
4. 0n
5. ""
6. null
7. undefined
8. NaN

### Q27. Is an empty array truthy or falsy?

**Answer:**

An empty array is truthy in JavaScript.

```javascript
if ([]) {
    console.log("True");
}
```

**Output:**
```text
True
```

### Q28. Is an empty object truthy or falsy?

**Answer:**

An empty object is truthy.

```javascript
if ({}) {
    console.log("True");
}
```

**Output:**
```text
True
```

### Q29. What is the difference between Boolean() and !?

**Answer:**

Boolean() converts a value into its Boolean representation.

The logical NOT operator (!) converts a value to Boolean and reverses the result.

```javascript
console.log(Boolean(10)); // true
console.log(!10);         // false
```

### Q30. What is the output?

```javascript
console.log(Boolean(""));
console.log(Boolean("0"));
console.log(Boolean(0));
console.log(Boolean([]));
console.log(Boolean(null));
```

**Answer:**
```text
false
true
false
true
false
```

---

## SECTION 6: TERNARY OPERATOR

### Q31. What is a ternary operator?

**Answer:**

The ternary operator is a conditional operator that evaluates a condition and returns one of two expressions.

Syntax:

```javascript
condition ? expression1 : expression2;
```

### Q32. Why is it called a ternary operator?

**Answer:**

It is called ternary because it operates on three operands:

1. Condition
2. Expression when true
3. Expression when false

### Q33. What is the difference between if-else and ternary?

**Answer:**

Both can perform conditional selection.

The ternary operator is an expression that returns a value and is suitable for simple decisions.

if-else is a statement and is more suitable for complex logic or multiple statements.

### Q34. Can we use nested ternary operators?

**Answer:**

Yes. A ternary expression can be placed inside another ternary expression.

However, excessive nesting can make code difficult to read.

### Q35. Can a ternary operator execute a function?

**Answer:**

Yes. Function calls can be used in either branch.

```javascript
let age = 20;

age >= 18
    ? console.log("Eligible")
    : console.log("Not eligible");
```

### Q36. Does a ternary operator return a value?

**Answer:**

Yes. It evaluates the condition and returns the value of the selected expression.

---

## SECTION 7: TRICKY OUTPUT-BASED QUESTIONS

### Q37. Predict the output.

```javascript
let a = 10;

if (a > 5) {
    console.log("A");
}

console.log("B");
```

**Answer:**
```text
A
B
```

Explanation: The condition is true, so the if block executes. Execution then continues to the next statement.

### Q38. Predict the output.

```javascript
let a = 10;

if (a > 20) {
    console.log("A");
} else {
    console.log("B");
}
```

**Answer:**
```text
B
```

### Q39. Predict the output.

```javascript
let marks = 85;

if (marks >= 90) {
    console.log("A");
} else if (marks >= 75) {
    console.log("B");
} else if (marks >= 50) {
    console.log("C");
} else {
    console.log("Fail");
}
```

**Answer:**
```text
B
```

### Q40. Predict the output.

```javascript
let x = 5;

if (x > 0) {
    if (x > 10) {
        console.log("A");
    } else {
        console.log("B");
    }
} else {
    console.log("C");
}
```

**Answer:**
```text
B
```

### Q41. Predict the output.

```javascript
let value = 0;

if (value) {
    console.log("True");
} else {
    console.log("False");
}
```

**Answer:**
```text
False
```

### Q42. Predict the output.

```javascript
let value = "0";

if (value) {
    console.log("True");
} else {
    console.log("False");
}
```

**Answer:**
```text
True
```

Explanation: A non-empty string is truthy, even when it contains the character 0.

### Q43. Predict the output.

```javascript
let a = 10;

if (a === "10") {
    console.log("A");
} else {
    console.log("B");
}
```

**Answer:**
```text
B
```

Explanation: Strict equality checks both value and data type.

### Q44. Predict the output.

```javascript
let number = 2;

switch (number) {
    case 1:
        console.log("One");
        break;

    case 2:
        console.log("Two");

    case 3:
        console.log("Three");
        break;

    default:
        console.log("Default");
}
```

**Answer:**
```text
Two
Three
```

Explanation: There is no break after case 2, so execution falls through to case 3.

### Q45. Predict the output.

```javascript
let value = 10;

switch (value) {
    case "10":
        console.log("String");
        break;

    case 10:
        console.log("Number");
        break;

    default:
        console.log("Default");
}
```

**Answer:**
```text
Number
```

Explanation: Switch uses strict equality. The number 10 does not match the string "10".

### Q46. Predict the output.

```javascript
let a = 5;
let b = 10;

console.log(a > 0 ? b > 5 ? "A" : "B" : "C");
```

**Answer:**
```text
A
```

Explanation:

1. a > 0 is true.
2. The inner condition b > 5 is true.
3. The selected result is "A".

### Q47. Predict the output.

```javascript
if (false) {
    console.log("A");
} else if (0) {
    console.log("B");
} else if ("Hello") {
    console.log("C");
} else {
    console.log("D");
}
```

**Answer:**
```text
C
```

Explanation: false and 0 are falsy. "Hello" is truthy.

### Q48. Predict the output.

```javascript
let x = 10;

if (x > 5)
    if (x < 20)
        console.log("A");
    else
        console.log("B");
```

**Answer:**
```text
A
```

Explanation: Both conditions are true. The else belongs to the nearest unmatched if.

### Q49. Predict the output.

```javascript
let a = [];
let b = {};

if (a && b) {
    console.log("Hello");
} else {
    console.log("World");
}
```

**Answer:**
```text
Hello
```

Explanation: Empty arrays and empty objects are both truthy.

### Q50. Predict the output.

```javascript
let num = 0;

if (num === 0) {
    console.log("Zero");
} else if (num > 0) {
    console.log("Positive");
} else {
    console.log("Negative");
}
```

**Answer:**
```text
Zero
```

---

## SECTION 8: PRACTICAL CODING INTERVIEW QUESTIONS

### Q51. Write a program to check whether a number is positive, negative or zero.

**Answer:**

```javascript
let num = -10;

if (num > 0) {
    console.log("Positive");
} else if (num < 0) {
    console.log("Negative");
} else {
    console.log("Zero");
}
```

### Q52. Write a program to check whether a number is even or odd.

**Answer:**

```javascript
let num = 15;

if (num % 2 === 0) {
    console.log("Even");
} else {
    console.log("Odd");
}
```

### Q53. Find the largest of two numbers.

**Answer:**

```javascript
let a = 10;
let b = 20;

if (a > b) {
    console.log(a);
} else {
    console.log(b);
}
```

### Q54. Find the largest of three numbers.

**Answer:**

```javascript
let a = 10;
let b = 20;
let c = 15;

if (a >= b && a >= c) {
    console.log(a);
} else if (b >= a && b >= c) {
    console.log(b);
} else {
    console.log(c);
}
```

### Q55. Check whether a person is eligible to vote.

**Answer:**

```javascript
let age = 20;

if (age >= 18) {
    console.log("Eligible to vote");
} else {
    console.log("Not eligible to vote");
}
```

### Q56. Calculate a student's grade based on marks.

**Answer:**

```javascript
let marks = 85;

if (marks >= 90) {
    console.log("Grade A");
} else if (marks >= 75) {
    console.log("Grade B");
} else if (marks >= 60) {
    console.log("Grade C");
} else if (marks >= 40) {
    console.log("Grade D");
} else {
    console.log("Fail");
}
```

### Q57. Check whether a year is a leap year.

**Answer:**

```javascript
let year = 2024;

if ((year % 400 === 0) || (year % 4 === 0 && year % 100 !== 0)) {
    console.log("Leap year");
} else {
    console.log("Not a leap year");
}
```

### Q58. Check whether a number is divisible by both 3 and 5.

**Answer:**

```javascript
let num = 30;

if (num % 3 === 0 && num % 5 === 0) {
    console.log("Divisible by both");
} else {
    console.log("Not divisible by both");
}
```

### Q59. Create a simple calculator using switch.

**Answer:**

```javascript
let a = 10;
let b = 5;
let operator = "+";

switch (operator) {
    case "+":
        console.log(a + b);
        break;

    case "-":
        console.log(a - b);
        break;

    case "*":
        console.log(a * b);
        break;

    case "/":
        console.log(a / b);
        break;

    default:
        console.log("Invalid operator");
}
```

### Q60. Check whether a character is a vowel or consonant.

**Answer:**

```javascript
let character = "a";

switch (character.toLowerCase()) {
    case "a":
    case "e":
    case "i":
    case "o":
    case "u":
        console.log("Vowel");
        break;

    default:
        console.log("Consonant");
}
```

This example assumes the input is a single alphabetic character.

### Q61. Check whether a person is eligible for a loan based on age and salary.

**Answer:**

```javascript
let age = 25;
let salary = 30000;

if (age >= 21 && salary >= 25000) {
    console.log("Eligible");
} else {
    console.log("Not eligible");
}
```

### Q62. Calculate a discount based on purchase amount.

**Answer:**

```javascript
let amount = 6000;

if (amount >= 5000) {
    console.log("20% discount");
} else if (amount >= 3000) {
    console.log("10% discount");
} else if (amount >= 1000) {
    console.log("5% discount");
} else {
    console.log("No discount");
}
```

---

## FINAL INTERVIEW REVISION CHECKLIST

Before completing Conditionals, make sure you can explain:

1. What conditional statements are.
2. Difference between if and if-else.
3. How an else-if ladder works.
4. Why condition ordering matters.
5. What nested if statements are.
6. Difference between nested if and else-if.
7. How switch statements work.
8. Purpose of break and default.
9. What fall-through means.
10. How switch compares values.
11. Truthy and falsy values.
12. Why empty arrays and objects are truthy.
13. Difference between if-else and ternary.
14. How logical operators are used in conditions.
15. What dangling else means.

END OF JAVASCRIPT CONDITIONALS INTERVIEW NOTES.