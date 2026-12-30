
// Immediately Invoked Function Expression (IIFE)

// An IIFE is a function that executes immediately after
// it is defined.

// Many times we face problems due to global scope pollution.
// To avoid this, we use IIFE because it creates its own scope.

// We can also use IIFE for immediate database connectivity
// or application initialization.

//-------------------------------------------------

// 1. Global Scope Pollution

// Global scope pollution occurs when too many variables
// or functions are declared unnecessarily in the global scope.

// It can cause naming conflicts, accidental overwriting
// and unexpected behaviour.

// Without IIFE:

// var username = "Darshan";
// var username = "Rahul";

// console.log(username); // Rahul

// Here, the original value is unintentionally overwritten.


// With IIFE:

var username = "Darshan";

(function () {
    var username = "Rahul";
    console.log(username); // Rahul
})();

console.log(username); // Darshan

// IIFE creates its own function scope.
// Therefore, its local variable does not affect
// the global variable of the same name.

// We can avoid global scope pollution using:
// 1. IIFE
// 2. Block scope (let and const)
// 3. JavaScript modules

//-------------------------------------------------

// 2. Syntax

// ()();

// First ()  --> Function expression
// Second () --> Function execution

//-------------------------------------------------

// 3. Named IIFE

// A named IIFE is an IIFE that has a function name.

(function myfunc() {
    console.log("DATABASE CONNECTED");
})();

// Output: DATABASE CONNECTED

//-------------------------------------------------

// 4. Unnamed IIFE using an arrow function

// We can also pass arguments to an IIFE.

((username) => {
    console.log(username);
})("darshan");

// Output: darshan

//-------------------------------------------------

// 5. Why do we use a semicolon after an IIFE?

// A semicolon ends the current statement and prevents
// JavaScript from treating the next IIFE as a continuation
// of the previous IIFE.

// Without semicolon:

// (function () {
//     console.log("Database connected");
// })()

// (function () {
//     console.log("Server started");
// })()

// Output:
// Database connected
// TypeError: (intermediate value)(...) is not a function

// JavaScript tries to call the return value of the first
// IIFE as a function, which in this case is undefined.


// With semicolon:

(function () {
    console.log("Database connected");
})();

(function () {
    console.log("Server started");
})();

// Output:
// Database connected
// Server started

//-------------------------------------------------

// Important interview points:

// 1. IIFE stands for Immediately Invoked Function Expression.

// 2. It executes immediately after its definition.

// 3. It creates its own function scope and helps prevent
//    global scope pollution.

// 4. It can accept arguments and return values.

// 5. It can be written using normal or arrow functions.

// 6. Common use cases:
//    - Database connectivity
//    - Application initialization
//    - Private variables
//    - Avoiding global scope pollution

// 7. A semicolon is not always mandatory after an IIFE,
//    but it is recommended to avoid unexpected errors
//    related to Automatic Semicolon Insertion (ASI).
