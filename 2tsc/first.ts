let x = 200;
// x="rohit"; Type inference- ability of typescript compiler, automatically determine the type of variable based on the value assigned 
let abc:number = 398987;
// to use unknown is better than using any 

let money; // takes let money:any;

let val2:unknown;

val2 = "Rohit";
val2 = 10;

if(typeof val2 === "string")
    console.log(val2.toUpperCase);
if(typeof val2 === "number")
    console.log(val2.toFixed(2));


// Non primitive datatype 
let arr:number[] = [1,5,66,4];
let arr2 = [66,454];

// let arr3:(string|number)[] = ['Rohit', 23,false , 'hgc', true, {abc}, [1,2]];
// arr3.push('Kashi');
// console.log(arr3.push(arr2));
// console.log(arr3);

let tuple: [string, number, number] = ["Rohit", 10, 11]; // Hai array hi lekin har ek ke liye specially mention karna padega
//hr ek ke liye specify karna padega ki which data type the element is.
// tuple is an array of fixed number of elements of specific number of elements 



// 26 11
// COncepts learned - compiled language, interpreted language, just in time
// Platform independent, platform dependent language


// typescript ->Transpiler(compiler) -> javascript


// Objects in Typescript

let obj1:{name:string,age:number,gender:string} = {
    name:"SKA",
    age:20,
    gender:"male"
}// inline





let obj2:{name:string,age:number,gender:string} ;

obj2= {
    name:"SKA",
    age:20,
    gender:"male"
}



type customer={name:string,age:number,gender:string};

// let obj3:customer ={
//     nam
// }



 
interface admin  { //use interface when required and not use type
    names:string,
    age:number, 
    position:string
};
//use interface when required and not use type. interface can be updated

// let obj4:admin ={...}