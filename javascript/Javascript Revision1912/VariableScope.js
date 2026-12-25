

var a = 200;
let b = 300;
const d = 40;

console.log(a, b, d);  //200 300 40

function globalscope(){
    console.log( "globalScope", a, b, d); //

}

let clgname: string = "SSIET"

globalscope(); 

function localScope(){
    var e = 200;
    let h = 300;
    const k = 40;

console.log( "localScope", e, h, k); // 
}
localScope(); 

//console.log( "globalScope", e, h, k);  // 



if (true){
    var name = "ABC";
    let firstname = "XYZ";
    const username = "jkl"; 

}

//console.log(name, firstname, username); 

console.log(name); 
//console.log(firstname); 



//hoisting ---> start declaration process before execution... 

// here it assume var before... then print undefined .. cause they not find value .. 

console.log(before);

var before = "Before declare  I am present"; 

console.log(beforeconst); 

let beforeconst = "I am let before" ; 

console.log(beforelet); 

let beforelet = "I am let before" ; 