/*
 *  Prototype:
 *  What is a Prototype
 *  Protoype Chaining
 *  Same methods
 *  Value of this
 *  for in v/s Object.keys
 */


const loggedInStatus = {
    isLoggedIn: false
};

const admin = {
    isAdmin: true,
    __proto__: loggedInStatus,
    showMessage() {
        console.log(this.isAdmin);
    }
};

const user = {
    name: "prakash",
    name: "Ashish",
    role: "mentor",
    address: {
        city: "ranchi"
    },
    showMessage() {
        console.log(this.name);
    },
    __proto__: admin,
    __proto__: loggedInStatus
};
console.log(user);
console.log(user.toString());
console.log(user.isAdmin);
console.log(user.isLoggedIn);
user.showMessage();
console.log(Object.keys(user));

for (let key in user) {
  console.log(key);
}