// spread operator
let arr1 = [1,2]
let arr2 = [3,4]
let merged = [...arr1, ...arr2]
console.log(merged)

// rest operator
let  [first, ...others] = [10,20,30,40]
first = 10
others = [20, 30, 40]
console.log(first)
console.log(others)
