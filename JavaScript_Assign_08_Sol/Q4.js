// Q4 – Employee Inheritance and Runtime Polymorphism

class Employee {
    constructor(name, department) {
        this.name = name;
        this.department = department;
    }

    work() {
        return `${this.name} is working in the ${this.department} department.`;
    }
}

class Manager extends Employee {
    constructor(name, department, teamSize) {
        super(name, department);
        this.teamSize = teamSize;
    }

    // Override the parent class method.
    work() {
        return `${this.name} is managing ${this.teamSize} team members in ${this.department}.`;
    }
}

const employees = [
    new Employee("Aarav", "Engineering"),
    new Manager("Priya", "Development", 8),
    new Employee("Rohan", "Marketing"),
    new Manager("Meera", "Sales", 5)
];

// The same method call produces behavior based on each object's class.
employees.forEach((employee) => {
    console.log(employee.work());
});
