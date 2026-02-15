const user = {
    username: "hitesh",
    price: 999,

    welcomeMessage: function() {
        console.log(`${this.username} , welcome to website`);
        console.log(this);// ->current context: { username: 'hitesh', price: 999, welcomeMessage: [Function: welcomeMessage] }
    }

}

// user.welcomeMessage()
// user.username = "sam"
// user.welcomeMessage()

// console.log(this);->empty : {}

// function chai(){
//     let username = "hitesh"
//     console.log(this.username);// undefined
// }

// chai()

// const chai = function () {
//     let username = "hitesh"
//     console.log(this.username);
// }

// Arrow function: ()=>{}
const chai =  () => {
    let username = "hitesh"
    console.log(this);//->{}, we can use this here(arrow function), but it's undefined
}


// chai()

// const addTwo = (num1, num2) => {
//     return num1 + num2
// }

// const addTwo = (num1, num2) =>  num1 + num2 -> implicit return
// in curly retrun dhould be writtten, no curly braces no return keyword need

// const addTwo = (num1, num2) => ( num1 + num2 ) // In react we use it the most

const addTwo = (num1, num2) => ({username: "hitesh"})// we can write a function and do the work in a block


console.log(addTwo(3, 4))


// const myArray = [2, 5, 3, 7, 8]

// myArray.forEach(() => ())