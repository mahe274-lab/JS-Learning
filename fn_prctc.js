function hello()
{
    console.log("OM SAI RAM")
}
hello()
console.log("--------------------------------------------------------------------");
/*Practice Set 1
Create a function:
sayHello
Print:
Hello JavaScript */
function sayHello() 
{
    console.log("Hello JavaScript")    
}
sayHello()
console.log("--------------------------------------------------------------------");
/*Practice Set 2
Create a function:
showName
Print your name.
Call it twice. */
function showName()
{
    console.log("MaheshAnu");
    
}
showName()
showName()
console.log("--------------------------------------------------------------------");
/*Practice Set 3
Create a function:
showCity
Print your city.
Call it three times. */
function showCity()
{
    console.log("Hyderabad");
        
}
showCity()
showCity()
showCity()
console.log("--------------------------------------------------------------------");
/*Practice Set 4
Create a function:
printMarks
Print:
My marks are 95
Call it once. */
function printMarks()
{
    let marks = 95
    console.log("My marks are",marks);
    
}
printMarks()
console.log("--------------------------------------------------------------------");
/*Practice Set 5
Create a function:
qaMessage
Print:
Testing is important
Call it two times. */
function qaMessage()
{
    let messgae = "Testing is important"
    console.log(messgae)
}
qaMessage()
qaMessage()
console.log("--------------------------------------------------------------------");
/*Practice Set 1
Create:
function showName(name)
Print the name.
Call it with:
"Mahesh"
"Anu" */
function showName(name)
{
    console.log(name)
}
showName("Mahesh")
showName("Anu")
console.log("--------------------------------------------------------------------");
/*Practice Set 2
Create:
function showAge(age)
Print age.
Call it with:
22
35*/
function showAge(age)
{
    console.log(age);
    
}
showAge(22)
showAge(35)
console.log("--------------------------------------------------------------------");
/*Practice Set 3
Create:
function showCity(city)
Print city.
Call it with:
"Hyderabad"
"Kakinada"
"Vizag" */
function showCityy(city)
{
    console.log(city)
}
showCityy("Hyderabad")
showCityy("Kakinada")
showCityy("Vizag")
console.log("--------------------------------------------------------------------");
/*Practice Set 4
Create:
function student(name, marks)
Print both values.
Call with:
("Mahesh", 95)
("Anu", 88) */
function student(name, age)
{
     console.log(name, age);
     
}
student("Mahesh", 95)
student("Anu",88)
console.log("--------------------------------------------------------------------");
/*Practice Set 5
Create:
function login(username, password)
Print both values.
Call with:
("admin", "1234")
("tester", "abcd") */
function login(username, password)
{
    console.log(username, password);
    
}
login("admin", "1234")
login("tester", "abcd")
console.log("--------------------------------------------------------------------");
/*Practice Set (Return Values)
Try these:
1
Function getCity()
Return:
Hyderabad
Store and print. */
function getCity(city)
{
    return city;
}
let cityName = getCity("Hyderabad")
console.log(cityName)
console.log("--------------------------------------------------------------------");
/*function multiply(a,b)
Return multiplication.
Call with:
5,6
Store and print.*/
function multiply(a,b)
{
    return a*b
}
let result = multiply(5,6)
console.log(result)
console.log("--------------------------------------------------------------------");
/*function isAdult(age)
If age >= 18:
return true;
Else:
return false;
Call with:
22
15
Store results and print. */
function isadult(age)
{
    if (age>=18)
    {
        return true
    }
    else
    {
        return false
    }
}
let ageif = isadult(22)
console.log(ageif)
let ageiff = isadult(15)
console.log(ageiff)
console.log("--------------------------------------------------------------------");
console.log("--------------------------------------------------------------------");
console.log("--------------------------------------------------------------------");
console.log("--------------------------------------------------------------------");