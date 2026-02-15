// singleton
// ex of previous Object.create

// object literals => declaration of obj, syn->{}

const mySym = Symbol("key1")


const JsUser = {// Here objects are key value pair
    name: "Hitesh",
    "full name": "Hitesh Choudhary",
    [mySym]: "mykey1",// it has to be in [] for symbol,
    // mysum : "mykey1" => It will return a string not symbol
    age: 18,
    location: "Jaipur",
    email: "hitesh@google.com",
    isLoggedIn: false,
    lastLoginDays: ["Monday", "Saturday"]
}
// We can use '.', [""] to access it
// console.log(JsUser.email)
// console.log(JsUser["email"])
// console.log(JsUser["full name"])// But here we should be use [""]
// console.log(JsUser[mySym])// not jsuser.sum

JsUser.email = "hitesh@chatgpt.com"
// Object.freeze(JsUser)
JsUser.email = "hitesh@microsoft.com"
// console.log(JsUser);

JsUser.greeting = function(){
    console.log("Hello JS user");
}
JsUser.greetingTwo = function(){
    console.log(`Hello JS user, ${this.name}`);// string interpolation, we get reference of name 
}
console.log(JsUser.greeting);// Function anonymus => reference of the function
console.log(JsUser.greeting());
console.log(JsUser.greetingTwo());