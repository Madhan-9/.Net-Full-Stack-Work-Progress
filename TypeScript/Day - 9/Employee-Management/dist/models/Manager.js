"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Manager = void 0;
const Employee_js_1 = __importDefault(require("./Employee.js"));
class Manager extends Employee_js_1.default {
    constructor(details, teamSize) {
        super(details);
        this.teamSize = teamSize;
    }
    displayManagerDetails() {
        console.log("Manager Name:", this.name);
        console.log("Team Size:", this.teamSize);
        console.log("Department:", this.department);
    }
}
exports.Manager = Manager;
//# sourceMappingURL=Manager.js.map