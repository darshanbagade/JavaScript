
// Function --> A block of code that performs a specific task.

//-------------------------------------------------

// 1. Function definition

// function myfunc(name) {
//     console.log(`You are ${name}`);
// }

// myfunc;           // Function reference
// myfunc("darshan"); // Function execution (function call)

//-------------------------------------------------

// 2. Return keyword

// The return keyword returns a value and stops function execution.
// No code after return in the same execution path will execute.

// function addTwoNums(num1, num2) {
//     return num1 + num2;
//     console.log("Hello world"); // Will not execute
// }

// console.log(addTwoNums(5, 10)); // 15

//-------------------------------------------------

// 3. Parameters and arguments

// Parameters --> Variables declared while defining a function.
// Arguments --> Actual values passed while calling a function.

// function funcName(parameter) {
//     console.log(parameter);
// }

// funcName("argument");

//-------------------------------------------------

// 4. Default parameters

// When no argument is passed, the parameter is undefined.
// To avoid this, we can assign a default value to the parameter.

// function logUserMessage(username = "hero") {
//     if (!username) {
//         return "Please enter a username";
//     }
//     return `${username} just logged in`;
// }

// console.log(logUserMessage("darshan")); // darshan just logged in
// console.log(logUserMessage());          // hero just logged in
// console.log(logUserMessage(undefined)); // hero just logged in
// console.log(logUserMessage(""));        // Please enter a username
// console.log(logUserMessage(null));      // Please enter a username
// console.log(logUserMessage(0));         // Please enter a username
// console.log(logUserMessage(false));     // Please enter a username

// Default parameters are used only when an argument is missing
// or its value is undefined.

// The if (!username) condition checks whether username is falsy.

// An empty return or a function without return returns undefined.

//-------------------------------------------------

// 5. Rest operator (...)

// Sometimes we have to pass multiple values to a function,
// but we don't know the number of arguments in advance.

// In this case, we use the rest operator.
// It collects the remaining arguments into a single array.

// function calculatePrice(val1, val2, ...nums) {
//     return nums;
// }

// console.log(calculatePrice(200, 300, 400, 500)); // [400, 500]

// Here, val1 = 200, val2 = 300 and nums = [400, 500].

// We can apply loops and array methods to nums.

// Spread and rest use the same syntax (...),
// but their functionality is different.

// Spread --> Expands elements into individual values.
// Rest --> Collects multiple values into a single array.

// The rest parameter must always be the last parameter.

//-------------------------------------------------

// 6. Passing an object to a function

// const user = {
//     username: "hitesh",
//     price: 199
// };

// function handleObject(anyobject) {
//     console.log(`Username is ${anyobject.username} and price is ${anyobject.price}`);
// }


// Passing an existing object

// handleObject(user);
// Username is hitesh and price is 199


// Passing an object directly

// handleObject({
//     username: "sam",
//     price: 399
// });

// Username is sam and price is 399

//-------------------------------------------------

// 7. Passing an array to a function

// const myNewArray = [200, 400, 100, 600];

// function returnSecondValue(getArray) {
//     return getArray[1];
// }


// Passing an existing array

// console.log(returnSecondValue(myNewArray)); // 400


// Passing an array directly

// console.log(returnSecondValue([200, 350, 500, 1000])); // 350
