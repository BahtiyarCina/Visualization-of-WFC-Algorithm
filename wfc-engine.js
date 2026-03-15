class Cell {
  
    constructor(x, y, totalTiles) {
        this.x = x;  // Horizontal position
        this.y = y;  // Vertical position

        
        this.options = Array.from({ length: totalTiles }, (_, i) => i);

        this.collapsed = false;  
        this.selectedTile = null; 

        this.entropy = totalTiles;
    }

    
    calculateEntropy() {
        if (this.collapsed) {
            return Infinity;  
        }
        const noise = Math.random() * 0.1;
        return this.options.length + noise;
    }

   
    collapse(weights = null) {
        if (this.options.length === 0) {
            return false;
        }

        let selectedIndex;

        if (weights) {
            selectedIndex = this.weightedRandomSelect(weights);
        } else {
            const randomIndex = Math.floor(Math.random() * this.options.length);
            selectedIndex = this.options[randomIndex];
        }

        this.selectedTile = selectedIndex;
        this.options = [selectedIndex]; 
        this.collapsed = true;
        this.entropy = 0;  

        return true;
    }

    
    weightedRandomSelect(weights) {
        let totalWeight = 0;
        const optionWeights = [];

        for (const option of this.options) {
            const weight = weights[option] || 1;  // Default is 1
            totalWeight += weight;
            optionWeights.push({ option, weight });
        }

        let random = Math.random() * totalWeight;

        for (const { option, weight } of optionWeights) {
            random -= weight;
            if (random <= 0) {
                return option;
            }
        }

        return this.options[this.options.length - 1];
    }

    constrain(validOptions) {
        if (this.collapsed) {
            return false; 
        }

        const beforeLength = this.options.length;

        this.options = this.options.filter(opt => validOptions.includes(opt));
        this.entropy = this.options.length;

        return this.options.length !== beforeLength;
    }

    
    clone() {
        const cloned = new Cell(this.x, this.y, 0);
        cloned.options = [...this.options];  // Copy the array
        cloned.collapsed = this.collapsed;
        cloned.selectedTile = this.selectedTile;
        cloned.entropy = this.entropy;
        return cloned;
    }
}


class Tile {
    
    constructor(index, name, edges, weight = 1, color = '#888') {
        this.index = index;    
        this.name = name;       
        this.edges = edges;      
        this.weight = weight;    
        this.color = color;     
        this.pattern = null;     

       
        this.validNeighbors = {
            up: [],     
            right: [],  
            down: [],  
            left: []  
        };
    }

    
    analyze(allTiles) {
        for (const tile of allTiles) {
            if (this.edgesMatch(tile.edges.down, this.edges.up)) {
                this.validNeighbors.up.push(tile.index);
            }

            if (this.edgesMatch(tile.edges.left, this.edges.right)) {
                this.validNeighbors.right.push(tile.index);
            }

            if (this.edgesMatch(tile.edges.up, this.edges.down)) {
                this.validNeighbors.down.push(tile.index);
            }

            if (this.edgesMatch(tile.edges.right, this.edges.left)) {
                this.validNeighbors.left.push(tile.index);
            }
        }
    }

   
    edgesMatch(edge1, edge2) {
        // Reverse the edge and compare
        const reversed = edge2.split('').reverse().join('');
        return edge1 === reversed;
    }

   
    rotate(times) {
        const rotated = new Tile(
            this.index,
            `${this.name}_r${times}`,
            { ...this.edges },
            this.weight,
            this.color
        );

        for (let i = 0; i < times; i++) {
            const temp = rotated.edges.up;
            rotated.edges.up = rotated.edges.left;
            rotated.edges.left = rotated.edges.down;
            rotated.edges.down = rotated.edges.right;
            rotated.edges.right = temp;
        }

        rotated.rotation = times * 90;
        return rotated;
    }
}


class WFCEngine {
    
