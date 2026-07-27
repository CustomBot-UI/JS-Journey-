function User (email,password) {    
    this._email = email;
    this._password = password;

    object.defineProperty(this,'email',{
        get:function(){
            return this._email.toUpperCase();
        },
        set:function(value){
            this._email = value
        }
    })
 object.defineProperty(this,'password',{
        get:function(){
            return this._password;
        },
        set:function(value){
            this._password = value
        }
    })
}

const chai = new User("chai@chai.com","chai")

console.log(chai.email); //will return the email in uppercase because of the getter method defined in the object.defineProperty