const obj = {
    name: "Prakash",
    age: 100,
    add: {
        city: "Mumbai",
        state: "Maharastra"
    }
}

let key = "pincode";
obj[key] = "123456";

function getCopiedObject(source) {
    const targetObj = {};
    const keys = Object.keys(source);
    for (let key of keys) {
        if (typeof source[key] === "object") {
            targetObj[key] = getCopiedObject(source[key]);
        } else {
            targetObj[key] = source[key];
        }
    }
    return targetObj;
}

const copiedObj = getCopiedObject(obj);
copiedObj.name = "Ashish";
copiedObj.add.city = "Sirsa";
copiedObj.add.state = "Haryana";
copiedObj.pincode = "829155";
console.log(obj);
console.log(copiedObj);