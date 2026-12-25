
// for 

//  for(initialiation; condition; increment/ decrement)


for(let i = 0; i<10; i++){
     console.log(i); 
}

// while ---> joparynt condition true toparynt loop execute honar

let num = 5;
while(num <= 10){
    console.log(num); 
    num++; 
}


// do while ---> execute loop once 


do{
    console.log("1. Home page \n 2. About page"); 
} while(false)



// for in loop 


let student = {
    name: "Prajakta",
    age : 26,
    clg: "SSIET"
}; 

for(let i in student){
    console.log( i +  ":" + student[i]);
}


// for of -- > Array madhil value access 

let name = "Prajakta"; 

for(let n of name){
    console.log(n); 
}

let color = ["red", "Pink", "Green"];

for(let c of color){
    console.log(c); 
}

