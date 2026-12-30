
// for...in loop

// The for...in loop is used to iterate over the enumerable
// properties of an object.
// It returns the keys of the object.

//-------------------------------------------------

// 1. Accessing object keys

const myObj = {
    js: "javascript",
    py: "python",
    cpp: "c++",
    rb: "ruby"
};

// for (const key in myObj) {
//     console.log(key);
// }

/*
js
py
cpp
rb
*/

//-------------------------------------------------

// 2. Accessing object keys and values

// We can access the values using objectName[key].

for (const key in myObj) {
    // console.log(key, ":", myObj[key]);
}

/*
js : javascript
py : python
cpp : c++
rb : ruby
*/

//-------------------------------------------------

// 3. Using for...in on arrays

// The for...in loop returns array indexes as strings.
// We can access the values using arrayName[index].

const arr = ["js", "py", "java", "cpp"];

for (const index in arr) {
    // console.log(index, ":", arr[index]);
}

/*
0 : js
1 : py
2 : java
3 : cpp
*/

// Using for...of is preferred for iterating over array values.

//-------------------------------------------------

// 4. Using for...in on Map

const map = new Map();

map.set("IN", "India");
map.set("USA", "United States of America");
map.set("Fr", "France");
map.set("IN", "India");

for (const key in map) {
    // console.log(key);
}

// No output, even if console.log() is uncommented.

// Map is iterable, but its entries are not enumerable
// object properties.

// Therefore, for...in cannot iterate over Map entries.
// We use for...of instead.

//-------------------------------------------------

// Important interview points:

// for...in returns enumerable string property keys,
// including inherited enumerable properties.

// for...in --> Used mainly for objects (keys).
// for...of --> Used mainly for iterables (values).
