// Q9 – Debugging the Event Loop

/*
Predicted output:
1. Script start
2. Script end
3. Promise callback
4. Timeout callback

Synchronous statements execute first. Promise.then() schedules
a microtask, while setTimeout() schedules a macrotask.
After synchronous execution, microtasks are processed before
the next macrotask.
*/

console.log("Script start");

setTimeout(() => {
    console.log("Timeout callback");
}, 0);

Promise.resolve().then(() => {
    console.log("Promise callback");
});

console.log("Script end");
