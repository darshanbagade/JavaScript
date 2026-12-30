# JavaScript Event Loop

## 1. Synchronous and Asynchronous JavaScript

### Synchronous (Blocking)

- JavaScript executes synchronous code line by line.
- The next statement executes only after the current statement
  completes.
- A time-consuming synchronous operation blocks the main thread
  until its execution is completed.

### Asynchronous (Non-blocking)

- JavaScript can continue executing the next statement without
  waiting for an asynchronous operation to complete.
- Once the asynchronous operation completes, its callback
  can execute when JavaScript is ready.

Examples:
- setTimeout()
- setInterval()
- fetch()
- Promise callbacks

> An asynchronous callback waits for its turn to execute.
> Once it starts executing, any time-consuming synchronous
> operation inside it can block the main thread until that
> operation is completed.

### Example

```javascript
console.log("Start");

setTimeout(() => {
    // Time-consuming synchronous operation
    for (let i = 0; i < 1e9; i++) {}

    console.log("Task completed");
}, 0);

console.log("End");
```

**Output:**

```text
Start
End
Task completed
```

- setTimeout() schedules its callback asynchronously.
- The for loop inside the callback executes synchronously.
- During the execution of the for loop, the main thread
  remains blocked.

---

## 2. Components of JavaScript Runtime

### Call Stack

- It keeps track of the functions currently being executed.
- It follows the LIFO (Last In, First Out) principle.
- Once a function completes its execution, its execution
  context is removed from the call stack.

### Web APIs

- Web APIs are provided by the browser.
- They handle operations such as timers, network requests
  and DOM events.

### Microtask Queue

- It stores pending microtasks.
- Microtasks are executed one by one until the microtask
  queue becomes empty.
- It follows the FIFO (First In, First Out) principle.

Examples:
- Promise.then()
- Promise.catch()
- Promise.finally()
- queueMicrotask()
- MutationObserver callbacks

### Macrotask Queue (Task Queue)

- It stores pending tasks.
- Macrotasks are executed one at a time.
- After each macrotask, the microtask queue is checked again.

Examples:
- setTimeout() callbacks
- setInterval() callbacks
- User interaction events

---

## 3. Event Loop

The Event Loop is responsible for coordinating the execution
of tasks and microtasks in JavaScript.

### How the Event Loop Works

1. JavaScript executes the current synchronous code first.

2. Once the current task completes and the call stack
   becomes empty, pending microtasks are executed.

3. All microtasks are executed one by one until the
   microtask queue becomes empty.

4. The browser may update the screen.

5. The next available macrotask is executed.

6. After completing each macrotask, the microtask queue
   is checked and emptied again.

7. This process continues.

---

## 4. Event Loop Architecture

![JavaScript Event Loop Animation](./event-loop.svg)

---

## 5. Example of Event Loop

```javascript
console.log("Start");

setTimeout(() => {
    console.log("Macrotask");
}, 0);

Promise.resolve().then(() => console.log("Microtask 1"));

Promise.resolve().then(() => console.log("Microtask 2"));

Promise.resolve().then(() => console.log("Microtask 3"));

console.log("End");
```

### Output

```text
Start
End
Microtask 1
Microtask 2
Microtask 3
Macrotask
```

### Execution Flow

1. `console.log("Start")` executes immediately.

2. `setTimeout()` registers a timer with the browser's Web APIs.

3. Once the timer expires, its callback is added to a
   macrotask queue.

4. The three Promise callbacks are added to the microtask
   queue because their promises are already fulfilled.

5. `console.log("End")` executes immediately.

6. Once the synchronous code finishes, the microtask queue
   is processed.

7. Microtask 1, Microtask 2 and Microtask 3 execute
   one by one.

8. Finally, the setTimeout callback executes.

---

## 6. Microtask Queue vs Macrotask Queue

| Microtask Queue | Macrotask Queue |
| --- | --- |
| Higher priority at microtask checkpoints | Executes after pending microtasks |
| Executed until the queue becomes empty | Executed one task at a time |
| Promise callbacks | setTimeout callbacks |
| queueMicrotask() | setInterval callbacks |
| MutationObserver callbacks | User interaction events |

---

## 7. Important Interview Points

- JavaScript executes code on a single main thread in the browser.

- The call stack follows the LIFO principle.

- JavaScript follows run-to-completion behaviour, which means
  the current synchronous code finishes before another queued
  callback starts executing.

- Microtasks are executed one by one.

- All pending microtasks execute before the next macrotask.

- After each macrotask, the microtask queue is checked again.

- If a microtask creates another microtask, it is also executed
  before the next macrotask.

- setTimeout(callback, 0) does not guarantee immediate execution.

- The Promise constructor's executor runs synchronously,
  whereas Promise.then() callbacks execute asynchronously.

- Asynchronous callbacks can also block the main thread
  if they contain time-consuming synchronous operations.

- Continuously adding microtasks can delay macrotasks and
  browser rendering. This is called Microtask Starvation.

---

## 8. Quick Revision

```text
Current Synchronous Code
           ↓
Call Stack Becomes Empty
           ↓
All Pending Microtasks (One by One)
           ↓
Browser Rendering (If Required)
           ↓
Next Macrotask
           ↓
All Pending Microtasks (One by One)
           ↓
Process Continues
```
