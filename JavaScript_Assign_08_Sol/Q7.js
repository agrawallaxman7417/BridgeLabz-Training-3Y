// Q7 – Banking Application using private class fields

class BankAccount {
    #balance;

    constructor(initialBalance = 0) {
        if (typeof initialBalance !== "number" || !Number.isFinite(initialBalance) || initialBalance < 0) {
            throw new Error("Initial balance must be a non-negative number.");
        }

        this.#balance = initialBalance;
    }

    deposit(amount) {
        if (typeof amount !== "number" || !Number.isFinite(amount) || amount <= 0) {
            throw new Error("Deposit amount must be greater than zero.");
        }

        this.#balance += amount;
        console.log(`Deposited Rs. ${amount}`);
    }

    withdraw(amount) {
        if (typeof amount !== "number" || !Number.isFinite(amount) || amount <= 0) {
            throw new Error("Withdrawal amount must be greater than zero.");
        }

        if (amount > this.#balance) {
            throw new Error("Insufficient balance.");
        }

        this.#balance -= amount;
        console.log(`Withdrawn Rs. ${amount}`);
    }

    getBalance() {
        return this.#balance;
    }
}

const account = new BankAccount(5000);

try {
    account.deposit(2000);
    console.log("Current balance: Rs.", account.getBalance());

    account.withdraw(1500);
    console.log("Current balance: Rs.", account.getBalance());

    // This withdrawal is intentionally invalid to demonstrate error handling.
    account.withdraw(10000);
} catch (error) {
    console.error("Transaction failed:", error.message);
}

console.log("Final balance: Rs.", account.getBalance());

// #balance is private and cannot be accessed directly outside the class.
