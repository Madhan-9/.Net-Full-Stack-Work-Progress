
import { LogClass } from "../decorators/LogClass.js";
import { Required } from "../decorators/Required.js";

export type EmploymentType = "Permanent" | "Contract" | "Intern";

export interface EmployeeDetails {
    employeeId: number;
    name: string;
    email: string;
    salary: number;
    department: string;
    employmentType: EmploymentType;
    phone?: string;
}

@LogClass
export default class Employee {
    @Required
    employeeId!: number;

    @Required
    name!: string;

    @Required
    email!: string;

    salary: number;
    department: string;
    employmentType: EmploymentType;
    phone: string | undefined;
    isActive: boolean;

    constructor(details: EmployeeDetails) {
        this.employeeId = details.employeeId;
        this.name = details.name;
        this.email = details.email;
        this.salary = details.salary;
        this.department = details.department;
        this.employmentType = details.employmentType;
        this.phone = details.phone;
        this.isActive = true;
    }

    displayDetails(): void {
        console.log("Employee ID:", this.employeeId);
        console.log("Employee Name:", this.name);
        console.log("Email:", this.email);
        console.log("Salary:", this.salary);
        console.log("Department:", this.department);
        console.log("Employment Type:", this.employmentType);
        console.log("Phone:", this.phone ?? "Not provided");
        console.log("Active:", this.isActive);
    }
}
