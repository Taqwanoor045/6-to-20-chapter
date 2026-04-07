// let output = document.getElementById("output");

// // Q1
// let a = 10, b = 20;
// output.innerHTML += `Sum: ${a + b}<br>Multiply: ${a * b}<hr>`;

// // Q2 Increment
// let x = 10;
// output.innerHTML += `Initial: ${x}<br>`;
// output.innerHTML += `++x: ${++x}<br>`;
// output.innerHTML += `x++: ${x++}<br>`;
// output.innerHTML += `After: ${x}<hr>`;

// // Q3 Sum input
// let n1 = +prompt("Enter first number");
// let n2 = +prompt("Enter second number");
// alert("Sum: " + (n1 + n2));

// // Q4 Table
// let num = +prompt("Enter number for table");
// for (let i = 1; i <= 10; i++) {
//   output.innerHTML += `${num} x ${i} = ${num * i}<br>`;
// }
// output.innerHTML += "<hr>";

// // Q5 Calculator
// let c1 = +prompt("Num1");
// let c2 = +prompt("Num2");
// let op = prompt("Operator");

// let res;
// if (op === "+") res = c1 + c2;
// else if (op === "-") res = c1 - c2;
// else if (op === "*") res = c1 * c2;
// else if (op === "/") res = c1 / c2;
// else res = "Invalid";

// alert(res);

// // Q6 Guess game
// let secret = 7;
// let guess = +prompt("Guess number");
// if (guess === secret) alert("Correct");
// else alert("Try again");

// // Q7 Even/Odd
// let check = +prompt("Enter number");
// alert(check % 2 === 0 ? "Even" : "Odd");

// // Q8 Password
// let pass = "12345";
// let attempts = 3;

// while (attempts > 0) {
//   let user = prompt("Enter password");
//   if (user === pass) {
//     alert("Access granted");
//     break;
//   } else {
//     attempts--;
//     alert("Wrong password");
//   }
// }

// // Q9 Sum 1-24
// let sum = 0;
// for (let i = 1; i <= 24; i++) {
//   sum += i;
// }
// console.log("Sum:", sum);

// // Dropdown
// let phones = ["Apple", "Samsung", "Nokia"];
// let select = "<select>";
// phones.forEach(p => {
//   select += `<option>${p}</option>`;
// });
// select += "</select>";

// output.innerHTML += select;

// // Empty multidimensional array (array of arrays)
// var multiArray = [[], [], []];

// var matrix = [
//     [0, 1, 2, 3],
//     [1, 0, 1, 2],
//     [2, 1, 0, 1]
// ];

// // Isay console par dekhne ke liye:
// console.log(matrix);

// for (var i = 1; i <= 10; i++) {
//     document.write(i + "<br>");
// }


// // User se input lena
// var tableNumber = parseInt(prompt("Enter a number to show its multiplication table:"));
// var tableLength = parseInt(prompt("Enter length of multiplication table:"));

// document.write("<h3>Multiplication table of " + tableNumber + "</h3>");
// document.write("<h3>Length " + tableLength + "</h3><br>");

// // Table print karne ke liye loop
// for (var i = 1; i <= tableLength; i++) {
//     document.write(tableNumber + " x " + i + " = " + (tableNumber * i) + "<br>");
// }


// var fruits = ["apple", "banana", "mango", "orange", "strawberry"];

// // Pehle list print karne ke liye
// for (var i = 0; i < fruits.length; i++) {
//     document.write(fruits[i] + "<br>");
// }

// document.write("<br>");

// // Indices ke saath print karne ke liye
// for (var j = 0; j < fruits.length; j++) {
//     document.write("Element at index " + j + " is " + fruits[j] + "<br>");
// }

// // a. Counting: 1 to 15
// document.write("<b>Counting:</b> " + Array.from({length: 15}, (_, i) => i + 1).join(", ") + "<br>");

// // b. Reverse counting: 10 to 1
// document.write("<b>Reverse counting:</b> " + Array.from({length: 10}, (_, i) => 10 - i).join(", ") + "<br>");

// // c. Even: 0 to 20
// document.write("<b>Even:</b> " + Array.from({length: 11}, (_, i) => i * 2).join(", ") + "<br>");

// // d. Odd: 1 to 19
// document.write("<b>Odd:</b> " + Array.from({length: 10}, (_, i) => i * 2 + 1).join(", ") + "<br>");

// // e. Series: 2k to 20k
// document.write("<b>Series:</b> " + Array.from({length: 10}, (_, i) => (i + 1) * 2 + "k").join(", "));


// var A = ["cake", "apple pie", "cookie", "chips", "patties"];
// var userInput = prompt("Welcome to ABC Bakery. What do you want to order sir/ma'am?").toLowerCase();
// var found = false;

// for (var i = 0; i < A.length; i++) {
//     if (A[i] === userInput) {
//         document.write(userInput + " is <b>available</b> at index " + i + " in our bakery");
//         found = true;
//         break;
//     }
// }

// if (!found) {
//     document.write("We are sorry. " + userInput + " is <b>not available</b> in our bakery");
// }

// var A = [24, 53, 78, 91, 12];
// var largest = A[0];

// for (var i = 1; i < A.length; i++) {
//     if (A[i] > largest) {
//         largest = A[i];
//     }
// }

// document.write("Array items: " + A.join(",") + "<br>");
// document.write("The largest number is " + largest);


