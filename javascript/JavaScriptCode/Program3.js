
//for -->  jevha iteration count mahit asato
for(let i=0; i<=10; i++){
    console.log(i);
}

//while  --> joparynt condition true asate toparynt execute hote

let num = 10; 
while(num >= 0){
    console.log(num);
    num--;
}


//do while --> when loop execute once

do{
    console.log("1. Home page \n 2. About page");
} while(false)


let i = 1; 

do{
    console.log(i);
    i++;
} while(i >= 5)




console.log();

/**
 * for (let key in object){
 *   statement
 * }
 * 
 * object madhil keys kinva values access sathi use kartat
 * 
 */

let student = {

    name: "Prajakta",
    age: 25,
    city : "sangli"
};

for(let key in student){
    console.log(key + ": " + student[key]);
}


let name = "Prajakta";

for(let n of name){
    console.log(n); 
}


let fruits = ["Apple", "Pineapple", "Mango"];

for(let f of fruits){
    console.log(f); 
}

for(let s in fruits){
    console.log(s); 
}

let color = ["red"]; 

for (let c of color){
    console.log(c); 
}