class User {
    constructor(email, password){
        this.email = email;
        this.password = password
    }
    // get and set both should be written
    // here constructor and geter and setter both are trying to set password. that's the problem
    // Error: MAximum callstack exceeded
    // So, new property should be written, like _password,_email
    get email(){
        return this._email.toUpperCase()
    }
    set email(value){
        this._email = value
    }

    get password(){
        return `${this._password}hitesh`
    }

    set password(value){
        this._password = value
    }
}

const hitesh = new User("h@hitesh.ai", "abc")
console.log(hitesh.email);