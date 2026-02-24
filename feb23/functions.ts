export {};
const add=(a:number,b:number)=>{
  return a+b;
}

const sub=(a:number,b:number):number=>{
  return a-b;
}

function div(a:number,b:number):number{
  return a/b;
}

const multi= function (a:number,b:number):number{
  return a*b;
}

const logger=(message:string): void=>{
  console.log(message);
}

const throwError=(message:string): never=>{
  throw new Error(message);
}

const forcast={
  date:new Date(),
  weather:"Cloudy"
}

// const logWeather=(forcast:{date:Date;weather:string}):void=>{
//   console.log(forcast.weather)
// }
//destructureing 
const logWeather=({date,weather}:{date:Date;weather:string}):void=>{
  console.log(weather)
  console.log(date)
}

logWeather(forcast);