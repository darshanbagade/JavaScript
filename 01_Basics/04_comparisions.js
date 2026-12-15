// console.log(2>1);
// console.log( 3 == 4);
// console.log( "4" == 4);
// console.log( "04" == 4);

//---------Coercion-----------
/*
Definition:
Coercion is the process of converting a value from one data type to another.
Strictly, "coercion" refers only to the implicit (automatic) conversion done
by the JS engine. The explicit (manual) conversion is called type casting.

Implicit Coercion:
Happens automatically during operations involving different data types.
Example:
console.log("5" + 2); // "52" (number 2 is coerced to a string)
console.log("5" - 2); // 3    (string "5" is coerced to a number)

Type Casting (Explicit Conversion):
Happens when you manually convert a value using built-in functions or operators.
Example:
console.log(Number("5")); // 5  (string → number)
console.log(String(5));   // "5" (number → string)
console.log(Boolean(0));  // false (number → boolean)
*/   




//----------------------------Comparision-----------------------------//
//this is not good practice of comparisions
// == equality operator do not perform type coercion
// console.log(null == 0)// false

// comparision operators performs the type coercion ( convert null to 0 while comparision with > ,< , >= , <=)
// console.log(null > 0) // false  --> (0 > 0)
// console.log(null < 0) // false  --> (0 < 0)
// console.log(null >= 0) // true
// console.log(null <= 0) //true


//equality  == ,and comparision operators(< , > , >= , <=) both have different meaning


//console.log("2" == 2);  // only checks the value //true
//console.log("2" === 2); //checks value + datatype //false

