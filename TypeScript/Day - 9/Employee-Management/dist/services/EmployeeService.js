"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.EmployeeService = void 0;
const LogMethod_js_1 = require("../decorators/LogMethod.js");
const Required_js_1 = require("../decorators/Required.js");
class EmployeeService {
    constructor() {
        this.employees = [];
    }
    addEmployee(employee) {
        const isValid = (0, Required_js_1.validateRequiredProperties)(employee);
        if (!isValid) {
            console.log("Employee registration failed.");
            return;
        }
        const exists = this.employees.some(emp => emp.employeeId === employee.employeeId);
        if (exists) {
            console.log("Employee ID already exists.");
            return;
        }
        this.employees.push(employee);
        console.log("Employee added successfully.");
    }
    updateSalary(employeeId, newSalary) {
        if (newSalary <= 0) {
            console.log("Salary must be greater than zero.");
            return;
        }
        const employee = this.employees.find(emp => emp.employeeId === employeeId);
        if (employee) {
            employee.salary = newSalary;
            console.log("Employee salary updated successfully.");
        }
        else {
            console.log("Employee not found.");
        }
    }
    displayEmployees() {
        if (this.employees.length === 0) {
            console.log("No employees available.");
            return;
        }
        this.employees.forEach(employee => {
            employee.displayDetails();
        });
    }
    getEmployeeCount() {
        return this.employees.length;
    }
}
exports.EmployeeService = EmployeeService;
__decorate([
    LogMethod_js_1.LogMethod
], EmployeeService.prototype, "addEmployee", null);
__decorate([
    LogMethod_js_1.LogMethod
], EmployeeService.prototype, "updateSalary", null);
__decorate([
    LogMethod_js_1.LogMethod
], EmployeeService.prototype, "displayEmployees", null);
//# sourceMappingURL=EmployeeService.js.map