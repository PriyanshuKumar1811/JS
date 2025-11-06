/*
    Callback Functions - A callback function is a function passed into another function as an argument,
    which is then invoked inside the outer function.
*/


const btn = document.getElementById("btn");
btn.addEventListener("click", function() {
  console.log("clicked");
});


setTimeout(function callback() {
    console.log("executed after a delay");
}, 4000);