// Q25. Write a code for each that shows shallow copy and deep copy

// shallow copy
let obj1 = {
    name: "udaykiran",
    address :{
        city : "peddapuram"
    }
    
}

let obj2 = {...obj1};
obj2.address.city = "kakinada"
console.log(obj1.address.city)
console.log(obj2.address.city)

// deep copy

let obj3 = {
    name: "udaykiran",
    address :{
        city : "peddapuram"
    }
    
}

let obj4 = JSON.parse(JSON.stringify(obj1))
obj2.address.city = "kakinada"
console.log(obj3.address.city)
console.log(obj4.address.city)


