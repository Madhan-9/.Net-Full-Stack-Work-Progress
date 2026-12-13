export declare abstract class User {
    userId: number;
    name: string;
    email: string;
    protected accountStatus: string;
    constructor(userId: number, name: string, email: string);
    abstract displayRole(): void;
    login(): void;
}
//# sourceMappingURL=User.d.ts.map