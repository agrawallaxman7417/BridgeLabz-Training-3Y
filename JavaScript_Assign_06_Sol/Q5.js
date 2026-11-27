// Q5 – Callback Hell and Async/Await

// Part 1: Nested callbacks (callback hell)
function design(callback) {
    setTimeout(() => {
        console.log("1. Design completed");
        callback();
    }, 1000);
}

function build(callback) {
    setTimeout(() => {
        console.log("2. Build completed");
        callback();
    }, 1000);
}

function test(callback) {
    setTimeout(() => {
        console.log("3. Testing completed");
        callback();
    }, 1000);
}

function deploy(callback) {
    setTimeout(() => {
        console.log("4. Deployment completed");
        callback();
    }, 1000);
}

function celebrate(callback) {
    setTimeout(() => {
        console.log("5. Celebration time!");
        callback();
    }, 1000);
}

console.log("Starting callback pipeline...");
design(() => {
    build(() => {
        test(() => {
            deploy(() => {
                celebrate(() => {
                    console.log("Callback pipeline completed!");
                    runAsyncPipeline();
                });
            });
        });
    });
});

// Part 2: Cleaner implementation using async/await
function executeStage(stageName) {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log(stageName);
            resolve();
        }, 1000);
    });
}

async function runAsyncPipeline() {
    console.log("\\nStarting async/await pipeline...");

    await executeStage("1. Design completed");
    await executeStage("2. Build completed");
    await executeStage("3. Testing completed");
    await executeStage("4. Deployment completed");
    await executeStage("5. Celebration time!");

    console.log("Async/await pipeline completed!");
}

// Async/await makes sequential asynchronous code easier to read
// and allows errors to be handled with try/catch.
