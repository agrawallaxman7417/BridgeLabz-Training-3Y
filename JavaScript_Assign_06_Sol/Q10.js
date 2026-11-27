// Q10 – Asynchronous food delivery pipeline

function deliveryStep(stepName, successMessage) {
    return new Promise((resolve, reject) => {
        // Random delay between 1000 and 2000 milliseconds.
        const delay = Math.floor(Math.random() * 1000) + 1000;

        setTimeout(() => {
            // 80% chance of success.
            if (Math.random() > 0.2) {
                console.log(successMessage);
                resolve(stepName + " completed");
            } else {
                reject(new Error(stepName + " failed"));
            }
        }, delay);
    });
}

async function runPipeline() {
    console.log("Start Pipeline");

    try {
        await deliveryStep("takeOrder", "Step 1: Order taken");
        await deliveryStep("prepare", "Step 2: Food prepared");
        await deliveryStep("pack", "Step 3: Package ready");
        await deliveryStep("dispatch", "Step 4: Out for delivery");
        await deliveryStep("deliver", "Delivery completed!");
    } catch (error) {
        console.log("Pipeline failed!");
        console.log("Reason:", error.message);
    }
}

runPipeline();
