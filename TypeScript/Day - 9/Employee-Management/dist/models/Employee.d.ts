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
export default class Employee {
    employeeId: number;
    name: string;
    email: string;
    salary: number;
    department: string;
    employmentType: EmploymentType;
    phone: string | undefined;
    isActive: boolean;
    constructor(details: EmployeeDetails);
    displayDetails(): void;
}
//# sourceMappingURL=Employee.d.ts.map