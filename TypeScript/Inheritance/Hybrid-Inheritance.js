"use strict";
class ProjectLead {
    id;
    name;
    salary;
    constructor(id, name, salary) {
        this.id = id;
        this.name = name;
        this.salary = salary;
    }
    displayDetails() {
        console.log("Employee ID: " + this.id);
        console.log("Employee Name: " + this.name);
        console.log("Employee Salary: " + this.salary);
    }
    calculateSalary(month) {
        return this.salary * month;
    }
    writeCode() {
        console.log("Developer writes the code");
    }
    debugCode() {
        console.log("Developer debugs the code");
    }
    manualTesting() {
        console.log("Manual testing");
    }
    findBugs() {
        console.log("Finding the errors and bugs");
    }
    reviewCode() {
        console.log("Senior developer reviews the code");
    }
    designSystem() {
        console.log("Senior developer designs the system architecture");
    }
    writeTestScript() {
        console.log("Automation tester writes the test script");
    }
    executeScript() {
        console.log("Automation tester executes the script");
    }
    assignTask() {
        console.log("Project Lead assigns tasks to team members");
    }
    monitorProject() {
        console.log("Project Lead monitors the project progress");
    }
}
let emp1 = new ProjectLead(101, "MADHAN", 60000);
emp1.displayDetails();
emp1.calculateSalary(12);
emp1.writeCode();
emp1.assignTask();
emp1.debugCode();
emp1.designSystem();
emp1.executeScript();
emp1.findBugs();
emp1.manualTesting();
