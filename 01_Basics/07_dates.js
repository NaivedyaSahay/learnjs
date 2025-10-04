let myDate = new Date();

// console.log(myDate.toString());//Fri Oct 03 2025 18:05:05 GMT+0530 (India Standard Time)//not readable

// console.log(myDate.toDateString());//Fri Oct 03 2025
// console.log(myDate.toLocaleString());//3/10/2025, 6:15:59 pm
// console.log(typeof myDate);//object
// console.log(myDate.toISOString());//2025-10-03T12:49:38.550Z
// console.log(myDate.toJSON());//2025-10-03T12:49:38.550Z
// console.log(myDate.toLocaleTimeString());//6:19:38 pm

// let myCreatedDate = new Date(2023, 0, 23)//23/1/2023, 12:00:00 am
// let myCreatedDate = new Date(2023, 0, 23, 5, 3)//23/1/2023, 5:03:00 am
// let myCreatedDate = new Date("2023-01-14")
// let myCreatedDate = new Date("01-14-2023")
// console.log(myCreatedDate.toLocaleString());

let myTimeStamp = Date.now();
// console.log(myTimeStamp);//2025-10-03T12:54:11.516Z
// console.log(myTimeStamp.getTime());//miliseconds,1759496105152
// console.log(Math.floor(Date.now()/1000));//answer in seconds

let newDate = new Date()
console.log(newDate);
console.log(newDate.getMonth() + 1);//month (+1 because it starts from 0)
console.log(newDate.getDay());//day(Monday,Tues,....)

// `${newDate.getDay()} and the time `

newDate.toLocaleString('default', {
    weekday: "long",
    
})