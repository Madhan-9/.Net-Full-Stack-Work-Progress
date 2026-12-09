class MainClass {
      AtmPin:any=null;
    constructor(AtmPin:any) {
        this.AtmPin=AtmPin;
    }
    public static test(name:string , age:number):void {
        console.log(name);
        console.log(age);

    }
}
let a1=new MainClass(12345);
console.log(a1.AtmPin);
MainClass.test("madhan",21);

