//var c = 300
let a = 300
if (true) {
    let a = 10
    const b = 20
    // console.log("INNER: ", a);
    
}

// When curly braces with if-else or for loop , then it's called scope
// But in object it's a type of writing

// console.log(a);
// console.log(b);
// console.log(c);-> var c if it in the if scope or outside it will print

// here the global scope is different from the internet's console

// Scope level and mini hostings
function one(){
    const username = "hitesh"

    function two(){
        const website = "youtube"
        console.log(username);// can I access the username? -> yes
    }
    // console.log(website);

     two()// here we can't access

}

// one()

if (true) {
    const username = "hitesh"
    if (username === "hitesh") {
        const website = " youtube"
        // console.log(username + website);
    }
    // console.log(website);// It's cant be done bcz it's not in the  scope of 2nd if
}

// console.log(username);// It's cant be done bcz it's not in the  scope of 1st if(outside)


// ++++++++++++++++++ interesting ++++++++++++++++++


console.log(addone(5))

function addone(num){
    return num + 1
}


addTwo(5)
const addTwo = function(num){
    return num + 2
}