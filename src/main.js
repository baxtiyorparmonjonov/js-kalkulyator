const display = document.querySelector("#display");
const history = document.querySelector("#history");

const numbers = document.querySelectorAll(".number");
const operators = document.querySelectorAll(".operator");

const equal = document.querySelector("#equal");
const clear = document.querySelector("#clear");
const plusminus = document.querySelector("#plusminus");
const percent = document.querySelector("#percent");
const dot = document.querySelector("#dot");

let current = "0";
let firstNumber = null;
let operator = null;
let waitingForSecond = false;

// Ekranni yangilash
function updateDisplay() {
    display.textContent = current;
}

// Raqam bosilganda
numbers.forEach(btn => {
    btn.addEventListener("click", () => {

        const value = btn.textContent;

        if (waitingForSecond) {
            current = value;
            waitingForSecond = false;
        } else {
            current = current === "0" ? value : current + value;
        }

        updateDisplay();

    });
});

// Nuqta
dot.addEventListener("click", () => {

    if (!current.includes(".")) {
        current += ".";
    }

    updateDisplay();

});

// Operator
operators.forEach(btn => {

    btn.addEventListener("click", () => {

        firstNumber = Number(current);

        operator = btn.textContent;

        history.textContent = `${firstNumber} ${operator}`;

        waitingForSecond = true;

    });

});

// =
equal.addEventListener("click", () => {

    if (firstNumber === null || operator === null) return;

    const secondNumber = Number(current);

    let result = 0;

    switch (operator) {

        case "+":
            result = firstNumber + secondNumber;
            break;

        case "−":
            result = firstNumber - secondNumber;
            break;

        case "×":
            result = firstNumber * secondNumber;
            break;

        case "÷":

            if (secondNumber === 0) {

                display.textContent = "Error";

                history.textContent = "0 ga bo'lib bo'lmaydi";

                current = "0";
                firstNumber = null;
                operator = null;

                return;

            }

            result = firstNumber / secondNumber;
            break;

    }

    history.textContent = `${firstNumber} ${operator} ${secondNumber} =`;

    current = String(result);

    updateDisplay();

    firstNumber = null;
    operator = null;

});

// AC
clear.addEventListener("click", () => {

    current = "0";
    firstNumber = null;
    operator = null;
    waitingForSecond = false;

    history.textContent = "";

    updateDisplay();

});

// +/-
plusminus.addEventListener("click", () => {

    current = String(Number(current) * -1);

    updateDisplay();

});

// %
percent.addEventListener("click", () => {

    current = String(Number(current) / 100);

    updateDisplay();

});

// Keyboard

document.addEventListener("keydown", (e) => {

    if (!isNaN(e.key)) {

        if (waitingForSecond) {

            current = e.key;
            waitingForSecond = false;

        } else {

            current = current === "0" ? e.key : current + e.key;

        }

        updateDisplay();

    }

    if (e.key === ".") {

        if (!current.includes(".")) {

            current += ".";

            updateDisplay();

        }

    }

    if (e.key === "+") operator = "+";
    if (e.key === "-") operator = "−";
    if (e.key === "*") operator = "×";
    if (e.key === "/") operator = "÷";

    if (["+", "-", "*", "/"].includes(e.key)) {

        firstNumber = Number(current);

        waitingForSecond = true;

        history.textContent = `${firstNumber} ${operator}`;

    }

    if (e.key === "Enter") {

        equal.click();

    }

    if (e.key === "Escape") {

        clear.click();

    }

});