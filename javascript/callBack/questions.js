// Callbacks

// Instructions

// Complete the following programs using callbacks.

// 1. Greeting Callback
// Create a function welcomeUser() that accepts a callback and passes
// the name "Rahul" to it.
// Expected Output:
// Hello Rahul

function welcomeUser(callback){
    callback("Rahul")
}
function greet(name){
    console.log(`Hello ${name}`)
}
welcomeUser(greet)

// 2. Number Processor
// Create a function processNumber() that sends the value 25 to a
// callback function.
// Expected Output:
// Number received: 25

function processNumber(callback) {
    callback(25)
}

function displayNumber(num) {
    console.log(`Number received: ${num}`)
}

processNumber(displayNumber)

// 3. Order Confirmation
// Create a function placeOrder() that prints:
// Order Placed
// Then executes a callback that prints:
// Order Confirmed

function placeOrder(callback){
    console.log("order placed")
    callback();
}
function orderComfirmed(){
    console.log("order Comfirmed")

}
placeOrder(orderComfirmed)

// 4. Student Result
// Create a function checkResult() that passes "Pass" to a callback.
// Expected Output:
// Result: Pass

function checkResult(callback){
    callback("pass")
}
function showResult(result){
    console.log(`Result: ${result}`)
}
checkResult(showResult)

// 5. Movie Ticket Booking
// Create a function bookTicket() that prints:
// Booking Ticket...
// Then executes a callback that prints:
// Ticket Booked Successfully

function bookTicket(callback){
    console.log("Booking Ticket...")
    callback()
}
function bookStatus(){
    console.log("Ticket Booked Successfully")
}
bookTicket(bookStatus)

// 6. Favorite Color
// Create a function getColor() that passes "Blue" to a callback function.
// Expected Output:
// My favorite color is Blue

function getColor(callback){
    callback("Blue")
}
function favoriteColor(color){
    console.log(`My favorite Color is ${color}`)
}
getColor(favoriteColor)

// 7. Delayed Message
// Using setTimeout() and a callback, display:
// Loading...
// and after 2 seconds display:
// Welcome Back!

console.log("Loading....")
setTimeout( function Delayedmessage(){
    console.log("Welcome Back!")
}, 2000);