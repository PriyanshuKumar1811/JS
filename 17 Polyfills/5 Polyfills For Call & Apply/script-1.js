var obj = {
    name: "prakash",
    city: "mumbai",
};

function displayUserInfo(state) {
    console.log(`Hi I am ${this.name} from ${this.city}, ${state}`);
}

displayUserInfo.call(obj, "maharashtra");