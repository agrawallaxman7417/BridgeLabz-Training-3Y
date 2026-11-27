// Q3 – Convert callback-based bug fetching into a Promise

function getBugs() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const apiFailed = Math.random() < 0.3;

            if (apiFailed) {
                reject(new Error("API failed to fetch bugs!"));
            } else {
                resolve(["UI glitch", "API timeout", "Login failure"]);
            }
        }, 1000);
    });
}

getBugs()
    .then((bugs) => {
        console.log("Bugs fetched successfully:");
        console.table(bugs.map((bug, index) => ({
            ID: index + 1,
            Bug: bug
        })));
    })
    .catch((error) => {
        console.error("Error:", error.message);
    });
