// console.log(2 > 1);
// console.log(2 >= 1);
// console.log(2 < 1);
// console.log(2 == 1);
// console.log(2 != 1);

//always try to compare with same data type

// console.log("2" > 1);
// console.log("02" > 1);


//try to avoid these type of comparision because it is inconcistent.
console.log(null > 0);//false
console.log(null == 0);//true
console.log(null >= 0);//false

console.log(undefined == 0);//false
console.log(undefined > 0);//false
console.log(undefined < 0);//false

// === //strict check it check the data type also

console.log("2" === 2);//false