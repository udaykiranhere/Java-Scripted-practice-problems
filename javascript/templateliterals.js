let productCode = "MOBILE-APPLE-IPHONE15";
let result = productCode.split("-")
console.log(result)
const result2 = result[1]
console.log(result2)

let customerName = "Rahul";
let restaurant = "Pizza Hut"
let amount = 599

console.log(`Hello ${customerName}, your order from ${restaurant} has been placed successfully. Total Amount: ₹${amount}`);

let email =  "john.doe@gmail.com";
let username = email.split("@")
const finalusername = username[0]
console.log(finalusername)