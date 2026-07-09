// // const isLoginSuccessful = true;
// // const userRole = "tester";
// // const isAccountActive = true;
// // const hasDashboardPermission = false;
// // if(!isLoginSuccessful)
// // {
// //     console.log("Login failed");
// // }
// // else if(!isAccountActive)
// // {
// //     console.log("Account inactive");
// // }
// // else if(userRole === "Admin" || hasDashboardPermission)
// // {
// //     console.log("Dashboard access granted");
// // }
// // else
// // {
// //     console.log("Dashboard access denied");
// // }

// // const statusCode = 500;
// // const retryCount = 3;
// // const maxRetries = 3;
// // const isServerAvailable = true;
// // if(statusCode === 200)
// // {
// //     console.log("API request successful");
// // }
// // else if(statusCode === 500 && isServerAvailable && retryCount < maxRetries)
// // {
// //     console.log("Retry request");
// // }
// // else
// // {
// //     console.log("Stop retrying");
// // }

// /*LOOPS*/

// // for(let i = 1; i<=10; i++)
// // {
// //     console.log(i)
// // }

// // for(let i =2; i<=20; i+= 2)
// // {
// //     console.log(i);
// // }
// /*Even & Odd Printing*/
// // for(let i = 1; i<=10; i++)
// // {
// //     if(i%2 === 0)
// //     {
// //         console.log("Even", i);
// //     }
// //     else
// //     {
// //         console.log("ODD", i);
// //     }
// // }

// /*Validating 5 menu Items */
// for(let i =1; i<=5; i++)
// {
//     console.log("Validating menu item ", i)
// }
// /*API-style loop practice*/

// for(let a = 1; a<= 3; a++)
// {
//     console.log("Sending API request - Attempt ", a);
    
// }

// // const successfulAttempt = 3
// // for(let Attempt = 1; Attempt<=5; Attempt++)
// // {
// //     if(Attempt < successfulAttempt)
// //     {
// //         console.log("API request failed - Attempt", Attempt);
        
// //     }
// //     else if(Attempt === successfulAttempt)
// //     {
// //         console.log("API request successful - Attempt", Attempt);
        
// //     }
// //     else
// //     {
// //         console.log("API request attempt", Attempt);
        
// //     }
// // }

// const successfulAttempt = 3
// for(let attempt = 1; attempt <= 5; attempt++)
// {
//     if(attempt === successfulAttempt)
//     {
//         console.log("Success - Attempt", attempt);
//     }
//     else
//     {
//         console.log("Failed - Attempt", attempt);
//     }
// }

// for(let item = 1; item <= 7; item++)
// {
//     console.log("Checking menu item ", item )
//     if(item === 5)
//     {
//         console.log("Target menu item found");
//         break
//     }
// }

// for(let at = 1; at <= 5; at++)
// {
//     if(at === 2)
//     {
//         continue
//     }
//     console.log("Sending API request - Attempt", at)
// }

// for(let menuItem = 1; menuItem <= 8; menuItem++)
// {
//     if(menuItem === 3)
//     {
//         continue
//     }
//     console.log("Validating menu item", menuItem);
//     if(menuItem === 6)
//     {
//         console.log("Target item found");
//         break
//     }    
// }

// let element =1
// while(element <=5)
// {
//     console.log("Checking UI element", element);
//     element++
// }

// let Attempt = 1
// while(Attempt <= 5)
// {
//     console.log("Sending API request - Attempt", Attempt)
//     if(Attempt === 3)
//     {
//         break
//     }
//     Attempt++
// }

// let uiElement = 1
// while(uiElement <= 6)
// {
//     if(uiElement ===4)
//     {
//         uiElement++
//         continue
//     }
//     console.log("Checking UI element", uiElement)
//     uiElement++
// }

// let att = 1
// while(att <= 5)
// {
//     if(att === 2)
//     {
//         att++
//         continue
//     }
//     console.log("Processing API Attempt", att);
//         if(att === 4)
//     {
//         break
//     } 
//     att++
// }

// /*Do while */

// let atempt = 1;

// do
// {
// console.log("Checking login attempt", atempt)
// atempt++
// }
// while(atempt <=3)

// let itm = 5
// do
// {
//     console.log("Checking item", itm)
//     itm++
// }
// while(itm<=3)


// let attempt = 1;
// const maxAttempts = 5;
// const successfulAttempt = 3;

// while(attempt <= maxAttempts)
// {
//     if(attempt < successfulAttempt)
//     {
//         console.log("API request failed - Attempt", attempt)
//         attempt++
//     }
//     if(attempt === successfulAttempt)
//     {
//         console.log("API request successful - Attempt", attempt)
//         break
//     }
// }

// let attempt = 1;
// const maxAttempts = 5;
// const successfulAttempt = 3;

// while (attempt <= maxAttempts) {
//     if (attempt === successfulAttempt) {
//         console.log("API request successful - Attempt", attempt);
//         break;
//     } else {
//         console.log("API request failed - Attempt", attempt);
//     }

//     attempt++;
// }

// for(let uiElement = 1; uiElement <= 8; uiElement++)
// {
    
//     if(uiElement === 2)
//     {
//         continue
//     }
//     console.log("Validating UI element", uiElement)
//     if(uiElement === 6)
//     {
//         console.log("Target element found", uiElement)
//         break
//     }
    
// }

// let attempt = 1;
// const maxAttempts = 5;
// const successfulAttempt = 4;

// while(attempt <= maxAttempts)
// {
//     if(attempt === 2)
//     {
//         attempt++
//         continue
//     }
//     console.log("Sending API request - Attempt", attempt)
//     if(attempt ===successfulAttempt)
//     {
//         console.log("API request successful", attempt);
//         break
//     }
//     attempt++
// }

for(let uiElement = 1; uiElement <= 7; uiElement++)
{
    if(uiElement === 3)
    {
        continue
    }
        console.log("Validating UI element", uiElement)
    if(uiElement === 5)
    {
        console.log("Critical element validation passed", uiElement);
    }
    if(uiElement === 7)
    {
        console.log("Final element reached", uiElement)
        break
    }
}