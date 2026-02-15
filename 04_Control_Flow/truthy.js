const userEmail = []// If here empty string false, but why here empty array , the condition becomes true

if (userEmail) {
    console.log("Got user email");
} else {
    console.log("Don't have user email");
}

// falsy values:

// false, 0, -0, BigInt 0n, "", null, undefined, NaN

//truthy values:
// "0", 'false', " ", [], {}, function(){}, stringfy something => becomes truth

// For array to check truth or false
// if (userEmail.length === 0) {
//     console.log("Array is empty");
// }


// For object to check truth or false
const emptyObj = {}
// To find it , convert it to array (Object.keys(emptyObj)) & check it's length
if (Object.keys(emptyObj).length === 0) {
    console.log("Object is empty");
}

// Nullish Coalescing Operator (??): null undefined
// Uses: for databases, use to fetch values
let val1;
// val1 = 5 ?? 10 -> 5
// val1 = null ?? 10 -> 10
// val1 = undefined ?? 15 -> 15
val1 = null ?? 10 ?? 20// -> 10



console.log(val1);

// Terniary Operator

// condition ? true : false

const iceTeaPrice = 100
iceTeaPrice <= 80 ? console.log("less than 80") : console.log("more than 80")