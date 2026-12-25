

//global scope

var name = "Prachi";

let Fname = "Shivani";

const LName= "Yadav"; 

function Display(){
    console.log(name, Fname, LName); 
     
}

Display();

console.log(name, Fname, LName); 


//Function Scope 

console.log("Functional Scope"); 

function FunDisplay(){
    var num = 100;
    let num1 = 300;
    const num2 = 500; 

    console.log(num, num1, num2);

}

FunDisplay();

//console.log(num1, num2); 



//block scope 

console.log("Block Scope"); 

if(true){
    var number1 = 334373;
    let number2 = 338465;
    const number3 = 784653; 


    console.log(number1, number2, number3); 
}

console.log(number1); 
console.log(number1, number2, number3); 