# Higher-Order Functions in JavaScript

## Definition

A **higher-order function (HOF)** is a function that accepts another function as an argument, returns another function, or both.

A **callback function** is a function passed as an argument to another function.

`map()`, `filter()`, `reduce()` and `forEach()` are higher-order functions because they accept callback functions.

---

## 1. map()

- Transforms each element of an array.
- Returns a new array of the same length.

```javascript
const nums = [1, 2, 3, 4, 5];

const mapped = nums.map(num => num * 2);

console.log(mapped); // [2, 4, 6, 8, 10]
```

## 2. filter()

- Selects elements that satisfy a given condition.
- Returns a new filtered array.

```javascript
const nums = [1, 2, 3, 4, 5];

const filtered = nums.filter(num => num > 3);

console.log(filtered); // [4, 5]
```

## 3. reduce()

- Combines array elements into a single accumulated result.
- Returns the final value of the accumulator.

```javascript
const nums = [1, 2, 3, 4, 5];

const reduced = nums.reduce((acc, curr) => acc + curr, 0);

console.log(reduced); // 15
```

- `acc` — Accumulator.
- `curr` — Current element.
- `0` — Initial value of the accumulator.

If the initial value is not provided, the first available element becomes the accumulator. An empty array without an initial value throws a TypeError.

## 4. forEach()

- Performs an operation on each element of an array.
- Always returns `undefined`.

```javascript
const nums = [1, 2, 3, 4, 5];

nums.forEach(num => console.log(num));

// Output: 1, 2, 3, 4, 5 (on separate lines)
```

---

## Comparison

| Method | Purpose | Return value |
| --- | --- | --- |
| `map()` | Transform elements | New array of the same length |
| `filter()` | Select elements | New filtered array |
| `reduce()` | Accumulate elements | Final accumulated value |
| `forEach()` | Perform an operation | `undefined` |

## Important Interview Points

1. A higher-order function accepts or returns another function.
2. A callback is a function passed as an argument to another function.
3. These methods do not directly modify the original array, but their callbacks can modify it.
4. These methods invoke their callbacks synchronously; they do not wait for promises returned by async callbacks.
5. `map()` and `filter()` can be chained with other array methods.
6. `forEach()` cannot be directly chained with array methods because it returns `undefined`.
7. `break` and `continue` cannot be used to control these methods like traditional loops.
8. Time complexity is generally O(n), assuming a constant-time callback.

## Quick Revision

- **map()** — Transform
- **filter()** — Select
- **reduce()** — Accumulate
- **forEach()** — Execute
