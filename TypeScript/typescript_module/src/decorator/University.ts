//University -> college
function university(target:Function) {
    console.log("University decorator created");
    console.log("Class Name",target);
}
@university
export class College {
    name:string;
    constructor(name:string) {
        this.name = name;
        console.log("college Object created");
    }

}