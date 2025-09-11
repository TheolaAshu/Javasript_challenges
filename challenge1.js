const result = document.createElement("p");
function isEven() {
    const num = Number(prompt("Enter a number:"));
    
    if (num % 2 === 0) {
        result.textContent = (`${num} is even`);
    } else {
        result.textContent = (`${num} is odd`);
    }
    document.body.appendChild(result);
}
//isEven(21);