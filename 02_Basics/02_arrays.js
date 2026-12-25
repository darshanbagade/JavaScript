
const marvelHeros = ["Ironman", "Spiderman", "Thor"];
const dcHeros = ["superman", "flash", "batman"];


// push --> inserting an array into another array

// marvelHeros.push(dcHeros);
// console.log(marvelHeros);
// ['Ironman', 'Spiderman', 'Thor', ['superman', 'flash', 'batman']]
// console.log(marvelHeros[3][1]); // flash

//------------------------------------------------------------------
// concat --> concatenating two arrays

// console.log(marvelHeros.concat(dcHeros));
// ['Ironman', 'Spiderman', 'Thor', 'superman', 'flash', 'batman']


//------------------------------------------------------------------
// Nested array

// const myNewArr = [1, 2, 3, [4, 5, [6, 7]], [8, 9]];
// console.log(myNewArr);


//------------------------------------------------------------------
// spread --> combining multiple arrays

// const all_new_heros = [...marvelHeros, ...dcHeros];
// console.log(all_new_heros);


//------------------------------------------------------------------
// flat --> collecting nested array elements into a single array
// We can mention the depth up to which we want to flatten the array.

const myNewArr = [1, 2, 3, [4, 5, [6, 7]], [8, 9]];

console.log(myNewArr.flat(1));
// [1, 2, 3, 4, 5, [6, 7], 8, 9]

console.log(myNewArr.flat(2));
// [1, 2, 3, 4, 5, 6, 7, 8, 9]

console.log(myNewArr.flat(Infinity));
// [1, 2, 3, 4, 5, 6, 7, 8, 9]

// By default, flat() flattens up to 1 level.
// Infinity flattens all levels of nested arrays.
// flat() does not modify the original array.


//------------------------------------------------------------------
// Array.isArray() --> checks whether the given value is an array

// console.log(Array.isArray("darshan")); // false
// console.log(Array.isArray("darshan", "hitesh", "kunal")); // false
// console.log(Array.isArray(["darshan", "hitesh", "kunal"])); // true


//------------------------------------------------------------------
// Array.from() --> converts an iterable or array-like object into an array

// console.log(Array.from("Darshan"));
// ['D', 'a', 'r', 's', 'h', 'a', 'n']

// console.log(Array.from({ name: "hitesh" })); // []

//------------------------------------------------------------------
// Array.of() --> creates an array from the given values

let score1 = 70;
let score2 = 80;
let score3 = 90;

console.log(Array.of(score1, score2, score3)); // [70, 80, 90]
