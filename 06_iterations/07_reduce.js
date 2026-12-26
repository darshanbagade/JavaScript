
// reduce() method in JavaScript

// The reduce() method is used to reduce all elements of an array
// into a single result by applying a callback function.

// It is commonly used to calculate sums, totals, products, etc.

// Syntax:
// array.reduce((accumulator, currentValue) => expression, initialValue);

// accumulator --> Stores the result of the previous iteration.
// currentValue --> Current element of the array.
// initialValue --> Starting value of the accumulator.

//-------------------------------------------------

// 1. Using reduce() with a normal function

const myNums = [1, 2, 3];

// const myTotal = myNums.reduce(function (acc, currval) {
//     console.log(`acc: ${acc} and currval: ${currval}`);
//     return acc + currval;
// }, 0);

// console.log(myTotal);

/*
acc: 0 and currval: 1
acc: 1 and currval: 2
acc: 3 and currval: 3

Final Output: 6
*/

//-------------------------------------------------

// 2. Using reduce() with an arrow function

const myTotal = myNums.reduce((acc, curr) => acc + curr, 0);

console.log(myTotal); // 6

//-------------------------------------------------

// 3. Using reduce() on an array of objects

const shoppingCart = [
    {
        itemName: "js course",
        price: 2999
    },
    {
        itemName: "py course",
        price: 999
    },
    {
        itemName: "mobile dev course",
        price: 5999
    },
    {
        itemName: "data science course",
        price: 12999
    }
];

// Calculating the total price of all items in the cart.

const priceToPay = shoppingCart.reduce(
    (acc, item) => acc + item.price, 0
);

console.log(priceToPay); // 22996

//-------------------------------------------------

// Important interview points:

// reduce() returns a single accumulated result.
// It does not directly modify the original array.

// If initialValue is not provided, the first available
// element becomes the accumulator, and iteration starts
// from the next available element.

// Using reduce() on an empty array without an initialValue
// throws a TypeError.
