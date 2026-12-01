/*
 * JAVASCRIPT FUNDAMENTALS
 * Open index.html in a browser, then open Developer Tools → Console.
 * Each section introduces one concept and prints an example result.
 */

// 1. VARIABLES -------------------------------------------------------------
// const: use when you do not plan to assign a different value to the variable.
const learnerName = "Hima";

// let: use when the variable needs to be reassigned later.
let currentLesson = "JavaScript basics";
currentLesson = "JavaScript fundamentals";

console.log("1. Variables");
console.log("Learner:", learnerName);
console.log("Current lesson:", currentLesson);

// 2. DATA TYPES ------------------------------------------------------------
// JavaScript has primitive types such as string, number, boolean, undefined,
// null, bigint and symbol. Arrays and objects are reference types.
const fullName = "Hima Thanki";          // string
const age = 25;                          // number (example value)
const isLearning = true;                 // boolean
let middleName;                          // undefined: declared but no value assigned
const selectedCourse = null;             // null: intentionally empty
const learningTopics = ["HTML", "CSS"]; // array
const learner = { name: "Hima", role: "Web Developer" }; // object

console.log("2. Data types");
console.log(typeof fullName, fullName);
console.log(typeof age, age);
console.log(typeof isLearning, isLearning);
console.log(typeof middleName, middleName);
console.log("Null value:", selectedCourse);
console.log("Array:", learningTopics);
console.log("Object:", learner);

// 3. OPERATORS -------------------------------------------------------------
const firstNumber = 12;
const secondNumber = 4;

console.log("3. Operators");
console.log("Addition:", firstNumber + secondNumber);
console.log("Subtraction:", firstNumber - secondNumber);
console.log("Multiplication:", firstNumber * secondNumber);
console.log("Division:", firstNumber / secondNumber);
console.log("Remainder:", firstNumber % secondNumber);
console.log("Strict equality:", firstNumber === secondNumber);
console.log("Greater than:", firstNumber > secondNumber);
console.log("Logical AND:", firstNumber > 10 && secondNumber < 10);

// 4. CONDITIONALS ----------------------------------------------------------
// if / else runs different code depending on whether a condition is true.
const testScore = 78;

console.log("4. Conditions");
if (testScore >= 90) {
    console.log("Grade: A");
} else if (testScore >= 75) {
    console.log("Grade: B");
} else if (testScore >= 50) {
    console.log("Grade: C");
} else {
    console.log("More practice is needed.");
}

// switch is useful when comparing one value against several known options.
const day = "Monday";
switch (day) {
    case "Monday":
        console.log("Start of the working week.");
        break; // Prevents execution from continuing into the next case.
    case "Friday":
        console.log("End of the working week.");
        break;
    default:
        console.log("Another day of the week.");
}

// 5. LOOPS -----------------------------------------------------------------
console.log("5. Loops");

// A for loop is useful when you know how many repetitions you need.
for (let number = 1; number <= 3; number++) {
    console.log("For loop number:", number);
}

// A while loop repeats while its condition remains true.
let counter = 1;
while (counter <= 3) {
    console.log("While loop count:", counter);
    counter++; // Update the counter so the loop eventually ends.
}

// 6. FUNCTIONS -------------------------------------------------------------
console.log("6. Functions");

// This function has no parameters and does not return a value.
function sayHello() {
    console.log("Hello! Keep practising JavaScript.");
}
sayHello(); // Calling a function runs its instructions.

// Parameters let a function work with different input values.
function greetUser(name) {
    return `Hello, ${name}!`;
}
console.log(greetUser("Hima"));

// A return value can be stored and used by other code.
function addNumbers(a, b) {
    return a + b;
}
const sum = addNumbers(10, 5);
console.log("Sum:", sum);

// Arrow functions are a shorter function syntax introduced in ES6.
const multiplyNumbers = (a, b) => a * b;
console.log("Multiplication:", multiplyNumbers(6, 4));

// 7. ARRAYS ----------------------------------------------------------------
console.log("7. Arrays");
const skills = ["HTML", "CSS", "JavaScript"];

console.log("All skills:", skills);
console.log("First item (index 0):", skills[0]);
console.log("Number of items:", skills.length);

skills.push("React"); // push adds an item to the end of an array.
console.log("After push:", skills);

// forEach runs a callback once for each array item.
skills.forEach((skill) => {
    console.log("Practising:", skill);
});

// map creates a NEW array by transforming each original item.
const upperCaseSkills = skills.map((skill) => skill.toUpperCase());
console.log("Uppercase skills:", upperCaseSkills);

// filter creates a NEW array containing only items that pass the condition.
const longSkillNames = skills.filter((skill) => skill.length > 5);
console.log("Skill names longer than five characters:", longSkillNames);

// 8. OBJECTS ---------------------------------------------------------------
console.log("8. Objects");
const developer = {
    name: "Hima",
    role: "Web Developer",
    location: "Dubai",
    isLearning: true
};

// Read object properties using dot notation.
console.log("Developer name:", developer.name);
console.log("Developer role:", developer.role);

// Update an existing property and add a new property.
developer.role = "Full-Stack Developer (learning)";
developer.country = "United Arab Emirates";
console.log("Updated developer:", developer);

// 9. TEMPLATE LITERALS -----------------------------------------------------
// Backticks allow variables and expressions to be inserted with ${...}.
const productName = "Notebook";
const productPrice = 15;
const productQuantity = 3;
const totalPrice = productPrice * productQuantity;

console.log("9. Template literals");
console.log(`I bought ${productQuantity} ${productName}(s). Total: AED ${totalPrice}.`);

// 10. DESTRUCTURING AND SPREAD ---------------------------------------------
console.log("10. Destructuring and spread");

// Array destructuring assigns array items to separate variables by position.
const [firstSkill, secondSkill] = skills;
console.log("First two skills:", firstSkill, secondSkill);

// Object destructuring reads selected properties into variables.
const { name: developerName, location } = developer;
console.log("Name and location:", developerName, location);

// The spread operator (...) copies array items into a new array.
const additionalSkills = ["Git", "REST APIs"];
const allSkills = [...skills, ...additionalSkills];
console.log("Combined skills:", allSkills);

// 11. ERROR HANDLING -------------------------------------------------------
// try/catch lets a program respond to an error instead of stopping silently.
console.log("11. Error handling");
try {
    const parsedValue = JSON.parse('{"topic":"JavaScript"}');
    console.log("Parsed JSON:", parsedValue);
} catch (error) {
    console.error("Could not parse JSON:", error.message);
}

// END: open the browser console and review each section's output.
