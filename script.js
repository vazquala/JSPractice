/*
WEB U1B1 + U1B2 Practice
Strings + Numbers (NO functions)
*/

console.log("\n=== PART A: Variables + typeof ===\n");

let firstName = "Alan";
let lastName = "Vazquez";
let gradeLevel = 11;

console.log(`firstName: ${firstName} | type: ${typeof firstName}`);
console.log(`lastName: ${lastName} | type: ${typeof lastName}`);
console.log(`gradeLevel: ${gradeLevel} | type: ${typeof gradeLevel}`);

console.log("\n=== PART B: Building strings ===\n");

let fullName = firstName + " " + lastName;
let username = `${firstName[0].toLowerCase()}${lastName.toLowerCase()}`;

console.log(`fullName: ${fullName}`);
console.log(`username: ${username}`);

console.log("\n=== PART C: String skills ===\n");

console.log(`fullName: ${fullName}`);
console.log(`fullName in CAPS: ${fullName.toUpperCase()}`);
console.log(`fullName's last character: ${fullName[fullName.length - 1]}`);
console.log(`does fullName contain a space: ${fullName.includes(" ")}`);
console.log(`fullName with no spaces: ${fullName.replaceAll(" ", "-")}`);

console.log("\n=== PART D: Numbers + math ===\n");

// Scenario: You run a tiny school store.
// You sold some items and need totals.

let pencilsSold = 23;
let pencilPrice = 0.25;
let notebooksSold = 12;
let notebookPrice = 2.25;

let subtotal = (pencilsSold * pencilPrice) + (notebooksSold * notebookPrice);
let taxRate = 0.12;

let taxAmount = subtotal * taxRate;
let totalAmount = subtotal + taxAmount;

console.log(`subtotal: ${subtotal.toFixed(2)}
taxAmount: ${taxAmount.toFixed(2)}
totalAmount: ${totalAmount.toFixed(2)}`);

console.log("\n=== PART E: Converting strings to numbers ===\n");

// Scenario: Data came in as strings (like form inputs)
const inputA = "12";
const inputB = "5.5";

numA = Number(inputA);
numB = Number(inputB);

console.log(numA + numB);
console.log(inputA + numB);

console.log(typeof inputA);
console.log(typeof numA);

console.log(numB.toFixed(0));
console.log(Math.floor(numB));
console.log(Math.ceil(numB));
