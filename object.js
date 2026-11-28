let student={
    name:"kanishka",
    age:20,
    cgpa:8.7,
    city:"palampur",
    ispass:true,
    introduce(){
        return `my name is ${this.name} and my age is${this.age} and my cgpa is ${this.cgpa}`;

    }
}
console.log(student.name);
console.log(student.age);
console.log(student["age"]);
student["name"]="karan";
console.log(student.introduce());
//method2
const obj=new Object();
console.log(obj);
console.log(student.name);

const num1=10;
const num2="10";
console.log(num1==num2);
console.log(num1===num2);

function getUser(){
    let user={
        name:"kanishka",
        email:"kanishka@gmail.com",
        phone:"123456789",

    };
    return user;
}

let res=getUser();
console.log(res);

const greet=()=>{
    console.log("hello");

}
greet();
greet();
const square=(num)=>num*num;
console.log(square(3));
var a=10;
var b=20;
function add(){
    console.log("hello");
}
add();

console.log(x);
var x=20;

console.log(k);
console.log(g);
 var k=90;
 var g=80;
 function test(){
    console.log("hello");
 }


 console.log(t);
 let t=78;
 function cik(){
    console.log("fine");
 }