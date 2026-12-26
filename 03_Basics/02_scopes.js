
// Scope and Hoisting in JavaScript

// Scope determines where variables and functions
// can be accessed in the code.

// Types of scope:
// 1. Global scope
// 2. Function scope
// 3. Block scope

//-------------------------------------------------

// 1. Block scope

// Variables declared using let and const inside a block {}
// cannot be accessed outside that block.

// Variables declared outside the block can be accessed
// inside the block, unless they are shadowed.

let a = 300;
var c = 300;

if (true) {
    let a = 10;
    const b = 20;
    var c = 30;

    console.log("INNER:", a); // 10
}

console.log(a); // 300
// console.log(b); // ReferenceError
console.log(c); // 30

// let and const are block-scoped.
// var is function-scoped, not block-scoped.

// This is one of the reasons why let and const
// are preferred over var.

//-------------------------------------------------

// 2. Lexical scope

// An inner function can access variables declared
// in its outer function.

// However, the outer function cannot access variables
// declared inside the inner function.

function one() {
    const username = "hitesh";

    function two() {
        const website = "youtube";

        console.log(username); // hitesh
    }

    // console.log(website); // ReferenceError

    two();
}

one(); // hitesh

//-------------------------------------------------

// 3. Nested block scope

// An inner block can access variables from its outer block,
// but the outer block cannot access block-scoped variables
// declared inside the inner block.

if (true) {
    const username = "hitesh";

    if (username === "hitesh") {
        const website = " youtube";

        console.log(username + website); // hitesh youtube
    }

    // console.log(website); // ReferenceError
}

// console.log(username); // ReferenceError

//-------------------------------------------------

// 4. Variable shadowing

// When a variable declared inside a scope has the same name
// as a variable in its outer scope, it is called shadowing.

// The inner variable temporarily hides the outer variable.

const num = 30;

if (true) {
    let num = 20;

    console.log(num); // 20
}

console.log(num); // 30

//-------------------------------------------------

// 5. Hoisting

// Hoisting is JavaScript's behaviour of processing variable
// and function declarations before executing the code.

// Declarations are not physically moved to the top.

//-------------------------------------------------

// 6. Hoisting with function declarations

// Function declarations can be called before their definition
// because they are hoisted with their function body.

console.log(addOne(5)); // 6

function addOne(num) {
    return num + 1;
}

//-------------------------------------------------

// 7. Hoisting with function expressions

// A function expression stored using let or const
// cannot be called before the variable is initialized.

// addTwo(5); // ReferenceError: Cannot access 'addTwo'
// before initialization

const addTwo = function (num) {
    return num + 2;
};

console.log(addTwo(5)); // 7

//-------------------------------------------------

// 8. Hoisting with var

// var is hoisted and initialized with undefined.

console.log(val1); // undefined

var val1 = 10;

console.log(val1); // 10

//-------------------------------------------------

// 9. Hoisting with let and const

// let and const are also hoisted, but they cannot be
// accessed before initialization.

// console.log(val2); // ReferenceError
let val2 = 20;

// console.log(val3); // ReferenceError
const val3 = 30;

//-------------------------------------------------

// 10. Temporal Dead Zone (TDZ)

// The time between entering a scope and initializing
// a let or const variable is called the Temporal Dead Zone.

// Accessing the variable during this period
// throws a ReferenceError.

{
    // TDZ starts

    // console.log(score); // ReferenceError

    let score = 100; // TDZ ends

    console.log(score); // 100
}

//-------------------------------------------------

// Important interview points:

// 1. var is function-scoped.
// 2. let and const are block-scoped.
// 3. Inner scopes can access variables from outer scopes.
// 4. Shadowing hides an outer variable within an inner scope.
// 5. var, let and const are all hoisted.
// 6. var is initialized with undefined during hoisting.
// 7. let and const remain in the Temporal Dead Zone
//    until initialization.
// 8. Function declarations can be called before definition.
// 9. Function expressions stored using let or const
//    cannot be called before initialization.
/*
Hoisting and Temporal Dead Zone (TDZ):**
  - `var`, `let` and `const` are all hoisted.
  - During the memory creation phase, `var` is initialized with `undefined`.
  - `let` and `const` remain uninitialized until their declaration is executed.
  - This period is called the Temporal Dead Zone (TDZ).
  - Accessing `var` before its declaration returns `undefined`.
  - Accessing `let` or `const` before initialization throws a `ReferenceError`.
*/
