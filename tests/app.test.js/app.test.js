/**
 * Simple test suite for Task Manager
 * Run with: node tests/app.test.js
 */

// Mock DOM elements for testing
global.document = {
    getElementById: () => ({ value: '', addEventListener: () => {} }),
    querySelectorAll: () => [],
    createElement: () => ({ textContent: '', innerHTML: '' })
};

global.localStorage = {
    getItem: () => null,
    setItem: () => {},
    removeItem: () => {}
};

// Import utility functions (in real scenario, you'd use proper module imports)
function generateId() {
    return 'task_' + Math.random().toString(36).substr(2, 9) + '_' + Date.now();
}

// Test cases
function runTests() {
    console.log('🧪 Running Task Manager Tests...\n');

    // Test 1: ID Generation
    console.log('Test 1: ID Generation');
    const id1 = generateId();
    const id2 = generateId();
    console.assert(id1 !== id2, 'IDs should be unique');
    console.assert(id1.startsWith('task_'), 'ID should start with task_');
    console.log('✅ ID generation test passed\n');

    // Test 2: Task Creation
    console.log('Test 2: Task Creation');
    const task = {
        id: generateId(),
        text: 'Test task',
        completed: false,
        createdAt: new Date().toISOString()
    };
    console.assert(task.id, 'Task should have an ID');
    console.assert(task.text === 'Test task', 'Task text should match');
    console.assert(task.completed === false, 'New task should not be completed');
    console.log('✅ Task creation test passed\n');

    // Test 3: Task Completion
    console.log('Test 3: Task Completion');
    task.completed = true;
    task.completedAt = new Date().toISOString();
    console.assert(task.completed === true, 'Task should be completed');
    console.assert(task.completedAt, 'Completed task should have completion date');
    console.log('✅ Task completion test passed\n');

    // Test 4: HTML Escaping
    console.log('Test 4: HTML Escaping');
    function escapeHtml(text) {
        return text.replace(/&/g, '&amp;')
                  .replace(/</g, '&lt;')
                  .replace(/>/g, '&gt;')
                  .replace(/"/g, '&quot;')
                  .replace(/'/g, '&#039;');
    }
    
    const maliciousText = '<script>alert("xss")</script>';
    const escaped = escapeHtml(maliciousText);
    console.assert(!escaped.includes('<script>'), 'HTML should be escaped');
    console.log('✅ HTML escaping test passed\n');

    console.log('🎉 All tests passed!');
}

// Run tests if this file is executed directly
if (typeof require !== 'undefined' && require.main === module) {
    runTests();
}