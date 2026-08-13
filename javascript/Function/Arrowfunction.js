/**
 * Function 
 * 1. Normal Function with Function keyword
 * 2. Return, no return, with Parameter, no parameter
 * 3. Anonymous Function
 * 4. Arrow Function
 * 5. IIFE => Immediately Invoked Function Expression
 */

function normalFun(){
    console.log("This is Normal Function");

}
normalFun();

//Arrow Function declared without using Function keyword. 
//Its declared with or without parameter. 
//Its declared with function name. 
//function call with function name. 
//with return value or without return. 

//function name  without parameter        print state
let arrowFun =    () =>  console.log("This is Arrow function");

arrowFun();   //funcction  call with function name. without parameter


//function name  with parameter  return
let sum =     (a,b) =>           a+b ;

console.log(sum(12345, 1234));  //function call with parameter.





// with return 

function addition(a,b){
    return a + b;
}

console.log(addition(30,40));
