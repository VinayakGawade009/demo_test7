function processData() {
    const num = 5;
    return num.toString().toUpperCase(); // Fixed TYPE ERROR: convert number to string before calling toUpperCase
}

module.exports = { processData };