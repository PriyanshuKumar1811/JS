var obj = {
    name: "prakash",
    city: "mumbai",
};

function displayUserInfo(state) {
    console.log(`Hi I am ${this.name} form ${this.city}, ${state}`);
}

Function.prototype.myBind = function(context, ...args) {
    context.wrapperFunc = this;
    console.log(args);
    return function(...rest) {
        console.log(rest);
        context.wrapperFunc(...args, ...rest);
        delete context.wrapperFunc;
    };
};

var bindFunc = displayUserInfo.myBind(obj);
bindFunc("maharashtra");