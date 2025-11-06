// let promise = new Promise((resolve) => resolve("done"));
// promise
//     .then((res) => console.log(res))
//     .catch((err) => console.log(err));


async function returnSomething() {
    return "prakash";
}
const result = returnSomething();
console.log(result);


// async function showResponse() {
//     let promise = new Promise((res) => res("done done"));
//     return promise;
// }
// const promise = showResponse();
// promise.then((res) => console.log(res));


async function showResponse() {
    try {
        let promise = new Promise((res, rej) => rej("promise rejected"));
        let result = await promise; // function execution stop her until the promise is settled
        console.log(result);
    } catch (err) {
        console.log("Error Occured:", err);
    }
}
showResponse();


const getUserData = async () => {
    try {
        const promise = await fetch("https://api.github.com/users/prakashsakari");
        const response = await promise.json();
        console.log(response);
    } catch (err) {
        console.log(err);
    }
};
getUserData();