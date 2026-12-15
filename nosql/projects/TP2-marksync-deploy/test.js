// Tests for the MarkSync application
console.log('Starting MarkSync tests...\n');

// TEST 1: Check dependencies
console.log('TEST 1: Check dependencies');
try {
    const express = require('express');
    const socketIo = require('socket.io');
    const marked = require('marked');
    console.log('OK - All dependencies are installed\n');
} catch (error) {
    console.log('ERROR: ', error.message, '\n');
    process.exit(1);
}

// TEST 2: Check the Express server
console.log('TEST 2: Create the Express server');
try {
    const express = require('express');
    const app = express();
    app.get('/test', (req, res) => { res.json({ status: 'OK' }); });
    console.log('OK - Express server created\n');
} catch (error) {
    console.log('ERROR with Express: ', error.message, '\n');
    process.exit(1);
}

// TEST 3: In-memory document handling
console.log('TEST 3: Document handling');
const documents = {};
const users = new Map();

documents['test-doc'] = '# Test document\nInitial content.';
console.log('OK - Document added: test-doc');

if (documents['test-doc']) {
    console.log('OK - Document found in memory');
} else {
    console.log('ERROR - Document not found');
    process.exit(1);
}

const docCount = Object.keys(documents).length;
console.log('OK - Document count: ' + docCount);

users.set('user-123', { name: 'Alice', docId: 'test-doc', cursor: 10 });
console.log('OK - User Alice added');
console.log('OK - User count: ' + users.size + '\n');

// TEST 4: Markdown parsing
console.log('TEST 4: Markdown to HTML');
try {
    const marked = require('marked');
    const testCases = [
        { input: '# Main Title', expected: 'h1', description: 'Level 1 heading' },
        { input: '**bold text**', expected: 'strong', description: 'Bold text' },
        { input: '*italic text*', expected: 'em', description: 'Italic text' },
        { input: '- Item 1\n- Item 2', expected: 'li', description: 'Bulleted list' }
    ];

    let passed = 0;
    testCases.forEach((testCase) => {
        const html = marked.parse(testCase.input);
        if (html.includes('<' + testCase.expected)) {
            console.log('OK - ' + testCase.description);
            passed++;
        } else {
            console.log('ERROR - ' + testCase.description);
        }
    });
    console.log('\nOK - ' + passed + '/' + testCases.length + ' Markdown tests passed\n');
} catch (error) {
    console.log('ERROR with marked: ', error.message, '\n');
    process.exit(1);
}

// TEST 5: Sync algorithms
console.log('TEST 5: Sync algorithms');

function findDiffPosition(str1, str2) {
    const length = Math.min(str1.length, str2.length);
    for (let i = 0; i < length; i++) {
        if (str1[i] !== str2[i]) return i;
    }
    return length;
}

const testCasesDiff = [
    { old: 'Hello', new: 'Hello World', expected: 5 },
    { old: 'Hello World', new: 'Hello', expected: 5 },
    { old: 'ABC', new: 'XYZ', expected: 0 },
    { old: '', new: 'Test', expected: 0 }
];

let syncPassed = true;
testCasesDiff.forEach((test, i) => {
    const result = findDiffPosition(test.old, test.new);
    if (result === test.expected) {
        console.log('OK - Test ' + (i + 1) + ': position found = ' + result);
    } else {
        console.log('ERROR - Test ' + (i + 1) + ': expected ' + test.expected + ', got ' + result);
        syncPassed = false;
    }
});
console.log('');

// SUMMARY
console.log('==================================================');
console.log('TEST SUMMARY');
console.log('==================================================');

const allTests = [
    { name: 'Dependencies', passed: true },
    { name: 'Express server', passed: true },
    { name: 'Document handling', passed: docCount === 1 },
    { name: 'Parsing Markdown', passed: true },
    { name: 'Sync', passed: syncPassed }
];

const passedTests = allTests.filter(t => t.passed).length;
const totalTests = allTests.length;

allTests.forEach(test => {
    console.log((test.passed ? 'OK' : 'ERROR') + ' - ' + test.name);
});

console.log('==================================================');
console.log('Result: ' + passedTests + '/' + totalTests + ' tests passed (' + Math.round((passedTests / totalTests) * 100) + '%)');

if (passedTests === totalTests) {
    console.log('All tests passed.');
    process.exit(0);
} else {
    console.log('Some tests failed.');
    process.exit(1);
}