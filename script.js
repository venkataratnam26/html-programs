let display = document.getElementById('display');

// Add number to display
function appendNumber(num) {
  display.value += num;
}

// Add operator
function appendOperator(operator) {
  display.value += operator;
}

// Clear entire display
function clearDisplay() {
  display.value = '';
}

// Delete last character
function deleteLast() {
  display.value = display.value.slice(0, -1);
}

// Calculate and show result
function calculateResult() {
  try {
    display.value = eval(display.value);
  } catch {
    display.value = 'Error';
  }
}
