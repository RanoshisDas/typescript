//type annotations 
const today:Date = new Date();
console.log(today.getDate())

let value= null;
value = "Hello";

let a:number=5
// a="ff" // not allowed sting
a=10
console.log(a)

let b: string="Hello"
// b=23 //not allow number

//array
let color: string[]=["red","green","blue"]
let myNumbers: number[]=[1,2,3,4,5]
let truth: boolean[]=[true,false,true]

//class
class Car{

}
let car:Car= new Car();

//object 
let point:{x:number; y:string}={
  x:100,
  y:"hello"
}

//function
const logNumber:(i:number)=> void =(i:number)=>{
  console.log(i);
};


//type inference
let n=4; //take it as a number

let m; //take it as any
m=5;//declaration & initialization in deifferent lines

//any 
const json='{"x":10,"y":20}';
const co=JSON.parse(json);
console.log(co)
co.kkkn //no error 

const codi:{x:number,y:number}=JSON.parse(json);
console.log(codi)

let words=['red','green']
let isGreen: boolean;
//let isGreen=false;
for(let i=0;i<words.length;i++){
  if(words[i]=== 'green'){
    isGreen=true;
  }
}

let numbers=[-10,-3,2];
let greaterThenZero:boolean|number =false;
for(let i=0;i<numbers.length;i++){
  if(numbers[i]>0){
    greaterThenZero=numbers[i];
  }
}

