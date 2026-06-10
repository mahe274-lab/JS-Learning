// /*obj Syntax
// let objname = 
// {
//     key1 : value1,
//     key2 : value2
// }*/
// /*Practice Set 1
// Create:
// let person = {
//     name: "Mahesh",
//     age: 22,
//     city: "Hyderabad"
// };
// Tasks:Print name,Print age,Print city */
// let person = {
//     name: "Mahesh",
//     age: 22,
//     city: "Hyderabad"
// };
// console.log(person.name)
// console.log(person.age);
// console.log(person.city);
// console.log("--------------------------------------------------------------");
// /*Practice Set 2
// Create:
// let student = {
//     name: "Anu",
//     marks: 88,
//     passed: true
// };
// Tasks:Print marks,Print passed status,Print datatype of student */
// let student = {
//     name: "Anu",
//     marks: 88,
//     passed: true
// };
// console.log(student.marks)
// console.log(student.passed)
// console.log(typeof(student))
// console.log("---------------------------------------------------------");
// /*Practice Set 3
// Create:
// let employee = {
//     id: "EMP01",
//     name: "Mahesh",
//     salary: 50000
// };
// Tasks:Change salary to 60000, Print complete object */
// let employee = {
//     id: "EMP01",
//     name: "Mahesh",
//     salary: 50000
// }
// employee.salary = 60000
// console.log(employee)
// console.log("--------------------------------------------------------------")
// /*Practice Set 4
// Create:
// let mobile = {
//     brand: "Samsung",
//     price: 25000
// };
// Tasks:Add new property:color: "Black", Print object */
// let mobile = 
// {
//     brand: "Samsung",
//     price: 25000
// }
// mobile.color = "Black"
// console.log(mobile);
// console.log("--------------------------------------------------------------")
// /*Practice Set 5 (QA Scenario)
// Create:
// let testCase = {
//     id: "TC001",
//     name: "Login Test",
//     status: "Pass"
// };
// Tasks:Print id, Print name,Print status*/
// let testCase = {
//     id: "TC001",
//     name: "Login Test",
//     status: "Pass"
// };
// console.log(testCase.id);
// console.log(testCase.name);
// console.log(testCase.status);
//Objects + Functions
/*Practice Set 1
Create:
let car = {
    brand: "Hyundai",
    model: "i20"
};
Create function:showCar(car),Print:brand,model */
let car = {
    brand: "Hyundai",
    model: "i20"
}
function showCar(car)
{
    return car
}
//let result = showCar(car)
console.log(car.brand)
console.log(car.model)
console.log("--------------------------------------------------------------")
/*Practice Set 2
Create:
let mobile = {
    brand: "Samsung",
    price: 25000
};
Create function: showMobile(mobile)
Print:brand, price */
let mobile = {
    brand: "Samsung",
    price: 25000
};
function showMobile(mobile)
{
    return mobile
}
console.log(mobile.brand);
console.log(mobile.price);
console.log("--------------------------------------------------------------")
/*Practice Set 3
Create:
let employee = {
    id: "EMP01",
    salary: 60000
};
Create function:getSalary(employee)
Return salary.
Store result and print it. */
let employee = {
    id: "EMP01",
    salary: 60000
};
function getSalary(employee)
{
    return employee
}
let result = getSalary(employee)
console.log(result.salary)
console.log("--------------------------------------------------------------")
/*Practice Set 4
Create:
let student = {
    name: "Anu",
    marks: 95
};
Create function:
isPassed(student)
If marks >= 35:
return true;
Else:
return false;
Store result and print it. */
let student = {
    name: "Anu",
    marks: 95
};
function isPassed(student)
{
    if (student.marks >= 35)
    {
        return true
    }
    else
    {
        return false
    }
}
let status = isPassed(student)
console.log(status)
/*Practice Set 5 (QA Scenario)
Create:
let testCase = {
    id: "TC001",
    status: "Pass"
};
Create function:showTestCase(testCase)
Print:id,status */
let testCase = {
    id: "TC001",
    status: "Pass"
};
function showTestCase(testCase)
{
    return testCase
}
let ts = showTestCase(testCase)
console.log(ts.id);
console.log(ts.status);
console.log("--------------------------------------------------------")
/*Practice 1
let book = {
    title : "JavaScript Basics",
    pages : 200
}
Create function:getTitle(book)
Return title. Store in variable and print. */
let book = {
    title : "JavaScript Basics",
    pages : 200
}
function getTitle(book)
{
    return book.title
}
let title = getTitle(book)
console.log(title);
console.log("--------------------------------------------------------")
/*Practice 2
let movie = {
    name : "Bahubali",
    rating : 9
}
Create function:getRating(movie)
Return rating.Store in variable and print.*/
let movie = {
    name : "Bahubali",
    rating : 9
}
function getRating(movie)
{
    return movie.rating
}
let movieRating = getRating(movie)
console.log(movieRating);
console.log("--------------------------------------------------------")
/*Practice 3
let student = {
    name : "Anu",
    marks : 95
}
Create function:isPassed(student)
If marks >= 35
return true;
Else
return false;
Store result and print. */
let students = {
    name : "Anu",
    marks : 95
}
function isPassed(students)
{
    if (students.marks>= 35)
    {
        return true
    }
    else
    {
        return false
    }
}
let st = isPassed(students)
console.log(st);

console.log("--------------------------------------------------------")
/*Real QA-style Practice
Example:
let testCases = [
    {
        id : "TC001",
        status : "Pass"
    },
    {
        id : "TC002",
        status : "Fail"
    }
];*/
let testCases = [
    {
        id : "TC001",
        status : "Pass"
    },
    {
        id : "TC002",
        status : "Fail"
    }
];
//print all test case IDs
for (let t = 0; t < testCases.length; t++)
{
    console.log(testCases[t].id)
    console.log(testCases[t].status)
    console.log(testCases[t].status === "Fail")
}
console.log(testCases.length)

//print all statuses
//count passed test cases
//find failed test cases

ī