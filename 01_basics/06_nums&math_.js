
const score = 400
// console.log(score);

const balance = new Number(100)// here we strictly define that score
// is a no by using new


// console.log(balance);

// console.log(balance.toString().length);
// console.log(balance.toFixed(1));//100.0 for precision

const otherNumber = 123.8966

// console.log(otherNumber.toPrecision(4));.//123.9
// Therefore toPrecison to significant no
// toFixed for decimal precision
// Both turn the no into string
const hundreds = 1000000
// console.log(hundreds.toLocaleString('en-IN'));//1,000,000

// +++++++++++++ Maths +++++++++++++++++++++++++++++

// Math is a library
// console.log(Math);
// console.log(Math.abs(-4));
// console.log(Math.round(4.6));
// console.log(Math.ceil(4.2));
// console.log(Math.floor(4.9));
// console.log(Math.min(4, 3, 6, 8));
// console.log(Math.max(4, 3, 6, 8));

console.log(Math.random());//0<random<1
console.log((Math.random()*10) + 1);// if we dont add +1, the randomness occurs
// 0.22222222 3.45555, these type of randomness
console.log(Math.floor(Math.random()*10) + 1);// to smallest random no, use floor

const min = 10
const max = 20
// we want values between 10 and 20
// 5* concept
console.log(Math.floor(Math.random() * (max - min + 1)) + min)
 