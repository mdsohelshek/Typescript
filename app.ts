// function add(a:number,b:number):string{
//     return String(a+b);
// }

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


class User {
    constructor(public name:string,private password:string,public DOB:number){
    }   
    Print(){
        console.log("print")
        console.log(this.name)
        console.log(this.password)
        console.log(this.DOB)
    }
}
class ADMIN extends User{
    constructor(name:string,password:string,DOB:number){
        super(name,password,DOB)
    }

    PrintAdmin(){
        console.log("print2")
        console.log(this.name,this.password,this.DOB)
    }
}

let m1=new ADMIN("SOHEL","12345",1234)

m1.Print()

m1.PrintAdmin()