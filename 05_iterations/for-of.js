// Types of array specific loops

// for of

// ["", "", ""]// objects in a array
// [{}, {}, {}]
// The for...of loop iterates over iterable values, such as arrays, strings, maps, sets, etc.
/*
🔧 Use Cases
- Looping through arrays, strings, maps, sets
- Cleaner and safer for value-based iteration

*/
const arr = [1, 2, 3, 4, 5]

// for (const element of object) {
    // Here element & object is not like object's element
// }

for (const num of arr) {
    //console.log(num);// num here print the value, but it's the indices like c++
    // So in for of loop , it gives value in spite of values
}

const greetings = "Hello world!"
for (const greet of greetings) {
    //console.log(`Each char is ${greet}`)
}

// Maps, it's also a objects
// In map only unique values present
const map = new Map()
map.set('IN', "India")
map.set('USA', "United States of America")
map.set('Fr', "France")
map.set('IN', "India")


// console.log(map);

for (const [key, value] of map) {// It return [key,value] separertely
    // console.log(key, ':-', value);
}

const myObject = {
    game1: 'NFS',
    game2: 'Spiderman'
}

// for (const [key, value] of myObject) {
//     console.log(key, ':-', value);
    
// }