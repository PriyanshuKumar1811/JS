var arr = [1, 2, 3, 4, 5];
console.log(typeof arr);

function getSquareOfNum(number) {
  return number ** 2;
}

Array.prototype.myMap = function(callback) {
    let tempArr = [];
    for (let i = 0; i <= this.length - 1; i++) {
        tempArr.push(callback(this[i], i, this));
    }
    return tempArr;
}

var squaredArr = arr.myMap(getSquareOfNum);
console.log(squaredArr);