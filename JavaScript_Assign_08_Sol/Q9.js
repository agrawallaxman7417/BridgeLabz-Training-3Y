// Q9 – Fitness App Analytics

class FitnessAnalytics {
    constructor(workoutData) {
        if (!Array.isArray(workoutData) || workoutData.length === 0) {
            throw new Error("Workout dataset cannot be empty.");
        }

        this.workoutData = workoutData;
    }

    // Return users who have walked more than 7,000 steps.
    getActiveUsers() {
        return this.workoutData.filter((record) => record.steps > 7000);
    }

    // Calculate the average calories burned by all users.
    getAverageCalories() {
        const totalCalories = this.workoutData.reduce(
            (total, record) => total + record.calories,
            0
        );

        return totalCalories / this.workoutData.length;
    }

    // Format each user's workout information as a readable message.
    getUserSummary() {
        return this.workoutData.map((record) =>
            `${record.user} walked ${record.steps} steps and burned ${record.calories} calories.`
        );
    }
}

const workoutData = [
    { user: "A", steps: 8000, calories: 300 },
    { user: "B", steps: 12000, calories: 500 },
    { user: "C", steps: 4000, calories: 200 }
];

try {
    const analytics = new FitnessAnalytics(workoutData);

    console.log("Active users:");
    console.table(analytics.getActiveUsers());

    console.log("Average calories:", analytics.getAverageCalories());

    console.log("User summaries:");
    analytics.getUserSummary().forEach((summary) => console.log(summary));
} catch (error) {
    console.error("Fitness analytics error:", error.message);
}

// Empty-data validation example:
// const emptyAnalytics = new FitnessAnalytics([]);
