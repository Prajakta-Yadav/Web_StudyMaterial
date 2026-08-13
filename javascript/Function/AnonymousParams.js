/**
 * Function 
 * 1. Normal Function with Function keyword
 * 2. Return, no return, with Parameter, no parameter
 * 3. Anonymous Function
 * 4. Arroe Function
 * 5. IIFE => Immediately Invoked Function Expression
 */

//Anonymous function is stored in variable. 
//Its declared using function keyword. 
// Anonymous function is declared without name. It's often stored in variable or passed as argument. 

//Anonymous function declared with parameter and return values. 
let add = function(num1, num2){
    return num1 + num2;
}

console.log(add(10,20));  //30



//Anonymous function declared without parameter with  return values. 

let state = function(){
    return "hello";        //return statement
}();                 //call without parameter. 

console.log(state);     //hello