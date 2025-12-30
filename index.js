// Create an object student with keys: name, age, class. Print the age.
// const student = {
//     name:"Raj",
//     age:25,
//     class: "12th"
// }
// console.log(student.age);

// const student ={
//     name:"raj",
//     age:25,
//     class:"12th class"
// }
// console.log(student.age);

// Add a new property city to an existing object person.

// const person={
//     name : "raj",
//     age :25,

// }
// person.city="chikhli",
// console.log(person);

// Change the value of price inside an object product.

// const product={
//     brand:"harley-devidson x-440",
//     price:360000,
// }
// product.price=336000,
// console.log(product);

// Delete the key age from an object user.

// let user={
//     name:"Raj",
//     age:25,
// }
// delete user.age
// console.log(user);

// Use a for...in loop to print all keys of an object car.

// let car={
//     brand:"Rajratna",
//     model:"antarjaR",
//     color:"Redblack",
// }
// for(let key in car)
//     console.log(key);

// Use a for...in loop to print all values of an object mobile.

// const mobile={
//     brand:"oneplus",
//     price:40000,
//     color:"hz",
// }
// for(let key in mobile)
//     console.log(mobile[key]);

// Create an object marks with 5 subjects and calculate total marks using for...in.

// const subjects ={
//     Math : 50,
//     marathi : 20,
//     hindi : 25,
//     english : 30,
//     history : 40,
// }
// let total=0;
// for(let marks in subjects){
//     total+=subjects[marks]
// }
// console.log(total);

// Create an object address with nested keys: city, state, pincode. Print the state.
// const address={
//     city: "chikhli",
//     state: "maharashtra",
//     pincode: 443201,
// }
//  console.log(address.state);

// Create an object employee with name, salary, and department. Print the department.

// const employee={
//     name: "Rajratna",
//     salary: "5 lakh per month",
//     department: "Full-stack development"
// }
// console.log(employee.department);

// Create an object with 4 keys and count how many keys it has using a for...in loop.

// const prices = { apple: 50, mango: 80, banana: 30, orage:40,};
// let count=0;
// for(let key in prices)
//     count++
// console.log(count);

// Find the total price using a loop.

// const products = {
//     bike1: 50000,
//     bike2: 70000,
//     bike3: 45000,
//     bike4: 30000
// };
// let total=0;
// for(let price in products){
//     total+=products[price]
// }
// console.log(total);

// Create a nested object (person → address → city). Print the city.

// const person={
//     person:"rajratna",
//     address:{
//         city:"chikhli"
//     }
// }
// console.log(person.address.city);

// Convert an object into an array of keys without using Object.keys().

// const person={
//     name:"raj",
//     age:25,
//     city:"chikhli",
// }
// let keys=[]
// for(let key in person)
//     keys.push(key)
// console.log(keys);

// Convert an object into an array of values without using Object.values().

// const arr={
//     a:10,
//     b:20,
//     c:30,
//     d:40,
// }
// let values=[]
// for(let key in arr)
//     values.push(arr[key])
// console.log(values);

// Create an object using a loop where keys are numbers 1–5 and values are squares of the keys.
// let squares={}
// for(let a=1;a<=5;a++){
//     squares[a]=a*a
// }
//     console.log(squares);

// // Given an object of items and quantities, calculate the total quantity.

// // let items={
// //     apple:100,
// //     banana:30,
// //     orange:25,
// //     mango:50,
// // }
// // let total =0;
// // for(let key in items)
// //     total+=items[key]
// // console.log("total quantity=",total);

// // Given an object of marks, find the highest marks using for...in.

//  let marks={
//     apple:100,
//     banana:30,
//     orange:25,
//     mango:50,
// }
// let highest=0;
// for(let subjects in marks)
//     if(marks[subjects]>highest){
//         highest=marks[subjects]
//     }
//     console.log("highest marks=",highest);

// Given an object of marks, find the lowest marks using for...in.

