// ============================================================
// Four-Operation Calculator — app.js
// No eval() is used anywhere in this file.
// ============================================================

// --- Helper: get the result display element ---
function getResultEl() {
  return document.getElementById('result');
}

// --- Helper: show a result or error message ---
function showResult(message, isError) {
  var el = getResultEl();
  el.textContent = message;
  // Toggle CSS classes for colour feedback
  el.classList.toggle('error',   !!isError);
  el.classList.toggle('success', !isError);
}

// --- Helper: validate the two raw string values from the inputs ---
// Returns { valid: false, message: '...' } or { valid: true, a: number, b: number }
function validateInputs(rawA, rawB) {
  // Check for blank inputs
  if (rawA.trim() === '' || rawB.trim() === '') {
    return { valid: false, message: '⚠️ Please fill in both number fields.' };
  }

  var a = Number(rawA);
  var b = Number(rawB);

  // Number('') === 0 and Number(' ') === 0, but those are caught above.
  // isFinite rejects NaN, Infinity, -Infinity.
  if (!isFinite(a) || !isFinite(b)) {
    return { valid: false, message: '⚠️ Please enter valid numbers only.' };
  }

  return { valid: true, a: a, b: b };
}

// ============================================================
// Four explicit operation functions
// ============================================================

function add(a, b) {
  return a + b;
}

function subtract(a, b) {
  return a - b;
}

function multiply(a, b) {
  return a * b;
}

function divide(a, b) {
  // Division by zero check
  if (b === 0) {
    return null; // signal an error to the caller
  }
  return a / b;
}

// ============================================================
// Main click handler for all operation buttons
// ============================================================

document.getElementById('operations').addEventListener('click', function (e) {
  // Only act when an operation button was clicked
  var op = e.target.dataset.op;
  if (!op) return;

  // Read raw string values from the inputs
  var rawA = document.getElementById('a').value;
  var rawB = document.getElementById('b').value;

  // Validate inputs
  var check = validateInputs(rawA, rawB);
  if (!check.valid) {
    showResult(check.message, true);
    return;
  }

  var a = check.a;
  var b = check.b;
  var result;
  var label;

  // Switch over the four operations — eval() is never used
  switch (op) {
    case '+':
      result = add(a, b);
      label  = a + ' + ' + b + ' = ';
      break;

    case '-':
      result = subtract(a, b);
      label  = a + ' − ' + b + ' = ';
      break;

    case '*':
      result = multiply(a, b);
      label  = a + ' × ' + b + ' = ';
      break;

    case '/':
      result = divide(a, b);
      if (result === null) {
        showResult('🚫 Cannot divide by zero!', true);
        return;
      }
      label = a + ' ÷ ' + b + ' = ';
      break;

    default:
      showResult('⚠️ Unknown operation.', true);
      return;
  }

  showResult(label + result, false);
});

// ============================================================
// Clear button — resets inputs and result
// ============================================================

document.getElementById('clear-btn').addEventListener('click', function () {
  document.getElementById('a').value = '';
  document.getElementById('b').value = '';
  var el = getResultEl();
  el.textContent = '';
  el.classList.remove('error', 'success');
});
