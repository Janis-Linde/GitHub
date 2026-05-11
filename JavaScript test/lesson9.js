/*
Write a function called compareNumbers that 
takes two arguments: num1 and num2. 
The function should return:

"num1 is greater" if num1 is greater than num2.
"num2 is greater" if num2 is greater than num1.
"Both are equal" if num1 and num2 are equal.
*/

let num1 = 0;
let num2 = 1;

function compareNumbers(myNum1,myNum2){
    if (myNum1 > myNum2){
        return myNum1 + " is greater";
    }
    else if (myNum1 < myNum2){
        return myNum2 + " is greater";
    }
    else {
        return "Both are equal";
    }
}

num1 = prompt("What is your 1st number?");
num2 = prompt("What is your 2nd number?");

console.log(compareNumbers(num1,num2));
