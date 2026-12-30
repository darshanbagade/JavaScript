/*
Shallow Copy: Creates a new object, but its nested objects share the same references as the original object. 
              Changes to shared nested objects affect both objects.

Deep Copy: Creates a completely independent copy of an object, including its nested objects. 
           Changes to the copied object do not affect the original object.
*/

// Object creation using a constructor

// const Obj = new Object();

// Note: Creating an object using new Object()
// does not automatically make it a singleton.

//-------------------------------------------------

// 1. Adding properties to an empty object

/*
const gitUser = {};

gitUser.name = "darshan";
gitUser.gmail = "darshan@github.com";
gitUser.longestStrike = "10 days";

console.log(gitUser);
*/

//-------------------------------------------------

// 2. Nested objects (objects inside objects)

/*
const userData = {
    name: "darshan",
    gitDetails: {
        username: "darshanbagade",
        gitRepos: {
            repoName: ["js", "cpp", "hacktoberfest"]
        }
    }
};

// Accessing nested object properties

console.log(userData.gitDetails.gitRepos.repoName);
// ["js", "cpp", "hacktoberfest"]

console.log(userData.gitDetails.gitRepos.repoName[2]);
// hacktoberfest
*/

//-------------------------------------------------

// 3. Combining and merging objects

const obj1 = { 1: "a", 2: "b" };
const obj2 = { 3: "c", 4: "d" };

// Combining two objects into a single nested object

// const obj3 = { obj1, obj2 };
// console.log(obj3);
// { obj1: { '1': 'a', '2': 'b' }, obj2: { '3': 'c', '4': 'd' } }


// Merging objects using Object.assign()

// const obj3 = Object.assign({}, obj1, obj2);
// console.log(obj3);
// { '1': 'a', '2': 'b', '3': 'c', '4': 'd' }

// {} represents the target (destination) object.
// obj1 and obj2 represent the source objects.


// Merging objects using the spread operator

// const obj4 = { ...obj1, ...obj2 };
// console.log(obj4);
// { '1': 'a', '2': 'b', '3': 'c', '4': 'd' }

// Both methods create shallow copies.
// If duplicate keys exist, the last object's value is used.

//-------------------------------------------------

// 4. Array of objects

// An array of objects is useful when fetching data from APIs.
// We can access each object using its array index
// or iterate through the array using a loop.

const user = [
    {
        name: "darshan",
        age: "19"
    },
    {
        name: "aryan",
        age: "19"
    },
    {
        name: "nutan",
        age: "19"
    }
];

// console.log(user[1].name); // aryan

//-------------------------------------------------

// 5. Object methods

const myObj = {
    name: "darshan",
    email: "darshan@github.com",
    age: "19"
};


// Object.keys() --> returns the object's own enumerable string keys as an array

// console.log(Object.keys(myObj));
// ["name", "email", "age"]


// Object.values() --> returns the corresponding values as an array

// console.log(Object.values(myObj));
// ["darshan", "darshan@github.com", "19"]


// Object.entries() --> returns key-value pairs as nested arrays

// console.log(Object.entries(myObj));
// [
//     ["name", "darshan"],
//     ["email", "darshan@github.com"],
//     ["age", "19"]
// ]


// hasOwnProperty() --> checks whether a property exists
// directly on the object.

// console.log(myObj.hasOwnProperty("name"));    // true
// console.log(myObj.hasOwnProperty("address")); // false


// Object.hasOwn() --> modern alternative to hasOwnProperty()

// console.log(Object.hasOwn(myObj, "name"));    // true
// console.log(Object.hasOwn(myObj, "address")); // false

//-------------------------------------------------

// 6. Object destructuring

// Object destructuring allows us to extract properties
// from an object and store them in separate variables.

const course = {
    name: "Chai Aur JavaScript",
    courseInstructor: "Hitesh Choudhary",
    price: 999
};

console.log(course.courseInstructor); // Hitesh Choudhary

// When we need to access course.courseInstructor multiple times,
// we can simplify it using object destructuring.


// Destructuring using the original property name

// const { courseInstructor } = course;
// console.log(courseInstructor); // Hitesh Choudhary


// Destructuring using a custom variable name (alias)

const { courseInstructor: instructor } = course;

console.log(instructor); // Hitesh Choudhary

//-------------------------------------------------

// 7. JSON (JavaScript Object Notation)

// JSON is a lightweight, text-based data format used
// to exchange data between clients and servers through APIs.

// JSON object format:

// {
//     "key1": "value1",
//     "key2": "value2",
//     "key3": "value3"
// }


// JSON array of objects format:

// [
//     {},
//     {},
//     {}
// ]


// JSON.stringify() --> converts a JavaScript value into a JSON string.

// const jsonData = JSON.stringify(myObj);
// console.log(jsonData);


// JSON.parse() --> converts a JSON string into a JavaScript value.

// const parsedData = JSON.parse(jsonData);
// console.log(parsedData);


// Important JSON rules:
// - Keys must be enclosed in double quotes.
// - String values must be enclosed in double quotes.
// - Trailing commas are not allowed.
// - Functions, undefined and Symbols are not valid JSON values.
