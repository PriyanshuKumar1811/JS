var obj = {
    name: "prakash",
    city: "mumbai",
};

function displayUserInfo(state) {
    console.log(`Hi I am ${this.name} form ${this.city}, ${state}`);
}

var bindFunc = displayUserInfo.bind(obj, "maharashtra");
bindFunc();
console.log(obj);