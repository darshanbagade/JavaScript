
// Control Flow in JavaScript

// Control flow determines the order in which code is executed
// based on different conditions.

//-------------------------------------------------

// 1. If-else statement

const isUserLoggedIn = true;
const temperature = 41;

// if (temperature < 50) {
//     console.log("Temperature is less than 50");
// } else {
//     console.log("Temperature is greater than or equal to 50");
// }

// console.log("Execute");

//-------------------------------------------------

// 2. Comparison operators

// <   --> Less than
// >   --> Greater than
// <=  --> Less than or equal to
// >=  --> Greater than or equal to
// ==  --> Equality (allows type conversion)
// !=  --> Inequality (allows type conversion)
// === --> Strict equality (checks value and datatype)
// !== --> Strict inequality (without type conversion)

// console.log(5 == "5");  // true
// console.log(5 === "5"); // false
// console.log(5 != "5");  // false
// console.log(5 !== "5"); // true

//-------------------------------------------------

// 3. Block scope

// Variables declared using let and const inside a block
// cannot be accessed outside that block.

// const score = 200;

// if (score > 100) {
//     let power = "fly";
//     console.log(`User power: ${power}`); // User power: fly
// }

// console.log(`User power: ${power}`); // ReferenceError

//-------------------------------------------------

// 4. Single-line if statement

// If there is only one statement inside the if block,
// we can write it without curly braces.

// const balance = 1000;

// if (balance > 500) console.log("test");

// Multiple expressions using the comma operator are possible,
// but this approach is not recommended.

// if (balance > 500) console.log("test"), console.log("test2");

// Using curly braces improves code readability.

//-------------------------------------------------

// 5. If-else ladder

// Used when we have to check multiple conditions.
// Conditions are checked from top to bottom.
// Only the first true condition's block is executed.

// const balance = 1000;

// if (balance < 500) {
//     console.log("Less than 500");
// } else if (balance < 750) {
//     console.log("Less than 750");
// } else if (balance < 900) {
//     console.log("Less than 900");
// } else {
//     console.log("Greater than or equal to 900");
// }

//-------------------------------------------------

// 6. Logical operators

// && --> Logical AND
// || --> Logical OR
// !  --> Logical NOT

const userLoggedIn = true;
const debitCard = true;
const loggedInFromGoogle = false;
const loggedInFromEmail = true;


// AND (&&) --> All conditions must be truthy
// to execute the if block.

if (userLoggedIn && debitCard && 2 === 3) {
    console.log("Allow to buy course");
}

// Output: Nothing, because 2 === 3 is false.


// OR (||) --> At least one condition must be truthy
// to execute the if block.

if (loggedInFromGoogle || loggedInFromEmail) {
    console.log("User logged in");
}

// Output: User logged in


// NOT (!) --> Converts a value to boolean and reverses it.

// console.log(!true);  // false
// console.log(!false); // true

//-------------------------------------------------

// 7. Short-circuit evaluation

// AND (&&) stops evaluation at the first falsy value.
// OR (||) stops evaluation at the first truthy value.

// console.log(false && true);    // false
// console.log(true || false);    // true

// Logical operators do not always return boolean values.

// console.log("Darshan" && 100); // 100
// console.log("" || "Guest");    // Guest
