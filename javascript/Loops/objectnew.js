let student =[
    { name: "Amit", Marks: 78},
    { name: "Raj", Marks:76},
    { name: "Shiva", Marks:98}

];

//Default (,) separated array values separate out
for(let std of student){
    console.log(std.name, "Has Scored", std.Marks); //in for of loop does need to + or concat(). use , two print same line output.
}