
// Objects in JavaScript

// Objects store data in the form of key-value pairs.

// Object creation using constructor
// const obj = new Object();

// Object creation using Object.create()
// const obj = Object.create(null);

// Object creation using object literal
// const JsUser = {
//     name: "darshan", // name is a key and "darshan" is a value
//     age: 19,
//     location: "nagpur",
//     isLoggedIn: false,
//     lastLoginDays: ["Monday", "Saturday"]
// };

//-------------------------------------------------

// 1. Accessing values inside an object

// console.log(JsUser.name);    // darshan
// console.log(JsUser["name"]); // darshan

//-------------------------------------------------

// 2. Accessing keys containing spaces

// const myUser = {
//     "full name": "darshan bagade"
// };

// Keys containing spaces cannot be accessed using the dot operator.
// They must be accessed using square brackets.

// console.log(myUser["full name"]); // darshan bagade

//-------------------------------------------------

// 3. Using Symbol as an object key

// const mySym = Symbol("abc");

// const userData = {
//     [mySym]: "symm"
// };

// To use a Symbol as an object key, enclose it in square brackets.
// Symbol keys are also accessed using square brackets.

// console.log(userData[mySym]); // symm

//-------------------------------------------------

// 4. Object.freeze()

// Object.freeze() prevents adding, deleting or modifying
// the top-level properties of an object.

const myObj = {
    name: "darshan",
    email: "darshan@github.com"
};

console.log(myObj.email); // darshan@github.com

Object.freeze(myObj);

myObj.email = "darshan@google.com";

// The original email value will not change.
console.log(myObj.email); // darshan@github.com

// Note: Object.freeze() is shallow.
// Nested objects can still be modified.
// Modifying a frozen property throws an error in strict mode.

//-------------------------------------------------

// 5. Object methods and 'this' keyword

// A function inside an object is called a method.
// The 'this' keyword is used to access properties of the object
// when the function is called as its method.

const Obj = {
    name: "darshan",
    age: 21
};

Obj.greeting = function () {
    console.log(`Hello ${this.name}, you are ${this.age} years old.`);
};

Obj.greeting(); // Hello darshan, you are 21 years old.


//====================================================================
// Singleton Object:
// Singleton is a design pattern that ensures only one instance
// of a class exists and returns the same instance whenever
// a new object is requested.


//-------------------------------------------------
// 1. Singleton using constructor

class Singleton {
    static instance;

    constructor() {
        // If an instance already exists, return it.
        if (Singleton.instance) {
            return Singleton.instance;
        }

        // Otherwise, create and store the first instance.
        Singleton.instance = this;
        this.name = "Darshan";
    }
}

const obj1 = new Singleton();
const obj2 = new Singleton();

console.log(obj1 === obj2); // true

obj1.name = "Rahul";

console.log(obj2.name); // Rahul

// Both objects share the same memory reference.

//-------------------------------------------------

// 2. Simple singleton using object literal

const singleton = {
    name: "Darshan"
};

const user1 = singleton;
const user2 = singleton;

console.log(user1 === user2); // true

user1.name = "Rahul";

console.log(user2.name); // Rahul

//-------------------------------------------------

// Important interview points:

// Creating an object using new Object() or Object.create()
// does not automatically make it a singleton.

// Singleton ensures a single shared instance.

// Common use cases:
// 1. Database connection manager
// 2. Application configuration
// 3. Logger
// 4. Cache manager
