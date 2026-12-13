"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
const LogClass_js_1 = require("../decorators/LogClass.js");
const Required_js_1 = require("../decorators/Required.js");
let Employee = class Employee {
    constructor(details) {
        this.employeeId = details.employeeId;
        this.name = details.name;
        this.email = details.email;
        this.salary = details.salary;
        this.department = details.department;
        this.employmentType = details.employmentType;
        this.phone = details.phone;
        this.isActive = true;
    }
    displayDetails() {
        console.log("Employee ID:", this.employeeId);
        console.log("Employee Name:", this.name);
        console.log("Email:", this.email);
        console.log("Salary:", this.salary);
        console.log("Department:", this.department);
        console.log("Employment Type:", this.employmentType);
        console.log("Phone:", this.phone ?? "Not provided");
        console.log("Active:", this.isActive);
    }
};
__decorate([
    Required_js_1.Required
], Employee.prototype, "employeeId", void 0);
__decorate([
    Required_js_1.Required
], Employee.prototype, "name", void 0);
__decorate([
    Required_js_1.Required
], Employee.prototype, "email", void 0);
Employee = __decorate([
    LogClass_js_1.LogClass
], Employee);
exports.default = Employee;
//# sourceMappingURL=Employee.js.map