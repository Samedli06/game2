# 🚀 Quick Start Guide - Data Detective

## How to Play

1. **Open the game:** Double-click `index.html` in your browser
2. **Read the mission:** Left panel shows the detective story and task
3. **Write code:** Right panel has a code editor with starter code
4. **Check answer:** Click "▶ Check Answer" button
5. **See results:** Your output appears below the editor
6. **Get feedback:** Green = correct ✅, Red = try again ❌
7. **Need help?** Click "💡 Hint" or wait for 2 failed attempts

## Example Walkthrough - Level 1

### The Challenge
```
Access the 3rd suspect's ID from the array
```

### Given Data
```javascript
const suspects = [101, 205, 387, 442, 519];
```

### Your Task
Complete this code:
```javascript
const suspectId = ___
```

### Solution
```javascript
const suspectId = suspects[2]
```

### Why?
- Arrays start at index 0
- 1st element = index 0 (101)
- 2nd element = index 1 (205)
- 3rd element = index 2 (387) ✅

## Tips for Success

### 1. Read Carefully
- Understand what the level asks for
- Check the expected output
- Look at the data structure

### 2. Start Simple
- Don't overthink it
- Each level teaches ONE concept
- Build on what you learned

### 3. Use Hints
- Stuck? Click the hint button
- Hints show exact syntax
- No penalty for using hints

### 4. Experiment
- Try different approaches
- See what the output shows
- Learn from errors

### 5. Check Expected Output
- Compare your output to expected
- Format matters (spacing, quotes)
- Numbers vs strings

## Common Mistakes

### Level 1-2: Array Basics
❌ `suspects[3]` (wrong index)  
✅ `suspects[2]` (arrays start at 0)

### Level 3: Averages
❌ Forgetting `.toFixed(2)`  
✅ `(sum / length).toFixed(2)`

### Level 4: Filtering
❌ `suspects.filter(age > 30)` (missing arrow function)  
✅ `suspects.filter(suspect => suspect.age > 30)`

### Level 5: Max Value
❌ `Math.max(transactions)` (passing array)  
✅ `Math.max(...transactions)` (using spread operator)

### Level 7: Multiple Conditions
❌ Using OR (`||`) instead of AND (`&&`)  
✅ `person.age >= 30 && person.age <= 40 && person.record === true`

## Keyboard Shortcuts

- **Tab** - Indent code (works in editor!)
- **Ctrl/Cmd + A** - Select all code
- **Ctrl/Cmd + C/V** - Copy/paste

## Progress Tracking

- Your progress is **automatically saved**
- Close and reopen - you'll be at the same level
- Want to restart? Clear browser localStorage:
  ```javascript
  // In browser console (F12)
  localStorage.removeItem('dataDetectiveLevel')
  ```

## Level Overview

| Level | Concept | Difficulty |
|-------|---------|-----------|
| 1 | Array indexing | ⭐ |
| 2 | Array length | ⭐ |
| 3 | Calculate average | ⭐⭐ |
| 4 | Filter arrays | ⭐⭐ |
| 5 | Find maximum | ⭐⭐ |
| 6 | Filter + calculate | ⭐⭐⭐ |
| 7 | Multiple conditions | ⭐⭐⭐ |
| 8 | Data transformation | ⭐⭐⭐ |

## What You'll Learn

By the end, you'll master:
- ✅ Array manipulation
- ✅ Data filtering
- ✅ Statistical calculations
- ✅ Data transformation
- ✅ Functional programming basics

## Need More Help?

### Understanding Arrays
```javascript
const arr = [10, 20, 30, 40];
arr[0]      // 10 (first element)
arr[1]      // 20 (second element)
arr.length  // 4 (total elements)
```

### Filter Method
```javascript
const numbers = [1, 2, 3, 4, 5];
const evens = numbers.filter(num => num % 2 === 0);
// Result: [2, 4]
```

### Map Method
```javascript
const names = ["alice", "bob"];
const upper = names.map(name => name.toUpperCase());
// Result: ["ALICE", "BOB"]
```

### Reduce Method (Advanced)
```javascript
const numbers = [1, 2, 3, 4];
const sum = numbers.reduce((total, num) => total + num, 0);
// Result: 10
```

## Troubleshooting

### "No output detected"
- Make sure you're assigning to the correct variable
- Check variable name matches the TODO comment
- Don't forget to complete the line

### "Code error: ..."
- Check for syntax errors (missing brackets, commas)
- Make sure you're using the right method
- Look at the hint for correct syntax

### Output doesn't match
- Check spacing and formatting
- For numbers, use `.toFixed(2)` when asked
- For arrays/objects, make sure structure matches

## Ready to Start?

Open `index.html` and become a Data Detective! 🔍

---

**Remember:** The goal is learning, not perfection. Take your time, experiment, and have fun! 🎮

