let secret = Math.floor(Math.random() * 100) + 1;
console.log("The secret number is: " + secret);
const num = Number(prompt("Guess the number:"));
let result = document.createElement("p");
let comparison = document.createElement("p");
if (num < secret) {
    comparison.textContent = ('Your Guess is less than the secret number');
} else {
    comparison.textContent = ('Your Guess is greater than the secret number');
}
if (num == secret) {
    result.textContent = (`True`);
} else {
    result.textContent = (`Try Again`);
}

document.body.appendChild(result);
document.body.appendChild(comparison);
// 1)DoneThe secret number should be a random number. So the random number should be henerated automatically
//  and the random nunber should be between 1 - 100
//Done2) Compare guess with sevret number, if guess is less than secret number, let user know and vice versa