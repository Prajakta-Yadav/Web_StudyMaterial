

let nums = [10, 20, 30, 40, 50]; 

console.log(nums); 


for(let i in nums){

    console.log("i: " + i + " " + nums[i]); 
}



let DynamicArr = ["Prajakta",  2000, true, null];

console.log(DynamicArr); 


let arr = new Array (1, 2, 3); 

console.log(arr); 




// Accessing elements

console.log(nums[3]);

console.log(nums[5]);


console.log(nums.length);


//indexing  start from 0   and length Start from 1 


//map()  --> creates new  transformed array 

let arr1 = [1, 2, 3];

let result = arr1.map(function (value){

    return  value *2; 
}) ; 

console.log(result); 

console.log(arr1); 


// filter()   ---> filter elements based on conditions   return All matching elements 

let arr3 = [30, 60, 90, 100]; 

let  result2 = arr3.filter(function (value){

    return value < 90; 
}); 

console.log(result2); 
 
// find  --- > returns first matching elements 

let arr4 = [30, 60, 90, 100]; 

let result4 = arr4.find(function (value){
    return  value < 90; 
}); 


console.log(result4); 



//for Each  ()   --> Iterate  over each elemets

let arr5 = [ 45, 89, 343];

arr5.forEach(function(value){
    console.log(value); 
}); 



// reduce()   ---> reduces array to single values

/**
 *  accumuator --> index 0  value    
 * current index  -- 1 value
 * 
 * index
 * arr
 * 
 * 
 */

let arr6 =  [1 , 2, 3 ]; 

let sum = arr.reduce(function( accu, curr){

    return accu + curr; 


}); 

console.log(sum); 
 

