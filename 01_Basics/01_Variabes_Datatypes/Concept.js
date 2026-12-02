
/*
==========================================================
JAVASCRIPT FUNDAMENTALS
TOPIC: VARIABLES AND DATA TYPES
==========================================================

1. VARIABLES
----------------------------------------------------------

A variable is a named identifier used to reference a value
in a program.

Technical terminology:
- Identifier: Name used to identify a variable.
- Declaration: Creating a variable binding.
- Initialization: Assigning its initial value.
- Assignment: Storing a value in a variable.
- Reassignment: Assigning a new value to an existing variable.

Example:
*/

let age = 22;   // Declaration + initialization

age = 23;       // Reassignment

console.log(age);


/*
2. var, let AND const
----------------------------------------------------------

var:
- Function-scoped.
- Can be redeclared in the same scope.
- Can be reassigned.
- Hoisted and initialized with undefined.
- Does not respect block scope.

let:
- Block-scoped.
- Cannot be redeclared in the same scope.
- Can be reassigned.
- Hoisted but remains in the Temporal Dead Zone (TDZ)
  until its declaration is evaluated.

const:
- Block-scoped.
- Cannot be redeclared in the same scope.
- Cannot be reassigned.
- Must be initialized during declaration.
- Hoisted but remains in the TDZ until initialized.

General rule:
- Use const by default.
- Use let when reassignment is required.
- Avoid var in modern JavaScript.

Example:
*/

var city = "Adoni";
var city = "Bengaluru";

let marks = 80;
marks = 90;

const country = "India";

// country = "Japan"; // TypeError


/*
3. SCOPE
----------------------------------------------------------

Scope determines where a variable is accessible.

Types:

Global Scope:
Accessible throughout the relevant global environment.

Function Scope:
A variable declared using var inside a function is
accessible throughout that function.

Block Scope:
Variables declared using let and const inside {}
are accessible only within that block.

Example:
*/

var a = 10;

{
    var b = 20;
    let c = 30;
    const d = 40;
}

console.log(a);
console.log(b);

// console.log(c); // ReferenceError
// console.log(d); // ReferenceError


/*
4. HOISTING AND TEMPORAL DEAD ZONE
----------------------------------------------------------

Hoisting:
JavaScript processes declarations before executing the
code in their respective scope.

var:
Declaration is hoisted and initialized with undefined.

let and const:
Declarations are hoisted but cannot be accessed before
initialization.

Temporal Dead Zone (TDZ):
The period between entering a scope and evaluating the
let/const declaration.

Example:
*/

console.log(x); // undefined
var x = 10;

// console.log(y); // ReferenceError
let y = 20;


/*
5. DATA TYPES
----------------------------------------------------------

JavaScript is a dynamically typed language.

There are two major categories:

A. Primitive Data Types
B. Non-Primitive (Reference) Types

Primitive types:

1. Number
   Represents integers and floating-point numbers.

2. String
   Represents textual data.

3. Boolean
   Represents true or false.

4. Undefined
   A variable declared but not assigned a value.

5. Null
   Represents an intentional absence of value.

6. BigInt
   Represents integers larger than Number's safe integer
   range.

7. Symbol
   Represents a unique primitive value, often used as
   a unique property key.

Examples:
*/

let numberValue = 100;
let stringValue = "JavaScript";
let booleanValue = true;
let undefinedValue;
let nullValue = null;
let bigIntValue = 12345678901234567890n;
let symbolValue = Symbol("id");

console.log(typeof numberValue);
console.log(typeof stringValue);
console.log(typeof booleanValue);
console.log(typeof undefinedValue);
console.log(typeof nullValue);
console.log(typeof bigIntValue);
console.log(typeof symbolValue);


/*
6. PRIMITIVE VS REFERENCE TYPES
----------------------------------------------------------

Primitive values:
- Stored and accessed as individual values.
- Assignment copies the value.
- Primitive values are immutable.

Reference types:
- Objects, arrays and functions.
- Variables hold references to objects.
- Assignment copies the reference, not the entire object.
- Objects can be mutable.

Example: Primitive copy
*/

let first = 10;
let second = first;

second = 20;

console.log(first);  // 10
console.log(second); // 20


// Example: Reference copy

let user1 = { name: "Eswar" };
let user2 = user1;

user2.name = "Rahul";

console.log(user1.name); // Rahul
console.log(user2.name); // Rahul


/*
7. DYNAMIC TYPING
----------------------------------------------------------

Dynamic typing means a variable can hold values of
different data types during program execution.

The type belongs to the current value, not permanently
to the variable.

Example:
*/

let value = 100;

console.log(typeof value); // number

value = "Hello";

console.log(typeof value); // string

value = true;

console.log(typeof value); // boolean


/*
8. typeof OPERATOR
----------------------------------------------------------

typeof is a unary operator used to determine the type
of a value.

Important results:

typeof 100          -> "number"
typeof "Hello"      -> "string"
typeof true         -> "boolean"
typeof undefined    -> "undefined"
typeof null         -> "object"
typeof 100n         -> "bigint"
typeof Symbol()     -> "symbol"
typeof NaN          -> "number"
typeof []           -> "object"
typeof {}           -> "object"
typeof function(){} -> "function"

Important:
typeof null returning "object" is a historical
JavaScript behavior.

Array.isArray() is used to check whether a value is
an array.
*/

console.log(typeof null);
console.log(typeof []);
console.log(Array.isArray([]));


/*
9. EQUALITY OPERATORS
----------------------------------------------------------

Loose Equality (==):
Compares values after applying type coercion when needed.

Strict Equality (===):
Compares without converting different types.
Both type and value must match.

Example:
*/

console.log(10 == "10");  // true
console.log(10 === "10"); // false

console.log(null == undefined);  // true
console.log(null === undefined); // false


/*
10. CONST AND OBJECT MUTABILITY
----------------------------------------------------------

const prevents reassignment of a variable binding.

It does NOT make an object immutable.

Example:
*/

const student = {
    name: "Eswar",
    age: 22
};

student.age = 23; // Allowed

// student = {}; // TypeError

console.log(student);


/*
==========================================================
END OF VARIABLES AND DATA TYPES
==========================================================
*/
