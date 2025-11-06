function a(wrapper) {
    console.log("hello");
    console.log(wrapper);
    wrapper();
}

function b() {
    console.log("bye");
}

a(b);