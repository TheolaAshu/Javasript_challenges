const result = document.createElement("p");
document.body.appendChild(result);

const button = document.getElementById("btn");
const numberInput = document.getElementById("number");



function multiplicationTable() {
    let finalValue = "";
    for (let i = 1; i <= 12; i++) {
        finalValue += `${numberInput.value} x ${i} = ${numberInput.value * i} <br>`;
    }
    result.innerHTML = finalValue;

}

button.addEventListener("click", multiplicationTable);