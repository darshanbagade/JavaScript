
// for...of loop

// The for...of loop is used to iterate over the values
// of iterable objects like arrays, strings, Maps and Sets.

// It directly returns values instead of indexes or keys.

// Plain objects are not iterable by default,
// so we cannot directly use for...of on them.

//-------------------------------------------------

// 1. Using for...of on arrays

// const arr = [1, 2, 3, 4, 5];

// for (const num of arr) {
//     console.log(num);
// }

/*
1
2
3
4
5
*/

//-------------------------------------------------

// 2. Using for...of on strings

// const str = "hello world";

// for (const char of str) {

//     // Skip the space
//     if (char === " ") {
//         continue;
//     }

//     console.log(char);
// }

/*
h
e
l
l
o
w
o
r
l
d
*/

//-------------------------------------------------

// 3. Map in JavaScript

// A Map is a collection of key-value pairs.
// It remembers the original insertion order of keys.

// Map allows different data types as keys.
// Duplicate keys are not allowed.
// If the same key is added again, its value gets updated.

const map = new Map();

map.set("name", "darshan");
map.set("age", "19");
map.set("gender", "male");

// console.log(map);

//-------------------------------------------------

// 4. Using for...of on Map

// By default, for...of returns each Map entry
// as an array containing [key, value].

// for (const entry of map) {
//     console.log(entry);
// }

/*
["name", "darshan"]
["age", "19"]
["gender", "male"]
*/

//-------------------------------------------------

// 5. Accessing Map keys and values using destructuring

for (const [key, value] of map) {
    console.log(key, ":", value);
}

/*
name : darshan
age : 19
gender : male
*/

//-------------------------------------------------

// 6. Using for...of on Sets

// A Set is a collection of unique values.

// const mySet = new Set([10, 20, 20, 30]);

// for (const value of mySet) {
//     console.log(value);
// }

/*
10
20
30
*/

//-------------------------------------------------

// 7. Using for...of on plain objects indirectly

// Plain objects are not iterable by default.
// We can use Object.entries() to convert their
// key-value pairs into an array and then iterate over it.

// const user = {
//     name: "darshan",
//     age: 21
// };

// for (const [key, value] of Object.entries(user)) {
//     console.log(key, ":", value);
// }

/*
name : darshan
age : 21
*/

//-------------------------------------------------

// Important interview points:

// for...in --> Iterates over enumerable property keys.
// for...of --> Iterates over values of iterable objects.
