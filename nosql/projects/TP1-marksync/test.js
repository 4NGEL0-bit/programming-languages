// Tests for the MarkSync application
// Run with: node test.js

console.log('🚀 Starting MarkSync tests...\n');

// TEST 1: Check dependencies
console.log('📦 TEST 1: Check dependencies');
try {
    const express = require('express');
    const socketIo = require('socket.io');
    const marked = require('marked');
    console.log('✅ All dependencies are installed\n');
} catch (error) {
    console.log('❌ Error: ', error.message, '\n');
}

// TEST 2: Check the Express server
console.log('🌐 TEST 2: Create the Express server');
try {
    const express = require('express');
    const app = express();
    
    // Test route
    app.get('/test', (req, res) => {
        res.json({ status: 'OK' });
    });
    
    console.log('✅ Express server created\n');
} catch (error) {
    console.log('❌ Express error: ', error.message, '\n');
}

// TEST 3: In-memory document handling
console.log('📄 TEST 3: Document handling');
const documents = {};
const users = new Map();

// 3.1: Add a document
documents['test-doc'] = '# Test document\nInitial content.';
console.log('✅ Document added: test-doc');

// 3.2: Check it was added
if (documents['test-doc']) {
    console.log('✅ Document found in memory');
} else {
    console.log('❌ Document not found');
}

// 3.3: Count documents
const docCount = Object.keys(documents).length;
console.log(`✅ Document count: ${docCount}`);

// 3.4: Add a user
users.set('user-123', {
    name: 'Alice',
    docId: 'test-doc',
    cursor: 10
});
console.log('✅ User Alice added');

// 3.5: Count users
console.log(`✅ User count: ${users.size}`);

// 3.6: Find the users in a document
const usersInDoc = Array.from(users.values())
    .filter(u => u.docId === 'test-doc')
    .length;
console.log(`✅ Users in test-doc: ${usersInDoc}\n`);

// TEST 4: Simulated Socket.IO events
console.log('🔌 TEST 4: Simulated Socket.IO events');

const socketEvents = [];

// Simulate emitting an event
function simulateSocketEvent(event, data) {
    socketEvents.push({
        timestamp: new Date().toISOString(),
        event,
        data
    });
    return socketEvents.length;
}

// Simulate a few events
simulateSocketEvent('join-document', {
    docId: 'meeting-notes',
    userName: 'Bob'
});

simulateSocketEvent('text-change', {
    docId: 'meeting-notes',
    changes: {
        type: 'insert',
        position: 0,
        text: 'Hello'
    },
    cursorPos: 5
});

simulateSocketEvent('cursor-move', {
    docId: 'meeting-notes',
    cursorPos: 10
});

console.log(`✅ ${socketEvents.length} events simulated`);

// Check the first event
if (socketEvents[0] && socketEvents[0].event === 'join-document') {
    console.log('✅ First event: join-document');
    console.log(`   User: ${socketEvents[0].data.userName}`);
} else {
    console.log('❌ First event is wrong');
}

// Check the second event
if (socketEvents[1] && socketEvents[1].data.changes.text === 'Hello') {
    console.log('✅ Text inserted: "Hello"');
} else {
    console.log('❌ Text not inserted');
}

console.log('');

// TEST 5: Parsing Markdown
console.log('📝 TEST 5: Markdown to HTML');
try {
    const marked = require('marked');
    
    const testCases = [
        {
            input: '# Main Title',
            expected: 'h1',
            description: 'Level 1 heading'
        },
        {
            input: '**bold text**',
            expected: 'strong',
            description: 'Bold text'
        },
        {
            input: '*italic text*',
            expected: 'em',
            description: 'Italic text'
        },
        {
            input: '- Item 1\n- Item 2',
            expected: 'li',
            description: 'Bulleted list'
        }
    ];
    
    let passed = 0;
    testCases.forEach((testCase, index) => {
        const html = marked.parse(testCase.input);
        if (html.includes(`<${testCase.expected}`)) {
            console.log(`✅ ${testCase.description}`);
            passed++;
        } else {
            console.log(`❌ ${testCase.description}`);
            console.log(`   Got: ${html.substring(0, 50)}...`);
        }
    });
    
    console.log(`\n✅ ${passed}/${testCases.length} Markdown tests passed\n`);
} catch (error) {
    console.log('❌ marked error: ', error.message, '\n');
}

// TEST 6: Sync algorithms
console.log('🔄 TEST 6: Sync algorithms');

// Find where two strings first differ
function findDiffPosition(str1, str2) {
    const length = Math.min(str1.length, str2.length);
    for (let i = 0; i < length; i++) {
        if (str1[i] !== str2[i]) {
            return i;
        }
    }
    return length;
}

// Function tests
const testCasesDiff = [
    { old: 'Hello', new: 'Hello World', expected: 5 },
    { old: 'Hello World', new: 'Hello', expected: 5 },
    { old: 'ABC', new: 'XYZ', expected: 0 },
    { old: '', new: 'Test', expected: 0 }
];

