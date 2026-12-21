import { expect,type Locator, type Page } from "@playwright/test";
let message1: String  = "Hello";
//message1=2;
message1="bye"
console.log(message1);
let age1: number=20;
console.log(age1);
let isActive : boolean = false;

let numbers: number[]= [1,2,3]
let data: any= "this is could anything"
data=42;

function add(a:number,b:number): number
{

    return a+b;

}
console.log(add(2,3));

//let user:{name:string,age:number} ={name: "Bob", age:34};
//user.location= "Kanmandale";
let user:{name:string,age:number,location:string} ={name: "Bob", age:34, location:"Kanmandale"};

class LoginPage
{
  page:Page;
  signInbutton:Locator;
  userName:Locator;
  password:Locator;

    constructor(page:Page)
    {
      this.page= page;
      this.signInbutton= page.locator('#login');
      this.userName= page.locator('#userEmail');
      this.password= page.locator('#userPassword');

    }
}