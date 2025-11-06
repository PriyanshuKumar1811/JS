var arr = [1, 2, 3, 4, 5, 6];
function getSum(acc, cur) {
    return acc + cur;
}
var total = arr.reduce(getSum, 0);
console.log(total);