interface Student{
    name:string;
    age:number;
    course:string;
}

const Rano={
    name:"Ranoshis",
    age:22,
    course:"CS",
    backlog:false
}

const printStudent=(student:Student):void=>{
    console.log(`Name: ${student.name} 
Age: ${student.age}
Course: ${student.course}`)
}

printStudent(Rano)