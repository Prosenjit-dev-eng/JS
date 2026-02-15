// console.log(2 > 1);
// console.log(2 >= 1);
// console.log(2 < 1);
// console.log(2 == 1);
// console.log(2 != 1);


// console.log("2" > 1);//true bcz  JavaScript converts the string to a number.
// console.log("02" > 1);// Same

console.log(null > 0);//true -> null is converted to 0 for the relational comparison.
console.log(null == 0);// false
/*
== is the loose equality operator

It has its own special rules:

null is only loosely equal to undefined

It is not equal to any number, string, or boolean.

It check only the values except the null or undefined

*/
console.log(null >= 0);//true // null is converted to 0 for the relational comparison.
console.log(null == undefined)
console.log(0 == "0")


console.log(undefined == 0);// false
console.log(undefined > 0);// false
console.log(undefined < 0);// false

// === It compares both value and type.

console.log("2" === 2);// it's false because the value is same not the datatype