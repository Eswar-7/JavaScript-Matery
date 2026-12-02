
# JavaScript Interview Questions
## Topic 01: Variables and Data Types

---

# PART 1: VARIABLES AND DECLARATIONS

### 1. What is a variable in JavaScript?

A variable is a named identifier used to reference a value in a program.

Variables allow us to store, access and manipulate data during program execution.

Example:

```javascript
let age = 22;
let name = "Eswar";

console.log(age);
console.log(name);
```

Here:
- `let` is the declaration keyword.
- `age` and `name` are identifiers.
- `22` and `"Eswar"` are assigned values.

### 2. What is the difference between declaration, initialization and reassignment?

**Declaration:** Creating a variable binding.

**Initialization:** Assigning the initial value to a variable.

**Reassignment:** Assigning a new value to an already declared variable.

Example:

```javascript
let marks;       // Declaration

marks = 80;      // Initialization

marks = 95;      // Reassignment

console.log(marks); // 95
```

### 3. What are the differences between var, let and const?

JavaScript provides three keywords for declaring variables.

| Feature | var | let | const |
|---|---|---|---|
| Scope | Function | Block | Block |
| Redeclaration | Allowed in same scope | Not allowed in same scope | Not allowed in same scope |
| Reassignment | Allowed | Allowed | Not allowed |
| Initialization | Optional | Optional | Mandatory |
| Hoisting | Yes | Yes | Yes |
| Initial value before declaration | undefined when accessed after hoisting | TDZ | TDZ |

Example:

```javascript
var a = 10;
var a = 20; // Allowed

let b = 10;
b = 20; // Allowed

const c = 10;
// c = 20; // TypeError
```

In modern JavaScript:
- Prefer `const` when reassignment is unnecessary.
- Use `let` when reassignment is required.
- Avoid `var` in normal modern development.

### 4. Why should we prefer let and const instead of var?

`let` and `const` provide block-level scope and prevent accidental redeclaration within the same scope.

This makes code more predictable and reduces unexpected behavior.

`var` is function-scoped and can cause problems when variables are declared inside blocks such as loops and conditionals.

### 5. Can we declare a variable without assigning a value?

Yes. We can declare variables using `var` or `let` without immediately assigning a value.

However, `const` must be initialized during declaration.

Example:

```javascript
let age;
var salary;

// const name; // SyntaxError

console.log(age); // undefined
console.log(salary); // undefined
```

### 6. Can we reassign a const variable?

No. A variable declared with `const` cannot be reassigned after initialization.

Example:

```javascript
const age = 22;

age = 23; // TypeError
```

However, if a `const` variable references an object or array, its properties or elements can still be modified.

### 7. Can we modify an object declared using const?

Yes.

`const` prevents reassignment of the variable binding, but it does not make the referenced object immutable.

Example:

```javascript
const student = {
    name: "Eswar",
    age: 22
};

student.age = 23; // Allowed

console.log(student.age); // 23

// student = {}; // TypeError
```

### 8. Can we redeclare a variable using var?

Yes. JavaScript allows redeclaration of variables declared with `var` in the same scope.

Example:

```javascript
var city = "Adoni";
var city = "Bengaluru";

console.log(city); // Bengaluru
```

However, redeclaring a `let` or `const` variable in the same scope causes a SyntaxError.

### 9. Is JavaScript case-sensitive?

Yes. JavaScript is case-sensitive.

Identifiers with different capitalization are treated as different identifiers.

Example:

```javascript
let name = "Eswar";
let Name = "Rahul";

console.log(name); // Eswar
console.log(Name); // Rahul
```

### 10. What are identifiers in JavaScript?

Identifiers are names used to identify variables, functions, classes and other program elements.

Rules:
- They can contain letters, digits, underscores and dollar signs.
- They cannot begin with a digit.
- They cannot be reserved keywords.
- They are case-sensitive.

Example:

```javascript
let userName = "Eswar";
let _age = 22;
let $price = 100;
```

---

# PART 2: SCOPE, HOISTING AND TEMPORAL DEAD ZONE

### 11. What is scope in JavaScript?

Scope determines the accessibility or visibility of variables and functions within different parts of a program.

JavaScript primarily uses:

1. Global scope
2. Function scope
3. Block scope

Example:

```javascript
let globalValue = 100;

function test() {
    let functionValue = 200;

    if (true) {
        let blockValue = 300;

        console.log(globalValue);
        console.log(functionValue);
        console.log(blockValue);
    }
}
```

