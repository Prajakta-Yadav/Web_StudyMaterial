let student = {
    "name": "Rahul",
    "age": 20,
    "city": "Nagpur",
    "course": "BCA"
};

console.log(student);


let text = '{"name":"Prajakta","age":20}';
let obj = JSON.parse(text);

console.log(obj);

let stud = JSON.stringify(student);

console.log(stud); 
