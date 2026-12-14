function Role(role:string) {
    return function(target:Function) {
        console.log("Class:",target);
        console.log("Required Role",role);
        
        
    }
}

@Role("admin")
export class AdminDashboard {
    display() {
        console.log("Welcome to Admin dashboard");
        
    }

}
@Role("user")
export class UserDashboard {
    display() {
        console.log("Welcome to User dashboard");
    }

}