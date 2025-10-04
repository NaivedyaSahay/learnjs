//  Primitive

//  7 types : String, Number, Boolearn, null, undefined, Symbol, BigInt

//number
const score = 100
const scoreValue = 100.3
//bollean
const isLoggedIn = false
//null
const outsideTemp = null//just remember when printing this it will give object datatype
//undefined
let userEmail;
//symbol
const id = Symbol('123')
const anotherId = Symbol('123')

console.log(id === anotherId);//false

const bigNumber = 3456543576654356754n



// Reference (Non primitive)

// Array, Objects, Functions

const heros = ["shaktiman", "naagraj", "doga"];
let myObj = {
    name: "navi",
    age: 22,
}

const myFunction = function(){
    console.log("Hello world");
}

console.log(typeof bigNumber);

// https://262.ecma-international.org/5.1/#sec-11.4.3