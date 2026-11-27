// Q2 – Microtasks vs Macrotasks

console.log("Start");

// setTimeout callback is a macrotask.
setTimeout(() => {
    console.log("Timeout callback - Macrotask");
}, 0);

// Promise.then callback is a microtask.
Promise.resolve().then(() => {
    console.log("Promise callback - Microtask");
});

console.log("Synchronous log");
console.log("End");

// Synchronous code runs first. Once the call stack is empty,
// JavaScript processes queued microtasks before the next macrotask.
