const user = {
    username: "hitesh",
    loginCount: 8,
    signedIn: true,

    getUserDetails: function(){
        //console.log("Got user details from database");
        // console.log(`Username: ${this.username}`);
        console.log(this);// it returns =>     
    // username: "hitesh",
    // loginCount: 8,
    // signedIn: true,
    }

}



//console.log(user.username)
//console.log(user.getUserDetails());
// console.log(this);-> here we get only {}, but in browser we get the windows also


// new keyword -> constructor function

function User(username, loginCount, isLoggedIn){
    this.username = username;// this.username -> variable
    this.loginCount = loginCount;
    this.isLoggedIn = isLoggedIn

    this.greeting = function(){
        console.log(`Welcome ${this.username}`);

    }

    return this//it doesnot matter
}

const userOne = new User("hitesh", 12, true)
const userTwo = new User("ChaiAurCode", 11, false)
// console.log(userOne);// It will not print userOne but print or overwrite userTwo
//So, this is not good, so we should use new keyword to avoid
console.log(userOne.constructor);// constructor gives new instances
// .constructor -> function: user
//console.log(userTwo);

// InstanceOf
function Car(make, model, year) {
  this.make = make;
  this.model = model;
  this.year = year;
}
const auto = new Car("Honda", "Accord", 1998);

console.log(auto instanceof Car);
// Expected output: true

console.log(auto instanceof Object);
// Expected output: true