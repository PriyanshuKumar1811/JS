/*
    A polyfill is a piece of Javascript code used to provide modern functionality on older browsers that 
    do not support it.
*/

var arr = [1, 2, 3, 4, 5];
var squaredArr = arr.map((number) => number ** 2);
console.log(squaredArr);



var arr = [1, 2, 3, 4, 5];
function callback(number) {
    return number ** 2;
}
var squaredArr = arr.map(callback);
console.log(squaredArr);



var arr = [1, 2, 3, 4, 5];
var tempArr = [];
for (let i = 0; i <= arr.length - 1; i++) {
    tempArr.push(arr[i] ** 2);
}
console.log(tempArr);