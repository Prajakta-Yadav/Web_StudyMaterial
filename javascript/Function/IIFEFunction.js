/**
 * Function 
 * 1. Normal Function with Function keyword
 * 2. Return, no return, with Parameter, no parameter
 * 3. Anonymous Function
 * 4. Arrow Function
 * 5. IIFE => Immediately Invoked Function Expression
 */


//IIFE => Immediately Invoked Function Expression
//Its declared using function keyword.
//Its declared without name. stored with variable name or directly executed. 
//Its declared with or without parameter and return value. 

//without name and parameter function 
(function(){
    console.log("This is IIFE function");

})();            //IIFE function call without function name and parameter 


//IIFE function is Stored in variable. without name but with parameter.
//var name          parameter
let sum = (function(a,b){
    return a+b;  //return value
})(10,20);      //function call passed with argument/parameter

console.log(sum);  //print function through variable name


// IIFE function is we execute directly in print statement. 

//without name. but with parameter and return value
console.log((function(a,b){
    return a+b;       //return statement
})(20,20));    //function call without name with parameter. 