
// 1. Nullish Coalescing Operator (??)

// It is used to set a default value when the original value
// is null or undefined.

// It is useful when fetching data from APIs or databases.

// Syntax: value ?? defaultValue

// let val1 = 5 ?? 10;
// console.log(val1); // 5

// const val2 = null ?? 10;
// console.log(val2); // 10

// const val3 = undefined ?? 15;
// console.log(val3); // 15

// let val4 = null ?? 10 ?? 20;
// console.log(val4); // 10

// If multiple nullish coalescing operators are used,
// it returns the first value that is neither null nor undefined.

//-------------------------------------------------

// Difference between ?? and ||

// ?? checks only null and undefined.
// || checks all falsy values.

// console.log(0 ?? 100);     // 0
// console.log(0 || 100);     // 100

// console.log(false ?? true); // false
// console.log(false || true); // true

// console.log("" ?? "Guest"); // ""
// console.log("" || "Guest"); // Guest

//-------------------------------------------------

// 2. Ternary Operator (?:)

// It is used to write a simple if-else condition in one line.

// Syntax: condition ? expressionIfTrue : expressionIfFalse

const iceTeaPrice = 100;

iceTeaPrice <= 80
    ? console.log("Less than or equal to 80")
    : console.log("More than 80");

// Output: More than 80

//-------------------------------------------------

// We can also store the result of a ternary operator
// inside a variable.

// const age = 21;
// const result = age >= 18 ? "Adult" : "Minor";
// console.log(result); // Adult
