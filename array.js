const str="kanishka"
const str1=`kitty`
const str2='karan'
console.log("type ",typeof str);
console.log("type ",typeof str1);
console.log(str1.toLowerCase());
console.log(str1.includes("itty"));
const bool=true;
const bool1=false;
console.log("type ",typeof bool);
console.log("type ",typeof bool1);

let name;
console.log("type ",typeof name);

const car=null;
console.log("type ",typeof car); //object isliy aata h null me kyunki historical bug ki bjese

const bigIntNum=1224354657686986979070999n;
console.log("type ",typeof bigIntNum);

const sym=Symbol("kitty");
console.log(sym)
console.log(typeof sym);

const arrNum=[34,78,90,76,45,26,87]
console.log("type ",typeof arrNum);
console.log(arrNum);
console.log(arrNum.pop(78));
console.log(arrNum.unshift(10));
console.log(arrNum.unshift(100));
console.log(arrNum.pop());
console.log(arrNum.includes(80));
console.log(arrNum.includes(100));
console.log(arrNum.push(89));
console.log(arrNum.slice(2,4));
console.log(arrNum);
let array = [10, 20, 30];

array.forEach(num => {
    console.log(num);
});

let arr2=[90,87,56,23];
arr2.forEach(num=>{
    console.log(num);
});
const arr=[3,9,8,7,6,5,4];
console.log(arr.length)
arr.push(12);
console.log(arr);
console.log(arr.pop());
console.log(arr.unshift(89));
console.log(arr);
console.log(arr.shift(89));
console.log(arr);
arr.indexOf(7);
console.log(arr);
arr.includes(7);
console.log(arr);
console.log(arr.slice(2,5));
console.log(arr.includes(7));
console.log(typeof arr);
const arr1=[
    70,
    "eng",
    true,
]
console.log(arr1);
const obj={
    0:"kanishka",
    1:"math",
    2:8.7,
}
console.log(obj);
console.log(obj[0]);
console.log(arr1[0]);

const num1 = [10, 20,];
const num2 = [50, 60, 70, 80];
console.log(num1.concat(num2));
//spread operator(expand krta h)
const final = [...num1, ...num2];
console.log(final);
