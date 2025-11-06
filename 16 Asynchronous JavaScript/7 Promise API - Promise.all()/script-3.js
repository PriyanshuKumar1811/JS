var promise1 = new Promise((resolve) => setTimeout(() => resolve("Promise 1 resolved"), 3000));
var promise2 = new Promise((resolve, reject) => setTimeout(() => reject("Promise 2 rejected"), 2000));
var promise3 = new Promise((resolve, reject) => setTimeout(() => reject("Promise 3 rejected"), 1000));

var arrOfPromises = [promise1, promise2, promise3];
console.log(arrOfPromises);

var promise = Promise.all(arrOfPromises);
console.log(promise);
promise.then((res) => console.log(res)).catch((err) => console.log(err));