// var A = [24, 53, 78, 91, 12];
// var smallest = A[0];

// for (var i = 1; i < A.length; i++) {
//     if (A[i] < smallest) {
//         smallest = A[i];
//     }
// }

// document.write("Array items: " + A.join(",") + "<br>");
// document.write("The smallest number is " + smallest);


// var multiples = [];
// for (var i = 5; i <= 100; i += 5) {
//     multiples.push(i);
// }
// document.write(multiples.join(", "));











// let output = document.getElementById("output");

// // Q1
// let a = 10, b = 20;
// output.innerHTML += `Sum: ${a + b}<br>Multiply: ${a * b}<hr>`;

// // Q2
// let x = 10;
// output.innerHTML += `Initial: ${x}<br>`;
// output.innerHTML += `++x: ${++x}<br>`;
// output.innerHTML += `x++: ${x++}<br>`;
// output.innerHTML += `After: ${x}<hr>`;

// // Q3
// let n1 = +prompt("Enter first number");
// let n2 = +prompt("Enter second number");
// alert("Sum: " + (n1 + n2));

// // Q4 Table
// let num = +prompt("Enter number for table");
// for (let i = 1; i <= 10; i++) {
//   output.innerHTML += `${num} x ${i} = ${num * i}<br>`;
// }
// output.innerHTML += "<hr>";

// // Calculator
// let c1 = +prompt("Num1");
// let c2 = +prompt("Num2");
// let op = prompt("Operator");

// let res;
// if (op === "+") res = c1 + c2;
// else if (op === "-") res = c1 - c2;
// else if (op === "*") res = c1 * c2;
// else if (op === "/") res = c1 / c2;
// else res = "Invalid";

// alert(res);

// // Even / Odd
// let check = +prompt("Enter number");
// alert(check % 2 === 0 ? "Even" : "Odd");

// // Sum 1–24
// let sum = 0;
// for (let i = 1; i <= 24; i++) {
//   sum += i;
// }
// console.log("Sum:", sum);

// // Dropdown
// let phones = ["Apple", "Samsung", "Nokia"];
// let select = "<br><select>";
// phones.forEach(p => {
//   select += `<option>${p}</option>`;
// });
// select += "</select>";

// output.innerHTML += select;





let output = document.getElementById("output");

// Q1
let a1 = 10, b1 = 20;
output.innerHTML += `Sum: ${a1 + b1}<br>Multiply: ${a1 * b1}<hr>`;

// Q2
let x1 = 10;
output.innerHTML += `Initial: ${x1}<br>`;
output.innerHTML += `++x: ${++x1}<br>`;
output.innerHTML += `x++: ${x1++}<br>`;
output.innerHTML += `After: ${x1}<hr>`;

// Q3
let n1 = +prompt("Enter first number");
let n2 = +prompt("Enter second number");
alert("Sum: " + (n1 + n2));

// Q4 Table
let num1 = +prompt("Enter number for table");
for (let i = 1; i <= 10; i++) {
  output.innerHTML += `${num1} x ${i} = ${num1 * i}<br>`;
}
output.innerHTML += "<hr>";

// Calculator
let c1 = +prompt("Num1");
let c2 = +prompt("Num2");
let op = prompt("Operator");

let res;
if (op === "+") res = c1 + c2;
else if (op === "-") res = c1 - c2;
else if (op === "*") res = c1 * c2;
else if (op === "/") res = c1 / c2;
else res = "Invalid";

alert(res);

// Guess Game
let secret = 7;
let guess = +prompt("Guess number");
if (guess === secret) alert("Correct");
else alert("Try again");

// Even/Odd
let check = +prompt("Enter number");
alert(check % 2 === 0 ? "Even" : "Odd");

// Password
let pass = "12345";
let attempts = 3;

while (attempts > 0) {
  let user = prompt("Enter password");
  if (user === pass) {
    alert("Access granted");
    break;
  } else {
    attempts--;
    alert("Wrong password");
  }
}

// Sum 1–24
let sum1 = 0;
for (let i = 1; i <= 24; i++) {
  sum1 += i;
}
console.log("Sum:", sum1);

// Multidimensional Array
let matrix = [
  [0,1,2,3],
  [1,0,1,2],
  [2,1,0,1]
];
console.log(matrix);

// Counting
for (let i = 1; i <= 10; i++) {
  output.innerHTML += i + "<br>";
}

// Custom Table
let tNum = +prompt("Enter table number");
let tLen = +prompt("Enter table length");

for (let i = 1; i <= tLen; i++) {
  output.innerHTML += `${tNum} x ${i} = ${tNum * i}<br>`;
}

// Fruits
let fruits = ["apple","banana","mango"];
fruits.forEach((f,i)=>{
  output.innerHTML += `Index ${i}: ${f}<br>`;
});

// Largest
let arr = [24,53,78,91,12];
let max = Math.max(...arr);
output.innerHTML += `Max: ${max}<br>`;

// Smallest
let min = Math.min(...arr);
output.innerHTML += `Min: ${min}<br>`;

// Multiples of 5
let multiples = [];
for (let i = 5; i <= 100; i += 5) {
  multiples.push(i);
}
output.innerHTML += multiples.join(", ");

// Dropdown
let phones = ["Apple","Samsung","Nokia"];
let select = "<br><select>";
phones.forEach(p => {
  select += `<option>${p}</option>`;
});
select += "</select>";

output.innerHTML += select;