    constructor(width, height, tiles) {
        this.width = width;
        this.height = height;
        this.tiles = tiles;
        this.grid = [];

        this.history = [];
        this.maxHistoryDepth = 50;  

        this.stats = {
            collapsedCount: 0,      
            backtrackCount: 0,     
            contradictionCount: 0,  
            propagationCount: 0,    
            startTime: 0,           
        };

        this.isComplete = false;    
        this.hasContradiction = false; 

        this.analyzeTiles();

        this.initializeGrid();
    }

    
    analyzeTiles() {
        for (const tile of this.tiles) {
            tile.analyze(this.tiles);
        }
    }

 
    initializeGrid() {
        this.grid = [];
        const totalTiles = this.tiles.length;

        for (let y = 0; y < this.height; y++) {
            for (let x = 0; x < this.width; x++) {
                this.grid.push(new Cell(x, y, totalTiles));
            }
        }

        this.isComplete = false;
        this.hasContradiction = false;
        this.history = [];
    }

    
    reset() {
        this.initializeGrid();
        this.stats = {
            collapsedCount: 0,
            backtrackCount: 0,
            contradictionCount: 0,
            propagationCount: 0,
            startTime: Date.now(),
        };
    }

    step() {
        if (this.stats.startTime === 0) {
            this.stats.startTime = Date.now();
        }

        const cell = this.findLowestEntropyCell();

        if (!cell) {
            this.isComplete = true;
            return {
                type: 'complete',
                message: 'Algorithm completed successfully!',
                stats: this.getStats()
            };
        }

        if (cell.options.length === 0) {
            this.stats.contradictionCount++;
            this.hasContradiction = true;

            const backtrackSuccess = this.backtrack();

            if (!backtrackSuccess) {
                return {
                    type: 'failure',
                    message: 'No solution found - backtrack failed',
                    stats: this.getStats()
                };
            }

            return {
                type: 'backtrack',
                message: `Contradiction detected, backtracking (${this.stats.backtrackCount})`,
                cell: { x: cell.x, y: cell.y }
            };
        }

        this.saveToHistory();

        const weights = this.getTileWeights();
        const collapseSuccess = cell.collapse(weights);

        if (!collapseSuccess) {
            this.stats.contradictionCount++;
            return {
                type: 'contradiction',
                message: 'Contradiction during collapse',
                cell: { x: cell.x, y: cell.y }
            };
        }

        this.stats.collapsedCount++;

        const propagationSuccess = this.propagate(cell);

        if (!propagationSuccess) {
            this.stats.contradictionCount++;
            const backtrackSuccess = this.backtrack();

            return {
                type: 'propagation_contradiction',
                message: 'Contradiction during propagation, backtracking',
                cell: { x: cell.x, y: cell.y }
            };
        }

        return {
            type: 'collapse',
            message: `Cell (${cell.x}, ${cell.y}) collapsed → Tile: ${cell.selectedTile}`,
            cell: { x: cell.x, y: cell.y },
            tile: cell.selectedTile
        };
    }

    findLowestEntropyCell() {
        let lowestEntropy = Infinity;
        let candidates = [];

        for (const cell of this.grid) {
            if (cell.collapsed) continue;  

            const entropy = cell.calculateEntropy();

            if (entropy < lowestEntropy) {
                lowestEntropy = entropy;
                candidates = [cell]; 
            } else if (Math.abs(entropy - lowestEntropy) < 0.2) {
                candidates.push(cell);
            }
        }

        if (candidates.length === 0) {
            return null;  // All cells have collapsed
        }

        // Randomly select among cells with the same entropy
        // This creates more varied patterns
        const randomIndex = Math.floor(Math.random() * candidates.length);
        return candidates[randomIndex];
    }

 
    propagate(startCell) {
        const queue = [startCell];

        const processed = new Set();
        processed.add(`${startCell.x},${startCell.y}`);

        while (queue.length > 0) {
            const current = queue.shift();  // Take from queue
            this.stats.propagationCount++;

            const neighbors = this.getNeighbors(current);

            for (const { neighbor, direction } of neighbors) {
                if (neighbor.collapsed) continue;  // Skip collapsed neighbors

                const validOptions = this.getValidOptionsForNeighbor(
                    current,
                    direction
                );

                const changed = neighbor.constrain(validOptions);

                if (neighbor.options.length === 0) {
                    return false; 
                }

                if (changed) {
                    const key = `${neighbor.x},${neighbor.y}`;
                    if (!processed.has(key)) {
                        processed.add(key);
                        queue.push(neighbor);
                    }
                }
            }
        }

        return true;  
    }


