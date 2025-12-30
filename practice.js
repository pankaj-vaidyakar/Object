// 30 Object Questions (Copy–Paste Ready, No Methods)

// const { useLayoutEffect } = require("react");

// Create an object student with keys: name, age, class. Print the age.

// let student ={
//     nmme : "pankaj",
//     age : 17,
//     class : "12th"
// }
// console.log(student.age);

// Add a new property city to an existing object person

// student["city"] = "buldhana"
// console.log(student);

// Change the value of price inside an object product.

// let object = {
//     bike:"access-125",
//     price:125000,
// }
// object.price=100
// console.log(object);

// Delete the key age from an object user.

// let student ={
//     nmme : "pankaj",
//     age : 17,
//     class : "12th"
// }
// delete student["age"]
// console.log(student);

// Use a for...in loop to print all keys of an object car

// let car ={
//     name:"thar",
//     price:1500000,
//     model: "top-4*4",
//     brand:"mahidra"
// }

// for(let key in car)
//     console.log(key);

// Use a for...in loop to print all values of an object mobile.

// let mobile ={
//     name: "Vivo t4x 5G",
//     price:15500,

// }
//   for(let value in mobile)
//     console.log(mobile[value]);

// Create an object marks with 5 subjects and calculate total marks using for...in.

// let subjects={
//     Math:80,
//     english:50,
//     sci:33,
//     bio:2,
//     marathi:1000,
// }
// let totel=0;
// for(let mark in subjects){
//     totel+=subjects[mark]
//     console.log(totel);

// }

// Create an object address with nested keys: city, state, pincode. Print the state.

// let address={
//     city:"Buldhana",
//     state:"maharastra",
//     pincode:443001
// }
// console.log(address,[state]);

// Create an object employee with name, salary, and department. Print the department.

// let employee = {
//   name: "pankaj",
//   salary: 200000,
//   department: "full-stack development",
// };

// console.log(employee.department);

// Create an object with 4 keys and count how many keys it has using a for...in loop.

// let a = {apple:20,orange:50,banana:81}

// let count  = 0;
// for(let key in a)
//     count++
// console.log(count);

// Given:

// const prices = { apple: 50, mango: 80, banana: 30 };

// Find the total price using a loop.

// let total = 0;
// for(let key in prices){
//     total+=prices[key]
// }
// console.log(total);

// Create a nested object (person → address → city). Print the city.

// let insted = {
//     person:{
//         address:{
//             city:"Buldhana"
//         }
//     }
// }

// console.log(insted.person.address.city);

// Convert an object into an array of keys without using Object.keys().

// let object = {
//     name:"pankaj",
//     age:17,
//     city:"Buldhana"
// }
// let arr = []
// for(let key in object)
//     arr.push(key)
// console.log(arr);

// Convert an object into an array of values without using Object.values().

// let object={a:10,b:20,c:30,d:40}

// let value =[]
// for(let key in object)
//     value.push(object[key])
// console.log(value);

// Create an object using a loop where keys are numbers 1–5 and values are squares of the keys.

// let object = {}

// for(let a=1;a<=5;a++){
//     object[a]=a*a
// }
// console.log(object);

// Given an object of items and quantities, calculate the total quantity

// let items = {
//     apple:5,
//     banana:8,
//     orange:15,
//     mango:85
// }
// let total = 0;
// for(let key in items)[
//     total+=items[key]
// ]
// console.log("Total quantity :-",total);

// Given an object of marks, find the highest marks using for...in.

// let subjects = {
//     Math:55,
//     bio:78,
//     English:66,
//     marathi:92,
//     hindi:88
// }

// let highest = 0;
// for(let mark in subjects){
//     if(subjects[mark]>highest){
//         highest=subjects[mark]
//     }
// }
// console.log(highest);

// Given an object of marks, find the lowest marks using for...in.

// let subjects = {
//     Math:55,
//     bio:78,
//     English:66,
//     marathi:92,
//     hindi:88
// }

// let lowest = Infinity;

