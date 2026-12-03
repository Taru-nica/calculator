
const display = document.getElementById("display");
let expression = "";

document.querySelector(".buttons").addEventListener("click", (event) => {
  const button = event.target;
  if (button.tagName !== "BUTTON") return;

  if (button.dataset.action === "clear") {
    expression = "";
    display.value = "0";
  } else if (button.dataset.action === "delete") {
    expression = expression.slice(0, -1);
    display.value = expression || "0";
  } else if (button.dataset.action === "equals") {
    calculate();
  } else {
    expression += button.dataset.value;
    display.value = expression;
  }
});

function calculate() {
  try {
    if (!/^[0-9+\-*/(). ]+$/.test(expression)) throw new Error();

    const result = Function('"use strict"; return (' + expression + ')')();
    if (!Number.isFinite(result)) throw new Error();

    expression = String(result);
    display.value = expression;
  } catch {
    expression = "";
    display.value = "Error";
  }
}