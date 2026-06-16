// Q19. Create an object for a student with properties:
// name
// age
// course

const student = {
    name : "udaykiran",
    age  : 19,
    course : "Java Script"

}
console.log(student)


// Q20. How do you access the value of the property name?
// let student = {
//  name:"Rahul"
// }

let student2 = {
 name:"Rahul"
}
console.log(student2.name)


// Q21. Add a new property called city to the object.
// let person = {
//  name:"John"
// }

let person = {
 name:"John"
}
person.city="vizag"
console.log(person.city)

// Q22. Check whether the object contains the property "email".
// let user = {
//  name:"Rahul",
//  email:"abc@gmail.com"
// }

let user = {
 name:"Rahul",
 email:"abc@gmail.com"
}
console.log("email" in user)

// Q23. Write code to get all keys and all values from:
// let product = {
//  name:"Mobile",
//  price:20000
// }

let product = {
 name:"Mobile",
 price:20000
}
console.log(Object.keys(product))
console.log(Object.values(product))

// const greet = {
//     say : "hello user"
// }
// console.log(Object.values(greet))

// Q24. Create an object with a method called greet() that prints - "Hello User"

let greet = {
    user:function(){
        console.log("Hello User")
    }
}
greet.user()

