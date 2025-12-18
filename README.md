# 🔍 Data Detective - Interactive Data Science Learning Game

An educational coding game where players learn data science fundamentals by writing real JavaScript code to solve detective mysteries.

## 🎮 Game Overview

**Concept:** You're a Data Detective solving crimes by analyzing datasets. Each level presents a mystery where you must write JavaScript code to filter, analyze, and extract insights from data arrays.

**Inspired by:** Flexbox Froggy - simple, effective, learn-by-doing approach

## 🎯 Learning Objectives

Players will learn:
1. **Array Basics** - Accessing elements by index
2. **Array Properties** - Using `.length`
3. **Mathematical Operations** - Calculating averages
4. **Filtering Data** - Using `.filter()` method
5. **Finding Extremes** - Using `Math.max()` with spread operator
6. **Combined Operations** - Filter + calculate
7. **Multiple Conditions** - Complex filtering with AND logic
8. **Data Transformation** - Using `.map()` to transform data

## 📚 Level Structure

### Level 1: The Missing Number
- **Concept:** Array indexing
- **Task:** Access element at specific index
- **Example:** `suspects[2]`

### Level 2: Count the Evidence
- **Concept:** Array length property
- **Task:** Count array elements
- **Example:** `evidence.length`

### Level 3: Average Height
- **Concept:** Mathematical calculations
- **Task:** Calculate average of numbers
- **Example:** Sum all values, divide by length, use `.toFixed(2)`

### Level 4: Filter by Age
- **Concept:** Array filtering
- **Task:** Filter objects based on property value
- **Example:** `suspects.filter(suspect => suspect.age > 30)`

### Level 5: Find the Maximum
- **Concept:** Math operations with arrays
- **Task:** Find largest value in array
- **Example:** `Math.max(...transactions)`

### Level 6: High-Value Transactions
- **Concept:** Combined operations
- **Task:** Filter then calculate average
- **Example:** Filter > 1000, then calculate average

### Level 7: Multiple Conditions
- **Concept:** Complex filtering
- **Task:** Filter with multiple AND conditions
- **Example:** `person.age >= 30 && person.age <= 40 && person.record === true`

### Level 8: Data Transformation
- **Concept:** Mapping/transforming data
- **Task:** Transform array elements
- **Example:** `suspects.map(name => name.toUpperCase())`

## 🛠️ Technical Implementation

### Files Structure
```
game2/
├── index.html      # Main HTML structure
├── style.css       # All styling
├── script.js       # Game logic & validation
└── README.md       # This file
```

### Key Features

#### 1. Split-Screen Layout
- **Left Panel:** Instructions, story, data, hints, expected output
- **Right Panel:** Code editor, output display, feedback

#### 2. Code Validation System
Each level has:
- **Starter code** with TODO comments
- **Expected output** shown to player
- **Validation function** that checks correctness
- **Custom error messages** for guidance

#### 3. Hint System
- Hints hidden by default
- Automatically shown after 2 failed attempts
- Can be manually revealed with hint button

#### 4. Progress Tracking
- Progress bar shows completion percentage
- Current level saved to `localStorage`
- Returns to last level on page reload

#### 5. Safe Code Execution
```javascript
// Code runs in Function context (isolated)
const executeCode = new Function(`
    ${userCode}
    // Return the result variable
    return variableName;
`);
```

#### 6. Automatic Advancement
- Correct answers trigger success animation
- Auto-advance to next level after 2 seconds
- Final level shows completion message

## 🎨 UI/UX Features

- **Clean, modern design** with card-based layout
- **Color-coded sections** for easy navigation
- **Responsive design** works on mobile and desktop
- **Smooth animations** for feedback
- **Syntax-friendly editor** with tab support
- **Visual feedback** (✅ success, ❌ error)

## 🚀 How to Run

1. Open `index.html` in any modern web browser
2. No build process or dependencies required
3. Works completely offline

```bash
# Simply open the file
start index.html        # Windows
open index.html         # macOS
xdg-open index.html     # Linux
```

## 🧪 Validation Logic Explained

Each level uses a custom validation function:

```javascript
validate: (code, output) => {
    // Check if output matches expected result
    return output.trim() === "387";
}
```

**For object/array outputs:**
```javascript
validate: (code, output) => {
    try {
        const result = JSON.parse(output.trim());
        return result.length === 3 && 
               result.every(s => s.age > 30);
    } catch {
        return false;
    }
}
```

**For numeric ranges:**
```javascript
validate: (code, output) => {
    const result = parseFloat(output.trim());
    return result >= 178.39 && result <= 178.41;
}
```

## 🎓 Educational Design Principles

1. **One Concept Per Level** - Focus on single learning objective
2. **Progressive Difficulty** - Each level builds on previous
3. **Immediate Feedback** - Instant validation and hints
4. **Contextual Learning** - Detective story makes it engaging
5. **Real Code** - Players write actual JavaScript, not pseudo-code
6. **Visual Results** - See output immediately
7. **Guided Practice** - Starter code reduces cognitive load

## 🔧 Customization Guide

### Adding New Levels

Add to the `levels` array in `script.js`:

```javascript
{
    id: 9,
    title: "Level 9: Your Title",
    story: "Your story here...",
    objective: "What player should do",
    data: { /* Your data */ },
    starterCode: `// Starter code`,
    solution: `// Full solution`,
    expectedOutput: "Expected result",
    hint: "Helpful hint",
    validate: (code, output) => {
        // Your validation logic
        return true/false;
    }
}
```

### Changing Theme Colors

Edit CSS variables in `style.css`:

```css
:root {
    --primary-color: #6366f1;
    --success-color: #10b981;
    --error-color: #ef4444;
    /* ... */
}
```

## 📊 Learning Outcomes

After completing all levels, players will be able to:
- ✅ Access and manipulate array elements
- ✅ Use array methods (filter, map, reduce)
- ✅ Perform calculations on datasets
- ✅ Filter data based on conditions
- ✅ Transform data structures
- ✅ Combine multiple operations
- ✅ Write clean, functional JavaScript code

## 🌟 Why This Works

**Like Flexbox Froggy:**
- Simple, focused interface
- Immediate visual feedback
- Progressive difficulty
- Game-like narrative
- Learn by doing, not reading

**Data Science Focus:**
- Real-world scenarios (analyzing data)
- Practical skills (filtering, averaging, transforming)
- Foundation for pandas, NumPy concepts
- Transferable to Python data science

## 🔮 Future Enhancements

Possible additions:
- More levels (10-15 total)
- Achievements/badges system
- Time challenges
- Leaderboard
- Export/share solutions
- Multi-language support
- Advanced topics (reduce, sort, groupBy)

## 📝 License

Free to use for educational purposes.

---

**Happy Coding, Detective! 🕵️‍♂️**

