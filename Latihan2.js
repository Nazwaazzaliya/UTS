class Employee {
    calculatorSalary() {
        return 0;
    }
}

class FullTimeEmployee extends Employee {
    calculatorSalary() {
        return 5000000;
    }
}

class PartTimeEmployee extends Employee {
    constructor(gajiperjam) {
        super();
        this.gajiperjam = gajiperjam;
    }

    calculatorSalary() {
        const gajiTetap = 50000;
        return this.gajiperjam = gajiTetap;
    }
}

const fullTime = new FullTimeEmployee();
console.log("Gaji Full-time:", fullTime.calculatorSalary());

const partTime = new PartTimeEmployee(80);
console.log("Gaji Part-time:", partTime.calculatorSalary());
