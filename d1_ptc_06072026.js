/*const testerName = "Mahesh"
const experience = 11.5
const currentSkill = "Manual Testing"
const learningAutomation = true
const targetSalary = 150000

console.log(`My Name is ${testerName}`)
console.log(`I have ${experience} years of IT experience`);
console.log(`My currentskill is ${currentSkill}`);
console.log(`My taget salary is ${targetSalary}`);
console.log(`Am I learning automation? ${learningAutomation}`)*/

/*const statusCode = 200
const responseTime = 1200
const isAuthenticated = true
let isStatusValid = statusCode === 200
let isResponseFast = responseTime < 1000
let isTestPassed = isStatusValid && isResponseFast && isAuthenticated

console.log(isStatusValid)
console.log(isResponseFast)
console.log(isTestPassed)*/

/*const actualStatusCode = 201;
const expectedStatusCode = 201;
const responseTime = 850;
const hasAuthToken = true;
const responseBodyExists = true;
const isStatusCorrect = actualStatusCode === expectedStatusCode
const isPerformanceGood = responseTime <= 1000
const isSecurityValid = hasAuthToken
const isApiTestPassed = isStatusCorrect && isPerformanceGood && hasAuthToken && responseBodyExists

console.log(isStatusCorrect)
console.log(isPerformanceGood)
console.log(isSecurityValid)
console.log(isApiTestPassed)*/


/*const actualStatusCode = 200;
const expectedStatusCode = 201;
const responseTime = 750;
const hasAuthToken = true;
const responseBodyExists = true;

const isStatusCorrect = actualStatusCode === expectedStatusCode
const isPerformanceGood = responseTime <= 750
const isSecurityValid = hasAuthToken
const isApiTestPassed = 
isStatusCorrect && 
isPerformanceGood &&
isSecurityValid &&
responseBodyExists

console.log(isStatusCorrect)
console.log(isPerformanceGood)
console.log(isSecurityValid)
console.log(isApiTestPassed)*/

/*const actualStatusCode = 200;
const expectedStatusCode = 200;
const responseTime = 1200;
const maxResponseTime = 1000;
const hasAuthToken = true;
const responseBodyExists = true;
const errorMessageExists = false;

const isStatusCorrect = actualStatusCode === expectedStatusCode
const isPerformanceGood = responseTime <= maxResponseTime
const isSecurityValid = hasAuthToken
const hasValidResponse = responseBodyExists && !errorMessageExists
const isApiTestPassed = 
isStatusCorrect && 
isPerformanceGood && 
isSecurityValid &&
hasValidResponse

console.log(isStatusCorrect)
console.log(isPerformanceGood)
console.log(isSecurityValid)
console.log(hasValidResponse)
console.log(isApiTestPassed)*/

const statusCode = 500;
const responseTime = 900;
const hasAuthToken = true;
const isRetryAllowed = true;
const isMaintenanceMode = false;
const responseBodyExists = true;

const isStatusSuccessful = statusCode === 200 || statusCode === 201
const isPerformanceGood = responseTime <= 1000
const canRetry = !isStatusSuccessful && isRetryAllowed
const isSystemAvailable = !isMaintenanceMode
const isApiTestPassed = 
(isStatusSuccessful || 
canRetry) && 
isPerformanceGood && 
hasAuthToken && 
isSystemAvailable && 
responseBodyExists

console.log(isStatusSuccessful)
console.log(isPerformanceGood)
console.log(canRetry)
console.log(isSystemAvailable)
console.log(isApiTestPassed)



