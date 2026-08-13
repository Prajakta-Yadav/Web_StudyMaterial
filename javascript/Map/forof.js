let student = new Map([
    ["name", "John"],
    ["age", 20],
    ["city", "Pune"],
    ["pincode", 411057]    
])

//console.log(student);

student.set("Prajakta", 23, "Karad", 412316);
console.log(student);
//Accessing Map elements using for...of loop
for(let[key,value] of student){
    console.log(key, ":", value);
}

//forEach() method

student.forEach((key, value) => {
    console.log(key, ":", value);
})


student.set("Prajakta", 23, "Karad", 412316);
console.log(student);

student.forEach((key, value) => {
    console.log(key, ":", value);
})