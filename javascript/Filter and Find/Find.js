//Find provide only single value which is match for given conditions. it shows first value which is valid for condition 

let Numbers = [10, 20, 30, 40, 50, 70, 80];

let res = Numbers.find((num) => num>30);

console.log(`This is From find ${res}`);