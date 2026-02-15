// array

const myArr = [0, 1, 2, 3, 4, 5]
// Elements can be diiferent [0, 1, 2, 3, 4, 5,true, false]
const myHeors = ["shaktiman", "naagraj"]



// JavaScript array-copy operations create shallow copies. 
// (All standard built-in copy operations with any JavaScript objects create shallow copies, rather than deep copies).


// Shallow copies: A shallow copy of an object is a copy whose properties share the same references
// Deep copies: A deep copy of an object is a copy whose properties do not share the same references
// (point to the same underlying values) as those of the source object from which the copy was made


const myArr2 = new Array(1, 2, 3, 4)// new aarray, no need of square bracets
// console.log(myArr[1]);

// Array methods

// myArr.push(6)
// myArr.push(7)
// myArr.pop()

// myArr.unshift(9)// Insert at start
// myArr.shift() // Remove the st element

// console.log(myArr.includes(9));// return false( boolean ) 
// console.log(myArr.indexOf(3));// return -1

//  const newArr = myArr.join() // Add all the elements of an array into a string

// console.log(myArr);// It's an array
// console.log( newArr);// It's an string


// slice, splice

console.log("A ", myArr);// A  [ 0, 1, 2, 3, 4, 5 ]

const myn1 = myArr.slice(1, 3)// returns a copy of a section of array

console.log(myn1);// [ 1, 2 ]
console.log("B ", myArr);// B [ 0, 1, 2, 3, 4, 5 ]

// Splice manipulate original array
const myn2 = myArr.splice(1, 3)
console.log("C ", myArr);// C  [ 0, 4, 5 ]
console.log(myn2);// [ 1, 2, 3 ]