// let marks = {
//     math: 90,
//     english: 75,
//     science: 88,
//     history: 55
// };
// let lowest=Infinity;
// for(let subjects in marks)
//     if(marks[subjects]<lowest)
//         lowest=marks[subjects]
//     console.log("lowest marks =",lowest);

// Check if the key "email" exists inside an object using for...in.

// let user = {
//     name: "Raj",
//     age: 25,
//     email: "raj@example.com"
// };
// let exists=false
// for(let key in user)
//     if(key==="email")
//         exists=true
//     console.log("exists email key=",exists);

// Create an object fruits and print keys whose values are more than 40.

// let fruits={
//      apple:100,
//     banana:30,
//     orange:25,
//     mango:50,
// }
// for(let key in fruits)
//     if(fruits[key]<40){
//         console.log(key);

//     }

// Create an array of 3 objects (students with name and marks). Print the marks of the second student.

// const student={
//     name : ["pankya","gauryarakesh","hanumanramesh"],
//     marks:[80,60,55],
// }
//     console.log(student.marks[1]);

// Create an array of product objects and print the total number of products.

// const products = [
//     { name: "Laptop", price: 50000 },
//     { name: "Mobile", price: 15000 },
//     { name: "Earbuds", price: 2000 },
//     { name: "Keyboard", price: 800 }
// ];
// console.log(products.length);

// From an array of objects, find the object with the highest price.

//  const products = [
//     { name: "Laptop", price: 50000 },
//     { name: "Mobile", price: 15000 },
//     { name: "Earbuds", price: 2000 },
//     { name: "Keyboard", price: 800 }
// ];

// let highest=products[0]
// for(let key in products)
// if(key.price>highest.price) {
//     highest=key
// }
// console.log(highest);

// Create an array of employees and print the names of those older than 30.

// const employees = [
//     { name: "Amit", age: 25 },
//     { name: "Rohan", age: 32 },
//     { name: "Sneha", age: 29 },
//     { name: "Karan", age: 40 }
// ];

// for (let i = 0; i < employees.length; i++) {
//     if (employees[i].age > 30) {
//         console.log(employees[i].name);
//     }
// }

// Print all hobbies using a loop.

// const student = {
//     name: "Aman",
//     hobbies: ["cricket", "music", "coding"]
// };

// for (let i = 0; i < student.hobbies.length; i++) {
//     console.log(student.hobbies[i]);
// }

// Create an object with mixed data types and print only the keys that have number values.

// const data = {
//     name: "Amit",
//     age: 25,
//     city: "Mumbai",
//     marks: 88,
//     isStudent: true
// };

// for (let key in data) {
//     if (typeof data[key] === "number") {
//         console.log(key);
//     }
// }

// Create a nested object country → state → population. Print the population.

// const country = {
//     name: "India",
//     state: {
//         name: "Maharashtra",
//         population: 123000000
//     }
// };

// console.log(country.state.population);

// Given an array of players, print the names of players whose country is "India".

// const players = [
//     { name: "Virat Kohli", country: "India" },
//     { name: "Steve Smith", country: "Australia" },
//     { name: "Rohit Sharma", country: "India" },
//     { name: "Kane Williamson", country: "New Zealand" }
// ];

// for (let i = 0; i < players.length; i++) {
//     if (players[i].country === "India") {
//         console.log(players[i].name);
//     }
// }

// Given:Count how many items have quantity greater than 4.

// const inv = { pen: 10, notebook: 5, eraser: 2 };

// let count = 0;

// for (let key in inv) {
//     if (inv[key] > 4) {
//         count++;
//     }
// }

// console.log(count);

// Create an object cart with items and quantities. Calculate the total number of items using for...in.

// const cart = {
//     apple: 3,
//     mango: 2,
//     banana: 6,
//     milk: 1
// };

// let total = 0;

// for (let item in cart) {
//     total += cart[item];
// }

// console.log(total);
