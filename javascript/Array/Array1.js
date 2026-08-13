let name = ["Fork", "Infosystem", "karad", 10, false];

console.log(name);

name.push("Patil");
console.log(name);

name.pop();
console.log(name);

name.unshift("karad");
console.log(name);
console.log(name[2]);

name.shift();
console.log(name);

let number1 =[10, 20, 30];
let number2 =[40, 50,60];

let result = number1.concat(number2);
console.log(result);

let str = ["Apple", "Banana", "Cherry"];
console.log(str);

let strjoin = str.join("---");
console.log(strjoin);

console.log(str.reverse())

console.log(str.sort()); 

let fruits = ["Banana", "Apple", "Cherry", "Pineapple", "Tomato"]; 
console.log(fruits);
console.log(fruits.sort());

let slicedFruits = fruits.slice(2, 5);
console.log(slicedFruits);
console.log(fruits);

let splicedArray = fruits.splice(2,3);
console.log(splicedArray);

console.log("hello");
console.log(fruits);

let splicedArray1 = fruits.splice(3, 4);
console.log(splicedArray1);

/**
 * push => last element add
 * pop => last element remove
 * unshift => first element add
 * shift => remove first element
 * indexOf => return index
 * includes => checks value present or not in array
 * slice => slice(start, end) => returns sliced array
 * splice => splice(start, deleted count, newitem)
 * concat => merge Two Arrays
 * join => enters <any value> for separating
 * reverse => reverse array
 * sort => alphabetically sort
 */
