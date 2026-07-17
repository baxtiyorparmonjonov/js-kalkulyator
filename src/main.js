const btnadd = document.querySelector("#btnadd");
const btnsubtract = document.querySelector("#btnsubtract");
const btnmultiply = document.querySelector("#btnmultiply");
const btndivide = document.querySelector("#btndivide");
const resultDisplay = document.querySelector("#result");
const input1 = document.querySelector("#input1");
const input2 = document.querySelector("#input2");

const add = (a,b) => {
  return a + b;
}
const subtract = (a,b) => {
  return a - b;
}
const multiply = (a,b) => {
  return a * b;
}
const divide = (a,b) => {
  if (a===b){
    alert("0ga bo'linmaydi");
  }
  return a / b;
}

btnadd.addEventListener("click", () => {
  const val1 = parseFloat(input1.value);
  const val2 = parseFloat(input2.value);
  const result = add(val1, val2);
  resultDisplay.textContent = result;
});

btnsubtract.addEventListener("click", () => {
  const val1 = parseFloat(input1.value);
  const val2 = parseFloat(input2.value);
  const result = subtract(val1, val2);
  resultDisplay.textContent = result;
});

btnmultiply.addEventListener("click", () => {
  const val1 = parseFloat(input1.value);
  const val2 = parseFloat(input2.value);
  const result = multiply(val1, val2);
  resultDisplay.textContent = result;
});

btndivide.addEventListener("click", () => {
  const val1 = parseFloat(input1.value);
  const val2 = parseFloat(input2.value);
  const result = divide(val1, val2);
  resultDisplay.textContent = result;
});
