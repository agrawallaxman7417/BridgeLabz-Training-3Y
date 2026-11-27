// Q7 – Promise.allSettled() for dashboard modules

function loadProfile() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            Math.random() > 0.3
                ? resolve("Profile Loaded")
                : reject("Profile Failed");
        }, 2000);
    });
}

function loadPosts() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            Math.random() > 0.3
                ? resolve("Posts Loaded")
                : reject("Posts Failed");
        }, 1500);
    });
}

function loadMessages() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            Math.random() > 0.3
                ? resolve("Messages Loaded")
                : reject("Messages Failed");
        }, 1000);
    });
}

async function loadDashboard() {
    const startTime = Date.now();

    const results = await Promise.allSettled([
        loadProfile(),
        loadPosts(),
        loadMessages()
    ]);

    const modules = ["Profile", "Posts", "Messages"];

    results.forEach((result, index) => {
        if (result.status === "fulfilled") {
            console.log(`${modules[index]}: Success - ${result.value}`);
        } else {
            console.log(`${modules[index]}: Failed - ${result.reason}`);
        }
    });

    const totalTime = (Date.now() - startTime) / 1000;
    console.log("Total Time Taken:", totalTime, "seconds");
}

loadDashboard();
