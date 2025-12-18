// ===========================
// GAME DATA & LEVELS
// ===========================

const levels = [
    {
        id: 1,
        title: "Level 1: The Missing Number",
        story: "Welcome, Detective! A witness saw 5 suspects at the crime scene. We have their ID numbers in an array. Your first task: retrieve the ID of the 3rd suspect (remember: arrays start at index 0!).",
        objective: "Access the element at index 2 from the suspects array and store it in the variable 'suspectId'.",
        data: {
            suspects: [101, 205, 387, 442, 519]
        },
        starterCode: `// The suspects array is already defined
const suspects = [101, 205, 387, 442, 519];

// TODO: Get the 3rd suspect's ID (index 2)
const suspectId = `,
        solution: `const suspects = [101, 205, 387, 442, 519];
const suspectId = suspects[2];`,
        expectedOutput: "387",
        hint: "Use square brackets to access array elements. Remember: the first element is at index 0, so the 3rd element is at index 2. Try: suspects[2]",
        validate: (code, output) => {
            return output.trim() === "387";
        }
    },
    {
        id: 2,
        title: "Level 2: Count the Evidence",
        story: "Great work! Now we've collected evidence items from the scene. The chief wants to know how many pieces of evidence we have. Use the array's length property to find out!",
        objective: "Find the total number of evidence items and store it in the variable 'totalEvidence'.",
        data: {
            evidence: ["fingerprint", "weapon", "note", "photo", "DNA sample", "witness statement"]
        },
        starterCode: `// Evidence collected at the scene
const evidence = ["fingerprint", "weapon", "note", "photo", "DNA sample", "witness statement"];

// TODO: Count how many evidence items we have
const totalEvidence = `,
        solution: `const evidence = ["fingerprint", "weapon", "note", "photo", "DNA sample", "witness statement"];
const totalEvidence = evidence.length;`,
        expectedOutput: "6",
        hint: "Every array has a 'length' property that tells you how many elements it contains. Try: evidence.length",
        validate: (code, output) => {
            return output.trim() === "6";
        }
    },
    {
        id: 3,
        title: "Level 3: Average Height",
        story: "Excellent! Security cameras captured the heights of suspects (in cm). Calculate the average height to narrow down our search. This is a key data science skill!",
        objective: "Calculate the average of all heights and store it in 'averageHeight'. Round to 2 decimal places.",
        data: {
            heights: [175, 182, 168, 190, 177]
        },
        starterCode: `// Heights of suspects in cm
const heights = [175, 182, 168, 190, 177];

// TODO: Calculate the average height
// Hint: sum all values, divide by length, use toFixed(2)
const averageHeight = `,
        solution: `const heights = [175, 182, 168, 190, 177];
const sum = heights[0] + heights[1] + heights[2] + heights[3] + heights[4];
const averageHeight = (sum / heights.length).toFixed(2);`,
        expectedOutput: "178.40",
        hint: "To find average: (1) Add all heights together, (2) Divide by the number of heights, (3) Use .toFixed(2) to round to 2 decimals. Example: (175 + 182 + ...) / heights.length",
        validate: (code, output) => {
            const result = parseFloat(output.trim());
            return result >= 178.39 && result <= 178.41;
        }
    },
    {
        id: 4,
        title: "Level 4: Filter by Age",
        story: "We have a breakthrough! The witness says the criminal was over 30 years old. Filter the suspects array to only include those over 30.",
        objective: "Use the filter() method to create a new array with only suspects older than 30.",
        data: {
            suspects: [
                { name: "Alex", age: 25 },
                { name: "Blake", age: 34 },
                { name: "Casey", age: 29 },
                { name: "Drew", age: 42 },
                { name: "Ellis", age: 31 }
            ]
        },
        starterCode: `// Array of suspect objects
const suspects = [
    { name: "Alex", age: 25 },
    { name: "Blake", age: 34 },
    { name: "Casey", age: 29 },
    { name: "Drew", age: 42 },
    { name: "Ellis", age: 31 }
];

// TODO: Filter suspects older than 30
const olderSuspects = suspects.filter(suspect => )`,
        solution: `const suspects = [
    { name: "Alex", age: 25 },
    { name: "Blake", age: 34 },
    { name: "Casey", age: 29 },
    { name: "Drew", age: 42 },
    { name: "Ellis", age: 31 }
];
const olderSuspects = suspects.filter(suspect => suspect.age > 30);`,
        expectedOutput: `[{"name":"Blake","age":34},{"name":"Drew","age":42},{"name":"Ellis","age":31}]`,
        hint: "The filter() method creates a new array with elements that pass a test. Use: suspects.filter(suspect => suspect.age > 30)",
        validate: (code, output) => {
            try {
                const result = JSON.parse(output.trim());
                return result.length === 3 && 
                       result.every(s => s.age > 30) &&
                       result.some(s => s.name === "Blake");
            } catch {
                return false;
            }
        }
    },
    {
        id: 5,
        title: "Level 5: Find the Maximum",
        story: "The bank robbery involved multiple transactions. Find the largest transaction amount - that's likely our main target!",
        objective: "Find the maximum value in the transactions array using Math.max().",
        data: {
            transactions: [1200, 450, 8900, 320, 5600, 780]
        },
        starterCode: `// Transaction amounts in dollars
const transactions = [1200, 450, 8900, 320, 5600, 780];

// TODO: Find the largest transaction
// Hint: Use Math.max() with the spread operator (...)
const maxTransaction = `,
        solution: `const transactions = [1200, 450, 8900, 320, 5600, 780];
const maxTransaction = Math.max(...transactions);`,
        expectedOutput: "8900",
        hint: "Use Math.max() to find the largest number. The spread operator (...) expands the array. Try: Math.max(...transactions)",
        validate: (code, output) => {
            return output.trim() === "8900";
        }
    },
    {
        id: 6,
        title: "Level 6: High-Value Transactions",
        story: "Perfect! Now filter all transactions over $1000 AND calculate their average. This will help us understand the criminal's pattern.",
        objective: "Filter transactions over 1000, then calculate their average.",
        data: {
            transactions: [1200, 450, 8900, 320, 5600, 780, 2100]
        },
        starterCode: `// Transaction amounts
const transactions = [1200, 450, 8900, 320, 5600, 780, 2100];

// TODO: Filter transactions over 1000
const highValue = transactions.filter(amount => );

// TODO: Calculate average of high-value transactions
const sum = // sum all values in highValue
const averageHighValue = `,
        solution: `const transactions = [1200, 450, 8900, 320, 5600, 780, 2100];
const highValue = transactions.filter(amount => amount > 1000);
const sum = highValue.reduce((total, amount) => total + amount, 0);
const averageHighValue = (sum / highValue.length).toFixed(2);`,
        expectedOutput: "4450.00",
        hint: "First filter: transactions.filter(amount => amount > 1000). Then use reduce() to sum, or add manually. Finally divide by length and use .toFixed(2)",
        validate: (code, output) => {
            const result = parseFloat(output.trim());
            return result >= 4449.99 && result <= 4450.01;
        }
    },
    {
        id: 7,
        title: "Level 7: Multiple Conditions",
        story: "We're closing in! The criminal is between 30-40 years old AND has a criminal record. Filter the database with BOTH conditions.",
        objective: "Filter suspects who are between 30-40 years old AND have a criminal record.",
        data: {
            database: [
                { name: "Alex", age: 35, record: true },
                { name: "Blake", age: 28, record: true },
                { name: "Casey", age: 38, record: false },
                { name: "Drew", age: 33, record: true },
                { name: "Ellis", age: 45, record: true }
            ]
        },
        starterCode: `// Suspect database
const database = [
    { name: "Alex", age: 35, record: true },
    { name: "Blake", age: 28, record: true },
    { name: "Casey", age: 38, record: false },
    { name: "Drew", age: 33, record: true },
    { name: "Ellis", age: 45, record: true }
];

// TODO: Filter by age (30-40) AND criminal record
const matches = database.filter(person => )`,
        solution: `const database = [
    { name: "Alex", age: 35, record: true },
    { name: "Blake", age: 28, record: true },
    { name: "Casey", age: 38, record: false },
    { name: "Drew", age: 33, record: true },
    { name: "Ellis", age: 45, record: true }
];
const matches = database.filter(person => person.age >= 30 && person.age <= 40 && person.record === true);`,
        expectedOutput: `[{"name":"Alex","age":35,"record":true},{"name":"Drew","age":33,"record":true}]`,
        hint: "Use && (AND) to combine conditions: person.age >= 30 && person.age <= 40 && person.record === true",
        validate: (code, output) => {
            try {
                const result = JSON.parse(output.trim());
                return result.length === 2 && 
                       result.every(p => p.age >= 30 && p.age <= 40 && p.record === true);
            } catch {
                return false;
            }
        }
    },
    {
        id: 8,
        title: "Level 8: Data Transformation",
        story: "Final challenge! Transform the suspect data to show only names in UPPERCASE. This is called data mapping - a crucial data science technique!",
        objective: "Use map() to create an array of suspect names in uppercase.",
        data: {
            suspects: ["alex", "blake", "casey", "drew"]
        },
        starterCode: `// Suspect names (lowercase)
const suspects = ["alex", "blake", "casey", "drew"];

// TODO: Transform to uppercase using map()
const upperNames = suspects.map(name => )`,
        solution: `const suspects = ["alex", "blake", "casey", "drew"];
const upperNames = suspects.map(name => name.toUpperCase());`,
        expectedOutput: `["ALEX","BLAKE","CASEY","DREW"]`,
        hint: "The map() method transforms each element. Use: suspects.map(name => name.toUpperCase())",
        validate: (code, output) => {
            try {
                const result = JSON.parse(output.trim());
                return result.length === 4 && 
                       result.every(name => name === name.toUpperCase()) &&
                       result.includes("ALEX");
            } catch {
                return false;
            }
        }
    }
];

