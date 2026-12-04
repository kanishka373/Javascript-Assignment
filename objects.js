const user={
    email:'kanishka@gmail.com',
    password:"972878",
    username:"kanishka",
    role:'student',
    tellEmail:function(){
        console.log("Email is:" +this.email)
    },
    location:{
        city:"chandigarh",
        state:"chd",
        country:"India",
    },
    getLocation: function(){
        console.log("location:",this.location)
    }
}
console.log(this)//return empty object
const newlocation=user.getLocation()
console.log(newlocation)
console.log(Object.keys(user))

//spread and destructuring
const {email,password} = user
console.log(email,password) 

const newuser={
    [user.username]:"user2",
    ...user
}
console.log(newuser)
//runtime errors

function getuser(email="kanishka@gmail.com",password){
    return{email:email,password:password}
}
console.log(getuser())

const num = 10;
const num2 = 5;

try {
    if (num === 0) {
        throw new Error("Denominator can't be zero");
    }

    const result = num / num2;
    console.log(result);

} catch (err) {
    console.log(err);
}


function divide(num1=1,num2=1){
try {
    if (num === 0) {
        throw new Error("Denominator can't be zero");
    }

    const result = num / num2;
    console.log(result);

} catch (err) {
    console.log(err);
}
}
divide(10,5)