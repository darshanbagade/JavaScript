
// Truthy and Falsy Values in JavaScript

// JavaScript automatically converts values into boolean values
// when they are used inside a condition.

//-------------------------------------------------

// 1. Truthy and Falsy example

const userEmail = [];

if (userEmail) {
    console.log("Got user email");
} else {
    console.log("Don't have user email");
}

// Output: Got user email
// Because an empty array is a truthy value.

//-------------------------------------------------

// 2. Falsy values

// Values that are considered false in a boolean condition.

// false
// 0
// -0
// 0n (BigInt)
// "" (Empty string)
// null
// undefined
// NaN

//-------------------------------------------------

// 3. Truthy values

// Values that are considered true in a boolean condition.

// "0"
// "false"
// " " (String containing a space)
// []  (Empty array)
// {}  (Empty object)
// function() {} (Empty function)

// All values except falsy values are truthy.

//-------------------------------------------------

// 4. Checking whether an array is empty

// An empty array is truthy, so we use the length property
// to check whether the array is empty.

const myArray = [];

if (myArray.length === 0) {
    console.log("Array is empty");
}

// Output: Array is empty

//-------------------------------------------------

// 5. Checking whether an object is empty

// An empty object is also truthy.
// Object.keys() returns the object's own enumerable string keys
// in the form of an array.

const emptyObj = {};

if (Object.keys(emptyObj).length === 0) {
    console.log("Object is empty");
}

// Output: Object is empty

//-------------------------------------------------

// 6. Boolean conversion

// console.log(Boolean([]));      // true
// console.log(Boolean({}));      // true
// console.log(Boolean("false")); // true
// console.log(Boolean("0"));     // true
// console.log(Boolean(""));      // false
// console.log(Boolean(0));       // false
// console.log(Boolean(null));    // false
// console.log(Boolean(undefined)); // false
