# JavaScript Conditionals

## 1. Introduction to Conditional Statements

### Definition

Conditional statements are used to execute different blocks of code depending on whether a specified condition evaluates to true or false.

They help a program make decisions and control the flow of execution.

JavaScript evaluates the condition and executes the corresponding block based on its result.

### Types of Conditional Statements

1. if statement
2. if-else statement
3. else-if ladder
4. Nested if statement
5. switch statement
6. Conditional (ternary) operator

---

## 2. if Statement

### Definition

The `if` statement executes a block of code only when the specified condition evaluates to true.

If the condition is false, the block is skipped and execution continues with the next statement.

### Syntax

```javascript
if (condition) {
    // Code to execute
}
```

### Example

```javascript
let age = 20;

if (age >= 18) {
    console.log("Eligible to vote");
}
```

**Output:**
```text
Eligible to vote
```

### Example 2

```javascript
let number = 10;

if (number > 0) {
    console.log("Positive number");
}
```

**Output:**
```text
Positive number
```

### Important Points

- The condition is evaluated before executing the block.
- If the condition is true, the block executes.
- If the condition is false, the block is skipped.
- Curly braces `{}` define the block of code.
- An if statement can be used independently without else.

---

## 3. if-else Statement

### Definition

The `if-else` statement executes one block of code when the condition is true and another block when the condition is false.

It is used when a program needs to choose between two possible execution paths.

### Syntax

```javascript
if (condition) {
    // Executes when condition is true
} else {
    // Executes when condition is false
}
```

### Example

```javascript
let age = 16;

if (age >= 18) {
    console.log("Adult");
} else {
    console.log("Minor");
}
```

**Output:**
```text
Minor
```

### Example 2: Even or Odd

```javascript
let number = 7;

if (number % 2 === 0) {
    console.log("Even");
} else {
    console.log("Odd");
}
```

**Output:**
```text
Odd
```

### Important Points

- Only one of the two blocks executes.
- The if block executes when the condition is true.
- The else block executes when the condition is false.
- An else statement cannot be used independently without an associated if.

---

## 4. else-if Ladder

### Definition

An else-if ladder is used to check multiple conditions in sequence.

JavaScript evaluates the conditions from top to bottom. When it finds the first true condition, its corresponding block executes, and the remaining conditions are skipped.

If none of the conditions are true, the optional else block executes.

### Syntax

```javascript
if (condition1) {
    // Code
} else if (condition2) {
    // Code
} else if (condition3) {
    // Code
} else {
    // Default code
}
```

### Example: Grade Calculation

```javascript
let marks = 85;

if (marks >= 90) {
    console.log("Grade A");
} else if (marks >= 75) {
    console.log("Grade B");
} else if (marks >= 50) {
    console.log("Grade C");
} else {
    console.log("Fail");
}
```

**Output:**
```text
Grade B
```

### Example 2: Positive, Negative or Zero

```javascript
let number = -5;

if (number > 0) {
    console.log("Positive");
} else if (number < 0) {
    console.log("Negative");
} else {
    console.log("Zero");
}
```

**Output:**
```text
Negative
```

### Important Points

- Multiple conditions can be checked.
- Conditions are evaluated in order.
- Only the first matching block executes.
- The final else block is optional.
- The order of conditions matters.

---

## 5. Nested if Statement

### Definition

A nested if statement is an if statement placed inside another if or else block.

It is used when a second condition needs to be checked only after an outer condition is satisfied.

### Syntax

```javascript
if (condition1) {
    if (condition2) {
        // Code
    }
}
```

### Example

```javascript
let age = 22;
let hasLicense = true;

if (age >= 18) {
    if (hasLicense === true) {
        console.log("Allowed to drive");
    }
}
```

**Output:**
```text
Allowed to drive
```

### Example 2

```javascript
let username = "Eswar";
let password = "12345";

if (username === "Eswar") {
    if (password === "12345") {
        console.log("Login successful");
    } else {
        console.log("Incorrect password");
    }
} else {
    console.log("Invalid username");
}
```

**Output:**
```text
Login successful
```

### Important Points

- An if statement can be placed inside another conditional block.
- The inner condition is evaluated only when execution reaches it.
- Nested conditions are useful for dependent decisions.
- Too many nested conditions can make code difficult to read.

---

## 6. switch Statement

### Definition

The `switch` statement is used to execute one block of code from multiple possible choices based on the value of an expression.

It compares the expression against different case values using strict equality.

When a matching case is found, its block executes.

### Syntax

```javascript
switch (expression) {
    case value1:
        // Code
        break;

    case value2:
        // Code
        break;

    default:
        // Default code
}
```

### Example: Day of the Week

```javascript
let day = 3;

switch (day) {
    case 1:
        console.log("Monday");
        break;

    case 2:
        console.log("Tuesday");
        break;

    case 3:
        console.log("Wednesday");
        break;

    case 4:
        console.log("Thursday");
        break;

    case 5:
        console.log("Friday");
        break;

    default:
        console.log("Invalid day");
}
```

**Output:**
```text
Wednesday
```

### Role of break

The `break` statement terminates the switch statement and transfers execution outside the switch block.

If break is omitted, execution continues into the following cases. This behavior is called fall-through.

### Example Without break

```javascript
let number = 1;

switch (number) {
    case 1:
        console.log("One");

    case 2:
        console.log("Two");

    case 3:
        console.log("Three");

    default:
        console.log("Default");
}
```

**Output:**
```text
One
Two
Three
Default
```

