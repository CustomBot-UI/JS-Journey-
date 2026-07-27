const User =  {   
    _email  : 'h@hc.com',
    _password : "ali123",

    get email() {
        return this._email.toUpperCase();
    },
    set email(value) {
        this._email = value;
    },

    get password() {
        return this._password;
    },
    set password(value) {
        this._password = value;
    }   

}


const tea = Object.create(User); 
console.log(tea.email); //will return the email in uppercase because of the getter method defined in the object.defineProperty