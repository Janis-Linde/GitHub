/* 
1. Create a variable named letter initialized to the value 'c'
2. Create a variable named my_string initialized to the 
    value "To learn is to grow"
3. Write a program that returns 
    'Hello my_name, I'm my_age years old.'  
- Create 2 variables: 
my_age, my_name,
- my age is 34
- my name is Luke

Provide your answers as follows:
Part 1:
<your answer>
Part 2:
<your answer>
Part 3:
<your answer>
*/

let letter = "c";
let my_string = "To learn is to grow";

let my_age = 34;
let my_name = "Luke";
let myPitch = "";

function elevatorPitch(myAgeValue, myNameValue){
    myPitch = "Hello " + myAgeValue + ", I'm " + myNameValue + " years old."
    return myPitch;
}
elevatorPitch(34,"Luke");
console.log(elevatorPitch(34,"Luke"));