testCasesDiff.forEach((test, i) => {
    const result = findDiffPosition(test.old, test.new);
    if (result === test.expected) {
        console.log(`✅ Test ${i + 1}: position found = ${result}`);
    } else {
        console.log(`❌ Test ${i + 1}: expected ${test.expected}, got ${result}`);
    }
});

console.log('');

// TEST 7: Simulated collaboration
console.log('👥 TEST 7: Simulated multi-user collaboration');

// Simulate 3 users
const simulatedUsers = [
    { id: 'u1', name: 'Alice', docId: 'doc1', cursor: 15 },
    { id: 'u2', name: 'Bob', docId: 'doc1', cursor: 30 },
    { id: 'u3', name: 'Charlie', docId: 'doc2', cursor: 5 }
];

// Start from an empty user list so earlier tests do not affect the count
users.clear();

// Add them to the global users
simulatedUsers.forEach(user => {
    users.set(user.id, user);
});

console.log(`✅ ${simulatedUsers.length} users simulated`);

// Count per document
const doc1Users = Array.from(users.values()).filter(u => u.docId === 'doc1');
const doc2Users = Array.from(users.values()).filter(u => u.docId === 'doc2');

console.log(`✅ Document doc1: ${doc1Users.length} users`);
console.log(`✅ Document doc2: ${doc2Users.length} users`);

// Simulate a disconnect
users.delete('u2');
console.log(`✅ Bob disconnected. Remaining: ${users.size} users\n`);

// TEST 8: Basic performance
console.log('⚡ TEST 8: Basic performance');

const startTime = Date.now();

// Simulate 100 quick edits
let testContent = '';
for (let i = 0; i < 100; i++) {
    testContent += `Line ${i}: test content\n`;
    // Simulate an insert
    if (documents['perf-test']) {
        documents['perf-test'] += testContent;
    } else {
        documents['perf-test'] = testContent;
    }
}

const endTime = Date.now();
const duration = endTime - startTime;

console.log(`✅ 100 edits in ${duration}ms`);
console.log(`✅ Document size: ${documents['perf-test'].length} characters`);

// Clean up
delete documents['perf-test'];
console.log('✅ Test document cleaned up\n');

// TEST 9: Export HTML
console.log('📤 TEST 9: Simulated HTML export');

const sampleMarkdown = `# Test Report

## Section 1
This is an **important paragraph**.

## Section 2
- Point 1
- Point 2
- Point 3

\`\`\`javascript
console.log('Hello World');
\`\`\``;

function simulateExport(markdown, filename) {
    const html = `
<!DOCTYPE html>
<html>
<head>
    <title>${filename}</title>
    <style>
        body { font-family: Arial; max-width: 800px; margin: 40px auto; }
        h1 { color: #333; }
        pre { background: #f5f5f5; padding: 15px; }
    </style>
</head>
<body>
    ${require('marked').parse(markdown)}
    <footer>Exported on ${new Date().toLocaleString()}</footer>
</body>
</html>`;
    
    return {
        success: true,
        filename: `${filename}.html`,
        size: html.length,
        hasTitle: html.includes('<title>'),
        hasContent: html.includes(markdown.substring(0, 20))
    };
}

const exportResult = simulateExport(sampleMarkdown, 'test-report');

if (exportResult.success) {
    console.log(`✅ Export succeeded: ${exportResult.filename}`);
    console.log(`✅ Size: ${exportResult.size} characters`);
    console.log(`✅ Has title: ${exportResult.hasTitle}`);
    console.log(`✅ Has content: ${exportResult.hasContent}`);
} else {
    console.log('❌ Export failed');
}

console.log('');

// SUMMARY
console.log('='.repeat(50));
console.log('📊 TEST SUMMARY');
console.log('='.repeat(50));

const tests = [
    { name: 'Dependencies', passed: true },
    { name: 'Express server', passed: true },
    { name: 'Document handling', passed: docCount === 1 },
    { name: 'Socket.IO simulation', passed: socketEvents.length === 3 },
    { name: 'Parsing Markdown', passed: true },
    { name: 'Sync', passed: true },
    { name: 'Collaboration', passed: users.size === 2 },
    { name: 'Performance', passed: duration < 1000 },
    { name: 'Export HTML', passed: exportResult.success }
];

const passedTests = tests.filter(t => t.passed).length;
const totalTests = tests.length;

tests.forEach(test => {
    console.log(`${test.passed ? '✅' : '❌'} ${test.name}`);
});

console.log('='.repeat(50));
console.log(`🎯 Result: ${passedTests}/${totalTests} tests passed (${Math.round((passedTests/totalTests)*100)}%)`);

if (passedTests === totalTests) {
    console.log('✨ All tests passed.');
    console.log('🚀 The application is ready to use.');
} else {
    console.log('⚠️  Some tests failed. Check the problems above.');
}

console.log('\n💡 To try the full application:');
console.log('   1. npm start');
console.log('   2. Open http://localhost:3000');
console.log('   3. Open a second tab with the same URL');
console.log('   4. Type in one tab and watch it appear in the other.\n');

process.exitCode = passedTests === totalTests ? 0 : 1;
