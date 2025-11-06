var arr = [1, 2, 3, 4, [5, 6], [[7, 8]]];
var result = arr.flat(Infinity);
console.log(result);



var arr = [1, 2, 3, 4, [5, 6], [[7, 8]]];

Array.prototype.myFlat = function(depth = 1) {
    let tempArr = [];
    function getFlattendArr(array, depth) {
        for (let element of array) {
            if (Array.isArray(element) && depth) {
                getFlattendArr(element, depth - 1);
            } else {
                tempArr.push(element);
            }
        }
    }
    getFlattendArr(this, depth);
    return tempArr;
}
var result = arr.myFlat(2);
console.log(result);