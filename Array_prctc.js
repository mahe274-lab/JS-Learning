let a = [1, 2, 3, "Mahesh", "OM", "Anu", true, false, 10.99, -100.11]
/*Practice Set 1
Create:
let colors = ["Red", "Blue", "Green"];
Tasks:
Print first color,Print last color,Print array length*/
let colors = ["Red", "Blue", "Green"]
console.log(colors[0])
console.log(colors[colors.length - 3])
console.log(colors[2])
console.log(colors[colors.length - 1]);
console.log(colors.length);
console.log("------------------------------------------------------")
/*Practice Set 2
Create:
let cities = ["Hyderabad", "Vizag"];
Tasks:
Add "Kakinada" using push(), Print array */
let cities = ["Hyderaba", "Vizag"]
cities.push("Kakinada")
console.log(cities)
console.log("------------------------------------------------------")
/*Practice Set 3
Create:
let numbers = [10,20,30,40];
Tasks:
Remove last element using pop()
Print array */
let numbers = [10,20,30,40]
numbers.pop()
console.log(numbers)
console.log("------------------------------------------------------")
/*Practice Set 4
Create:
let fruits = ["Banana", "Mango"];
Tasks:
Add "Apple" at beginning using unshift()
Remove first element using shift()
Print array after each operation */
let fruits = ["Banana", "Mango"]
fruits.unshift("Apple")
console.log(fruits)
fruits.shift()
console.log(fruits);
console.log("------------------------------------------------------")
/*Practice Set 5
Create:
let students = ["Mahesh", "Anu", "Ravi"];
Tasks:
Check if "Anu" exists
Check if "Kiran" exists
Find index of "Ravi" */
let students = ["Mahesh", "Anu", "Ravi"]
console.log(students.includes("Anu"))
console.log(students.includes("Kiran"))
console.log((students.indexOf("Ravi")))
console.log("------------------------------------------------------")
/*Practice Set 6
Create:
let marks = [90,85,70];
Tasks:
Change second value to 95
Print updated array */
let marks = [90,85,70]
marks[1] = 95
console.log(marks)
console.log("------------------------------------------------------")
console.log("------------------------------------------------------")
console.log("------------------------------------------------------")
console.log("------------------------------------------------------")
