"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Department {
    constructor(departmentId, departmentName, location, status) {
        this.departmentId = departmentId;
        this.departmentName = departmentName;
        this.location = location;
        this.status = status;
    }
    displayDepartment() {
        console.log("Department ID:", this.departmentId);
        console.log("Department Name:", this.departmentName);
        console.log("Location:", this.location);
        console.log("Status:", this.status);
    }
}
exports.default = Department;
//# sourceMappingURL=Department.js.map