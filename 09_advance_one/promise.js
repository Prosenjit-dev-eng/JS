// A Promise is a proxy,object for a value not necessarily known when the promise is created. It allows you to associate handlers with an asynchronous action's eventual success value or failure reason.
const promise1 = new Promise(function (resolve,reject) {
    // Do an async task
    // DataBase calls, cryptography, network
    setTimeout(() => {
        console.log('Async task is complete');
        resolve();
    }, 1000);// it means after 1 min it will complete
}); 
// Conjumption
promise1.then(()=>{
    console.log("Promise consumed");
    //  Why it not running or print then, use connection resolve(), see at 7 no line
});// ->connection to resolve
// inspite of this , we can directly write , without variable storing
new Promise(function(resolve,reject){
    console.log("Async task 2");
    resolve();
    // I use arraow function
}).then(()=>{
    console.log("Async 2 completed");
    
});

const promise3 = new Promise((resolve,reject) => {
    setTimeout(() => {
        resolve({username : "Pro", email: "a@.com"});
    }, 1000);
})
promise3.then((user)=>{
    console.log(user);
})


// Resolve,reject are functions

const promise4 = new Promise((resolve,reject) => {
    setTimeout(() => {
        let error = true;
        if(!error) resolve({username : "Pro", email: "a@.com"});
        else reject('ERROR: Something went wrong');
    }, 1000);
})

// we know that .then == value , .catch()=>error
promise4.then((user)=>{
    console.log(user);
    return user.username;
})// Whenever we have to fetch data we've to write chaining of then
.then((username)=>{
    console.log(username);
})
.catch((err)=>{
    console.log(err);
})
.finally(()=>{
    console.log("The promise is either resolved or rejected");
})

const promise5 = new Promise((resolve,reject) => {
    setTimeout(() => {
        let error = true;
        if(!error) resolve({username : "Javascript", password: "123"});
        else reject('ERROR: JS went wrong');
    }, 1000);
})

// Async wait syntax
async function consumepromise5() {
    try{
    const response = await promise5;
    console.log(response);
    }
    catch(error){
        console.log(error);
        
    }
}

consumepromise5();//  code: 'ERR_UNHANDLED_REJECTION', bcz async await directly don't do error handling
// So do try & catch

// So we can use then catch or async await

// *******************************************
// async function getAllUsers() {
//  try{
//  const response = await fetch('https://jsonplaceholder.typicode.com/users');
//  const data = await response.json()// It is important to await it
//  console.log(data);
//  }
//  catch(error){
//     console.log("E: ",error);
    
//  }
 
// }
//getAllUsers()

// The comment before it , doing it by .then & .catch
fetch('https://jsonplaceholder.typicode.com/users')
.then((response)=>{
    return response.json();
})
// response.json() is a method that:
// reads the response body
// parses it as JSON
// and returns a Promise that resolves to the actual JavaScript object
//Again chain
.then((data)=>{
    console.log(data);
    
})
.catch((err)=>{
    console.log(err);
    
})
// Here the output in terminal print the json file first, but we write here at last, why?
// Ans => see next file