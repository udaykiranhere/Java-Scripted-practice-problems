// Arrow Functions

// Instructions

// Convert each of the following normal functions into Arrow Functions.

// 1. Find the Cube
// function cube(num) {
// return num * num * num;
// }

let cubeOfNumber = (num) =>num*num*num
console.log("Arrow Function: ",cubeOfNumber(2))

// 2. Check Eligibility
// function isEligible(age) {
// return age >= 18;
// }

const isEligible = (age) => age>=18 ? "Eligible" : "Not Eligible"
console.log("Arrow Function: ",isEligible(19) )

// 3. Generate Welcome Message
// function welcome(name) {
// return `Welcome ${name}`;
// }

let greet = name =>  `Welcome ${name}` 
// parenthese can be omitted for single parameter(optional)   
console.log(greet("uday"))

// 4. Find the Larger Number
// function getMax(a, b) {
// return a > b ? a : b;
// }

let  LargestNumber = (a,b) => a > b ? a : b
console.log(LargestNumber("LargestNumber: ",a=5, b=3))

// 5. Calculate Rectangle Area
// function area(length, width) {
// return length * width;
// }

let AreaOfRectangle = (l,w) => l*w
console.log("AreaOfRectangle :",AreaOfRectangle(2,3))

// 6. Print a Message
// function showMessage() {
// console.log("Learning JavaScript");
// }

let showMessage = (a) => "Learning JavaScript"
console.log(showMessage(a))

// 7. Create a Product Object
// function createProduct(name, price) {
// return {
// name: name,
// price: price
// };
// }

let product = (name, price) =>( {

    name,
    price
}

)
console.log(product("samsung s25", "66k"))




