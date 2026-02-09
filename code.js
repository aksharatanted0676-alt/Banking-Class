class BankAccount {
    constructor(accountNumber, accountHolder, balance) {
        this.accountNumber = accountNumber;
        this.accountHolder = accountHolder;
        this.balance = balance;
    }

    deposit(amount) {
        this.balance += amount;
        console.log("₹" + amount + " deposited successfully");
    }

    withdraw(amount) {
        if (amount <= this.balance) {
            this.balance -= amount;
            console.log("₹" + amount + " withdrawn successfully");
        } else {
            console.log("Insufficient balance");
        }
    }

    display() {
        console.log("Account Number:", this.accountNumber);
        console.log("Account Holder:", this.accountHolder);
        console.log("Current Balance: ₹" + this.balance);
        console.log("--------------------------");
    }
}

// Object creation
let account = new BankAccount(101, "Akshara", 5000);

// Method calls
account.display();
account.deposit(3000);
account.withdraw(1500);
account.display();