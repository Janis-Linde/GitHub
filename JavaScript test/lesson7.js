/*
Fill in the if statement below such that 
for hours 0-18 the greeting is "good morning" 
and for hours 19-24, the greeting is "good evening":

let hour = new Date().getHours();  // Get the current hour (0-23)
let greeting;                      // Declare the greeting variable

if.....

console.log(greeting);        // Output the greeting
*/

let morningGreeting = "good morning";
let eveningGreeting = "good evening";
let hour = new Date().getHours();

function greeting(myHour){
if (myHour >= 0 && myHour <= 18) {
    morningGreeting;
    return morningGreeting;
    }
    else {
    eveningGreeting;
    return eveningGreeting;
    }
}
    
greeting(hour);
console.log(greeting(hour));
