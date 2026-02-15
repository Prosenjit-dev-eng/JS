// Immediately Invoked Function Expressions (IIFE)
// used to by pass global scope pollution

(function chai(){
    // named IIFE
    console.log(`DB CONNECTED`);
})();// To put two iife in a file we can write ';'


// By Arrow function
( (name) => {// here name is a parameter
    console.log(`DB CONNECTED TWO ${name}`);// Here semicolon should be put
} )('hitesh')