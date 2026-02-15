const myNumers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

// const newNums = myNumers.map( (num) => { return num + 10})

const newNums = myNumers
                .map((num) => num * 10 )
                .map( (num) => num + 1)// here map can be multiple time, it's called chaining
                // output: [
//                            11, 21, 31, 41,  51,
//                            61, 71, 81, 91, 101
                        
//                          ]
                 .filter( (num) => num >= 40)// -> 41,51,61,71,81,91,101

console.log(newNums);