
// Prototype in JavaScript

// JavaScript is a prototype-based language.

// Not everything in JavaScript is an object.
// JavaScript has primitive and non-primitive data types.

// Primitive:
// String, Number, Boolean, BigInt, Symbol, Undefined, Null.

// Non-primitive:
// Objects, Arrays and Functions.

// Every ordinary object has an internal prototype reference,
// which points to another object or null.

// JavaScript uses prototypes to inherit properties and methods.

//-------------------------------------------------

// 1. Prototype Chain

// Function → Function.prototype → Object.prototype → null

// Array → Array.prototype → Object.prototype → null

// Object → Object.prototype → null

// String wrapper object → String.prototype → Object.prototype → null

// A primitive string is not an object.
// JavaScript temporarily wraps it in an object when we
// access its properties or methods.

// When JavaScript cannot find a property in an object,
// it searches for that property in its prototype.

// This process continues until the property is found
// or the prototype chain reaches null.

//-------------------------------------------------

// 2. Functions are also objects in JavaScript

function multiplyBy5(num) {
    return num * 5;
}

multiplyBy5.power = 2;

console.log(multiplyBy5(5));       // 25
console.log(multiplyBy5.power);    // 2
console.log(multiplyBy5.prototype);

// In JavaScript, functions are callable objects.
// Therefore, we can also add properties to functions.

// Regular constructor-capable functions have a prototype property.
// Arrow functions do not have this prototype property.

//-------------------------------------------------

// 3. Constructor function

// A constructor function is used to create and initialize objects.

// By convention, constructor function names start
// with a capital letter.

const User = function (username, followers) {
    this.username = username;
    this.followers = followers;
};

//-------------------------------------------------

// 4. Adding methods to the prototype

// We can add properties and methods to the prototype
// of a constructor function.

// All instances created using that constructor can
// access these shared methods.

User.prototype.printMe = function () {
    console.log("Username:", this.username);
    console.log("Followers:", this.followers);
};

User.prototype.incFollowers = function () {
    this.followers++;
};

// Creating an instance using the new keyword

const userOne = new User("darshan", 21);

userOne.printMe();

/*
Username: darshan
Followers: 21
*/

userOne.incFollowers();

userOne.printMe();

/*
Username: darshan
Followers: 22
*/

// Here, this refers to userOne because the methods
// are called using the userOne object.

//-------------------------------------------------

// 5. Why do we use prototype?

// Instead of creating a separate copy of a method
// for every object, we can define it on the prototype.

// All instances share the same method through
// the prototype chain.

const userTwo = new User("aryan", 30);

console.log(userOne.printMe === userTwo.printMe); // true

// Both objects share the same method but have
// their own username and followers properties.

//-------------------------------------------------

// 6. What happens behind the scenes with the new keyword?

/*

Step 1: A new object is created.

    The new keyword creates a new JavaScript object.

Step 2: A prototype is linked.

    The internal prototype of the newly created object
    is linked to the prototype property of the
    constructor function.

    Therefore, the object can access properties and
    methods defined on the constructor's prototype.

Step 3: The constructor function is executed.

    The constructor is called with the given arguments.

    The 'this' keyword refers to the newly created object.

    Properties are initialized inside the new object
    using this.username, this.followers, etc.

Step 4: The object is returned.

    If the constructor does not explicitly return an object,
    the newly created object is returned automatically.

    If the constructor explicitly returns another object,
    that object is returned instead.

    If the constructor returns a primitive value,
    that value is ignored.

*/

//-------------------------------------------------

// 7. Understanding the prototype chain

console.log(Object.getPrototypeOf(userOne) === User.prototype);
// true

console.log(Object.getPrototypeOf(User.prototype) === Object.prototype);
// true

console.log(Object.getPrototypeOf(Object.prototype));
// null

/*
userOne
   |
   v
User.prototype
   |
   v
Object.prototype
   |
   v
null
*/

//-------------------------------------------------

// 8. Difference between prototype and __proto__

// prototype:
// A property of constructor functions.
// It is used to provide shared properties and methods
// to objects created using the new keyword.

// __proto__:
// A legacy accessor used to access an object's
// internal prototype.

// console.log(userOne.__proto__ === User.prototype); // true

// Object.getPrototypeOf() is the recommended way
// to access an object's prototype.

//-------------------------------------------------

// Important interview points:

// 1. JavaScript is a prototype-based language.

// 2. Functions and arrays are objects, but primitive
//    values are not objects.

// 3. Prototypes allow objects to inherit properties
//    and methods from other objects.

// 4. Prototype methods are shared among instances,
//    which avoids unnecessary duplication.

// 5. The prototype chain normally ends at null.

// 6. The new keyword creates an object, links its prototype,
//    executes the constructor and returns an object.

// 7. Arrow functions cannot be used as constructors.

// 8. JavaScript classes also use prototypes internally.
