
// if   ---> condition true asel tr execute hote 

if(false)
    console.log("I am If block");
    console.log("I am outside if block"); 

    console.log();

    //if else   -->  condition true asel tr if nahitr else execute hote

if(10 >= 5){
    console.log("10 is greater");
}
else{
    console.log("10 is smalle"); 
}

console.log();

//else if    ----> multiple condition check karnyasathi 

let marks = 85; 

if(marks >= 75){
    console.log("You got first class with Distinction");

}else if (marks >= 60){
    console.log("You got first class ")
} else if(marks >= 35){
    console.log("Passed");
} else{
    console.log("failed"); 
}

console.log();

//nested if else   --> ekach veli don vegveglya condition check karaychya asatil 
// outer if true asel tr inner if check karto.. 

let age = 17;
let citizen = true;

if(age >=18){
    if(citizen == true){
        console.log("Eligible to vote")

    }else {
        console.log("Citizenship is required");
    }
} else{
    console.log("Age must be 18 or above");
}