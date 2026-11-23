

const name = document.getElementById("name");
const submit = document.getElementById("submit");
const response = document.getElementById("response");

let username;
submit.onclick = function(){
    response.textContent = ("Welcome " + name.value + "!!");
}
console.log("username")

const display = document.querySelector("#display");
const result = document.querySelector("#result");
const buttons = document.querySelector(".buttons");

// This calculator starts in degrees.
let angleMode = "DEG";

function insertText(text) {
  display.value += text;
}

function calculate() {
  try {
    let expression = display.value.trim();

    if (expression === "") {
      result.textContent = "Enter a calculation first.";
      return;
    }

    // In degree mode, change sin(30) to sin(30 deg), and likewise for cos/tan.
    if (angleMode === "DEG") {
      expression = expression.replace(
        /\b(sin|cos|tan)\(([^()]*)\)/g,
        "$1($2 deg)"
      );
    }

    const answer = math.evaluate(expression);
    result.textContent = "= " + answer;
  } catch {
    result.textContent = "Invalid expression. Check your numbers and brackets.";
  }
}

// When a number or math-function button is clicked, insert its data-value.
buttons.addEventListener("click", function (event) {
  const button = event.target.closest("button");

  if (button && button.dataset.value !== undefined) {
    insertText(button.dataset.value);
  }
});

// Clear the input and answer.
document.querySelector("#clear").addEventListener("click", function () {
  display.value = "";
  result.textContent = "";
});

// Calculate when the equals button is clicked.
document.querySelector("#calculate").addEventListener("click", calculate);

// Also calculate when Enter is pressed in the input.
display.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    calculate();
  }
});