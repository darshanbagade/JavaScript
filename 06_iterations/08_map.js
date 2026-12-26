
// map() method in JavaScript

// The map() method is used to transform each element of an 
// array by applying a callback function.

// It returns a new array without modifying the original array.

// Syntax:
// array.map((currentValue, index, array) => expression);

// currentValue --> Current element of the array.
// index --> Index of the current element.
// array --> Original array.

//-------------------------------------------------

// 1. Using map() with a normal function

const myNums = [1, 2, 3, 4, 5];

// const newNums = myNums.map(function (num) {
//     return num * 2;
// });

// console.log(newNums); // [2, 4, 6, 8, 10]

//-------------------------------------------------

// 2. Using map() with an arrow function

const newNums = myNums.map((num) => num * 2);

console.log(newNums); // [2, 4, 6, 8, 10]

console.log(myNums); // [1, 2, 3, 4, 5]

// The original array remains unchanged.

//-------------------------------------------------

// 3. Using map() on an array of objects

const users = [
    { name: "Darshan", age: 21 },
    { name: "Aryan", age: 20 },
    { name: "Nutan", age: 19 }
];

// Extracting the names of all users.

const userNames = users.map((user) => user.name);

console.log(userNames); // ["Darshan", "Aryan", "Nutan"]

//-------------------------------------------------

// 4. Accessing values and indexes using map()

// const result = myNums.map((num, index) => {
//     return `${index}: ${num}`;
// });

// console.log(result);
// ["0: 1", "1: 2", "2: 3", "3: 4", "4: 5"]

//-------------------------------------------------

// 5. Method chaining

// We can apply multiple array methods one after another.

// First map() multiplies each element by 10.
// Second map() adds 1 to each element.
// filter() selects elements greater than or equal to 31.

const result = myNums
    .map((num) => num * 10)
    .map((num) => num + 1)
    .filter((num) => num >= 31);

console.log(result); // [31, 41, 51]

//-------------------------------------------------

// 6. Return keyword in map()

// When we use curly braces in an arrow function,
// we must explicitly return the value.

// Implicit return:
// const result1 = myNums.map((num) => num * 2);

// Explicit return:
// const result2 = myNums.map((num) => {
//     return num * 2;
// });

// Without return:
// const result3 = myNums.map((num) => {
//     num * 2;
// });

// console.log(result3);
// [undefined, undefined, undefined, undefined, undefined]

//-------------------------------------------------

// Important interview points:

// 1. map() always returns a new array.
// 2. The returned array has the same length as the original.
// 3. map() does not directly modify the original array,
//    but its callback can modify elements or objects.
// 4. map() can be chained with filter(), reduce(), etc.
// 5. map() skips empty slots in sparse arrays.
// 6. Time complexity: O(n), assuming a constant-time callback.
