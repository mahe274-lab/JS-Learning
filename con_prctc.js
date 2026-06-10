/*Practice Set 1 (Easy)
Create:
let age = 20;
Check:
If age is greater than 18, print eligible.
Else print not eligible.*/

let age = 20;

if (age > 18)
{
    console.log("Eligible")
}
else
{
    console.log("Not Eligible");
    
}
console.log("----------------------------------------------------------------------------------------------------------------")
/*Practice Set 2
Create:
let marks = 65;
Check:
marks >= 35 → Pass
Else → Fail*/
let marks = 65;
if(marks >= 35)
{
    console.log("PASS");
    
}
else
{
    console.log("FAIL");
    
}
console.log("------------------------------------------------------------------------------------");
/*Practice Set 3 (else if)
Create:
let marks = 82;
Conditions:
90+ → Grade A
70+ → Grade B
35+ → Pass
Otherwise → Fail */

let markss = 82
if(markss>=90)
{
    console.log("GRADE A");
    
}
else if(markss>= 70)
{
    console.log("GRADE B");
    
}
else if(markss>= 35)
{
    console.log("PASS");
    
}
else
{
    console.log("FAIL");
}   
console.log("--------------------------------------------------------------------------------------------------")
/*Practice Set 4 (Logical Operators)
Create:
let age = 22;
let hasID = true;
Check:
If age >= 18 AND hasID is true
Print:
Entry Allowed
Else:
Entry Denied */
let ages = 22;
let hasID = true;
if (ages>= 18 & hasID=== true) 
{
console.log("Entry Allowed")    
}
else
{
    console.log("Entry Denied");
    
}
console.log("-------------------------------------------------------------------------------------------------------------")
/*Practice Set 5 (Switch)
Create:
let day = 4;
Use switch:
1 → Monday
2 → Tuesday
3 → Wednesday
4 → Thursday
Default → Invalid Day */
let day = 4;

switch (day) {
    case 1:
        console.log("Monday");
              
        break;
    case 2:
        console.log("Tuesday");
        break;
    case 3:
        console.log("Wednesday");
        break;
    case 4:
        console.log("Thursday");
        break;
    default:
        console.log("Invalid Day")
        break;
}
console.log("--------------------------------------------------------------------------------------")
/*Practice Set 1 - > Nested IF
let age = 20;
let hasID = true;
Logic:
If age >= 18
If hasID is true
Print "Allowed"
Else
Print "ID Required"
Else
Print "Under Age"*/
let agge = 20;
let hasId = true;
if (age >= 18)
{
    if(hasId === true)
    {
        console.log("Entry ALlowed")
    }
    else
    {
        console.log("ID is required")
    }
}
else
{
    console.log("Print Under Age")
}
console.log("-------------------------------------------------------------------------------------")
/*Practice Set 2
let username = "admin";
let password = "1234";
Logic:
If username is "admin"
If password is "1234"
Print "Login Successful"
Else
Print "Invalid Password"
Else
Print "Invalid Username" */
let userName = "admin";
let password = "1234"
if(userName === "admin")
{
if(password === "1234")
{
    console.log("Login Successful");
    
}
else
{
    console.log("Invalid Password");
    
}
}
else
{
    console.log("Inbalid UserName");
    
}
console.log("---------------------------------------------------------------------------------------")
/*Practice Set 3 (QA Scenario)
let buildAvailable = true;
let smokePassed = false;
Logic:
If buildAvailable
If smokePassed
Print "Run Regression"
Else
Print "Fix Critical Issues"
Else
Print "Build Not Available"*/
let buildAvaialble = true;
let smokePassed = false;
if(buildAvaialble)
{
    if(smokePassed)
    {
        console.log("Run Regression");
    }
    else
    {
        console.log("Fix Critical Issues");        
    }
}
else
{
 console.log("Build Not Available");  
}