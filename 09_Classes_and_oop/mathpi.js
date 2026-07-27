const descriptor = Object.getOwnPropertyDescriptor(Math, "PI"); // tells about the hidden property descriptor of object
// console.log(Math.PI); // 3.141592653589793
// Math.PI = 3; // TypeError: Cannot assign to read only property 'PI' of object '[object Math]'
// console.log(Math.PI); // 3.141592653589793

const chai ={
    name : "Kashmiri Chai",
    price: 100,
    isAvailable: true,

    noChai : function(){
        console.log("No Chai");
    }
}
console.log(Object.getOwnPropertyDescriptor(chai, "name")); // { value: 'Kashmiri Chai', writable: true, enumerable: true, configurable: true }

Object.defineProperties(chai,'name',{writeable: false,enumerabe: false}); // change not writeable means cannot change the value of name property and enumerable false means it will not show in for in loop

for (let [key, value] of Object.entries(chai)) {
    if(typeof value !== 'function'){
        console.log('${key}: {value}');} // name Kashmiri Chai price 100 isAvailable true
    }
