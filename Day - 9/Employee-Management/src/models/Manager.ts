import Employee, { EmployeeDetails } from "./Employee.js";
export class Manager extends Employee {
    teamSize: number;
    constructor(details: EmployeeDetails, teamSize: number) {
        super(details);
        this.teamSize = teamSize;
    }
    displayManagerDetails(): void {
        console.log("Manager Name:", this.name);
        console.log("Team Size:", this.teamSize);
        console.log("Department:", this.department);
    }
}
