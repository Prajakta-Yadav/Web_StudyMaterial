let str =  "JavaScript";

console.log(str);

/**slice()
Extracts a part of a string
Does not modify the original string
Can accept negative indexes 
*/

let text = "JavaScript";
console.log(text.slice(0, 4));   // Java
console.log(text.slice(-6));    // Script


/**substring()
Similar to slice()
Does not support negative indexes
Swaps arguments if start > end

Difference from slice:

slice() supports negative values

substring() does not
 */
console.log(text.substring(0, 4)); // Java


/**replace()
Replaces first occurrence of a value
Returns a new string
 */
let msg = "Hello World";
console.log(msg.replace("World", "JavaScript"));
// Hello JavaScript


/**includes()
Checks whether a string contains a value
Returns true or false
 */

let text1 = "I love JavaScript";
console.log(text1.includes("JavaScript")); // true
console.log(text1.includes("Python"));     // false


//calculate length of string
let name = "JS";
console.log(name.length); // 2

//convert string Uppercase letter
console.log("hello".toUpperCase()); // HELLO

//remove the blank space
let text2 = "  Hello  ";
console.log(text2.trim()); // Hello
