const display = document.getElementById("display");
const buttons = document.querySelectorAll(".btn");

let currentInput = "";
let operator = "";
let previousInput = "";

// Handle button clicks
buttons.forEach(button => {
    button.addEventListener("click", () => {
        const value = button.dataset.value;

        if (!isNaN(value) || value === ".") {
            handleNumber(value);
        } else if (value === "C") {
            clearCalculator();
        } else if (value === "=") {
            calculateResult();
        } else {
            handleOperator(value);
        }
    });
});

function handleNumber(value) {
    currentInput += value;
    updateDisplay(currentInput);
}

function handleOperator(op) {
    if (currentInput === "") return;

    if (previousInput !== "") {
        calculateResult();
    }

    operator = op;
    previousInput = currentInput;
    currentInput = "";
}

function calculateResult() {
    if (currentInput === "" || previousInput === "" || operator === "") return;

    const num1 = parseFloat(previousInput);
    const num2 = parseFloat(currentInput);
    let result;

    switch (operator) {
        case "+": result = num1 + num2; break;
        case "-": result = num1 - num2; break;
        case "*": result = num1 * num2; break;
        case "/":
            result = num2 === 0 ? "Error" : num1 / num2;
            break;
        default: return;
    }

    updateDisplay(result);
    previousInput = result.toString();
    currentInput = "";
    operator = "";
}

function clearCalculator() {
    currentInput = "";
    previousInput = "";
    operator = "";
    updateDisplay("");
}

function updateDisplay(value) {
    display.value = value;
}
