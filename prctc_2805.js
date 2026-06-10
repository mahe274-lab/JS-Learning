/*Practice Set 1 — Shopping Cart
Create:
let cart = ["Milk", "Bread", "Eggs"];
Tasks:
Add "Butter",Remove last item,Print:first item,last item,cart length,Check if "Eggs" exists*/
console.log("------------------------------------------------------------------------------")
let cart = ["Milk","Bread","Eggs"]
cart.push("Butter")
console.log(cart);
cart.pop()
console.log(cart);
console.log(cart[0]);
console.log(cart[2]);
console.log(cart.includes("Eggs"))
console.log("------------------------------------------------------------------------------")
/*Practice Set 2 — Student Result System
Create function:
function checkResult(marks)
Conditions:
90+ → "Distinction",70+ → "First Class",35+ → "Pass",Otherwise → "Fail"
Return the result.
Call with:95,72,20
Store and print outputs. */
console.log("------------------------------------------------------------------------------")
function checkresult(marks)
{
    if(marks > 90)
    {
        return "Distinction"
    }
    else if(marks > 70)
    {
        return "First Class"
        
    }
    else if(marks > 35)
    {
        return "Pass"
    }
    else
    {
        return "Fail"
    }
}
let result = checkresult(95)
console.log(result);
let result1 = checkresult(72)
console.log(result1);
let result2 = checkresult(20)
console.log(result2);
console.log("------------------------------------------------------------------------------")
/*Practice Set 3 — Login Validation
Create function: function validateLogin(username, password)
Conditions:
If username is empty: return "Username Required"
Else if password is empty:
return "Password Required"
Else if credentials are:
admin
1234
Return: Login Successful
Else: Invalid Credentials
Call with different combinations.*/
function validateLogin(username, password)
{
    if(username === "" && password ==="1234")
    {
        return "Username Required"
    }
    else if(username ==="admin" &&password === "")
    {
        return "Password Required"
    }
    else if(username ==="admin" && password === "1234")
    {
        return "Login Successful"
    }
    else
    {
        return "Invalid Credentials"
    }
}
let sc1 = validateLogin("", "1234")
console.log(sc1);
let sc2 = validateLogin("admin", "")
console.log(sc2);
let sc3 = validateLogin("admin", "1234")
console.log(sc3);
let sc4 = validateLogin("admin1", "12344")
console.log(sc4);
console.log("------------------------------------------------------------------------------")
/*Practice Set 4 — Array Update
Create:
let employees = ["Mahesh", "Anu", "Ravi"];
Tasks:
Change "Ravi" to "Kiran"
Add "Uma"
Remove first employee
Print final array */
let employess = ["Mahesh", "Anu", "Ravi"]
employess[2] = "Kiran"
console.log(employess)
employess.push("Uma")
console.log(employess)
employess.shift()
console.log(employess)
console.log("------------------------------------------------------------------------------")
/*Practice Set 5 — Function + Array
Create function: function showLastElement(arr)
Return the last element of array.Example: showLastElement(["A","B","C"])
Should return: C */
function showLastElement(arr)
{
    arr = ["A","B","C"]
    return arr[2]
}
let lastElement = showLastElement()
console.log(lastElement)
console.log("------------------------------------------------------------------------------")
/*Practice Set 6 — Real QA Scenario
Create:
let testCases = ["Login", "Search", "Payment"];
Tasks:
Check if "Search" exists
Find index of "Payment"
Add "Logout"
Print final array length */
let testCases = ["Login", "Search", "Payment"]
console.log(testCases.includes("Search"))
console.log(testCases.indexOf("Payment"))
testCases.push("Logout")
console.log(testCases)
console.log("------------------------------------------------------------------------------")
/*Practice Set 7 — Nested If
Create:
let isLoggedIn = true;
let isSubscribed = false;
Logic:
If logged in
If subscribed
Print "Premium Access"
Else
Print "Buy Subscription"
Else
Print "Please Login"*/
let isLoggedIn = true;
let isSubscribed = false;
if(isLoggedIn)
{
    if(isSubscribed)
    {
        console.log("Premium Access");
        
    }
    else
    {
        console.log("Buy Subscription");
        
    }
}
else
{
        console.log("Please Login");
}
console.log("------------------------------------------------------------------------------")
/*Practice Set 8 — String + Indexing
Create:
let movie = "Interstellar";
Tasks:
Print first character
Print last character
Print movie length
Print character at index 4 */
console.log("------------------------------------------------------------------------------")
let movie = "Interstellar";
console.log(movie[0])
console.log(movie[movie.length -1]);
console.log(movie.length);
console.log(movie[4]);
console.log("------------------------------------------------------------------------------")
/* */
console.log("------------------------------------------------------------------------------")
console.log("------------------------------------------------------------------------------")
