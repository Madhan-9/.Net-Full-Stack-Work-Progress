import Employee from "../models/Employee.js";
import { LogMethod } from "../decorators/LogMethod.js";
import { validateRequiredProperties } from "../decorators/Required.js";
export class EmployeeService {
    private employees: Employee[] = [];

    @LogMethod
    addEmployee(employee: Employee): void {
        const isValid = validateRequiredProperties(employee);

        if (!isValid) {
            console.log("Employee registration failed.");
            return;
        }
        const exists = this.employees.some(
            emp => emp.employeeId === employee.employeeId
        );
        if (exists) {
            console.log("Employee ID already exists.");
            return;
        }
        this.employees.push(employee);
        console.log("Employee added successfully.");
    }
    @LogMethod
    updateSalary(employeeId: number, newSalary: number): void {

        if (newSalary <= 0) {
            console.log("Salary must be greater than zero.");
            return;
        }
        const employee = this.employees.find(
            emp => emp.employeeId === employeeId
        );
        if (employee) {
            employee.salary = newSalary;
            console.log("Employee salary updated successfully.");
        } else {
            console.log("Employee not found.");
        }
    }
    @LogMethod
    displayEmployees(): void {

        if (this.employees.length === 0) {
            console.log("No employees available.");
            return;
        }

        this.employees.forEach(employee => {
            employee.displayDetails();
        });
    }
    getEmployeeCount(): number {
        return this.employees.length;
    }
}
