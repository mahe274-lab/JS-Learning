/*Create variables:
let a = 20;
let b = 4;
Perform:
Addition,Subtraction,Multiplication,Division,Remainder*/

let a = 20;
let b = 30;
console.log("Sum is ",a+b)
console.log("Subtratced The Value is ", a-b)
console.log("Multiplication Value is ", a*b)
console.log("the division value is ", a/b);
console.log("The remainder is ", a%b);

console.log("--------------------------------------------------------------------------------------------");

/*Practice Set 2 (Assignment Operators)
Create:
let score = 50;
Perform:
Increase by 10 using +=,Decrease by 5 using -=,Multiply by 2 using *=,Divide by 5 using /=
Print after every step.*/

let score = 50;

score+= 10;
console.log("after increment by 10 the score is ",score);
score-= 5;
console.log("after decrement by 5 the score is ",score);
score*= 2;
console.log("after multiplication by 2 the score is ",score)
score/= 5;
console.log("after division by 5 the score is ",score)
console.log("-------------------------------------------------------------------")
/*Practice Set 3 (Comparison)
Create:
let marks = 75;
Check:
marks > 50,marks < 50,marks >= 75,marks === 75,marks !== 100*/

let marks = 75;
console.log(marks>50)
console.log(marks<50)
console.log(marks<=75)
console.log(marks>=75)
console.log(marks===75)
console.log(marks!==100)
console.log("--------------------------------------------------------------------------------------------");
/*Practice Set 4 (Strict Equality)
Predict before running:
let x = 10;
console.log(x == "10");
console.log(x === "10");*/
let x = 10;
console.log(x == "10");
console.log(x === "10");
console.log("--------------------------------------------------------------------------------------------");
/*Practice Set 5 (Logical Operators)
Create:
let age = 22;
Check:
age > 18 && age < 25
age > 18 && age > 30
age < 18 || age > 60
!(age > 18)*/

let age = 22;

console.log(age > 18 && age < 25)
console.log(age > 18 && age > 30)
console.log(age < 18 || age > 60)
console.log(!(age >18))

console.log("------------------------------------------------------------------")
/*Create:
let totalTests = 100;
let passedTests = 95;
Calculate:
Failed tests
Check if passedTests > 90
Check if totalTests === 100
Increase totalTests by 10 using +=*/

let totalTests = 100;
let passedTests = 95;
console.log("The no of failed tests are", totalTests-passedTests)
console.log("Are the passed tests greater than 90", passedTests > 90);
console.log("Are the total tests 100", totalTests === 100);
totalTests+= 10
console.log("Total Tests after increment by 10 are", totalTests);

