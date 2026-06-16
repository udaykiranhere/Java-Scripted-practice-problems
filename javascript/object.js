const student = {
    name : "udaykiran",
    age  : 19,
    course : "Java Script"

}
console.log(student)


let student2 = {
 name:"Rahul"
}
console.log(student2.name)


let person = {
 name:"John"
}
person.city="vizag"
console.log(person.city)

let user = {
 name:"Rahul",
 email:"abc@gmail.com"
}
console.log("email" in user)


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

let greet = {
    user:function(){
        console.log("Hello User")
    }
}
greet.user()

