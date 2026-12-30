// --------------------- Array ---------------------

// JavaScript arrays are resizable and can contain a mix of different data types.
// JavaScript array-copy operations create shallow copies.
// A 'shallow copy' of an object is a copy whose properties share the same references.

// const myArr = [0, 1, 2, 3, 4, 5, 6];
// const myHeros = ["A.P.J Kalam", "Ratan Tata", "Darshan"];

// console.log(myHeros[2]); // Darshan
// console.log(myHeros[0]); // A.P.J Kalam
// console.log(myHeros[1]); // Ratan Tata


/*
--------------------- Shallow Copy in JavaScript ---------------------

A shallow copy creates a new array or object, but its nested objects
or arrays still share the same memory references as the original.

Example 1: Primitive values

const arr1 = [10, 20, 30];
const arr2 = [...arr1];

arr2[0] = 100;

console.log(arr1); // [10, 20, 30]
console.log(arr2); // [100, 20, 30]

Changing primitive values in the copied array does not affect
the original array.


Example 2: Nested objects

const arr1 = [{ name: "Darshan" }, 20];
const arr2 = [...arr1];

arr2[0].name = "Rahul";

console.log(arr1[0].name); // Rahul
console.log(arr2[0].name); // Rahul
*/


// --------------------- Array Methods ---------------------

// Primitive array --> directly stored in stack
// Array Object --> reference stored in heap

const newArr = new Array(1, 2, 3, 4, 5);


// push --> insert at end

// console.log(newArr); // [1, 2, 3, 4, 5]
// newArr.push(99);     // 99 insert at end
// console.log(newArr); // [1, 2, 3, 4, 5, 99]


// pop --> delete from end

// console.log(newArr); // [1, 2, 3, 4, 5]
// newArr.pop(99);      // remove from end
// console.log(newArr); // [1, 2, 3, 4, 5, 99]


// unshift --> insert at start

// console.log(newArr); // [1, 2, 3, 4, 5]
// newArr.unshift(11);
// console.log(newArr); // [11, 1, 2, 3, 4, 5]


// shift --> remove element from start

// console.log(newArr); // [1, 2, 3, 4, 5]
// newArr.shift();
// console.log(newArr); // [2, 3, 4, 5]


// slice --> do not change the original array,
// gives the copy of some elements from the array

// console.log(newArr);            // [1, 2, 3, 4, 5]
// console.log(newArr.slice(1, 4)); // [2, 3, 4] (last index is excluded)
// console.log(newArr);            // [1, 2, 3, 4, 5]


// splice --> delete the splice range elements from the original array

// console.log(newArr);             // [1, 2, 3, 4, 5]
// console.log(newArr.splice(1, 3)); // [2, 3, 4] (last index is included)
// console.log(newArr);             // [1, 5]
