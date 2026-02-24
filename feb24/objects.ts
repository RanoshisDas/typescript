const profile={
  name: "Ranoshis",
  age:22,
  cords:{
    lng:12,
    lat:0
  },
  setAge(age:number):void{
    this.age=age;
  }
}

const {age}:{age:number}=profile;
const {cords:{lat,lng}}:{cords:{lat:number,lng:number}}=profile;
