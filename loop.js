
//ternary
let age=25;
let result=age>=18?"adult":"not adult";
console.log(result);

let score=100;
let grade;
if(score>=90 && score<=100)
{
    grade="A";
}
else if(score>=70&& score<=85)
{
    grade="B";
}
else if(score>=60&& score<=65)
{
    grade="C";
}
else if(score>=50&&score<=59)
{
    grade="D";
}
else if(score>=0 && score<=49)
{
    grade="F";
}
console.log("acc to your score your grade is:",grade);

for(let i=1;i<=5;i++){
    console.log(i);
}
let i = 1;

while (i <= 10) {
    console.log(i);
    i++;
}
let j = 1;

do {
    j++;
} while (j <= 5);
let an=0;
while(an<10){
    an++;
    if(an==5){
        continue;
    }
    console.log(an);
}
 let cn=0;
 while(cn<=7){
    cn++;
    if(cn==3){
    break;
 }
 console.log(cn);
}
let k=1;
while(k<=16){
    console.log(k);
    k++;
}
//do while
let a=1;
do{
    console.log("a=",a);
    a++;
}while(a<=5);
