function sumArray(arr) {
    let sum = 0;
    for (let n = 0; n < arr.length; n++) {
        sum += arr[n];
    }
    return sum;
}
console.log(sumArray([1, 2, 3, 4,5])); // Output: 15

