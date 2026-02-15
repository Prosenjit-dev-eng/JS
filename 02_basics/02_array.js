const marvel_heros = ["thor", "Ironman", "spiderman"]
const dc_heros = ["superman", "flash", "batman"]

// marvel_heros.push(dc_heros)// array in array

// console.log(marvel_heros);
// console.log(marvel_heros[3][1]);// flash

// const allHeros = marvel_heros.concat(dc_heros)
// console.log(allHeros);


// it's the best process to concatenate two arrays
const all_new_heros = [...marvel_heros, ...dc_heros]

// console.log(all_new_heros);

const another_array = [1, 2, 3, [4, 5, 6], 7, [6, 7, [4, 5]]]

const real_another_array = another_array.flat(Infinity)// Flattened the array, with how much times , 
// here infinity means the whole 
const real_another_array2 = another_array.flat(1)
console.log(real_another_array);

console.log(real_another_array2)

console.log(Array.isArray("Hitesh"))
console.log(Array.from("Hitesh"))
console.log(Array.from({name: "hitesh"})) // interesting,bcz it gives empty array => []
// It can't convert

let score1 = 100
let score2 = 200
let score3 = 300

console.log(Array.of(score1, score2, score3));// [ 100, 200, 300 ]