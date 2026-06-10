let fname = "Om Sai Ram"

console.log(fname)
console.log(typeof fname);

let marks = 99.99
console.log(typeof marks);
console.log(marks);

let status = true
console.log(typeof status);
console.log(status);
    
let lname
console.log(lname);
console.log(lname);

let address = null
console.log(address);
console.log(typeof address);

/*This is a famous JavaScript bug that still exists for backward compatibility.

Interviewers sometimes ask:

What is the output of typeof null?

Answer:

object*/

/*java script is a dynamic language it is not necessary to declare the data type of variable while declaring the variable.
we can assign any type of value to the variable and we can also change the value of variable at any time.*/
console.log("------------------------------------------------------------------------------------------------------------------------");
let x = 10;
console.log(typeof x);
console.log(x);
x = true
console.log(typeof x);
console.log(x); 
x ="Om Sai Ram"
console.log(typeof x);
console.log(x);
x = undefined
console.log(typeof x);
console.log(x);
x = null
console.log(typeof x);
console.log(x);

console.log("--------------------------------------------------------------------------------------------");

let person = {
    name : "Om Sai Ram",
    age : 21,
    city : "hyderabad",
    height : 5.8
}
console.log(typeof person);
console.log(person);

let studentmarks = [22, 33, 44, 55, 66]
console.log(typeof studentmarks);
console.log(studentmarks);

console.log("--------------------------------------------------------------------------------------------");
/*practice ste 1*/
let employeeName = "Mahesh";
let employeeId = "01";
let employeeSalary = 300000;
let isPermanentEmployee = "contract";
let department = "QA"

console.log(employeeName);
console.log(typeof employeeName);
console.log(employeeId);
console.log(typeof employeeId);
console.log(employeeSalary);
console.log(typeof employeeSalary);
console.log(isPermanentEmployee);
console.log(typeof isPermanentEmployee);
console.log(department);
console.log(typeof department);

console.log("--------------------------------------------------------------------------------------------");
/*practice set 2*/

let a = "100";
/*string*/
/*In JavaScript, the typeof operator returns "string" for a variable that contains a string value, even if that string represents a number. So, when you assign the value "100" to the variable a, it is treated as a string, and therefore typeof a will return "string".*/
let b = 100;
/*number*/
let c = true;
/*boolean*/
let d = undefined;
/*undefined*/
let e = null;
/*object*/

console.log(typeof a);
console.log(typeof b);
console.log(typeof c);
console.log(typeof d);
console.log(typeof e);
console.log("--------------------------------------------------------------------------------------------");

/*Practice Set 3 (Dynamic Typing)
let userData = "Mahesh";
Change it to:
Number
Boolean
Null
Undefined
Object
After each change print:*/

let userData = "Mahesh";
console.log(userData);
console.log(typeof userData);
userData = 10;
console.log(userData);
console.log(typeof userData);
userData = false;
console.log(userData);
console.log(typeof userData);
userData = null;
console.log(userData);
console.log(typeof userData);
userData = undefined;
console.log(userData);
console.log(typeof userData);
userData = [1,2,3,"ANU"]
console.log(userData);
console.log(typeof userData);
userData = {
    name : "Uma",
    age:36,
    height:5.9,
    weight:74,
    id:"09",
}
console.log(userData);
console.log(typeof userData);
console.log("--------------------------------------------------------------------------------------------");
/*Practice Set 4 (Interview Favorite)
Without running the code, predict outputs:
typeof "hello" - string
typeof 100 - number
typeof 99.99 - number
typeof true - boolean
typeof undefined - undefined
typeof null - object
typeof {} - object
typeof [] - array
typeof function(){} - function
Then execute and verify.*/

let s = "hello"
console.log(typeof s);
let n = 100
console.log(typeof n);
let n1 = -99.99
console.log(typeof n1);
let bl = true
console.log(typeof bl);
let u
console.log(typeof u);
let nl = null
console.log(typeof nl);
let o = {}
console.log(typeof o);
let ar = []
console.log(typeof ar);
let f = function(){}
console.log(typeof f);

console.log("--------------------------------------------------------------------------------------------");
/*
Practice Set 5 (Real QA Scenario)

Create variables:

let testCaseId
let testCaseName
let testExecutionStatus
let defectCount
let defectDetails

Choose appropriate data types and print them.*/

let testCaseId = "TC01"
let testCaseName = "DataType"
let testExecutionStatus = "True"
let defectCount = null
let defectDetails = undefined
console.log(testCaseId);
console.log(typeof testCaseId);
console.log(testCaseName);
console.log(typeof testCaseName);
console.log(testExecutionStatus);
console.log(typeof testExecutionStatus);
console.log(defectCount);
console.log(typeof defectCount);
console.log(defectDetails);
console.log(typeof defectDetails);


for (var i = 1; i <= 5; i++) {

}

console.log(i);

for (var i = 1; i <= 5; i++) {
    console.log("Inside:", i);
}

console.log("Outside:", i);