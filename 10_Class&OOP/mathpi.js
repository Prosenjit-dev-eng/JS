const descripter = Object.getOwnPropertyDescriptor(Math, "PI")// getOwnPropertyDescriptor-> hidden data
// We need pi of math module
console.log(descripter);//5*

// console.log(Math.PI);
// Math.PI = 5
// console.log(Math.PI);


// We need our own object, which has protected properties like Math.PI 
const chai = {
    name: 'ginger chai',
    price: 250,
    isAvailable: true,

    orderChai: function(){
        console.log("chai nhi bni");
    }
}

console.log(Object.getOwnPropertyDescriptor(chai, "name"));

Object.defineProperty(chai, 'name', {
    //writable: false,
    enumerable: true,
    
})

console.log(Object.getOwnPropertyDescriptor(chai, "name"));

for (let [key, value] of Object.entries(chai)) {// object itetrable somewhere, but not here,
    //  Object.entries(chai), we write inspite of chai
    if (typeof value !== 'function') {
        
        console.log(`${key} : ${value}`);
    }
}