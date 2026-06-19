// Callback Methods

// Instructions

// Solve the following problems using Array Iteration Callback
// Methods. You may use one or more callback methods wherever
// appropriate.

// 1. Online Shopping Cart
// An e-commerce website stores product prices in an array.
// const prices = [499, 999, 1499, 299, 799];
// Create a new array containing the prices after applying a 10% discount
// on every product.
// Expected Output:
// [449.1, 899.1, 1349.1, 269.1, 719.1]

const prices = [499, 999, 1499, 299, 799];
const discountPrices = prices.map(price => Number((price*0.9).toFixed(1)))
// Number and tofixed  debug by using AI to around 1349.1000000001 to 1349.1
console.log(discountPrices)

// 2. Student Pass List
// A coaching institute stores marks of students in an array.
// const marks = [35, 78, 90, 25, 60, 48, 82];
// Create a new array containing only the students who have scored 50 or
// above.
// Expected Output:
// [78, 90, 60, 82

const marks = [35, 78, 90, 25, 60, 48, 82]
const bestStudents = marks.filter(mark => mark>=50)
console.log(bestStudents)

// 3. Employee Salary Report
// A company stores employee salaries in an array.
// const salaries = [25000, 30000, 45000, 50000, 35000];
// Find the total amount the company spends on salaries every month.
// Expected Output:
// 185000
const salaries = [25000, 30000, 45000, 50000, 35000];
const totalSpend = salaries.reduce(
    (total, salary) => total + salary,
    0
)

console.log(totalSpend);

// 4. Product Search
// An online store maintains a list of product names.
// const products = [
//  "Laptop",
//  "Mobile",
//  "Headphones",
//  "Keyboard",
//  "Mouse"
// ];
// A customer searches for "Keyboard". Find and display the
// matching product.
// Expected Output:
// Keyboard

const products = [
 "Laptop",
 "Mobile",
 "Headphones",
 "Keyboard",
 "Mouse"
]

const customerWish = products.find(item => item === "Keyboard")
console.log(customerWish)

// 5. Movie Ratings Dashboard
// A movie website stores ratings in an array.
// const ratings = [4.2, 3.8, 4.9, 2.5,
// 4.5, 3.2];
// Arrange the ratings from highest to lowest.
// Expected Output:
// [4.9, 4.5, 4.2, 3.8, 3.2, 2.5]

const ratings = [4.2, 3.8, 4.9, 2.5, 4.5, 3.2]
const reArrange = ratings.sort((a,b) => b-a)
// here a,b = b-a 
// b=3.8 a =4.2
// b-a= 3.8-4.2=negative thats means a greater else b greater
console.log(reArrange)

// 6. User Profile Cards
// A website stores user names in an array.
// const users = ["Rahul", "Priya",
// "Kiran", "Sneha"];
// Create a new array where each name is converted into the following
// format:
// Expected Output:
// [
//  "Welcome Rahul",
//  "Welcome Priya",
//  "Welcome Kiran",
//  "Welcome Sneha"
// ]


const users = ["Rahul", "Priya","Kiran", "Sneha"]
const change = users.map(user => `Welcome ${user}\n`)
console.log(change)

// 7. Food Delivery App
// A food delivery application stores orders.
// const orders = [
//  { id: 1, status: "Delivered" },
//  { id: 2, status: "Pending" },
//  { id: 3, status: "Delivered" },
//  { id: 4, status: "Cancelled" },
//  { id: 5, status: "Pending" }
// ];
// Create a new array containing only the orders whose status is "Pending".
// Expected Output:
// [
//  { id: 2, status: "Pending" },
//  { id: 5, status: "Pending" }
// ]

const orders = [
  { id: 1, status: "Delivered" },
  { id: 2, status: "Pending" },
  { id: 3, status: "Delivered" },
  { id: 4, status: "Cancelled" },
  { id: 5, status: "Pending" }
];
const pendingOrders = orders.filter(order => order.status === "Pending");

console.log(pendingOrders);

// Bonus Challenge
// Company Employee Analytics
// const employees = [
//  { name: "Rahul", salary: 30000 },
//  { name: "Priya", salary: 45000 },
//  { name: "Kiran", salary: 25000 },
//  { name: "Sneha", salary: 50000 }
// ];
// Perform the following tasks:
// 1. Create a new array containing only employee names.
// 2. Find the employee earning ₹50,000.
// 3. Calculate the total salary of all employees.
// 4. Arrange employees in ascending order of salary.

const employees = [
 { name: "Rahul", salary: 30000 },
 { name: "Priya", salary: 45000 },
 { name: "Kiran", salary: 25000 },
 { name: "Sneha", salary: 50000 }
]
// 1. Create a new array containing only employee names.
const nameArr = employees.map(name => name.name)
console.log(nameArr)

// 2. Find the employee earning ₹50,000.
const retrive = employees.find(emp => emp.salary===50000)
console.log(retrive)

// 3. Calculate the total salary of all employees.
const cal = employees.reduce(
    (totalcal, employees) => totalcal + employees.salary,
    0
)
console.log(cal)

// 4. Arrange employees in ascending order of salary.
const sortedEmployees = [...employees].sort(
    (a, b) => a.salary - b.salary
);
console.log(sortedEmployees)