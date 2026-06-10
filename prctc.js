/*Practice Set 1 — Variables + Operators
Create variables:
price = 1200
tax = 18
Tasks:
Calculate total price
Print:
Total price is ___
Check if total price is greater than 1000 */
let price = 1200
let tax = 18
let TotalPrice = price+tax
console.log("Total Price is",TotalPrice)
console.log(TotalPrice>1000)
console.log("--------------------------------------------------------------------")
/*Practice Set 2 — Conditions
Create:
marks = 78
Conditions:
90+ → Grade A
70+ → Grade B
35+ → Pass
Otherwise → Fail */
let marks = 78
if(marks>90)
{
    console.log("Grade A");
    
}
else if(marks>70)
{
    console.log("Grade B");
    
}
else if(marks>35)
{
    console.log("Pass")
}
else
{
    console.log("Fail");
    
}
console.log("--------------------------------------------------------------------")
/*Practice Set 3 — Functions + Parameters
Create function:
function greet(name)
Print:
Hello <name>
Call with:
"Mahesh"
"Anu"
"Ravi" */
function greet(name)
{
    console.log("Hello", name)
}
greet("Mahesh")
greet("Anu")
greet("Ravi")
console.log("--------------------------------------------------------------------")
/*Practice Set 4 — Functions + Return
Create:
function add(a,b)
Return the sum.
Store result in variable and print it.
Call with:
50, 70 */
function add(a,b)
{
    return a+b
}
let sum = add(50,70)
console.log(sum);
console.log("--------------------------------------------------------------------")
/*Practice Set 5 — Boolean Logic
Create:
age = 22
hasID = true
Condition:
If age >= 18 AND hasID is true:
Entry Allowed
Else:
Entry Denied */
let age = 22
let hasID = true
if(age >=18 && hasID)
{
    console.log("Entry Allowed")
}
else
{
    console.log("Entry Denied");
    
}
console.log("--------------------------------------------------------------------")
/*Practice Set 6 — Arrays + Indexing
Create:
let fruits = ["Apple", "Banana", "Mango", "Orange"];
Tasks:
Print first element
Print last element
Print second last element
Print array length*/
let fruits = ["Apple", "Banana", "Mango", "Orange"];
console.log(fruits[fruits.length-3])
console.log(fruits[fruits.length-1])
console.log(fruits[fruits.length-2])
console.log(fruits.length)
console.log("--------------------------------------------------------------------")
/*Practice Set 7 — Functions + Return + Conditions
Create:
function isAdult(age)
If age >= 18:
return true;
Else:
return false;
Call with:
22
15
Store results in variables and print them. */
function isAdult(age)
{
if (age>18)
    {
    return true
    }
else    
{
return false
}
}
let result = isAdult(22)
console.log(result)
results = isAdult(15)
console.log(results)
console.log("--------------------------------------------------------------------")
/*Practice Set 8 — String Indexing
Create:
let name = "Mahesh";
Tasks:
Print first character
Print last character
Print character at index 3
Print string length*/
let name = "Mahesh"
console.log(name[0])
console.log(name[5])
console.log(name[3])
console.log(name.length)

/*🎯 Bonus Challenge (Mini Real-Time Scenario)
Create function:
function login(username, password)
Condition:
If:
username === "admin"
password === "1234"
Print:
Login Successful
Else: */
function login(username, password)
{
    if(username === "admin" && password === "1234")
    {
        return "Login Successfull"
    }
    else
    {
        return "Invalid Credentials"
    }
}
let CorrectCredentials = login("admin", "1234")
let Worng_Credentials = login("admin", "12345")
console.log(CorrectCredentials)
console.log(Worng_Credentials)