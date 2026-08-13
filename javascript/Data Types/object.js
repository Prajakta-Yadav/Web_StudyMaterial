let person = {
    name : "Prajakta",
    age: 23,
    city:"Pune",
    isStudent: true
};

console.log(person);
console.log(typeof(person));
console.log(typeof(person.name));

//Array is a pointer and pointer is a array. '.' (.) means we can access pointer. 
let Name = person.name;
console.log(Name);

let Age = person["age"];
console.log(Age);