### 12. What is the difference between global scope, function scope and block scope?

**Global scope:** Variables declared outside functions and blocks are accessible throughout their applicable global scope.

**Function scope:** Variables declared using `var` inside a function are accessible throughout that function.

**Block scope:** Variables declared using `let` and `const` inside `{}` are accessible only within that block.

Example:

```javascript
var a = 10;

function test() {
    var b = 20;

    if (true) {
        let c = 30;

        console.log(a);
        console.log(b);
        console.log(c);
    }

    // console.log(c); // ReferenceError
}
```

### 13. What is the difference between function scope and block scope?

Function scope means a variable is accessible throughout its containing function.

Block scope means a variable is accessible only inside the block where it is declared.

`var` follows function scope, whereas `let` and `const` follow block scope.

Example:

```javascript
function test() {
    if (true) {
        var a = 10;
        let b = 20;
    }

    console.log(a); // 10
    // console.log(b); // ReferenceError
}
```

### 14. What is hoisting in JavaScript?

Hoisting is JavaScript's behavior of processing declarations before executing the code in their respective scope.

Variables declared with `var` are initialized with `undefined`.

Variables declared with `let` and `const` are also hoisted, but cannot be accessed before their initialization.

Example:

```javascript
console.log(a); // undefined

var a = 10;
```

### 15. Are let and const hoisted in JavaScript?

Yes. Both `let` and `const` declarations are hoisted.

However, they remain inaccessible until their declaration is evaluated.

Accessing them before initialization results in a ReferenceError because they are in the Temporal Dead Zone.

### 16. What is the Temporal Dead Zone (TDZ)?

The Temporal Dead Zone is the period between entering a scope and the point where a `let` or `const` declaration is initialized.

During this period, accessing the variable causes a ReferenceError.

Example:

```javascript
console.log(age); // ReferenceError

let age = 22;
```

### 17. Why does accessing a var variable before declaration return undefined?

Because `var` declarations are hoisted and initialized with `undefined`.

Example:

```javascript
console.log(x); // undefined

var x = 10;
```

JavaScript effectively processes this as:

```javascript
var x;

console.log(x);

x = 10;
```

### 18. What happens when we access a let variable before declaration?

A ReferenceError occurs because the variable is in the Temporal Dead Zone.

Example:

```javascript
console.log(x);

let x = 10;
```

### 19. What is variable shadowing?

Variable shadowing occurs when a variable declared in an inner scope has the same name as a variable in an outer scope.

The inner variable temporarily takes precedence within its scope.

Example:

```javascript
let name = "Eswar";

{
    let name = "Rahul";

    console.log(name); // Rahul
}

console.log(name); // Eswar
```

### 20. What is lexical scope?

Lexical scope means variable accessibility is determined by where functions and blocks are written in the source code.

An inner function can access variables from its outer lexical environment.

Example:

```javascript
let name = "Eswar";

function outer() {
    let age = 22;

    function inner() {
        console.log(name);
        console.log(age);
    }

    inner();
}

outer();
```

### 21. What is the scope chain?

The scope chain is the mechanism JavaScript uses to look up variables.

When JavaScript cannot find a variable in the current scope, it searches the outer lexical environment, continuing outward until it finds the variable or reaches the global environment.

Example:

```javascript
let a = 10;

function outer() {
    let b = 20;

    function inner() {
        let c = 30;

        console.log(a, b, c);
    }

    inner();
}

outer();
```

### 22. What is the difference between an undeclared variable and an undefined variable?

An undefined variable is a declared variable that currently has the value `undefined`.

An undeclared variable has not been declared in the accessible scope.

Example:

```javascript
let age;

console.log(age); // undefined

console.log(salary); // ReferenceError
```

---

# PART 3: DATA TYPES

### 23. What are the data types available in JavaScript?

JavaScript has seven primitive data types:

1. Number
2. String
3. Boolean
4. Undefined
5. Null
6. BigInt
7. Symbol

It also has non-primitive types, commonly represented by objects, including arrays and functions.

Example:

```javascript
let a = 100;
let b = "Hello";
let c = true;
let d;
let e = null;
let f = 100n;
let g = Symbol("id");
```

### 24. What is the difference between primitive and non-primitive data types?

Primitive values represent individual values and are immutable.

When primitive values are assigned to another variable, the value is copied.

Non-primitive values include objects, arrays and functions. Variables hold references to these objects.