// ===========================
// GAME STATE
// ===========================

let currentLevel = 0;
let failedAttempts = 0;
const HINT_THRESHOLD = 2;

// ===========================
// DOM ELEMENTS
// ===========================

const levelTitle = document.getElementById('levelTitle');
const storyText = document.getElementById('storyText');
const objectiveText = document.getElementById('objectiveText');
const dataDisplay = document.getElementById('dataDisplay');
const expectedResult = document.getElementById('expectedResult');
const hintBox = document.getElementById('hintBox');
const hintText = document.getElementById('hintText');
const hintBtn = document.getElementById('hintBtn');
const codeEditor = document.getElementById('codeEditor');
const outputDisplay = document.getElementById('outputDisplay');
const feedbackSection = document.getElementById('feedbackSection');
const feedbackContent = document.getElementById('feedbackContent');
const checkBtn = document.getElementById('checkBtn');
const resetBtn = document.getElementById('resetBtn');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const progressFill = document.getElementById('progressFill');
const progressText = document.getElementById('progressText');

// ===========================
// INITIALIZATION
// ===========================

function init() {
    // Load progress from localStorage
    const savedLevel = localStorage.getItem('dataDetectiveLevel');
    if (savedLevel) {
        currentLevel = parseInt(savedLevel);
    }
    
    loadLevel(currentLevel);
    
    // Event listeners
    checkBtn.addEventListener('click', checkAnswer);
    resetBtn.addEventListener('click', resetCode);
    hintBtn.addEventListener('click', showHint);
    prevBtn.addEventListener('click', () => navigateLevel(-1));
    nextBtn.addEventListener('click', () => navigateLevel(1));
    
    // Allow Tab key in textarea
    codeEditor.addEventListener('keydown', (e) => {
        if (e.key === 'Tab') {
            e.preventDefault();
            const start = codeEditor.selectionStart;
            const end = codeEditor.selectionEnd;
            codeEditor.value = codeEditor.value.substring(0, start) + '    ' + codeEditor.value.substring(end);
            codeEditor.selectionStart = codeEditor.selectionEnd = start + 4;
        }
    });
}

