function findLargest(arr) {
    if (arr.length === 0) {
        return "Array is empty";
    }

    let max = arr[0];

    for (let i = 1; i < arr.length; i++) {
        if (arr[i] > max) {
            max = arr[i];
        }
    }
    return max;
}


console.log(findLargest([10, 45, 23, 32, 99])); // Output: 99