    getNeighbors(cell) {
        const neighbors = [];
        const { x, y } = cell;
        const index = y * this.width + x;

        // TOP NEIGHBOR
        if (y > 0) {
            neighbors.push({
                neighbor: this.grid[index - this.width],
                direction: 'up'
            });
        }

        // RIGHT NEIGHBOR
        if (x < this.width - 1) {
            neighbors.push({
                neighbor: this.grid[index + 1],
                direction: 'right'
            });
        }

        // BOTTOM NEIGHBOR
        if (y < this.height - 1) {
            neighbors.push({
                neighbor: this.grid[index + this.width],
                direction: 'down'
            });
        }

        // LEFT NEIGHBOR
        if (x > 0) {
            neighbors.push({
                neighbor: this.grid[index - 1],
                direction: 'left'
            });
        }

        return neighbors;
    }

    
    getValidOptionsForNeighbor(cell, direction) {
        const validOptions = new Set();

        for (const option of cell.options) {
            const tile = this.tiles[option];
            for (const validNeighbor of tile.validNeighbors[direction]) {
                validOptions.add(validNeighbor);
            }
        }

        return Array.from(validOptions);
    }

  
    getTileWeights() {
        const weights = {};
        for (const tile of this.tiles) {
            weights[tile.index] = tile.weight;
        }
        return weights;
    }

    saveToHistory() {
        const gridCopy = this.grid.map(cell => cell.clone());

        this.history.push({
            grid: gridCopy,
            stats: { ...this.stats }
        });

        // If history grows too large, remove old entries
        if (this.history.length > this.maxHistoryDepth) {
            this.history.shift();  // Remove the oldest entry
        }
    }

   
    backtrack() {
        this.stats.backtrackCount++;
        // If there are many contradictions, go back further
        const backtrackDepth = Math.min(
            3 + Math.floor(this.stats.contradictionCount / 5),
            this.history.length
        );

        if (this.history.length < backtrackDepth) {
            this.reset();
            return true;
        }

        // Go back several steps
        for (let i = 0; i < backtrackDepth - 1; i++) {
            this.history.pop();
        }

        // Load the last valid state
        const savedState = this.history.pop();
        if (!savedState) {
            this.reset();
            return true;
        }

        this.grid = savedState.grid;
        this.stats.collapsedCount = savedState.stats.collapsedCount;

        return true;
    }

    runToCompletion(maxIterations = 100000) {
        this.stats.startTime = Date.now();

        for (let i = 0; i < maxIterations; i++) {
            const result = this.step();

            if (result.type === 'complete' || result.type === 'failure') {
                return result;
            }
        }

        return {
            type: 'timeout',
            message: 'Maximum iterations reached',
            stats: this.getStats()
        };
    }

    
    getStats() {
        return {
            ...this.stats,
            totalCells: this.width * this.height,
            elapsedTime: Date.now() - this.stats.startTime,
            completionPercent: Math.round(
                (this.stats.collapsedCount / (this.width * this.height)) * 100
            )
        };
    }

    
    getGrid2D() {
        const grid2D = [];
        for (let y = 0; y < this.height; y++) {
            const row = [];
            for (let x = 0; x < this.width; x++) {
                row.push(this.grid[y * this.width + x]);
            }
            grid2D.push(row);
        }
        return grid2D;
    }

    getCell(x, y) {
        if (x < 0 || x >= this.width || y < 0 || y >= this.height) {
            return null;
        }
        return this.grid[y * this.width + x];
    }
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = { Cell, Tile, WFCEngine };
}
