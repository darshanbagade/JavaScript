
## Lexical Scope and Closure in JavaScript

### 1. Lexical Scope

- Lexical scope means an inner function can access the variables of its outer function.
- An outer function cannot access variables declared inside its inner function.
- One inner function cannot access the local variables of another inner function.
- Scope is determined by where the function is defined, not where it is called.

```javascript
function outer() {
    let username = "darshan";

    function inner() {
        const secret = "kkpncc";
        console.log("inner:", username);
    }

    // console.log(secret); // ReferenceError

    function innerTwo() {
        console.log("innerTwo:", username);
        // console.log(secret); // ReferenceError
    }

    inner();
    innerTwo();
}

outer();

// console.log(username); // ReferenceError
```

**Output:**

```text
inner: darshan
innerTwo: darshan
```

---

### 2. Closure

A closure is a combination of a function and its surrounding lexical environment.

In simple words, a closure allows an inner function to remember and access the variables of its outer function even after the outer function has completed its execution.

```javascript
function outer(){
    const name  = "darshan";
    function displayName(){
        return name;
    }
    return displayName;
}


const result= outer();
console.log(result()); //darshan
```

**How it works:**

1. `outer()` is called.
2. The variable `name` is initialized with "darshan".
3. The inner function `displayName` is returned.
4. The execution of `outer()` is completed.
5. The returned function still has access to the variable `name` through closure.
6. When `outer()` is called, it returns the inner function `displayName` & stored into `result`.
7. When `result()` is executed, it calls the inner `displayName` function and prints the `darshan`.

The outer function's execution context is removed from the call stack, but the lexical environment required by the returned function remains accessible.

---

### 3. Practical Example of Closure

Changing the background color of a webpage using buttons.

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Closure Example</title>
</head>

<body style="background-color: #313131;">

    <button id="orange">Orange</button>
    <button id="green">Green</button>

    <script>
        function clickHandler(color) {
            return function () {
                document.body.style.backgroundColor = color;
            };
        }

        document.getElementById("orange").onclick = clickHandler("orange");

        document.getElementById("green").onclick = clickHandler("green");
    </script>

</body>
</html>
```

**How it works:**

- `clickHandler("orange")` executes immediately and returns an inner function.
- The returned function remembers the value `"orange"` through closure.
- Similarly, `clickHandler("green")` returns another function that remembers `"green"`.
- When a button is clicked, its returned function executes and changes the background color.
- Both returned functions have their own lexical environment.

---

### 4. Function Reference vs Function Execution

```javascript
// Passing the function reference
document.getElementById("orange").onclick = clickHandler;
```

Here, the function is called when the button is clicked, and the browser passes an event object instead of a color.

```javascript
// Executing the function and assigning its returned function
document.getElementById("orange").onclick = clickHandler("orange");
```

Here, `clickHandler("orange")` executes immediately, but the returned inner function executes only when the button is clicked.

---

### 5. Difference Between Lexical Scope and Closure

| Lexical Scope | Closure |
| --- | --- |
| Determines where variables can be accessed. | Allows a function to remember its surrounding variables. |
| Depends on where the function is defined. | Retains access to its lexical environment. |
| Inner functions can access outer variables. | Inner functions can access outer variables even after the outer function completes. |
| Defines variable accessibility. | Preserves access to variables. |

---

### Important Interview Points

- Every JavaScript function forms a closure over its surrounding lexical environment.
- A closure does not require an outer function to return an inner function, but returning one is a common example.
- Closures remember variable references, not just copies of their values.
- The outer function's execution context is removed from the call stack after execution, but its required lexical environment remains accessible.
- Each call to an outer function creates a separate environment for its local variables.

### Use Cases of Closure

- Data privacy and encapsulation
- Event handlers
- Function factories
- Currying
- Callback functions
- Memoization

### Quick Revision

- Lexical Scope: An inner function can access its outer scope variables.
- Closure: A function remembers and accesses its surrounding variables even after the outer function has completed execution.
