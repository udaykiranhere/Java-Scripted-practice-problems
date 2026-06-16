
// Q33. Write a program to extract and display "APPLE" from
// productCode = "MOBILE-APPLE-IPHONE15" without using slicing operations

let productCode = "MOBILE-APPLE-IPHONE15";
let result = productCode.split("-")
console.log(result)
const result2 = result[1]
console.log(result2)

// Q34. Food Delivery App Order Summary
// A food delivery app needs to display an order summary to the customer.
// Given:
// let customerName = "Rahul";
// let restaurant = "Pizza Hut";
// let amount = 599;
// Write a program using template literals to display:
// Hello Rahul, your order from Pizza Hut has been placed successfully. Total Amount: ₹599

let customerName = "Rahul";
let restaurant = "Pizza Hut"
let amount = 599

console.log(`Hello ${customerName}, your order from ${restaurant} has been placed successfully. Total Amount: ₹${amount}`);

// Q35. Email Username Extractor
// In many websites, the username is extracted from the email address.
// Given:
// let email = "john.doe@gmail.com";
// Write a program to extract and display only:
// john.doe

let email =  "john.doe@gmail.com";
let username = email.split("@")
const finalusername = username[0]
console.log(finalusername)