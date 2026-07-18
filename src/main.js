const input1 = document.querySelector("#input1");
const input2 = document.querySelector("#input2");

const result = document.querySelector("#result");

const btnadd = document.querySelector("#btnadd");
const btnsubtract = document.querySelector("#btnsubtract");
const btnmultiply = document.querySelector("#btnmultiply");
const btndivide = document.querySelector("#btndivide");

const clear = document.querySelector("#clear");
const historyClear = document.querySelector("#historyClear");

const history = document.querySelector("#history");

let historyList = [];

// =========================
// Sonlarni olish
// =========================

function getValues() {
    const num1 = parseFloat(input1.value);
    const num2 = parseFloat(input2.value);

    if (isNaN(num1) || isNaN(num2)) {
        alert("Iltimos ikkala sonni ham kiriting!");
        return null;
    }

    return { num1, num2 };
}

// =========================
// Tarixga qo'shish
// =========================

function addHistory(text) {

    historyList.unshift(text);

    if (historyList.length > 10) {
        historyList.pop();
    }

    history.innerHTML = "";

    historyList.forEach(item => {

        const li = document.createElement("li");

        li.className =
            "bg-slate-600 p-3 rounded-lg";

        li.textContent = item;

        history.appendChild(li);

    });

}

// =========================
// Hisoblash
// =========================

function calculate(type) {

    const values = getValues();

    if (!values) return;

    const { num1, num2 } = values;

    let answer;

    let sign;

    switch (type) {

        case "+":
            answer = num1 + num2;
            sign = "+";
            break;

        case "-":
            answer = num1 - num2;
            sign = "-";
            break;

        case "*":
            answer = num1 * num2;
            sign = "×";
            break;

        case "/":

            if (num2 === 0) {
                alert("0 ga bo'lib bo'lmaydi!");
                return;
            }

            answer = num1 / num2;
            sign = "÷";

            break;

    }

    result.textContent = answer;

    addHistory(`${num1} ${sign} ${num2} = ${answer}`);

}

// =========================
// Tugmalar
// =========================

btnadd.addEventListener("click", () => {
    calculate("+");
});

btnsubtract.addEventListener("click", () => {
    calculate("-");
});

btnmultiply.addEventListener("click", () => {
    calculate("*");
});

btndivide.addEventListener("click", () => {
    calculate("/");
});

// =========================
// Clear
// =========================

clear.addEventListener("click", () => {

    input1.value = "";

    input2.value = "";

    result.textContent = "0";

});

// =========================
// History Clear
// =========================

historyClear.addEventListener("click", () => {

    historyList = [];

    history.innerHTML = "";

});

// =========================
// Enter bosilganda
// =========================

input1.addEventListener("keydown", (e) => {

    if (e.key === "Enter") {

        calculate("+");

    }

});

input2.addEventListener("keydown", (e) => {

    if (e.key === "Enter") {

        calculate("+");

    }

});