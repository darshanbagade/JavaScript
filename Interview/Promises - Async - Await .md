
# Promises, Async/Await and Fetch API in JavaScript

## 1. Promise

- The `new` keyword is used to create an instance of an object using a constructor.
- A Promise is an object that represents the eventual completion or failure of an asynchronous operation.
- A Promise may produce a single value sometime in the future.

### States of Promise

- **Pending:** The asynchronous operation is still in progress.
- **Fulfilled:** The operation completed successfully.
- **Rejected:** The operation failed.

A Promise is called settled when it is either fulfilled or rejected.

### Promise Creation

- We create a Promise using the `new Promise()` constructor.
- We pass a function as an argument to the constructor.
- This function is called the executor function.
- It receives two functions as parameters: `resolve` and `reject`.
- `resolve()` is used to resolve the Promise with a value.
- `reject()` is used to reject the Promise with a reason or error.

### Promise Consumption

- `then()` handles the fulfilled value of the Promise.
- `catch()` handles the rejection or errors in the Promise chain.
- `finally()` executes when the Promise settles, whether it is fulfilled or rejected.

### Applications of Promises

1. Fetch API
2. Axios (library used to make HTTP requests)
3. Database calls
4. File system operations
5. Asynchronous cryptography operations (hashing and encryption)

---

## 2. Promise 1 - Creating and Consuming a Promise

```javascript
const promiseOne = new Promise(function (resolve, reject) {
    // Perform an asynchronous task
    // DB calls, cryptography, network requests

    setTimeout(function () {
        console.log("Async task is completed.");
        resolve();
    }, 1000);
});

// Consuming the Promise
promiseOne.then(function () {
    console.log("Promise Consumed");
});
```

**Output:**

```text
Async task is completed.
Promise Consumed
```

- The executor function runs immediately.
- setTimeout() schedules an asynchronous callback.
- After the timer completes, resolve() is called.
- The then() callback is added to the microtask queue.
- It executes when the current task finishes and the call stack becomes empty.

---

## 3. Promise 2 - Creating a Promise Without Storing It

We can directly consume a Promise without assigning it to a variable.

```javascript
new Promise(function (resolve, reject) {
    setTimeout(function () {
        console.log("Task 2 is Completed");
        resolve();
    }, 2000);
}).then(function () {
    console.log("Promise 2 Consumed");
});
```

**Output:**

```text
Task 2 is Completed
Promise 2 Consumed
```

---

## 4. Promise 3 - Passing Data Using resolve()

- We can pass a value or an object using resolve().
- The then() callback receives that fulfilled value as an argument.

```javascript
const promiseThree = new Promise(function (resolve, reject) {
    setTimeout(function () {
        resolve({
            user: "darshan",
            age: 19,
            gender: "male"
        });
    }, 1000);
});

promiseThree.then(function (user) {
    console.log(user);
});
```

**Output:**

```javascript
{
    user: "darshan",
    age: 19,
    gender: "male"
}
```

---

## 5. Promise 4 - Promise Chaining, catch() and finally()

```javascript
const promiseFour = new Promise(function (resolve, reject) {
    setTimeout(function () {
        let error = false;

        if (!error) {
            resolve({
                username: "darshan",
                password: "12345"
            });
        } else {
            reject("Error: Something went wrong");
        }
    }, 2000);
});
```

### Promise Chaining

- We can use multiple then() methods to chain Promises.
- Every then() returns a new Promise.
- The value returned from one then() is passed to the next then().
- If we return another Promise, the next then() waits for that Promise to settle.
- If an unhandled rejection or error occurs, it goes to catch().
- finally() executes when the Promise settles.

```javascript
promiseFour
    .then((user) => {
        console.log(user);

        return user.username;
        // Returns username to the next then()
    })
    .then((username) => {
        console.log(username);
    })
    .catch((message) => {
        console.log(message);
    })
    .finally(() => {
        console.log("Promise has either fulfilled or rejected");
    });
```

**Output when error = false:**

```text
{ username: 'darshan', password: '12345' }
darshan
Promise has either fulfilled or rejected
```

**Output when error = true:**

```text
Error: Something went wrong
Promise has either fulfilled or rejected
```

Note: The password field is only used for demonstration. Real APIs should never return user passwords.

---

## 6. Promise 5 - Async and Await

### async keyword

- It is used to define an asynchronous function.
- An async function always returns a Promise.
- If an async function returns a normal value, JavaScript wraps it in a fulfilled Promise.

### await keyword

- It is used to wait for a Promise to be fulfilled or rejected.
- It pauses the execution of the current async function.
- It does not block the main thread or stop other JavaScript code from executing.
- If the Promise is fulfilled, await returns its fulfilled value.
- If the Promise is rejected, await throws the rejection.
- await is used inside async functions or at the top level of ES modules.

### Error Handling

- async/await does not automatically handle rejected Promises.
- We generally use try-catch to handle errors while using await.

```javascript
const promiseFive = new Promise(function (resolve, reject) {
    setTimeout(function () {
        let error = true;

        if (!error) {
            resolve({
                lang: "JS",
                name: "JavaScript"
            });
        } else {
            reject("ERROR: JS went wrong");
        }
    }, 2000);
});

async function consumePromiseFive() {
    try {
        const response = await promiseFive;
        console.log(response);
    } catch (error) {
        console.log(error);
    }
}

consumePromiseFive();
```

**Output:**

```text
ERROR: JS went wrong
```

---

## 7. Fetch API

