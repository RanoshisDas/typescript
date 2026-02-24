const a:number[] = [1, 2, 3]
const cars:string[][]=[] //string[][]
const carMaker=["BMW","Audi","Volvo"]


carMaker.map((car:string):string=>{
return car.toUpperCase();
})

//multiple types in array
const impotentDates: (Date | string)[] = ["2020-01-01"]
impotentDates.push(new Date())
impotentDates.push("2022-01-01")
