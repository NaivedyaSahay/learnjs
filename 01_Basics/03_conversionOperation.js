let score = "33"
console.log(typeof score);//string
let valueInNumber= Number(score);//convert the string to number
console.log(valueInNumber);//33
console.log(typeof valueInNumber);//number

let scorenew = "33abc"
console.log(typeof score);//string
let valueInNumbernew= Number(scorenew);
console.log(valueInNumbernew);//NaN,Not A Number
console.log(typeof valueInNumbernew);//number

//null , then 0.
//undefined or string ,then Nan. 
//true, then 1 and false then 0. 

//"33"=> 33
//"33abc"=>Nan
//true=>1.flase=>0


//IN CONVERTING TO BOOLEAN
//1 => true, 0 => false
//"" => false
//"naivedya" => true

// *********************** Operations ***********************

let value = 3
let negValue = -value
// console.log(negValue);

// console.log(2+2);
// console.log(2-2);
// console.log(2*2);
// console.log(2**3);
// console.log(2/3);
// console.log(2%3);

let str1 = "hello"
let str2 = " hitesh"

let str3 = str1 + str2
// console.log(str3);

// console.log("1" + 2);
// console.log(1 + "2");
// console.log("1" + 2 + 2);
// console.log(1 + 2 + "2");

// console.log( (3 + 4) * 5 % 3);

// console.log(+true);
// console.log(+"");

let num1, num2, num3

num1 = num2 = num3 = 2 + 2

let gameCounter = 100
++gameCounter;
console.log(gameCounter);
