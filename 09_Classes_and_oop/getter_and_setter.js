class user{
    constructor(name, age){
        this.name = name;
        this.age = age;
    }
    set age(age){   
        if(age < 0){
            throw new Error("Age cannot be negative");
        }   
        this._age = age;
    }
    set name(name){
        this._name = name; //_name is a private variable which is not accessible outside the class  
    }
    get age(){
        return this._age;
    }
    
    get name(){
        return '${this._name}Name:D';
        //return this._name.toUpperCase();
    }

}
const ali = new user("Ali", 20);
console.log(ali.name);
