function addition<M,N,O>(a:M,b:N,c:O):M|any {
    return [a,b,c];
}
console.log(addition<number,string,string>(18,"madhan","madhan@gmail.com"));
console.log(addition<boolean,null,undefined>(false,null,undefined));

function Arrays<T>(arr: T[]): T[] {
    return arr;
}
console.log(Arrays<number>([10,20,30,40,50]));
console.log(Arrays<any>([10,true,{name:"madhan"},"typrscript"]));

class List<T> {
    data?:T;
    list?:any[];
    constructor(data:T) {
        this.list = [];
        this.data = data;
    }
    public pushElement(data:T) {
        this.list?.push(data);
    }
    getElements(): any[]|undefined {
        return this.list;
    }
}

let l1:List<number> = new List<number>(10);
l1.pushElement(20);
l1.pushElement(50);
l1.pushElement(70);
l1.pushElement(100);
console.log(l1.getElements);

let l2:List<number> = new List<number>(10);
l2.pushElement(20);
l2.pushElement(50);
l2.pushElement(70);
l2.pushElement(100);
console.log(l2.getElements);

