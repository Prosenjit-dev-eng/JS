function SetUsername(username){
    //complex DB calls
    this.username = username
    console.log("called");
}

function createUser(username, email, password){
    SetUsername.call(this, username)
   /*

.call() allows you to call a function with an explicitly set this value.

Normally, if you just did SetUsername(username), this would refer to the global object (or be undefined in strict mode).

But SetUsername.call(this, username) forces the this inside SetUsername to refer to the current object being constructed by createUser.

   */
    this.email = email
    this.password = password
}

const chai = new createUser("chai", "chai@fb.com", "123")
console.log(chai);