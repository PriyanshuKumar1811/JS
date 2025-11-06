/*
    Promise.all([arrayOfPromise])
    https://api.github.com/users/prakashsakari
*/

var users = ["prakashsakari", "AshishJangra27"];

var arrOfPromises = users.map((user) => fetch(`https://api.github.com/users/${user}`));
console.log(arrOfPromises);

var promise = Promise.all(arrOfPromises);
console.log(promise);
promise
    .then((response) => response.forEach((data) => console.log(data.url)))
    .catch((err) => console.log(err.message));