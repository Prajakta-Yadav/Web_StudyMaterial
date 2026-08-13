/**
 * Function 
 * 1. Normal Function withb Function keyword
 * 2. Return, no return, with Parameter, no parameter
 * 3. Anonymous Function
 * 4. Arrow Function
 * 5. IIFE => Immediately Invoked Function Expression
 */

//Traditional function declaration using function keyword. 
//Its declared using function name, parameter and retun value. 
function Calc(no1, no2){
    console.log(no1 + no2);
}

let num1 = 200;
let num2 = 50;

Calc(num1, num2);  //250

//return function with parameter
function Cal(num1, num2){
    return num1 + num2;
}
let result = Cal(100, 50);  //150
console.log(result);


// function declared without parameter and return value

function hello(){
    console.log("Hello From Function");
}

hello();  //function call with name without parameter



//Anonymous Parameter function. function is stored in variable. 
// Anonymous function is without name. often stored in variable or passed as argument.