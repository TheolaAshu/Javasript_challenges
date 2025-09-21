function reverseArray() {
    let array = [1, 2, 3, 4, 5];
    let reverse = [];
    let lengthOfArray = array.length;
    for (let i = lengthOfArray - 1; i >= 0; i--) {
        reverse.push(array[i])
        console.log(array[i]);

    }
    console.log(array);
    console.log("Reversed array:", reverse);

}
reverseArray();
// 1) Instead of consoling to the console, fill the variable reverse with the reversed array of numbers (hint js has a push method)
// 2) would have to console.log the reverse