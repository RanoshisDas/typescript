class Person {
    // protected name:string;
    constructor(protected name:string){
        this.name=name;
    }
    protected introduce():void{
        console.log("Hello I am a person")
    }
}

const p=new Person("Rano");
// p.introduce();



class Student extends Person{

    constructor(name:string,private age:number) {
        super(name);
    }

    introduce() {
    console.log("Hello I am "+this.name)
}
    private intro() {
        console.log("Hello I am a student")
    }
startIntroduce():void{
    this.intro();
}
}

const s=new Student("Rano",22);
// s.introduce(); //error
s.startIntroduce();
