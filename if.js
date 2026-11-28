let user_age=16
if(user_age>=18){
    console.log("you are eligible to vote");
}else{
    console.log("you are not eligible to vote");
}
let marks=70;
if(marks>=70 && marks<=100){
    console.log("you are eligible for scholarship");
}
else if(marks>=50 && marks<=69){
    console.log("you are eligible for scholarship but not full scholarship");
}
else if(marks>=0 && marks<=49){
    console.log("you are not eligible for scholarship");
}else{
    console.log("invalid marks");
}
//switch case.....
let day="sunday";
switch(day){
    case "monday":
        console.log("today is monday");
        break;
    case "tuesday":
        console.log("today is tuesday");
        break;
    case "wednesday":
        console.log("today is wednesday");
        break;
    case "thursday":
        console.log("today is thursday");
        break;
    case "friday":
        console.log("today is friday");
        break;
    case "saturday":
        console.log("today is saturday");
        break;
    case "sunday":
        console.log("today is sunday");
        break;
    default:
        console.log("invalid day");
}
