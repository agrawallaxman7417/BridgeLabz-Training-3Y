// Q4 – Promise.all() and Promise.race()

function serverA() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (Math.random() > 0.2) {
                resolve("Server A completed deployment");
            } else {
                reject(new Error("Server A deployment failed"));
            }
        }, 2000);
    });
}

function serverB() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (Math.random() > 0.2) {
                resolve("Server B completed deployment");
            } else {
                reject(new Error("Server B deployment failed"));
            }
        }, 3000);
    });
}

// Create the Promises once so both combinators observe the same requests.
const serverAPromise = serverA();
const serverBPromise = serverB();

Promise.all([serverAPromise, serverBPromise])
    .then((results) => {
        console.log(results);
        console.log("Deployment completed for all servers");
    })
    .catch((error) => {
        console.error("Deployment error:", error.message);
    });

Promise.race([serverAPromise, serverBPromise])
    .then((result) => {
        console.log("Fastest response:", result);
    })
    .catch((error) => {
        console.error("Fastest response failed:", error.message);
    });
