let age:number = 21;
age=22;
console.log(age);
console.log(age);
console.log(typeof age);

var collegeName:string = "SRGEC";
collegeName="GEC";
console.log(collegeName);
console.log(collegeName);
console.log(typeof collegeName);

let obj:object={
    name:"madhan",salary:60000
}
obj = {
    name:"sankarasetty"
}
console.log(obj);

interface ProductTypes {
    name:string,
    price:number,
    brand:string,
    ratings:number,
    description:string

}

let productDetails:ProductTypes={
    name:"Madhan",
    price:10,
    brand:"Dell",
    ratings:4.5,
    description:""
}
console.log(productDetails);
console.log(typeof productDetails);


let Active:boolean = true;
console.log(Active);

let arr:Array<number> = [10,20,30,40,50];
console.log(arr)

let arr1:Array<any> = [10,"Welcome",null,true];
console.log(arr1);

let salary:any = 20;
salary = true;
console.log(salary);

let address:unknown;
address = "gudivada";
address=100;
console.log(address);

let a:null = null;
let b:undefined = undefined
console.log(a);
console.log(b);

let stdDetails: {
    stdName:string,
    fees:number,
    course:string,
    isActive: boolean
} = {
    stdName:"Madhan",
    fees:55000,
    course: "Angular",
    isActive: true

}


interface Whatsapp {
    sendMessage():void;
    voiceCall():string;
}

class WhatsappReleaseVersion implements Whatsapp {
    sendMessage():void{
        console.log("Sending text message")
    };
    voiceCall():string{
        return "Voice Call doing"
    };
}

let v1:Whatsapp = new WhatsappReleaseVersion();
v1.sendMessage();
console.log(v1.voiceCall())

type empDetails = {
    empName:string,
    role:string,
    skills:string[],
    address:{ 
        city:string,
        zipcode:number
    },
    salary:number

}


interface PersonalDetails {
    name:string,
    email:string
}
interface officeDetails{
    companyName:string,
    address:string
}

let employeeDetails:PersonalDetails&officeDetails = {
    name:"madhan",
    companyName:"HCLTech",
     email:"madhan@gmail.com",
    address:"gudlavalleru"
}
console.log("Employee Details:");
console.log(employeeDetails);