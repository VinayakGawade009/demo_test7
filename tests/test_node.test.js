const { add } = require('../src/calculator');
const { processData } = require('../src/processor');
const { getMessage } = require('../src/importer');

test('add 1 + 2 to equal 3', () => {
    expect(add(1, 2)).toBe(3); // This will fail: 1 - 2 = -1
});

test('processData should return string', () => {
    expect(processData()).toBe("5"); // This will fail with TypeError
});

test('getMessage should return message', () => {
    expect(getMessage()).toBe("Hello"); // This will fail due to missing_module.js
});
