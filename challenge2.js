let a;
let b;
const result = document.createElement(`div`);
const sumresult = document.createElement(`p`);
const differenceresult = document.createElement(`p`);
const productresult = document.createElement(`p`);
const quotientresult = document.createElement(`p`);

document.body.appendChild(result);
result.appendChild(sumresult);
result.appendChild(differenceresult);
result.appendChild(productresult);
result.appendChild(quotientresult);

function sum(a, b) {
    return (a + b);
}

function difference(a, b) {
    return (a - b);
}

function product(a, b) {
    return (a * b);
}

function quotient(a, b) {
    return (a / b);
}

function compute() {
    a = parseFloat(prompt("Enter first Number:"));
    b = parseFloat(prompt("Enter second Number:"));
    console.log("hello");
    sumresult.textContent = `Sum: ${sum(a,b)}`;
    differenceresult.textContent = `Difference: ${difference(a,b)}`;
    productresult.textContent = `Product: ${product(a,b)}`;
    quotientresult.textContent = `Quotient: ${quotient(a,b)}`;
}