"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Required = Required;
exports.validateRequiredProperties = validateRequiredProperties;
const requiredProperties = new WeakMap();
function Required(target, propertyKey) {
    let properties = requiredProperties.get(target);
    if (!properties) {
        properties = [];
        requiredProperties.set(target, properties);
    }
    properties.push(propertyKey);
}
function validateRequiredProperties(employee) {
    const properties = requiredProperties.get(Object.getPrototypeOf(employee)) || [];
    let isValid = true;
    for (const property of properties) {
        const value = employee[property];
        if (value === undefined ||
            value === null ||
            value === "") {
            console.log(`${property} is required.`);
            isValid = false;
        }
        else {
            console.log(`${property} validation successful.`);
        }
    }
    return isValid;
}
//# sourceMappingURL=Required.js.map