
//if 

if(true){
    console.log("i am if block"); 
}

if(false){
    console.log("i am  if block");
    console.log("i am  outside if block");

}



console.log();


//if else

let num = 200;

if(num >= 100){
    console.log("100"); 
}else {
    console.log(" not 100"); 
}

// else if 


let marks = 30; 

if(marks >= 75){
    console.log("first class with distinction");
} else if(marks >= 60){
    console.log("first class");
} else if(marks >= 35){
    console.log("pass");
} else {
    console.log("fail"); 
}



//nested if else


let age = 20; 

let citizen = false; 

if (age >= 18){
    if (citizen == true){
        console.log("eligible to vote"); 
    }
    else{
        console.log("citizenship is required"); 
    }
} else {
    console.log(" age is above 18"); 
}