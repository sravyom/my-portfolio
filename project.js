
/* =====================================
   CALCULATOR VARIABLES
===================================== */

let currentValue = "0";
let previousValue = "";
let operator = "";
let shouldReset = false;

const currentDisplay = document.getElementById("current");
const previousDisplay = document.getElementById("previous");


/* =====================================
   UPDATE DISPLAY
===================================== */

function updateDisplay() {

    currentDisplay.textContent = currentValue;

    previousDisplay.textContent =
        previousValue + (operator ? " " + operator : "");

}


/* =====================================
   ADD NUMBERS
===================================== */

function addNumber(number) {

    if (currentValue === "Error") {
        clearDisplay();
    }

    if (shouldReset) {
        currentValue = "0";
        shouldReset = false;
    }

    // Only one decimal point

    if (number === "." && currentValue.includes(".")) {
        return;
    }

    // Start decimal number

    if (number === "." && currentValue === "0") {
        currentValue = "0.";
    }

    else if (currentValue === "0" && number !== ".") {
        currentValue = number;
    }

    else {
        currentValue += number;
    }

    updateDisplay();

}


/* =====================================
   CHOOSE OPERATOR
===================================== */

function chooseOperator(op) {

    if (currentValue === "Error") return;

    if (operator && !shouldReset) {
        calculate();
    }

    previousValue = currentValue;
    operator = op;

    shouldReset = true;

    updateDisplay();

}


/* =====================================
   CALCULATE RESULT
===================================== */

function calculate() {

    if (!operator || shouldReset) return;

    let a = Number(previousValue);
    let b = Number(currentValue);

    let result;

    switch (operator) {

        case "+":
            result = a + b;
            break;

        case "-":
            result = a - b;
            break;

        case "*":
            result = a * b;
            break;

        case "/":

            if (b === 0) {
                result = "Error";
            }

            else {
                result = a / b;
            }

            break;

        case "%":
            result = a % b;
            break;

    }


    // Handle invalid results

    if (
        typeof result === "number" &&
        !Number.isFinite(result)
    ) {
        result = "Error";
    }


    // Avoid long decimal results

    if (typeof result === "number") {
        result = parseFloat(result.toPrecision(12));
    }


    currentValue = String(result);

    previousValue = "";
    operator = "";

    shouldReset = true;

    updateDisplay();

}


/* =====================================
   CLEAR ALL
===================================== */

function clearDisplay() {

    currentValue = "0";

    previousValue = "";
    operator = "";

    shouldReset = false;

    updateDisplay();

}


/* =====================================
   DELETE LAST NUMBER
===================================== */

function deleteNumber() {

    if (currentValue === "Error" || shouldReset) {

        currentValue = "0";
        shouldReset = false;

    }

    else {

        currentValue = currentValue.slice(0, -1);

        if (currentValue === "" || currentValue === "-") {
            currentValue = "0";
        }

    }

    updateDisplay();

}


/* =====================================
   KEYBOARD SUPPORT
===================================== */

document.addEventListener("keydown", function(event) {

    const key = event.key;

    // Numbers

    if (key >= "0" && key <= "9") {
        addNumber(key);
    }

    // Decimal

    else if (key === ".") {
        addNumber(".");
    }

    // Operators

    else if (key === "+") {
        chooseOperator("+");
    }

    else if (key === "-") {
        chooseOperator("-");
    }

    else if (key === "*") {
        chooseOperator("*");
    }

    else if (key === "/") {
        event.preventDefault();
        chooseOperator("/");
    }

    else if (key === "%") {
        chooseOperator("%");
    }

    // Calculate

    else if (key === "Enter" || key === "=") {
        event.preventDefault();
        calculate();
    }

    // Delete

    else if (key === "Backspace") {
        deleteNumber();
    }

    // Clear

    else if (key === "Escape") {
        clearDisplay();
    }

});


/* =====================================
   INITIAL DISPLAY
===================================== */

updateDisplay();
