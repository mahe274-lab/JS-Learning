for(let element = 1; element <= 6; element++)
{
    if(element === 2)
    {
        continue
    }
    console.log("Validating element", element)
    if(element === 5)
    {
        console.log("Target element found", element);
        break
    }
}

let attempt = 1;
const maxAttempts = 6;
while(attempt <= maxAttempts)
{
    if(attempt === 3)
    {
        attempt++
        continue
    }
    console.log("Processing attempt", attempt);
    if(attempt === 5)
    {
        console.log("Maximum useful attempt reached", attempt);
        break
    }
    attempt++
}


let attemptt = 4;

do
{
console.log("Login attempt", attemptt);
attemptt++
}while(attemptt <=6)