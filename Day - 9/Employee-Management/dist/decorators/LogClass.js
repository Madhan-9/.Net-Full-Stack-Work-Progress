"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LogClass = LogClass;
function LogClass(target) {
    console.log("Class Decorator Executed");
    console.log("Class Name:", target.name);
    return target;
}
//# sourceMappingURL=LogClass.js.map