- fetch() is used to make HTTP requests to a server.
- We can use it for GET, POST, PUT, PATCH and DELETE requests.
- fetch() returns a Promise.
- When the response headers are received, the Promise is fulfilled with a Response object.
- response.json() reads the response body and parses the JSON into a JavaScript value.
- response.json() also returns a Promise.

---

## 8. Fetch Using Async/Await

```javascript
async function consumeApiData() {
    try {
        const response = await fetch(
            "https://api.github.com/users/darshanbagade"
        );

        // Check HTTP response status
        if (!response.ok) {
            throw new Error(`HTTP Error: ${response.status}`);
        }

        const data = await response.json();

        console.log(data);
        console.log(data.name);

    } catch (error) {
        console.log("E:", error);
    }
}

consumeApiData();
```

### Why do we use await two times?

```javascript
const response = await fetch(url);
```

- Waits until the Response object is available.

```javascript
const data = await response.json();
```

- Waits until the response body is completely read and parsed.
- After parsing, we can access individual properties of the data.

```javascript
console.log(data.name);
console.log(data.followers);
console.log(data.avatar_url);
```

---

## 9. Fetch Using then() and catch()

```javascript
fetch("https://api.github.com/users/darshanbagade")
    .then((response) => {
        if (!response.ok) {
            throw new Error(`HTTP Error: ${response.status}`);
        }

        const data = response.json();
        return data;
    })
    .then((data) => {
        console.log(data);
        console.log(data.name);
    })
    .catch((error) => {
        console.log("E:", error);
    });
```

### Execution Flow

1. fetch() sends an HTTP request to the server.
2. The fetch Promise is fulfilled with a Response object.
3. The first then() receives the Response object.
4. response.json() returns another Promise.
5. The first then() returns that Promise.
6. The next then() waits for the parsing to complete.
7. The second then() receives the parsed data.
8. If an unhandled error occurs, catch() handles it.

---

## 10. Fetch Mechanism (Behind the Scenes)

Fetch can be understood in two parts:

### Part 1 - JavaScript Promise Mechanism

- When we call fetch(), it immediately returns a Promise in the pending state.
- JavaScript can continue executing other synchronous code.
- The Promise will be fulfilled or rejected depending on the result of the network operation.

### Part 2 - Browser / Node.js Runtime

- The runtime handles the network request and response.
- It performs the network operation asynchronously.
- Once the response headers are received, the fetch Promise is fulfilled with a Response object.
- If a network-level error occurs, the fetch Promise is rejected.

### OnFulfilled and OnRejected

- OnFulfilled handles the fulfilled result of a Promise.
- OnRejected handles the rejected reason of a Promise.
- These are Promise handlers.
- Once a Promise settles, its registered reaction callbacks are scheduled as microtasks.

### Execution Flow

```text
fetch()
   |
   |---- Returns a pending Promise
   |
   v
Browser / Node.js Runtime
   |
   v
Network Request
   |
   |---- Response received --> Promise fulfilled
   |                                |
   |                                v
   |                              then()
   |
   |---- Network error ------> Promise rejected
                                    |
                                    v
                                  catch()
```

---

## 11. Why Does fetch() Not Reject on a 404 Error?

- fetch() does not automatically reject a Promise for HTTP errors such as 404 or 500.
- These HTTP status codes mean that the server has returned a valid HTTP response.
- Therefore, the fetch Promise is fulfilled with a Response object.
- Network errors, aborted requests and similar failures can cause the Promise to reject.

We have to manually check the response status.

```javascript
fetch("https://api.github.com/users/invalid-user")
    .then((response) => {
        if (!response.ok) {
            throw new Error(`HTTP Error: ${response.status}`);
        }

        return response.json();
    })
    .then((data) => console.log(data))
    .catch((error) => console.log(error.message));
```

**Output if the server returns 404:**

```text
HTTP Error: 404
```

- response.ok is true when the HTTP status code is between 200 and 299.
- Otherwise, response.ok is false.

---

## 12. Promise Chaining vs Async/Await

| Promise Chaining | Async/Await |
| --- | --- |
| Uses then() and catch() | Uses async and await |
| Error handling using catch() | Error handling generally using try-catch |
| Uses callback functions | Looks like synchronous code |
| Returns Promises | Async functions always return Promises |
| Can become difficult to read with long chains | Often easier to read for sequential operations |

Both approaches work using Promises internally.

---

## 13. Important Interview Points

- A Promise has three states: Pending, Fulfilled and Rejected.
- Once a Promise is settled, its state cannot change.
- The Promise executor function runs synchronously.
- then(), catch() and finally() callbacks execute asynchronously through the microtask queue.
- Every then(), catch() and finally() returns a new Promise.
- async functions always return a Promise.
- await pauses only the current async function.
- await does not block the main thread.
- fetch() returns a Promise containing a Response object when fulfilled.
- response.json() also returns a Promise.
- fetch() does not automatically reject for HTTP status codes like 404 and 500.
- Promise callbacks have priority over timer callbacks at microtask checkpoints.
- Just creating a Promise does not make all the code inside it asynchronous.

---

## 14. Quick Revision

- Promise --> Handles the eventual result of asynchronous operations.
- resolve() --> Resolves the Promise with a value.
- reject() --> Rejects the Promise with a reason.
- then() --> Handles fulfillment.
- catch() --> Handles rejection.
- finally() --> Executes after the Promise settles.
- async --> Defines a function that always returns a Promise.
- await --> Waits for a Promise without blocking the main thread.
- fetch() --> Makes an HTTP request.
- response.json() --> Reads and parses the JSON response body.