When an object reference is assigned to another variable, the reference is copied.

Example:

```javascript
// Primitive copying

let a = 10;
let b = a;

b = 20;

console.log(a); // 10

// Reference copying

let obj1 = { age: 22 };
let obj2 = obj1;

obj2.age = 25;

console.log(obj1.age); // 25
```

### 25. What is dynamic typing in JavaScript?

JavaScript is dynamically typed because a variable can hold values of different data types during program execution.

The type is associated with the current value rather than being permanently fixed to the variable.

Example:

```javascript
let value = 100;

console.log(typeof value); // number

value = "JavaScript";

console.log(typeof value); // string

value = true;

console.log(typeof value); // boolean
```

### 26. What is the difference between null and undefined?

`undefined` generally means a variable has been declared but has not been assigned a value.

`null` represents the intentional absence of a value.

Example:

```javascript
let a;
let b = null;

console.log(a); // undefined
console.log(b); // null
```

### 27. Why does typeof null return object?

This is a historical JavaScript behavior.

The `typeof` operator returns `"object"` for null because of an old implementation detail retained for backward compatibility.

However, null is a primitive value, not an object.

Example:

```javascript
console.log(typeof null); // object
```

### 28. What is NaN in JavaScript?

NaN stands for Not-a-Number.

It represents an invalid or undefined numeric result.

Interestingly, NaN belongs to the Number data type.

Example:

```javascript
let result = "hello" / 2;

console.log(result); // NaN
console.log(typeof result); // number
```

### 29. How can we check whether a value is NaN?

We can use `Number.isNaN()`.

It checks whether a value is actually the numeric NaN value without converting other types.

Example:

```javascript
console.log(Number.isNaN(NaN)); // true
console.log(Number.isNaN("hello")); // false
console.log(Number.isNaN(100)); // false
```

### 30. What is the difference between isNaN() and Number.isNaN()?

The global `isNaN()` converts its argument to a number before checking whether the result is NaN.

`Number.isNaN()` does not perform this conversion.

Example:

```javascript
console.log(isNaN("hello")); // true

console.log(Number.isNaN("hello")); // false

console.log(Number.isNaN(NaN)); // true
```

### 31. What is BigInt in JavaScript?

BigInt is a primitive data type used to represent integers larger than the safe integer range of the Number type.

It is created by adding `n` to an integer literal or using the BigInt() function.

Example:

```javascript
let bigNumber = 12345678901234567890n;

console.log(bigNumber);
console.log(typeof bigNumber); // bigint
```

BigInt and Number cannot be directly mixed in arithmetic operations.

### 32. What is Symbol in JavaScript?

Symbol is a primitive data type used to create unique identifiers.

Every Symbol created using Symbol() is unique, even if the descriptions are identical.

Example:

```javascript
let a = Symbol("id");
let b = Symbol("id");

console.log(a === b); // false
```

Symbols are often used as unique object property keys.

### 33. What is the difference between typeof and Array.isArray()?

`typeof` returns the type of a value as a string.

However, arrays are objects in JavaScript, so `typeof []` returns `"object"`.

`Array.isArray()` specifically checks whether a value is an array.

Example:

```javascript
console.log(typeof []); // object

console.log(Array.isArray([])); // true
console.log(Array.isArray({})); // false
```

---

# PART 4: EQUALITY AND TYPE COERCION

### 34. What is the difference between == and ===?

`==` is the loose equality operator. It performs type coercion when required before comparison.

`===` is the strict equality operator. It compares without converting different types.

Example:

```javascript
console.log(10 == "10"); // true

console.log(10 === "10"); // false
```

Strict equality is generally preferred because it avoids unexpected type conversions.

### 35. What is type coercion?

Type coercion is the process of converting a value from one data type to another.

It can happen implicitly or explicitly.

Implicit example:

```javascript
console.log("10" + 5); // "105"
```

Explicit example:

```javascript
console.log(Number("10") + 5); // 15
```

### 36. What is the difference between implicit and explicit type conversion?

Explicit conversion happens when the developer manually converts a value using functions such as Number(), String() or Boolean().

Implicit conversion happens automatically according to JavaScript's conversion rules.

Example:

```javascript
// Explicit conversion

let a = Number("100");

// Implicit conversion

let b = "100" - 50;
```

### 37. Why does 0 == false return true?

The loose equality operator performs type coercion.

During this comparison, false is converted to 0.

