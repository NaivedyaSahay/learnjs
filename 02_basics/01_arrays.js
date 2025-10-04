// array

const myArr = [0, 1, 2, 3, 4, 5]//here we can take elements of different datatypes also
const myArr2 = new Array(1, 2, 3, 4)
// console.log(myArr[1]);

// Array methods

// myArr.push(6)
// myArr.push(7)
// myArr.pop()

 //myArr.unshift(9) //add on the starting
 //myArr.shift()//remove from the starting

// console.log(myArr.includes(9));
// console.log(myArr.indexOf(3));
//console.log(myArr);

const newArr = myArr.join();

// console.log(myArr);//[0,1,2,3,4,5] datatype is object
// console.log( newArr);//0,1,2,3,4,5 datatype is string

// slice, splice

console.log("A ", myArr);

const myn1 = myArr.slice(1, 3)//1 is included and 3 is excluded

console.log(myn1);
console.log("B ", myArr);


const myn2 = myArr.splice(1, 3)//1 and 3 both are included and , the original array also gets changed
console.log("C ", myArr);
console.log(myn2);