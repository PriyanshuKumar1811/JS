var arr = [1, 2, 3, 4, 5, 6];
function getFilteredArr(number) {
  return number > 3;
}
var result = arr.filter(getFilteredArr);
console.log(result);



var arr = [1, 2, 3, 4, 5, 6];
var result = arr.filter((number) => number > 3);
console.log(result);



var arr = [1, 2, 3, 4, 5, 6];
var tempArr = [];
for (let i = 0; i <= arr.length - 1; i++) {
    if (arr[i] > 3) {
        tempArr.push(arr[i]);
    }
}
console.log(tempArr);