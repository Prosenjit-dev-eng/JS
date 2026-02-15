// In primitive types -> Stack memory used
// In non-primitive types -> Heap memory used

let it = "Haa"
let anotherIt = it// Here bcz of stack, it makes a copy
anotherIt = "Hmm"

console.log(it);// Haa
console.log(anotherIt);// Hmm

// Object,It is in a heap,bcz non - primitive
let userOne={
    email: "1@gmail.com",
    upi: "user@ybl"
}
let userTwo = userOne;
userTwo.email = "1@"
// Here it makes a reference & change it to both 1@
console.log(userOne.email);// 1@
console.log(userOne.email);// 1@

