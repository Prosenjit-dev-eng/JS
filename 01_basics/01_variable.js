const accountId = 144553// const = constant
let accountEmail = "Pro@45.com"// let = variable
var accountPassword = "12345"
accountCity = "Jaipur"// It's alo should not be used
// accountId = 2
let accountState//undefined


console.log(accountId);
accountEmail = "hc@hc.com"
accountPassword = "212121"
accountCity = "Kolkata"

console.log(accountEmail)// It is used to print console
// It gives a tabular form 
console.table([accountId,accountEmail,accountPassword,accountCity,accountState])
/*
Prefer not to use var, bcz of issue in block scope and functional scope
*/