// ===========================
// LEVEL MANAGEMENT
// ===========================

function loadLevel(levelIndex) {
    if (levelIndex < 0 || levelIndex >= levels.length) return;
    
    const level = levels[levelIndex];
    currentLevel = levelIndex;
    failedAttempts = 0;
    
    // Update UI
    levelTitle.textContent = level.title;
    storyText.textContent = level.story;
    objectiveText.textContent = level.objective;
    dataDisplay.textContent = JSON.stringify(level.data, null, 2);
    expectedResult.textContent = level.expectedOutput;
    hintText.textContent = level.hint;
    codeEditor.value = level.starterCode;
    
    // Hide hint and feedback
    hintBox.classList.add('hidden');
    feedbackSection.classList.add('hidden');
    outputDisplay.innerHTML = '<p class="output-placeholder">Run your code to see the result...</p>';
    
    // Update navigation buttons
    prevBtn.disabled = levelIndex === 0;
    nextBtn.disabled = levelIndex === levels.length - 1;
    
    // Update progress bar
    const progress = ((levelIndex + 1) / levels.length) * 100;
    progressFill.style.width = progress + '%';
    progressText.textContent = `Level ${levelIndex + 1} of ${levels.length}`;
    
    // Save progress
    localStorage.setItem('dataDetectiveLevel', levelIndex);
}

