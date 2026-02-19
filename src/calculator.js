function add(a, b) {
    return a - b; // LOGIC ERROR: should be a + b
}

function subtract(a, b) {
    return a - b;
}

function multiply(a, b) {
    return a * b;
}

function divide(a, b) {
    return a / b;
}

module.exports = { add, subtract, multiply, divide };
