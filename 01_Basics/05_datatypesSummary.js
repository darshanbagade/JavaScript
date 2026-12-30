//Datatypes are divided into two types on the basis of :  How data is stored and How to access the data

//dynamically typed
// JavaScript is a weakly typed programming language because you do not have to specify the variable datatype in advance.

//------------------------------------------------------------------------
//Premitives :
// 7 categories : String , Boolean, null, undefined, Number, symbol, BigInt
//------------------------------------------------------------------------
// Symbol:
// const id = Symbol("123");
// const newId = Symbol("123");
// console.log(id === newId); // false
// console.log(typeof id);    // "symbol"

// Why false:
// Every time you call Symbol(), it makes a brand new, one-of-a-kind value.
// Even if you pass the same word ("123"), it's just a label for you to
// remember what the symbol is for. It doesn't make them the same.
// Think of it like two keys that both say "door" on them —
// they still open different doors.   
/*
    const user = {
      name: "Alice",
      [Symbol("name")]: "Alice (secret)",  // hidden from normal loops
    };
    
    console.log(user.name);              // "Alice"
    console.log(Object.keys(user));      // ["name"] ← symbol key is HIDDEN
    console.log(Object.getOwnPropertySymbols(user)); // [Symbol(name)]   
*/


// const bigInt = 13243345546544535654n;


//-------------------------------------------------------------------------------
//Reference(Non-Premitives) :
//-------------------------------------------------------------------------------
//Array, Objects, Functions

// const arr = ["darshan" , "aryan" , "nutan"];

// let myObj= {
//     name : "darshan",
//     age : "20"
// }

// const myFunction = function(){
//     console.log("Hello Darshan");
// }
// myFunction();

//to display the datatype of variables
// console.log(typeof null); //object
// console.log(typeof myFunction) // function
// console.log(typeof myObj) //object





//----------------------------------------------------------------
//stack(premitives are stored)
//heap( non premitives are stored)


//stack:
// const name1 = "darshan";
// let name2 = name1; //copy of name1 is assigned , not reference
// name2= "aryan";
// console.log(name1); //darshan
// console.log(name2); ..aryan

//heap:
let obj1 = {
    email:"darshan@gmail.com",
    age:20
}

let obj2 = obj1; //***actual reference of the obj1 is assigned to the obj2
obj2.email= "darshanbagade@yahoo.com";
//email of obj1 is also changed

console.log(obj1);
console.log(obj2);
