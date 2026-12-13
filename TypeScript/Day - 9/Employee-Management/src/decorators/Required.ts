const requiredProperties = new WeakMap<object, string[]>();
export function Required(target: object, propertyKey: string): void {
    let properties = requiredProperties.get(target);
    if (!properties) {
        properties = [];
        requiredProperties.set(target, properties);
    }
    properties.push(propertyKey);
}

export function validateRequiredProperties(employee: object): boolean {
    const properties = requiredProperties.get(
        Object.getPrototypeOf(employee)
    ) || [];
    let isValid = true;
    for (const property of properties) {
        const value = (employee as Record<string, unknown>)[property];
        if (
            value === undefined ||
            value === null ||
            value === ""
        ) {
            console.log(`${property} is required.`);
            isValid = false;
        } else {
            console.log(`${property} validation successful.`);
        }
    }
    return isValid;
}
