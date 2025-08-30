//methods 
//function inside object(object ke andar function declare krte h)
//this method

const user1 = {
    firstName:"arish",
    age:17,
    about: function(){
        console.log(this) //this pura object h
        console.log(`user name is ${this.firstName} and user age is ${this.age}`)
    }
}
//template string me bhi this lgana pdega vrna call nhi hoga
user1.about()

//this ka mtlab h pura ka pura object