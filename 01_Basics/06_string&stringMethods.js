// ============================================================
// STRING & STRING METHODS
// ============================================================

// ------------------------------------------------------------
// 1. TEMPLATE LITERALS (Backticks)
// ------------------------------------------------------------
// Backticks ` allow you to embed variables directly inside a string.
// You can also use "" or '' for simple strings, but backticks are
// more convenient when you want to mix variables and text.

// const name = 'darshan';
// const rollNo = '35';
// console.log(`I am ${name} and my roll number is ${rollNo}`);

// ------------------------------------------------------------
// 2. STRING CONCATENATION
// ------------------------------------------------------------
// Joining strings using + operator or .concat() method.

// const str1 = "darshan";
// const str2 = "is cool";
// const str3 = str1 + ' ' + str2;

// console.log(str3);                  // "darshan is cool"
// console.log(str1.concat(' ', str2)); // "darshan is cool"

// ------------------------------------------------------------
// 3. PRIMITIVE vs OBJECT STRING
// ------------------------------------------------------------
// "darshan"       → primitive string (just a value)
// new String(...) → object wrapper (has methods, behaves like an object)
// In practice, both behave the same in most cases.

// const myStr = "darshan";          // primitive
// const str = new String('darshan'); // object wrapper

// console.log(str); // [String: 'darshan']

// Access individual characters by index (0-based):
// console.log(str[3]);     // 's'
// console.log(str.charAt(2)); // 'r'

// ------------------------------------------------------------
// 4. CASE CONVERSION
// ------------------------------------------------------------
let str5 = "darshan";
const str6 = "is-COOL";

// .toUpperCase() → converts all chars to uppercase
// console.log(str5.toUpperCase()); // "DARSHAN"

// .toLowerCase() → converts all chars to lowercase
// console.log(str6.toLowerCase()); // "is-cool"

// ------------------------------------------------------------
// 5. FINDING CHARACTERS
// ------------------------------------------------------------
// .indexOf(char) → returns the first index where char is found (-1 if not found)
// console.log(str5.indexOf('s')); // 3

// ------------------------------------------------------------
// 6. PROTOTYPE ACCESS
// ------------------------------------------------------------
// Prototype: the shared object that holds all the methods and properties 
// for a type of value; every instance borrows from it instead of copying   
// .__proto__ → gives access to the prototype object (where methods are stored)
// console.log(str5.__proto__); // String.prototype

// ------------------------------------------------------------
// 7. STRING LENGTH
// ------------------------------------------------------------
// .length → number of characters in the string
// console.log(str5.length); // 7

// ------------------------------------------------------------
// 8. SUBSTRING & SLICE
// ------------------------------------------------------------
// .substring(start, end) → returns chars from start to end-1
//   - Both indices must be positive
//   - If start > end, it swaps them to start<end
// console.log(str5.substring(2, 5)); // "rsh" (index 5 is excluded)
// "darshan".substring(-2, 5); // "darsh" (negative -2 becomes 0)
// "darshan".substring(5, 2);  // "rsh"   (swaps to substring(2,5))  

// .slice(start, end) → same idea, but also supports negative indices
//   - Negative index counts from the end
// const str = 'The quick brown fox jumps over the lazy dog.';
// console.log(str.slice(31));      // "the lazy dog."
// console.log(str.slice(4, 9));    // "quick" (index 9 is excluded)
// console.log(str.slice(-4));      // "dog." (from end)
// console.log(str.slice(-9, -5));  // "lazy"

// ------------------------------------------------------------
// 9. SPLIT
// ------------------------------------------------------------
// .split(separator) → breaks string into an array of parts
// const strName = "dar-sh-an";
// console.log(strName.split('-')); // ['dar', 'sh', 'an']

// ------------------------------------------------------------
// 10. REPLACE
// ------------------------------------------------------------
// .replace(old, new) → replaces ONLY the first occurrence
// .replaceAll(old, new) → replaces ALL occurrences
// console.log(strName.replace('-', '*'));      // "dar*sh-an"
// console.log(strName.replaceAll('-', '*'));   // "dar*sh*an"

// ------------------------------------------------------------
// 11. REPEAT
// ------------------------------------------------------------
// .repeat(n) → repeats the string n times
// console.log(strName.repeat(3)); // "dar-sh-andar-sh-andar-sh-an"

// ------------------------------------------------------------
// 12. OBJECT STRING → PRIMITIVE
// ------------------------------------------------------------
// .toString() → converts a String object back to a primitive string
// const strObj = new String('darshan');
// console.log(strObj);            // [String: 'darshan']
// console.log(strObj.toString()); // "darshan"

// ------------------------------------------------------------
// 13. TRIM
// ------------------------------------------------------------
// .trim() → removes whitespace from both ends (left & right)
// const myStr1 = "     darshan      ";
// console.log(myStr1.trim()); // "darshan"

// ------------------------------------------------------------
// 14. INCLUDES
// ------------------------------------------------------------
// .includes(text) → returns true if the string contains the given text
// const url = "https://hitesh.com/hitesh%20choudhary";
// console.log(url.replace('%20', '-'));    // "https://hitesh.com/hitesh-choudhary"
// console.log(url.includes('hitesh'));     // true
// console.log(url.includes('sundar'));     // false   
