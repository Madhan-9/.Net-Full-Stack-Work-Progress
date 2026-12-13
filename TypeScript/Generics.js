"use strict";
function addition(a, b, c) {
    return [a, b, c];
}
console.log(addition(18, "madhan", "madhan@gmail.com"));
console.log(addition(false, null, undefined));
function Arrays(arr) {
    return arr;
}
console.log(Arrays([10, 20, 30, 40, 50]));
console.log(Arrays([10, true, { name: "madhan" }, "typrscript"]));
class List {
    data;
    list;
    constructor(data) {
        this.list = [];
        this.data = data;
    }
    pushElement(data) {
        this.list?.push(data);
    }
    getElements() {
        return this.list;
    }
}
let l1 = new List(10);
l1.pushElement(20);
l1.pushElement(50);
l1.pushElement(70);
l1.pushElement(100);
console.log(l1.getElements);
let l2 = new List(10);
l2.pushElement(20);
l2.pushElement(50);
l2.pushElement(70);
l2.pushElement(100);
console.log(l2.getElements);
