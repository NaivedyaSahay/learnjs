const accountId = 12345;
let accountEmail= "naivedyasahay@gmail.com";
var accountPassword= "navi@123";//now we dont use var much because of block scope and functional scope.
accountCity= "Patna";//we can do that but not good
let accountState; //when we try to print it will give undefined

//accountId=2 //not allowed,we cannot change const

accountEmail="navi@gmail.com";
accountPassword="67890";
accountCity="Jaipur";

console.table([accountId,accountEmail,accountPassword,accountCity,accountState]);
