class User {
    constructor(username){
        this.username = username
    }

    logMe(){
        console.log(`USERNAME is ${this.username}`);
    }
}
/*
1. class Teacher extends User
This means Teacher is a child class (or subclass) of another class called User.

extends allows Teacher to inherit all the properties and methods from the User class.

So, Teacher automatically gets whatever User has — plus whatever extra you define in Teacher.
*/

/*
3. super(username)
Since Teacher extends User, the parent class (User) also has its own constructor.

super() calls the parent’s constructor.

Here, you’re passing username to the User class so that it can handle whatever it needs for that property.
*/
class Teacher extends User{
    constructor(username, email, password){
        super(username)
        this.email = email
        this.password = password
    }

    addCourse(){
        console.log(`A new course was added by ${this.username}`);
    }
}

const chai = new Teacher("chai", "chai@teacher.com", "123")
console.log(chai.addCourse);

chai.logMe()
const masalaChai = new User("masalaChai")// It doesnot acces of Teacher
console.log(chai === Teacher);// false

masalaChai.logMe()

console.log(chai instanceof User);// true