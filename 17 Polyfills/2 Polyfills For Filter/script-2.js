var arr = [1, 2, 3, 4, 5, 6];

function getFilteredArr(number) {
  return number > 3;
}

Array.prototype.myFilter = function(callback) {
    let tempArr = [];
    for (let i = 0; i <= this.length - 1; i++) {
        if (callback.call(this, this[i], i, this)) {
            tempArr.push(this[i]);
        }
    }
    return tempArr;
};

var result = arr.myFilter(getFilteredArr);
console.log(result);