var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
function Role(role) {
    return function (target) {
        console.log("Class:", target);
        console.log("Required Role", role);
    };
}
let AdminDashboard = class AdminDashboard {
    display() {
        console.log("Welcome to Admin dashboard");
    }
};
AdminDashboard = __decorate([
    Role("admin")
], AdminDashboard);
export { AdminDashboard };
let UserDashboard = class UserDashboard {
    display() {
        console.log("Welcome to User dashboard");
    }
};
UserDashboard = __decorate([
    Role("user")
], UserDashboard);
export { UserDashboard };
//# sourceMappingURL=RoleBaseAccess.js.map