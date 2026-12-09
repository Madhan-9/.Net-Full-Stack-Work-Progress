class Amazon {
    order():void{
        console.log("User buys something");

    }
}

class Clothes extends Amazon {
    order():void {
        console.log("User buys clothes")
    }

}

class GroceryItems extends Amazon {
    order():void {
        console.log("User buys grocery Items")
    }
    
}

class Footwear extends Amazon {
    order():void {
        console.log("User buys Footwear")
    }
}

class User {
    static buy(a1:Amazon) {
        a1.order();
    }
}

let f1 = new Footwear();
User.buy(f1);
User.buy(new Clothes());
User.buy(new GroceryItems());
User.buy(new Footwear());