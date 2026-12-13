let fn = "shubham";

// Finding string length and accessing characters
console.log(fn.length);
console.log(fn[3]);
console.log(fn.at(-1));

// Changing string case
fn.toUpperCase();
fn.toLowerCase();

// Removing extra spaces from the string
city.trim();

let subject = "javascript";

// Extracting parts of a string
subject.slice(3, 6);
subject.slice(-6);

// Checking and replacing string content
subject.endsWith("script");
subject.replace("java", "saurabh");

subject.replace("java", "saurabh");

// Array methods
console.log(citys[citys.length - 1]); // Accessing the last element
citys.push("prayagraj"); // Adding an element
citys.pop("prayagraj"); // Removing the last element
citys.indexOf("nashik"); // Finding the index of an element
citys.concat(fn, ln); // Combining arrays/values

// Function scope example
let name1 = "shubham";

function greet() {
  let name1 = "saurabh"; // Local variable
  console.log("Hello, " + name1 + "!");
}
greet();

// Function to add two numbers
function add(a, b) {
  let num1 = a;
  let num2 = b;
  let add = num1 + num2;
  return add;
}

let result = add(10, 20);
console.log();

// Understanding block scope
let name = "shubham";

if (name === "shubham") {
  let last_name = "yadav";
}
console.log(last_name); // This will throw an error because last_name is not defined in this scope

// Checking driving eligibility
let age = 19;

if (age >= 18) {
  console.log("You can drive");
} else {
  console.log("You cannot drive");
}

// Checking grades based on marks
let marks = 85;

if (marks >= 90) {
  console.log("Grade: A");
} else if (marks >= 80) {
  console.log("Grade: B");
} else {
  console.log("Fail");
}

// Nested if-else for login validation
let username = "shubham";
let password1 = "12345";

if (username === "shubham") {
  if (password1 === "1234") {
    console.log("Login successful");
  } else {
    console.log("Incorrect password");
  }
} else {
  console.log("Login failed");
}

// Using switch to check the day
let day = 5;

switch (day) {
  case 1:
    console.log("Monday");
    break;
  case 2:
    console.log("Tuesday");
    break;
  case 3:
    console.log("Wednesday");
    break;
  case 4:
    console.log("Thursday");
    break;
  case 5:
    console.log("Friday");
    break;
  case 6:
    console.log("Saturday");
    break;
  case 7:
    console.log("Sunday");
    break;
  default:
    console.log("Invalid input");
}

// Using AND operator to check login details
let user = "xyz";
let password = "1234";

if (user === "xyz" && password === "1234") {
  console.log("Login successful");
}

// OR operator checks if either condition is true
let age1 = 65;
let isStudent = false;

if (age1 > 60 || isStudent) {
  console.log("You are eligible for a discount");
}

// NOT operator reverses the boolean value
let isAvailable = true;

if (!isAvailable) {
  console.log("Item is not available");
} else {
  console.log("Item is available");
}

// Printing even numbers in reverse order
for (let i = 10; i > 0; i -= 2) {
  console.log(i);
}

// Adding even numbers from 0 to 10
let sum = 0;

for (let i = 0; i <= 10; i += 2) {
  sum = sum + i;
  console.log(sum);
}

// While loop example
let num = 5;

while (num <= 10) {
  console.log(num);
  num++;
  break; // Stops the loop after one iteration
}

// Continue skips the current iteration when i is 5
for (let i = 0; i <= 10; i++) {
  if (i === 5) {
    continue;
  }
  console.log(i);
}

// Handling errors using try-catch
let x = 10;

try {
  console.log(x / 0);
} catch (error) {
  console.log("Error: Division by zero is not allowed");
}

// Throwing an error for an unsupported file format
let filename = "abc.txt";

try {
  if (filename.endsWith(".txt")) {
    throw new Error("file format not supported ");
  }
} catch (error) {
  console.log("Error:", error.message);
}
