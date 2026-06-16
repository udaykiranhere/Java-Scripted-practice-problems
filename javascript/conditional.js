// 02. Convert the following if-else statement into a ternary operator.

// normal if-else statments
 let age = 18
if (age>=18){
    console.log("Adult")
}
else{
    console.log("Minor")
}

// if-else statments using the ternary operation

// syntax : condition ? valueIFtrue : valueIFfalse

console.log(age>=18 ? "Adult" : "Minor")
// output : Adult

// 03. Write a ternary operator to check whether a number is even or odd.
let num=8
console.log(num%2===0 ? "Even" : "Odd")


// 06. Write a program to check whether a number is positive, negative, or zero.

let num_1 =600
if(num_1>0){
    console.log("Positive number")
}
else if(num_1<0){
    console.log("Negative number")
}
else{
    console.log("Zero")
}

// output: Positive number

// 07. Write a program to find the largest among two numbers.

let a = 25
let b = 100

if(a>b){
    console.log(a)
}
else{
    console.log(b)
}

// output : 100

