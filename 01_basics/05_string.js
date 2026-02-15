
const name = "hitesh"
const repoCount = 50

// console.log(name + repoCount + " Value");
// ${}->backtrix/interpolation/template interval, it's like %d, where we declare the variables
console.log(`Hello my name is ${name} and my repo count is ${repoCount}`);

const gameName = new String('hitesh-hc-com')

// console.log(gameName[0]);//h
// console.log(gameName.__proto__);//{}=> means it a object
 

// console.log(gameName.length);
// console.log(gameName.toUpperCase());-> it gives the uppercase, but dont change the original value,bcz stack

console.log(gameName.charAt(2));
console.log(gameName.indexOf('t'));

const newString = gameName.substring(0, 4)// last is not count in js => hite   
console.log(newString);

const anotherString = gameName.slice(-8, 4)//'-'-> in slice only negative work

// So print ->
console.log(anotherString);

const newStringOne = "   hitesh    "
console.log(newStringOne);
console.log(newStringOne.trim());// remove spaces

const url = "https://hitesh.com/hitesh%20choudhary"

console.log(url.replace('%20', '-'))

console.log(url.includes('sundar'))// In url sundar present or not?

console.log(gameName.split('-'));// It spilit the string '-' accordingly
