const myObject = {
    js: 'javascript',
    cpp: 'C++',
    rb: "ruby",
    swift: "swift by apple"
}
// The for...in loop iterates over enumerable property keys (names) of an object.
/*
🔧 Use Cases
- Looping through object properties
- Useful for non-array objects like dictionaries or config

*/

// for in loop - especially to print one by one object's element
for (const key in myObject) {
    //console.log(`${key} shortcut is for ${myObject[key]}`);in for in loop indices are indices and value are value, not in for of loop
}

const programming = ["js", "rb", "py", "java", "cpp"]

for (const key in programming) {
    //console.log(programming[key]);
}

// const map = new Map()
// map.set('IN', "India")
// map.set('USA', "United States of America")
// map.set('Fr', "France")
// map.set('IN', "India")

// for (const key in map) {
//     console.log(key);
// }