const drink={
    color:'brown',
    sugar:400,
    carbonated:true
}

const pepsi:[string,number,boolean]=['brown',400,true]
console.log(pepsi)

//type alias
// type Drink=[string,number,boolean]
type Drink=[color:string,sugger:number,carbo:boolean]

const coca:Drink=['brown',40,true]
const tea:Drink=['brown',20,false]
console.log(coca[0],tea)