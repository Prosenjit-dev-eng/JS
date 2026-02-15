// const tinderUser = new Object()
const tinderUser = {}

tinderUser.id = "123abc"
tinderUser.name = "Sammy"
tinderUser.isLoggedIn = false

// console.log(tinderUser);

const regularUser = {
    email: "some@gmail.com",
    // It is object in object
    fullname: {
        userfullname: {
            firstname: "hitesh",
            lastname: "choudhary"
        }
    }
}

// console.log(regularUser.fullname.userfullname.firstname);

const obj1 = {1: "a", 2: "b"}
const obj2 = {3: "a", 4: "b"}
const obj4 = {5: "a", 6: "b"}

// const obj3 = { obj1, obj2 }-> Don't use
// const obj3 = Object.assign({}, obj1, obj2, obj4)
// This '{}' used here to assign more objects
const obj3 = {...obj1, ...obj2}// 5* best, like array, spread op
// console.log(obj3);


const users = [
    {
        id: 1,
        email: "h@gmail.com"
    },
    {
        id: 1,
        email: "h@gmail.com"
    },
    {
        id: 1,
        email: "h@gmail.com"
    },
]

users[1].email
console.log(tinderUser);

 console.log(Object.keys(tinderUser));// print all keys of an object, return an array

 console.log(Object.values(tinderUser));// print all keys of an object, return an array

 console.log(Object.entries(tinderUser));// return a 2-d array: [ [ 'id', '123abc' ], [ 'name', 'Sammy' ], [ 'isLoggedIn', false ] ]

 console.log(tinderUser.hasOwnProperty('isLoggedIn'));// has the object?


const course = {
    coursename: "js in hindi",
    price: "999",
    courseInstructor: "hitesh"
}

// Objects destructuring and jason api

// course.courseInstructor

const {courseInstructor: instructor} = course

// console.log(courseInstructor);
console.log(instructor);// here we transform courseInstructor to instructor, and we call instructor ,in spite of instructor


// This block is json, key->string and value -> string 
// {
//     "name": "hitesh",
//     "coursename": "js in hindi",
//     "price": "free"
// }

const navbar = ({company}) => {

}
navbar(company = "hitesh")

// Api in array
[
    {},
    {},
    {}
]

// For api documentation -> json formatter