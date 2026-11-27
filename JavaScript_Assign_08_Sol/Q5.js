// Q5 – Ride-Sharing Application

class User {
    constructor(name, rating) {
        this.name = name;
        this.rating = rating;
    }
}

class Driver extends User {
    constructor(name, rating, vehicleModel, vehicleNumber) {
        super(name, rating);
        this.vehicleModel = vehicleModel;
        this.vehicleNumber = vehicleNumber;
    }
}

class Trip {
    constructor(fromLocation, toLocation, distance) {
        this.fromLocation = fromLocation;
        this.toLocation = toLocation;
        this.distance = distance;
    }

    calculateFare() {
        if (this.distance === undefined || this.distance === null || this.distance === "") {
            throw new Error("Trip distance must be provided.");
        }

        if (typeof this.distance !== "number" || !Number.isFinite(this.distance) || this.distance < 0) {
            throw new Error("Trip distance must be a valid non-negative number.");
        }

        const baseFare = 50;
        const farePerKilometer = 12;
        return baseFare + this.distance * farePerKilometer;
    }
}

const driver = new Driver("Kabir", 4.8, "Swift Dzire", "UP 85 AB 1234");
const trip = new Trip("Mathura", "Agra", 60);

console.log(`Driver: ${driver.name}, Rating: ${driver.rating}`);
console.log(`Vehicle: ${driver.vehicleModel}, Number: ${driver.vehicleNumber}`);
console.log(`Route: ${trip.fromLocation} to ${trip.toLocation}`);

try {
    console.log("Trip fare: Rs.", trip.calculateFare());
} catch (error) {
    console.error("Unable to calculate fare:", error.message);
}

// Test invalid distance by changing 60 to -5 or leaving it undefined.
