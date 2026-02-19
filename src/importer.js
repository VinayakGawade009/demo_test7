const missing = require('./missing_module.js'); // IMPORT ERROR: file does not exist

function getMessage() {
    return missing.message;
}

module.exports = { getMessage };
