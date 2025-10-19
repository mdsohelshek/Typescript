// function add(a:number,b:number):string{
//     return String(a+b);
// }
var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
// console.log(add(10,2));
// interface user{
//     name:string,
//     email:string,
//     password:string
// }
// function add(obj:user){
//     const{name:sohel,email,password}=obj
//     console.log(sohel)
//     console.log(email)
//     console.log(password)
// }
// add({name:"sohel",email:"sohelshek",password:"passwo"})
//extending interfaces
// class User{
//     constructor(public name:string,public Password:string,public DOB:number){
//     }
// }
// let m1=new User("sohel","12345",12345)
// m1.Password=""
// console.log(m1)
var User = /** @class */ (function () {
    function User(name, password, DOB) {
        this.name = name;
        this.password = password;
        this.DOB = DOB;
    }
    User.prototype.Print = function () {
        console.log("print");
        console.log(this.name);
        console.log(this.password);
        console.log(this.DOB);
    };
    return User;
}());
var ADMIN = /** @class */ (function (_super) {
    __extends(ADMIN, _super);
    function ADMIN(name, password, DOB) {
        return _super.call(this, name, password, DOB) || this;
    }
    ADMIN.prototype.PrintAdmin = function () {
        console.log("print2");
        console.log(this.name, this.password, this.DOB);
    };
    return ADMIN;
}(User));
var m1 = new ADMIN("SOHEL", "12345", 1234);
m1.Print();
m1.PrintAdmin();
