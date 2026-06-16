// Q26. Extract name and age using destructuring.
// let student = {
//  name:"Rahul",
//  age:21
// }

let student = {
    name : "Rahul",
    age  : 21
}

let  {name, age} = student
console.log(name)
console.log(age)


// Q27. Extract the first two values from the array,
// colors = ["Red","Blue","Green"];


let colors = ["Red","Blue","Green"]

let[first, second] = colors;
console.log(first)
console.log(second)
