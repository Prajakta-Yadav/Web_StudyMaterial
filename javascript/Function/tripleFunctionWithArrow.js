//Triple Function with Arrow. 
/**
 * a chain of functions that are nested callbacks (a classic pattern in JavaScript often called callback chaining or callback hell when it gets too deep).
 * 
 *Each function takes another function as an argument and calls it later — this is called a callback.

This pattern allows you to control execution order without directly nesting function calls.

The arrow functions ()=> ... are anonymous callbacks that tell the program what to do next.
 */

function wakeUp(next){
    console.log("In function wake up");
    next();
}

function breakFast(TeaCoffee){
    console.log("IN function Breakfast");
    TeaCoffee();
}

function goToCollege(Bike){
    console.log("In function Go to Collage");
    Bike();
}

function lunchBreak(){
    console.log("In college Lunch Break");
}

wakeUp(()=> breakFast(()=>goToCollege(()=>lunchBreak())));



// local variable code here can NOT use carName

function myFunction() {
  let carName = "Volvo";    //local variable define inside function. 
  // code here CAN use carName
}

// code here can NOT use carName


let carName = "Volvo"; //global variable define outside function.
// code here CAN use carName

function myFunction() {
       console.log(carName);  //function can access global variable.
} 

myFunction();  //function call