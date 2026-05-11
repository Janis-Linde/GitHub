/*
Write a function called CalculateGrade 
that takes one argument: score. 
If score is 90 or above, 
the function should return "A". 
If score is between 80 and 89, 
it should return "B". 
If score is between 70 and 79, 
it should return "C". 
If score is between 60 and 69, 
it should return "D". 
Otherwise, it should return "F".

You should also "print" the output 
rather than returning it 
(be sure to look up the difference!). 
Printing in Javascript is console.log 
(we saw this in the previous Quest).
*/



function calculateGrade(myGrade){
    if (myGrade >= 90) {
        return "A";
    }
    else if (myGrade < 90 && myGrade >=80){
        return "B";
    }
    else if (myGrade < 80 && myGrade >=70){
        return "C";
    }
    else if (myGrade < 70 && myGrade >=60){
        return "D";
    }
    else {
        return "F";
    }
};
let score = prompt("What is your score?")
console.log(calculateGrade(score));