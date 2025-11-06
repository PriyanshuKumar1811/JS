var promise1 = new Promise((resolve) => setTimeout(() => resolve("Promise 1 resolved"), 1000));
var promise2 = new Promise((resolve) => setTimeout(() => resolve("Promise 2 resolved"), 2000));
var promise3 = new Promise((resolve) => setTimeout(() => resolve("Promise 3 resolved"), 3000));

promise1.then((res) => console.log(res));
promise2.then((res) => console.log(res));
promise3.then((res) => console.log(res));