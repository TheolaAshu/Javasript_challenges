function largestArray() {
    let array = [2, 9, 5, 1, 7]
    console.log(array);
    let max = Math.max(...array);
    console.log(`Maximum = ${max}`);
    let min = Math.min(...array);
    console.log(`Minimum = ${min}`);
}
largestArray();
// Do research on this. Get numbers for the array from user, populate and put them in array