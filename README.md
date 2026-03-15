# Wave Function Collapse (WFC) - Advanced Implementation

## Table of Contents

1. [Introduction](#introduction)
2. [Algorithm Fundamentals](#algorithm-fundamentals)
3. [Setup and Usage](#setup-and-usage)
4. [File Structure](#file-structure)
5. [Detailed Algorithm Explanation](#detailed-algorithm-explanation)
6. [Tile System](#tile-system)
7. [Advanced Features](#advanced-features)
8. [Customization](#customization)

---

## Introduction

Wave Function Collapse is a **quantum mechanics-inspired** procedural content generation algorithm. It was developed by Maxim Gumin in 2016.

### What Is It Used For?

- Game map generation
- Procedural city/building design
- Pattern and texture generation
- Maze generation
- Circuit board design

### Why "Wave Function"?

In quantum mechanics, a particle exists in all possible states simultaneously before being observed (superposition). When observed, the wave function "collapses" and the particle transitions to a single state.

This algorithm uses the same principle:

- Each cell initially contains all possible tiles (superposition)
- As the algorithm runs, cells "collapse" to a single tile
- This "collapse" propagates to neighbors like a wave

---

## Algorithm Fundamentals

### 1. Superposition

```
Initial state:
┌─────┬─────┬─────┐
│ ALL │ ALL │ ALL │   ALL = All tiles are possible
├─────┼─────┼─────┤
│ ALL │ ALL │ ALL │
├─────┼─────┼─────┤
│ ALL │ ALL │ ALL │
└─────┴─────┴─────┘
```

### 2. Entropy and Cell Selection

**Entropy** = Number of possible options

- High entropy → Many options → High uncertainty
- Low entropy → Few options → More certain state

**Minimum Remaining Values (MRV)** heuristic:

> Collapse the cell with the fewest options first!

### 3. Collapse

```
Selection made:
┌─────┬─────┬─────┐
│ ALL │ ALL │ ALL │
├─────┼─────┼─────┤
│ ALL │ [A] │ ALL │   The center cell collapsed to tile 'A'
├─────┼─────┼─────┤
│ ALL │ ALL │ ALL │
└─────┴─────┴─────┘
```

### 4. Constraint Propagation

```
After propagation:
┌─────┬─────┬─────┐
│  ?  │ {2} │  ?  │
├─────┼─────┼─────┤
│ {2} │ [A] │ {2} │   Neighbors' options have been constrained
├─────┼─────┼─────┤
│  ?  │ {2} │  ?  │
└─────┴─────┴─────┘
```

### 5. Backtracking

If no valid options remain for a cell:

1. **Contradiction detected!**
2. Revert to a previous state
3. Make a different choice
4. Try again

---

## Setup and Usage

### Quick Start

1. Open the `index.html` file in a browser
2. Click the **Run** button
3. Watch the algorithm in action!

### Controls

| Control         | Description                 |
| --------------- | --------------------------- |
| Grid Size       | Adjusts the map size (5-50) |
| Speed           | Controls the collapse speed |
| Tile Set        | Select different themes     |
| Backtrack Depth | Backtracking depth limit    |
| Entropy Weight  | Selection randomness        |

---

## File Structure

```
advanced-wfc/
├── index.html      # Main HTML file (UI)
├── wfc-engine.js   # WFC algorithm engine
├── tile-sets.js    # Tile set definitions
├── main.js         # Visualization and controls
└── README.md       # This file
```

### File Descriptions

#### `wfc-engine.js` - Algorithm Engine

Contains the core algorithm components:

```javascript
class Cell {
  // Each grid cell
  // - options: Possible tiles
  // - collapsed: Collapse state
  // - entropy: Uncertainty measure
}

class Tile {
  // Each tile definition
  // - edges: Edge compatibility codes
  // - validNeighbors: Compatible neighbors
  // - weight: Appearance frequency
}

class WFCEngine {
  // Main algorithm controller
  // - step(): Single-step collapse
  // - propagate(): Constraint propagation
  // - backtrack(): Backtracking
}
```

#### `tile-sets.js` - Tile Sets

Pre-built tile sets for different themes:

| Set     | Description              |
| ------- | ------------------------ |
| circuit | Electronic circuit board |
| pipes   | Pipe systems             |
| terrain | Natural terrain          |
| dungeon | Dungeon/labyrinth        |
| maze    | Classic maze             |

#### `main.js` - Visualization

Canvas rendering and user interaction:

- Animation loop
- Grid rendering
- Statistics updates
- Logging system

---

## Detailed Algorithm Explanation

### Step 1: Initialization

```javascript
// Each cell contains all tiles
for (let y = 0; y < height; y++) {
  for (let x = 0; x < width; x++) {
    grid.push(new Cell(x, y, totalTiles));
    // Cell.options = [0, 1, 2, ..., totalTiles-1]
  }
}
```

**Why?**
At the start, there are no constraints — every tile can go anywhere.

---

### Step 2: Find the Lowest Entropy Cell

```javascript
findLowestEntropyCell() {
    let lowestEntropy = Infinity;
    let candidates = [];

    for (const cell of this.grid) {
        if (cell.collapsed) continue;  // Skip collapsed cells

        const entropy = cell.options.length;  // Simple entropy

        if (entropy < lowestEntropy) {
            lowestEntropy = entropy;
            candidates = [cell];
        } else if (entropy === lowestEntropy) {
            candidates.push(cell);  // Collect ties
        }
    }

    // Random pick (tie-breaking)
    return randomChoice(candidates);
}
```

**MRV Heuristic Advantages:**

- Early contradiction detection
- Less backtracking
- Faster solutions

---

### Step 3: Collapse the Cell

```javascript
collapse(weights) {
    if (this.options.length === 0) {
        return false;  // Contradiction!
    }

    // Weighted random selection
    let selectedTile;
    if (weights) {
        selectedTile = weightedRandomSelect(this.options, weights);
    } else {
        selectedTile = randomChoice(this.options);
    }

    this.selectedTile = selectedTile;
    this.options = [selectedTile];
    this.collapsed = true;

    return true;
}
```

**Why Is Weighted Selection Important?**

- Some tiles should appear more frequently (e.g., flat ground)
- Rare tiles should appear less often (e.g., junctions)
- Produces a more natural appearance

---

### Step 4: Constraint Propagation (Arc Consistency 3)

```javascript
propagate(startCell) {
    const queue = [startCell];
    const processed = new Set();

    while (queue.length > 0) {
        const current = queue.shift();
        const neighbors = getNeighbors(current);

        for (const { neighbor, direction } of neighbors) {
            if (neighbor.collapsed) continue;

            // Calculate valid options for this direction
            const validOptions = getValidOptionsForNeighbor(current, direction);

            // Constrain neighbor's options
            const changed = neighbor.constrain(validOptions);

            // Contradiction check
            if (neighbor.options.length === 0) {
                return false;  // Contradiction!
            }

            // Add changed cell to the queue
            if (changed) {
                queue.push(neighbor);
            }
        }
    }

    return true;  // Success
}
```

**How Does It Work?**

1. Add the changed cell to the queue
2. Dequeue, check its neighbors
3. Constrain neighbors' options
4. Add changed neighbors to the queue
5. Repeat until the queue is empty

---

### Step 5: Backtracking

```javascript
backtrack() {
    // Dynamic backtracking depth
    const depth = 3 + Math.floor(contradictionCount / 5);

    if (history.length < depth) {
        reset();  // Start over
        return true;
    }

    // Go back several steps
    for (let i = 0; i < depth - 1; i++) {
        history.pop();
    }

    // Load the saved state
    const savedState = history.pop();
    this.grid = savedState.grid;

    return true;
}
```

**Why Multiple Steps?**

- The decision that caused the contradiction may have been made several steps earlier
- Going back a single step may not be enough
- Dynamic depth goes further back when contradictions are frequent

---

## Tile System

### Edge Encoding System

Each tile has 4 edges: `up`, `right`, `down`, `left`

Each edge is encoded as a 3-character string:

```
Example: "ABA"
  A   B   A
┌───────────┐
│     │     │
│  A  │  B  │  ← Left character
│     │     │
├─────┼─────┤
│     │     │
│  B  │  A  │  ← Middle character
│     │     │
├─────┼─────┤
│     │     │
│  A  │  B  │  ← Right character
│     │     │
└───────────┘
```

### Edge Matching Rule

For two tiles to be placed side by side, **their shared edges must match in reverse**:

```
Tile 1 right edge: "ABC"
Tile 2 left edge:  "CBA"  ← Reversed

    Tile 1          Tile 2
┌─────────┬─────────┐
│         │ C       │
│     A   │ B       │
│     B   │ A       │
│     C   │         │
└─────────┴─────────┘
```

**Why Reversed?**
We read edges from left to right. When two tiles meet, one's right edge faces the other's left edge, so they are read in reverse order.

### Tile Definition Example

```javascript
// Horizontal road
new Tile(index, 'road_horizontal', {
    up: 'AAA',    // Top: Closed (A = empty)
    right: 'ABA', // Right: Road in the middle (B = connection)
    down: 'AAA',  // Bottom: Closed
    left: 'ABA'   // Left: Road in the middle
}, 2, '#00d4ff');
   │      │
   │      └── Color (for visualization)
   └── Weight (appearance frequency)
```

---

## Advanced Features

### 1. Dynamic Backtracking

The algorithm adjusts backtracking depth based on the contradiction count:

```javascript
backtrackDepth = 3 + Math.floor(contradictionCount / 5);
```

- Few contradictions → Short backtracking
- Many contradictions → Long backtracking

### 2. Weighted Tile Selection

Each tile has a weight:

| Tile          | Weight | Meaning                 |
| ------------- | ------ | ----------------------- |
| Empty ground  | 3-4    | Appears very frequently |
| Straight path | 2      | Medium frequency        |
| Corner        | 1-1.5  | Less frequent           |
| Junction      | 0.5    | Rare                    |
| Special       | 0.3    | Very rare               |

### 3. History Management

State history for backtracking:

```javascript
saveToHistory() {
    // Save a deep copy of the grid
    const gridCopy = this.grid.map(cell => cell.clone());
    this.history.push({ grid: gridCopy, stats: {...} });

    // Memory management
    if (this.history.length > maxHistoryDepth) {
        this.history.shift();  // Remove the oldest entry
    }
}
```

### 4. Entropy Visualization

Uncollapsed cells are colored based on entropy:

```javascript
// High entropy: Dark purple
// Low entropy: Bright cyan
const hue = 260 - normalizedEntropy * 80;
const color = `hsl(${hue}, ${saturation}%, ${lightness}%)`;
```

---

## Customization

### Creating a New Tile Set

1. Add a new method to `tile-sets.js`:

```javascript
createMyCustomTiles() {
    const tiles = [];
    let index = 0;

    // Tile 1: Open area
    tiles.push(new Tile(index++, 'open', {
        up: 'OOO',
        right: 'OOO',
        down: 'OOO',
        left: 'OOO'
    }, 3, '#ffffff'));

    // Tile 2: Path
    tiles.push(new Tile(index++, 'path', {
        up: 'OOO',
        right: 'OPO',
        down: 'OOO',
        left: 'OPO'
    }, 2, '#888888'));

    // ... more tiles

    return tiles;
}
```

2. Add it to the factory:

```javascript
create(themeName) {
    switch (themeName) {
        // ...
        case 'custom':
            return this.createMyCustomTiles();
        // ...
    }
}
```

3. Add it to the HTML select:

```html
<option value="custom">Custom Theme</option>
```

### Edge Code Design Tips

1. **Symmetric edges**: Codes like "ABA" are compatible with themselves
2. **Asymmetric edges**: Use pairs like "ABC" and "CBA"
3. **Unique connections**: Different letters represent different connection types

---

## Resources

- [Original WFC Repository](https://github.com/mxgmn/WaveFunctionCollapse)
- [Coding Train Tutorial](https://www.youtube.com/watch?v=rI_y2GAlQFM)