Therefore:

```javascript
console.log(0 == false); // true
console.log(0 === false); // false
```

### 38. Why does null == undefined return true?

JavaScript's abstract equality comparison has a special rule allowing null and undefined to be equal to each other.

However, they are not strictly equal because their types differ.

```javascript
console.log(null == undefined); // true

console.log(null === undefined); // false
```

### 39. What is truthy and falsy in JavaScript?

Truthy values are values that evaluate to true in a Boolean context.

Falsy values evaluate to false.

The main falsy values are:

- false
- 0
- -0
- 0n
- ""
- null
- undefined
- NaN

All other values are truthy, including empty arrays and empty objects.

Example:

```javascript
console.log(Boolean(0)); // false
console.log(Boolean("")); // false

console.log(Boolean("false")); // true
console.log(Boolean([])); // true
console.log(Boolean({})); // true
```

### 40. What is the difference between value comparison and reference comparison?

Primitive values are compared based on their values.

Objects are compared based on their references, not their contents.

Example:

```javascript
console.log(10 === 10); // true

console.log([1, 2] === [1, 2]); // false
```

The two arrays have identical contents but are different object instances.

---

# PART 5: OBJECTS, REFERENCES AND MUTABILITY

### 41. What is mutability in JavaScript?

Mutability refers to whether a value or data structure can be modified after creation.

Primitive values are immutable.

Objects and arrays are mutable by default.

Example:

```javascript
let user = {
    name: "Eswar"
};

user.name = "Rahul";

console.log(user.name); // Rahul
```

### 42. What happens when one object is assigned to another variable?

The reference to the same object is copied.

Both variables can access and modify the same object.

Example:

```javascript
let obj1 = { age: 22 };
let obj2 = obj1;

obj2.age = 30;

console.log(obj1.age); // 30
```

### 43. What is the difference between shallow copy and deep copy?

A shallow copy creates a new outer object but does not independently copy nested objects.

A deep copy creates an independent copy of nested data as well.

Shallow copy example:

```javascript
let original = {
    name: "Eswar",
    address: {
        city: "Adoni"
    }
};

let copy = { ...original };

copy.address.city = "Bengaluru";

console.log(original.address.city); // Bengaluru
```

A deep copy can be created using structuredClone() for supported data.

```javascript
let deepCopy = structuredClone(original);
```

### 44. Are arrays primitive or non-primitive data types?

Arrays are non-primitive reference types in JavaScript.

They are objects that provide ordered collections of elements.

Example:

```javascript
let numbers = [10, 20, 30];

console.log(typeof numbers); // object
console.log(Array.isArray(numbers)); // true
```

### 45. Are functions objects in JavaScript?

Yes. Functions are callable objects in JavaScript.

They can be assigned to variables, passed as arguments and returned from other functions.

```javascript
function greet() {
    console.log("Hello");
}

console.log(typeof greet); // function
```

---

# PART 6: IMPORTANT OUTPUT-BASED QUESTIONS

For each question, predict the output before executing the code.

### 46. What is the output?

```javascript
var x = 10;

{
    var x = 20;
}

console.log(x);
```

**Answer:** 20

**Explanation:** var is not block-scoped. Both declarations refer to the same function or global scope binding.

### 47. What is the output?

```javascript
let x = 10;

{
    let x = 20;
}

console.log(x);
```

**Answer:** 10

**Explanation:** let is block-scoped. The inner variable is separate from the outer variable.

### 48. What happens here?

```javascript
console.log(a);

var a = 10;
```

**Answer:** undefined

**Explanation:** The var declaration is hoisted and initialized with undefined.

### 49. What happens here?

```javascript
console.log(a);

let a = 10;
```

**Answer:** ReferenceError

**Explanation:** The variable is in the Temporal Dead Zone before initialization.

### 50. What is the output?

```javascript
let a = 10;
let b = a;

b = 50;

console.log(a);
console.log(b);
```

**Answer:**
10
50

**Explanation:** Primitive assignment copies the value. Changing b does not change a.

### 51. What is the output?

```javascript
let obj1 = { score: 10 };
let obj2 = obj1;

obj2.score = 50;

console.log(obj1.score);
```

**Answer:** 50

**Explanation:** Both variables reference the same object.

### 52. What is the output?

```javascript
console.log(typeof null);
console.log(typeof []);
console.log(typeof {});
console.log(typeof NaN);
```

**Answer:**

```text
object
object
object
number
```

