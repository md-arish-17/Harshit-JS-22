//this method

function personInfo(){
    console.log(`user name is ${this.firstName} and user age is ${this.age}`)
}

const user1 = {
    firstName:"arish",
    age:17,
    about: personInfo
}

const user2 = {
    firstName:"sana",
    age:27,
    about: personInfo
}

const user3 = {
    firstName:"anas",
    age:23,
    about: personInfo
}

user1.about()
user2.about()
user3.about()

//ese ek hi function ka bar bar use kr skte h