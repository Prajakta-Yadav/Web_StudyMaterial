

let StudentInfo = []; 

//inset value 

// push()  --> used for inset /  add Last elemets

StudentInfo.push("Prajkata"); 
StudentInfo.push("Shreya"); 
StudentInfo.push("Shivani");


console.log(StudentInfo); 

// pop( )  --- > Delete / remove last elements 
StudentInfo.pop(); 

console.log(StudentInfo); 

StudentInfo.push("Prachi"); 

console.log(StudentInfo); 


//Shift()   ----> remove first elemnts

console.log(StudentInfo.shift());  //

console.log(StudentInfo); 


//Unshift()   --- Insert First  elements 

console.log(StudentInfo.unshift("Sakshi")); 

console.log(StudentInfo); 

StudentInfo.unshift("Dipti"); 

console.log(StudentInfo); 



// slice()  --> return sliced Array 


let numArray = [10, 20, 30, 40, 50, 60, 70, 80, 90];


let slicednum = numArray.slice(3, 6);

console.log(slicednum);  // 


// Splice ()  --->  remove spliced array and add new item 


let fivenumArray = [10, 20, 30, 40, 50]; 

//fivenumArray.splice(start, deleted Count, new item )

fivenumArray.splice(2, 2 );

console.log(fivenumArray);    

fivenumArray.splice(4, 0, 45, 78, 90); 

console.log(fivenumArray); 

fivenumArray.splice(1, 2, 99, 475); 

console.log(fivenumArray); 



//concat ()   -->   concat two arrays into a single array 


let numset1 = [1, 2, 4];

let numset2 = [6, 7, 9]; 

let mergeArr = numset1.concat(numset2); 

console.log(mergeArr); 


// join()   ---  enter any value for separating elements



let lang = ["java" , "Python", "Php"]; 


let JoinArr = lang.join("************");
console.log(JoinArr); 


console.log(lang); 


///sort()   ---> Sort an Array of Strings alphatical


let charArray = ["a", "b", "d", "c", "z", "k"]; 

console.log(charArray.sort()); 


let NumArray = [34, 67, 78, 4533, 13, 3, 23];

console.log(NumArray.sort((a,b) => a - b)); 



//index of()  --->   return given element index value 


let arr7 = [79, 34, 7898, 23]; 

console.log(arr7.indexOf(34));  



//inclues() ---- > item is present or not 


console.log(arr7.includes(22)); 


// reverse ()  -->  return reverse array 

let arr8 =[1, 2, 3, 4, 5, 6, 7, 8, 9]; 

console.log(arr8.reverse()); 