**Explanation:** These are established JavaScript typeof behaviors.

### 53. What is the output?

```javascript
console.log(10 == "10");
console.log(10 === "10");
console.log(null == undefined);
console.log(null === undefined);
```

**Answer:**

```text
true
false
true
false
```

**Explanation:** Loose equality allows specific coercion rules. Strict equality does not.

### 54. What is the output?

```javascript
console.log(Boolean(0));
console.log(Boolean(1));
console.log(Boolean(""));
console.log(Boolean("false"));
```

**Answer:**

```text
false
true
false
true
```

**Explanation:** A non-empty string is truthy, even when its text is "false".

### 55. What is the output?

```javascript
var x = 10;

function test() {
    var x = 20;
    console.log(x);
}

test();

console.log(x);
```

**Answer:**

```text
20
10
```

**Explanation:** The function has its own function-scoped variable named x. It does not change the outer variable.

### 56. What is the output?

```javascript
let a = 10;

{
    let a = 20;

    {
        let a = 30;
        console.log(a);
    }

    console.log(a);
}

console.log(a);
```

**Answer:**

```text
30
20
10
```

**Explanation:** Each block creates a separate lexical binding. JavaScript resolves the nearest accessible variable.

### 57. What is the output?

```javascript
let a = Symbol("id");
let b = Symbol("id");

console.log(a === b);
```

**Answer:** false

**Explanation:** Every Symbol() call creates a unique Symbol value.

### 58. What is the output?

```javascript
let a = 10n;
let b = 20n;

console.log(a + b);
console.log(typeof (a + b));
```

**Answer:**

```text
30n
bigint
```

**Explanation:** BigInt arithmetic produces another BigInt value.

### 59. What happens here?

```javascript
let a = 10;
let b = "20";

console.log(a + b);
console.log(a - b);
```

**Answer:**

```text
1020
-10
```

**Explanation:** The + operator performs string concatenation when one operand becomes a string. The - operator converts numeric strings to numbers.

### 60. What is the output?

```javascript
let a;

console.log(a == null);
console.log(a === null);
```

**Answer:**

```text
true
false
```

**Explanation:** a has the value undefined. Loose equality considers null and undefined equal, while strict equality does not.

---

# PART 7: PRACTICAL CODING QUESTIONS

### 61. How do you swap two variables using a third variable?

```javascript
let a = 10;
let b = 20;

let temp = a;

a = b;
b = temp;

console.log(a, b);
```

Output:

```text
20 10
```

### 62. How do you swap two variables without using a third variable?

One approach uses arithmetic:

```javascript
let a = 10;
let b = 20;

a = a + b;
b = a - b;
a = a - b;

console.log(a, b);
```

Output:

```text
20 10
```

Note: This approach can have numeric precision or overflow concerns in other languages. JavaScript has another concise option using destructuring:

```javascript
[a, b] = [b, a];
```

### 63. How do you check whether a variable is an array?

```javascript
let arr = [10, 20, 30];

console.log(Array.isArray(arr)); // true
```

### 64. How do you check the type of a variable?

Use typeof:

```javascript
let value = "JavaScript";

console.log(typeof value); // string
```

For arrays, use Array.isArray().

### 65. How do you demonstrate dynamic typing?

```javascript
let value = 100;

console.log(typeof value);

value = "Hello";

console.log(typeof value);

value = true;

console.log(typeof value);
```

Output:

```text
number
string
boolean
```

---

# FINAL INTERVIEW PREPARATION CHECKLIST

Before completing this topic, make sure you can:

- Explain var, let and const without memorizing.
- Explain global, function and block scope.
- Explain hoisting and TDZ with examples.
- Identify all seven primitive data types.
- Explain primitive and reference assignment.
- Understand dynamic typing.
- Explain typeof and its unusual results.
- Differentiate null and undefined.
- Explain NaN and BigInt.
- Understand loose and strict equality.
- Explain implicit and explicit type conversion.
- Identify truthy and falsy values.
- Explain object mutability and copying.
- Solve output-based questions independently.
- Write basic variable-related programs.

## Interview tip

Do not just state an answer. Follow this structure:

1. Definition — What is it?
2. Technical behavior — How does JavaScript handle it?
3. Code example — Demonstrate it.
4. Output — Explain why that output occurs.
5. Practical relevance — When does a developer encounter it?

This makes your answer sound like a developer who understands JavaScript rather than someone who memorized interview notes.