### Role of default

The `default` block executes when no case matches the switch expression.

It is optional but useful for handling unexpected values.

### Multiple Cases with the Same Block

```javascript
let day = "Saturday";

switch (day) {
    case "Saturday":
    case "Sunday":
        console.log("Weekend");
        break;

    default:
        console.log("Weekday");
}
```

**Output:**
```text
Weekend
```

---

## 7. Truthy and Falsy Values in Conditions

### Definition

In JavaScript, every value can be evaluated in a Boolean context.

Truthy values behave like true, while falsy values behave like false when evaluated in conditions.

### Falsy Values

JavaScript has seven commonly listed falsy values:

1. false
2. 0
3. -0
4. 0n
5. ""
6. null
7. undefined
8. NaN

### Example

```javascript
let value = 0;

if (value) {
    console.log("Truthy");
} else {
    console.log("Falsy");
}
```

**Output:**
```text
Falsy
```

### Truthy Values

Examples of truthy values include:

- Non-zero numbers
- Non-empty strings
- Empty arrays
- Empty objects
- true
- Functions

### Example

```javascript
if ("JavaScript") {
    console.log("Truthy value");
}

if ([]) {
    console.log("Empty array is truthy");
}

if ({}) {
    console.log("Empty object is truthy");
}
```

**Output:**
```text
Truthy value
Empty array is truthy
Empty object is truthy
```

### Boolean Conversion

The `Boolean()` function explicitly converts a value into true or false.

```javascript
console.log(Boolean(0));
console.log(Boolean(1));
console.log(Boolean(""));
console.log(Boolean("Hello"));
console.log(Boolean([]));
```

**Output:**
```text
false
true
false
true
true
```

---

## 8. Conditional Operator (Ternary Operator)

### Definition

The ternary operator is a shorthand alternative to a simple if-else statement.

It evaluates a condition and returns one of two expressions depending on whether the condition is true or false.

It is called a ternary operator because it uses three operands.

### Syntax

```javascript
condition ? expressionIfTrue : expressionIfFalse;
```

### Example

```javascript
let age = 20;

let result = age >= 18 ? "Adult" : "Minor";

console.log(result);
```

**Output:**
```text
Adult
```

### Example 2: Positive or Negative

```javascript
let number = -10;

let result = number >= 0 ? "Positive" : "Negative";

console.log(result);
```

**Output:**
```text
Negative
```

### Important Points

- The ternary operator is an expression.
- It returns a value.
- It is useful for simple conditional decisions.
- Nested ternary operators are possible.
- Complex nested conditions are generally easier to read using if-else statements.

---

## 9. Difference Between if-else and switch

| if-else | switch |
|---|---|
| Checks conditions and expressions | Compares one expression against case values |
| Supports ranges and complex conditions | Best suited for matching specific values |
| Uses comparison and logical operators | Uses strict equality for case matching |
| Uses else as the default branch | Uses default as the default branch |
| Does not require break | Usually uses break to prevent fall-through |

### Example: if-else

```javascript
let marks = 85;

if (marks >= 90) {
    console.log("A");
} else if (marks >= 75) {
    console.log("B");
} else {
    console.log("C");
}
```

### Example: switch

```javascript
let choice = 2;

switch (choice) {
    case 1:
        console.log("Add");
        break;

    case 2:
        console.log("Subtract");
        break;

    default:
        console.log("Invalid choice");
}
```

---

## 10. Important Conditional Concepts

### 1. Conditions Must Evaluate to Boolean

JavaScript automatically converts values into Boolean when they are used in conditions.

```javascript
let value = "Hello";

if (value) {
    console.log("Condition is true");
}
```

### 2. Multiple Conditions Using Logical Operators

The logical AND operator checks whether all required conditions are truthy.

```javascript
let age = 22;
let hasID = true;

if (age >= 18 && hasID) {
    console.log("Entry allowed");
}
```

The logical OR operator checks whether at least one condition is truthy.

```javascript
let isStudent = false;
let hasDiscountCard = true;

if (isStudent || hasDiscountCard) {
    console.log("Discount available");
}
```

### 3. Dangling Else

When an if statement is placed inside another if statement, an else without braces is associated with the nearest unmatched if.

```javascript
let a = true;
let b = false;

if (a)
    if (b)
        console.log("A");
    else
        console.log("B");
```

**Output:**
```text
B
```

Using curly braces helps avoid confusion.

### 4. Empty Blocks

An empty conditional block is valid JavaScript, but it performs no action.

```javascript
if (true) {
}
```

### 5. Strict Comparison

Prefer strict equality (`===`) when comparing values to avoid unexpected type conversion.

```javascript
let number = 10;

if (number === 10) {
    console.log("Matched");
}
```

---

## 11. Real-World Applications of Conditional Statements

1. Login authentication
2. Age verification
3. ATM withdrawal validation
4. Grade calculation
5. Shopping discounts
6. Form validation
7. User role checking
8. Payment status checking
9. Eligibility checking
10. Menu-driven applications

---

## 12. Summary

| Concept | Purpose |
|---|---|
| if | Executes code when a condition is true |
| if-else | Chooses between two execution paths |
| else-if | Checks multiple conditions |
| Nested if | Checks dependent conditions |
| switch | Selects a block based on matching case values |
| break | Exits a switch or loop |
| default | Handles unmatched switch cases |
| Truthy/Falsy | Determines how values behave in Boolean contexts |
| Ternary | Short conditional expression |

