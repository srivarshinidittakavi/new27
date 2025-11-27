// Synchronous log runs immediately
console.log("Begin");

// setTimeout schedules a *macrotask* (task queue).
// Even with 0ms delay, it runs AFTER all microtasks are finished.
setTimeout(() => {
  console.log("Timeout Task");
}, 0);

// Promise.then schedules a *microtask* (microtask queue).
// Microtasks always run before macrotasks once the call stack is clear.
Promise.resolve().then(() => {
  console.log("Promise Task");
});

// Another synchronous log runs immediately
console.log("End");

/*
Expected Output Order:
1. "Begin"   -> synchronous
2. "End"     -> synchronous
3. "Promise Task" -> microtask (runs before setTimeout)
4. "Timeout Task" -> macrotask (runs after microtasks)

This sequence happens because of the JavaScript event loop:
- Call stack executes synchronous code first.
- Then microtask queue (Promises).
- Finally macrotask queue (setTimeout, setInterval, etc).
*/