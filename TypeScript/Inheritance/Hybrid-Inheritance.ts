interface Employee {
    id?:number;
    name?:string;
    salary?:number;
    displayDetails():void;
    calculateSalary(month:number):number;
}

interface Developer extends Employee {
    writeCode():void;
    debugCode():void;
}

interface Test extends Employee {
    manualTesting():void;
    findBugs():void;
}

interface SeniorDeveloper extends Developer {
    reviewCode():void;
    designSystem():void;
}

interface AutomationTester extends Test {
    writeTestScript():void;
    executeScript():void;
}
class ProjectLead implements  SeniorDeveloper, AutomationTester {
    id: number;
    name: string;
    salary: number;
    constructor(id: number, name: string, salary: number) {
        this.id = id;
        this.name = name;
        this.salary = salary;
    }
    displayDetails(): void {
        console.log("Employee ID: " + this.id);
        console.log("Employee Name: " + this.name);
        console.log("Employee Salary: " + this.salary);
    }

    calculateSalary(month:number): number {
        return this.salary*month;
    }
    writeCode(): void {
        console.log("Developer writes the code");
    }
    debugCode(): void {
        console.log("Developer debugs the code");
    }
    manualTesting(): void {
        console.log("Manual testing");
    }
    findBugs(): void {
        console.log("Finding the errors and bugs");
    }
    reviewCode(): void {
        console.log("Senior developer reviews the code");
    }
    designSystem(): void {
        console.log("Senior developer designs the system architecture");
    }
    writeTestScript(): void {
        console.log("Automation tester writes the test script");
    }
    executeScript(): void {
        console.log("Automation tester executes the script");
    }
    assignTask(): void {
        console.log("Project Lead assigns tasks to team members");
    }
    monitorProject(): void {
        console.log("Project Lead monitors the project progress");
    }
}

let emp1 = new ProjectLead(101,"MADHAN",60000);
emp1.displayDetails();
emp1.calculateSalary(12);
emp1.writeCode();
emp1.assignTask();
emp1.debugCode();
emp1.designSystem();
emp1.executeScript();
emp1.findBugs();
emp1.manualTesting();
