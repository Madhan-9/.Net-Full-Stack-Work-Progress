"use strict";
class College {
    name;
    location;
    constructor(name, location) {
        this.name = name;
        this.location = location;
    }
    getLocation() {
        return this.location;
    }
}
let c1 = new College("SRGEC", "Gudlavalleru");
console.log(c1.getLocation());
console.log(c1.name);