// for(let mark in subjects){
//     if(subjects[mark]<lowest){
//         lowest=subjects[mark]
//     }
// }
// console.log("Lowest mark -",lowest);

// Check if the key "email" exists inside an object using for...in.

// let user = {
//     name:"pankaj",
//     age:17,
//     email:"pankaj@gmail.com"
// }
//     let exists =false;
//     for(let key in user){
//         if(key==="email"){
//             exists=true;
//             break
//         }
//     }
// console.log("email key exists :-",exists);

// Create an object fruits and print keys whose values are more than 40.

// let fruits = {
//     mango:55,
//     orange:45,
//     apple:30,
//     kiwi:35,
//     banana:41,
//     panapple:10,
// }

// for(let key in fruits){
//     if(fruits[key]>40){
//         console.log(key);

//     }
// }

// Create an array of 3 objects (students with name and marks). Print the marks of the second student.

// let student = {
//     name:["gaurav","pankaj","raj","hanuman"],
//     marks:[20,50,60,70,]
// }
// console.log(student.name[1]);

// Create an array of product objects and print the total number of products.

// let product = [
//     {name:"laptop",price:50000},
//     {name:"keybord",price:800},
//     {name:"mouse",price:500},
//     {name:"monotor",price:7000}
// ]
// console.log("Total product :-",product.length);

// From an array of objects, find the object with the highest price.

// let product = [
//     {name:"laptop",price:50000},
//     {name:"keybord",price:800},
//     {name:"mouse",price:500},
//     {name:"monotor",price:7000}
// ]

// let highest =product[0];
// for(let items of product){
//     if(items.price>highest.price){
//         highest=items

//     }
// }
//     console.log(highest);

// Create an array of employees and print the names of those older than 30.

// let employees = [
//   { name: "Amit", age: 28 },
//   { name: "Rohan", age: 35 },
//   { name: "Sneha", age: 32 },
//   { name: "Tina", age: 25 },
// ];

// for(let key of employees){
//     if(key.age>30){
//         console.log(key.name);

//     }
// }










// Given:

// const student = { name: "Aman", hobbies: ["cricket", "music", "coding"] };

// // Print all hobbies using a loop.

// for(let hobbies of student.hobbies)
// console.log(hobbies);

// Create an object with mixed data types and print only the keys that have number values.

// let object = {
//     name:"panklaj",
//     age:17,
//     Number:9172438203,
//     email:"pankaj@gmail.com"
// }

// for(let key in object){
//     if(typeof object[key]==="number"){
//         console.log(key);
        
//     }
// }






//   Create a nested object country → state → population. Print the population.


// let  nested = {
//     country:{
//         state:{
//             population:250000
//         }
//     }
// }
// console.log(nested.country.state.population);






// Given an array of players, print the names of players whose country is "India".


// let players = [
//   { name: "Virat Kohli", country: "India" },
//   { name: "Joe Root", country: "England" },
//   { name: "Rohit Sharma", country: "India" },
//   { name: "Kane Williamson", country: "New Zealand" },
// ];


// for(let key of players){
//     if(key.country === "India"){
//         console.log(key.name);
        
//     },
// }



// Count how many items have quantity greater than 4.

// const inv = { pen: 10, notebook: 5, eraser: 2};


// let Count = 0;

// for(let items in inv){
//     if(inv[items]>4){
//         Count++
//     }
// }
// console.log(Count);




// Create an object cart with items and quantities. Calculate the total number of items using for...in.

// let cart = {
//   apples: 4,
//   bananas: 6,
//   milk: 2,
//   bread: 1,
// };

// let total = 0;
// for(let key in cart)
//     total+=cart[key]
//     console.log(total);
    








    


// Given an array of players, print the names of players whose country is "India".

// let players = [
//     {name:"virat kohli",country:"india"},
//     {name:"ronaldo",country:"landan"}
// ]
// for(let player of players){
//     if(player.country==="india"){
//         console.log(player.name);
        
//     }
// }
        



