let ch = prompt("Enter a character:");
let code = ch.charCodeAt(0);

if (code >= 48 && code <= 57) {
  console.log("It is a number");
} else if (code >= 65 && code <= 90) {
  console.log("It is an uppercase letter");
} else if (code >= 97 && code <= 122) {
  console.log("It is a lowercase letter");
} else {
  console.log("It is something else");
}
// a) Store correct password
let correctPassword = "pakistan123";

// b) Ask user to enter password
let userPassword = prompt("Enter your password:");

// c) Validate passwords
if (userPassword === "" || userPassword === null) {
  // i) Check if user entered password
  console.log("Please enter your password");
} 
else if (userPassword === correctPassword) {
  // ii) Check if both passwords are same
  console.log("Correct! The password you entered matches the original password");
} 
else {
  console.log("Incorrect password");
}
var greeting;
var hour = 13;

if (hour < 18) {
    greeting = "Good day";
} else {
    greeting = "Good evening";
}
