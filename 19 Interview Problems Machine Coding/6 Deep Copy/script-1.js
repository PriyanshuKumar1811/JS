const obj = {
    name: "Prakash",
    age: 100,
    add: {
        city: "Mumbai",
        state: "Maharastra"
    }
}

const copiedObj = {...obj, add: {...obj.add}};
copiedObj.name = "Ashish";
copiedObj.add.city = "Sirsa";
copiedObj.add.state = "Haryana";
console.log(obj);
console.log(copiedObj);