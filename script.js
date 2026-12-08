let currentValue = "0";
let previousValue = "";
let operator = null;
let expressionText = "9 × 3 + √16";
let resetOnNextInput = false;
let hasError = false;

const exprEl = document.getElementById("expr-display");
const resultEl = document.getElementById("result-display");

const opMap = {
  "+": "+",
  "-": "−",
  "*": "×",
  "/": "÷",
};

function renderScreen() {
  resultEl.textContent = currentValue;
  exprEl.textContent = expressionText;
}

function formatResult(num) {
  if (!isFinite(num) || isNaN(num)) {
    return "خطا";
  }
  return Number(num.toFixed(10)).toString();
}

// وارد کردن اعداد و نقطه اعشار
function appendNumber(digit) {
  if (hasError) {
    clearAll();
  }

  if (resetOnNextInput) {
    currentValue = digit === "." ? "0." : digit;
    resetOnNextInput = false;
    expressionText = currentValue;
    renderScreen();
    return;
  }

  if (digit === "." && currentValue.includes(".")) {
    return;
  }

  if (currentValue === "0" && digit !== ".") {
    currentValue = digit;
  } else {
    currentValue += digit;
  }

  if (operator && previousValue !== "") {
    expressionText = `${previousValue} ${opMap[operator]} ${currentValue}`;
  } else {
    expressionText = currentValue;
  }

  renderScreen();
}

// انتخاب عملگرهای اصلی (+, -, *, /)
function chooseOperator(nextOp) {
  if (hasError) {
    clearAll();
    return;
  }

  if (operator && !resetOnNextInput && previousValue !== "") {
    calculate(false);
    if (hasError) return;
  }

  previousValue = currentValue;
  operator = nextOp;
  resetOnNextInput = true;
  expressionText = `${previousValue} ${opMap[operator]}`;
  renderScreen();
}

// محاسبه نتیجه نهایی با دکمه مساوی (=)
function calculate(finalizeExpression = true) {
  if (hasError || operator === null || previousValue === "") {
    return;
  }

  const a = parseFloat(previousValue);
  const b = parseFloat(currentValue);
  let computed;

  switch (operator) {
    case "+":
      computed = a + b;
      break;
    case "-":
      computed = a - b;
      break;
    case "*":
      computed = a * b;
      break;
    case "/":
      if (b === 0) {
        currentValue = "خطا: تقسیم بر صفر";
        expressionText = `${a} ÷ 0`;
        previousValue = "";
        operator = null;
        hasError = true;
        renderScreen();
        return;
      }
      computed = a / b;
      break;
    default:
      return;
  }

  const formatted = formatResult(computed);
  if (finalizeExpression) {
    expressionText = `${a} ${opMap[operator]} ${b} =`;
    operator = null;
    previousValue = "";
    resetOnNextInput = true;
  } else {
    previousValue = formatted;
  }

  currentValue = formatted;
  renderScreen();
}

// جذر (رادیکال √)
function applySqrt() {
  if (hasError) {
    clearAll();
    return;
  }

  const val = parseFloat(currentValue);
  if (isNaN(val)) return;

  if (val < 0) {
    currentValue = "خطا: عدد منفی";
    expressionText = `√(${val})`;
    previousValue = "";
    operator = null;
    hasError = true;
    renderScreen();
    return;
  }

  const rootVal = formatResult(Math.sqrt(val));
  expressionText = `√${val}`;
  currentValue = rootVal;
  resetOnNextInput = true;
  renderScreen();
}

// تغییر علامت مثبت/منفی (±)
function toggleSign() {
  if (hasError) {
    clearAll();
    return;
  }

  if (currentValue === "0") return;

  if (currentValue.startsWith("-")) {
    currentValue = currentValue.slice(1);
  } else {
    currentValue = "-" + currentValue;
  }

  if (operator && previousValue !== "" && !resetOnNextInput) {
    expressionText = `${previousValue} ${opMap[operator]} ${currentValue}`;
  } else {
    expressionText = currentValue;
  }

  renderScreen();
}

// پاک کردن کامل (C)
function clearAll() {
  currentValue = "0";
  previousValue = "";
  operator = null;
  expressionText = "";
  resetOnNextInput = false;
  hasError = false;
  renderScreen();
}

renderScreen();