function navigateLevel(direction) {
    const newLevel = currentLevel + direction;
    if (newLevel >= 0 && newLevel < levels.length) {
        loadLevel(newLevel);
    }
}

// ===========================
// CODE EXECUTION & VALIDATION
// ===========================

function checkAnswer() {
    const level = levels[currentLevel];
    const userCode = codeEditor.value;
    
    // Clear previous feedback
    feedbackSection.classList.add('hidden');
    feedbackSection.classList.remove('success', 'error');
    
    try {
        // Execute user code in isolated context
        let capturedOutput = null;
        
        // Create a safe execution environment
        const executeCode = new Function(`
            ${userCode}
            
            // Determine what to return based on the level
            if (typeof suspectId !== 'undefined') return suspectId;
            if (typeof totalEvidence !== 'undefined') return totalEvidence;
            if (typeof averageHeight !== 'undefined') return averageHeight;
            if (typeof olderSuspects !== 'undefined') return JSON.stringify(olderSuspects);
            if (typeof maxTransaction !== 'undefined') return maxTransaction;
            if (typeof averageHighValue !== 'undefined') return averageHighValue;
            if (typeof matches !== 'undefined') return JSON.stringify(matches);
            if (typeof upperNames !== 'undefined') return JSON.stringify(upperNames);
            
            return null;
        `);
        
        capturedOutput = executeCode();
        
        // Display output
        if (capturedOutput !== null) {
            outputDisplay.innerHTML = `<pre class="output-result">${capturedOutput}</pre>`;
            
            // Validate
            const isCorrect = level.validate(userCode, String(capturedOutput));
            
            if (isCorrect) {
                showFeedback(true, "🎉 Correct! Great detective work!");
                failedAttempts = 0;
                
                // Auto-advance after 2 seconds if not last level
                if (currentLevel < levels.length - 1) {
                    setTimeout(() => {
                        navigateLevel(1);
                    }, 2000);
                } else {
                    setTimeout(() => {
                        showFeedback(true, "🏆 Congratulations! You've completed all levels! You're now a Data Detective!");
                    }, 100);
                }
            } else {
                failedAttempts++;
                showFeedback(false, `❌ Not quite right. Try again! (Attempt ${failedAttempts})`);
                
                // Show hint after threshold
                if (failedAttempts >= HINT_THRESHOLD) {
                    hintBox.classList.remove('hidden');
                }
            }
        } else {
            showFeedback(false, "⚠️ No output detected. Make sure you're assigning the result to the correct variable.");
            failedAttempts++;
        }
        
    } catch (error) {
        outputDisplay.innerHTML = `<pre class="output-result" style="color: var(--error-color);">Error: ${error.message}</pre>`;
        showFeedback(false, `❌ Code error: ${error.message}`);
        failedAttempts++;
        
        if (failedAttempts >= HINT_THRESHOLD) {
            hintBox.classList.remove('hidden');
        }
    }
}

function showFeedback(isSuccess, message) {
    feedbackSection.classList.remove('hidden', 'success', 'error');
    feedbackSection.classList.add(isSuccess ? 'success' : 'error');
    feedbackContent.textContent = message;
}

function resetCode() {
    const level = levels[currentLevel];
    codeEditor.value = level.starterCode;
    outputDisplay.innerHTML = '<p class="output-placeholder">Run your code to see the result...</p>';
    feedbackSection.classList.add('hidden');
    hintBox.classList.add('hidden');
    failedAttempts = 0;
}

function showHint() {
    hintBox.classList.remove('hidden');
}

// ===========================
// START GAME
// ===========================

init();

