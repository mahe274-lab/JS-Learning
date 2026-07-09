/*const actualStatusCode = 201
const expectedStatusCode = 201
const responseTime = 1100
const maxResponseTime = 1000
const hasAuthToken = true
const responseBodyExists = true
const isMaintenanceMode = false

const isStatusCorrect = actualStatusCode === expectedStatusCode
const isPerformanceGood = responseTime <= maxResponseTime
const isSecurityValid = hasAuthToken
const isSystemAvailable = !isMaintenanceMode
const isApiTestPassed = 
isStatusCorrect && 
isPerformanceGood && 
isSecurityValid && 
isSystemAvailable && 
responseBodyExists

console.log(isStatusCorrect);
console.log(isPerformanceGood);
console.log(isSecurityValid);
console.log(isSystemAvailable);
console.log(isApiTestPassed);*/

/*const statusCode = 401;
const hasRefreshToken = true;
const isAccountLocked = false;
const responseTime = 700;
const maxResponseTime = 1000;

const isUnauthorized = statusCode === 401
const canRefreshSession = isUnauthorized && hasRefreshToken
const isAccountAccessible = !isAccountLocked
const isPerformanceGood = responseTime <= maxResponseTime
const canContinueTest = 
(!isUnauthorized || canRefreshSession) && 
isAccountAccessible && 
isPerformanceGood

console.log(isUnauthorized)
console.log(canRefreshSession);
console.log(isAccountAccessible);
console.log(isPerformanceGood);
console.log(canContinueTest);*/

/*const statusCode = 404
if (statusCode === 200)
{
    console.log("API test passed");
    
}
else
{
    console.log("API test failed");
    
}


const responseTime = 1800

if(responseTime <= 1000)
{
    console.log("Fast"); 
}
else if(responseTime <= 2000)
{
    console.log("Acceptable");
}
else
{
    console.log("Slow");
}*/

/*const statusCode = 200;
const responseTime = 900;
const hasAuthToken = true;
if(statusCode === 200 && responseTime <= 1000 && hasAuthToken)
{
    console.log("API test passed");
    
}
else
{
    console.log("API test failed");
}*/

/*const statusCode = 401;
const hasRefreshToken = true;
if(statusCode === 200)
{
    console.log("Request successful");
}
else if(statusCode === 401 && hasRefreshToken)
{
    console.log("Refresh session");
}
else
{
    console.log("Request failed");
}*/

/*const statusCode = 200;
const hasAuthToken = true;
if (statusCode === 200) {
    console.log("Status is successful");

    if (hasAuthToken) {
        console.log("Authentication is valid");
    }
}*/
/*const isLoggedIn = true;
const userRole = "admin";
if(isLoggedIn)
{
    console.log("User LoggedIn");
    
if(userRole === "admin")
{
    console.log("User Role Matched Successfully");
    console.log("Admin dashboard access granted");    
}
}*/

/*const statusCode = 200;
const responseBodyExists = true;
const hasUserId = true;
if(statusCode === 200){
    console.log("Status is correcr");
    if(responseBodyExists){
        console.log("Response Body Exists");
        if(hasUserId){
            console.log("UserID Exists");
            console.log("API validation completed successfully");  
        }
    } 
}*/

// const statusCode = 401;
// const hasRefreshToken = true;
// const isAccountLocked = false;
// if(statusCode === 200 && !isAccountLocked)
// {
//     console.log("Access granted");
// }
// else if(statusCode === 401 && hasRefreshToken)
// {
//     console.log("Refresh session");
// }
// else
// {
//     console.log("Access denied");
// }

// const statusCode = 200;
// const responseTime = 1300;
// const maxResponseTime = 1000;
// const hasAuthToken = true;
// const responseBodyExists = true;
// const isMaintenanceMode = false;
// if(isMaintenanceMode)
// {
//     console.log("System under maintenance");    
// }
// else if(statusCode === 200 && hasAuthToken && responseBodyExists)
// {
// console.log("System is Active");
// if(responseTime <= maxResponseTime)
// {
//     console.log("API test passed");
// }
// else
// {
//     console.log("API functional validation passed, but performance failed");
// }
// }
// else
// {
//     console.log("API test failed");
// }

// const loginStatus = 200;
// const userRole = "tester";
// const isAccountActive = true;
// const hasPermission = false;
// if(loginStatus === 200 && isAccountActive)
// {
//     console.log("Status is correct and Account Active");
//     if(userRole ==="admin" || hasPermission)
//     {
//         console.log("Dashboard access granted");
//     }
//     else
//     {
//         console.log("Insufficient permission");
//     }
// }
// else
// {
//     console.log("Login or account validation failed");
// }

// const statusCode = 500;
// const retryCount = 2;
// const maxRetries = 3;
// const isServerAvailable = true;
// const responseBodyExists = false;
// if(statusCode === 200 && responseBodyExists)
// {
//     console.log("API test passed");
// }
// else if(statusCode === 500 && isServerAvailable && retryCount < maxRetries)
// {
//     console.log("Retry API request");
// }
// else
// {
//     console.log("API test failed permanently");
// }

const statusCode = 401;
const hasAccessToken = false;
const hasRefreshToken = true;
const isAccountLocked = false;
const responseTime = 800;
const maxResponseTime = 1000;
if(isAccountLocked)
{
    console.log("Account locked")
}
else if(statusCode === 200 && hasAccessToken)
{
    console.log("Status is correct and Has Token");
    if(responseTime <= maxResponseTime)
    {
        console.log("API test passed");
    }
    else
    {
        console.log("Performance test failed");
    }
}
else if(statusCode === 401 && !hasAccessToken && hasRefreshToken)
{
    console.log("Refresh access token");
}
else
{
    console.log("Authentication failed");
}