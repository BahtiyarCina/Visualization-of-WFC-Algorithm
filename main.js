
let canvas, ctx;
let canvasWidth = 520;
let canvasHeight = 520;

function resizeCanvas() {
    const main = document.querySelector('.main');
    if (!main || !canvas) return;
    const padding = 48;
    const available = Math.min(main.clientWidth - padding, main.clientHeight - padding);
    const size = Math.max(300, Math.floor(available));
    canvasWidth = size;
    canvasHeight = size;
    canvas.width = size;
    canvas.height = size;
    draw();
}

let wfcEngine = null;
let isRunning = false;
let animationId = null;
let animationSpeed = 50;

let gridSize = 20;
let currentTileSet = 'circuit';

let maxBacktrackDepth = 10;
let entropyWeight = 50;

document.addEventListener('DOMContentLoaded', () => {
    canvas = document.getElementById('wfcCanvas');
    ctx = canvas.getContext('2d');

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    setupControls();
    initializeWFC();
    draw();
    addLog('Ready to generate', 'info');
    updateStatus();
});


function initializeWFC() {
    const tiles = TileSetFactory.create(currentTileSet);
    wfcEngine = new WFCEngine(gridSize, gridSize, tiles);
    wfcEngine.maxHistoryDepth = maxBacktrackDepth;

    updateStats();
    updateTilePreview();

    addLog(`Grid ${gridSize}×${gridSize} · ${currentTileSet}`, 'info');
}

function setupControls() {
    const gridSizeSlider = document.getElementById('gridSize');
    const gridSizeValue = document.getElementById('gridSizeValue');

    gridSizeSlider.addEventListener('input', (e) => {
        gridSize = parseInt(e.target.value);
        gridSizeValue.textContent = gridSize;
    });

    gridSizeSlider.addEventListener('change', () => {
        if (!isRunning) {
            initializeWFC();
            draw();
        }
    });

    const animSpeedSlider = document.getElementById('animSpeed');
    const animSpeedValue = document.getElementById('animSpeedValue');

    animSpeedSlider.addEventListener('input', (e) => {
        animationSpeed = parseInt(e.target.value);
        animSpeedValue.textContent = animationSpeed;
    });

    const tileSetSelect = document.getElementById('tileSet');

    tileSetSelect.addEventListener('change', (e) => {
        currentTileSet = e.target.value;
        if (!isRunning) {
            initializeWFC();
            draw();
        }
    });

    const maxBacktrackSlider = document.getElementById('maxBacktrack');
    const maxBacktrackValue = document.getElementById('maxBacktrackValue');

    maxBacktrackSlider.addEventListener('input', (e) => {
        maxBacktrackDepth = parseInt(e.target.value);
        maxBacktrackValue.textContent = maxBacktrackDepth;
        if (wfcEngine) {
            wfcEngine.maxHistoryDepth = maxBacktrackDepth;
        }
    });

    const entropyWeightSlider = document.getElementById('entropyWeight');
    const entropyWeightValue = document.getElementById('entropyWeightValue');

    entropyWeightSlider.addEventListener('input', (e) => {
        entropyWeight = parseInt(e.target.value);
        entropyWeightValue.textContent = entropyWeight;
    });

    document.getElementById('startBtn').addEventListener('click', () => {
        if (!isRunning) {
            startAnimation();
            addLog('Started', 'success');
            updateStatus();
        }
    });

    document.getElementById('pauseBtn').addEventListener('click', () => {
        if (isRunning) {
            stopAnimation();
            addLog('Paused', 'warning');
            updateStatus();
        }
    });

    document.getElementById('stepBtn').addEventListener('click', () => {
        if (!isRunning && wfcEngine && !wfcEngine.isComplete) {
            performStep();
        }
    });

    document.getElementById('resetBtn').addEventListener('click', () => {
        stopAnimation();
        initializeWFC();
        draw();
        addLog('Reset', 'info');
        updateStatus();
    });
}

function startAnimation() {
    isRunning = true;

    if (wfcEngine.stats.startTime === 0) {
        wfcEngine.stats.startTime = Date.now();
    }

    animationLoop();
}


function stopAnimation() {
    isRunning = false;
    if (animationId) {
        cancelAnimationFrame(animationId);
        animationId = null;
    }
}


let lastFrameTime = 0;

function animationLoop(currentTime = 0) {
    if (!isRunning) return;

    // Frame rate control
    const deltaTime = currentTime - lastFrameTime;
    const frameInterval = 1000 / (animationSpeed * 2);

    if (deltaTime >= frameInterval) {
        lastFrameTime = currentTime;

        // Adjust steps per frame based on speed
        const stepsPerFrame = Math.max(1, Math.floor(animationSpeed / 20));

        for (let i = 0; i < stepsPerFrame; i++) {
            if (!wfcEngine.isComplete) {
                performStep();
            } else {
                stopAnimation();
                addLog('Generation complete', 'success');
                updateStatus();
                return;
            }
        }

        draw();
    }

    animationId = requestAnimationFrame(animationLoop);
}


function performStep() {
    const result = wfcEngine.step();

    switch (result.type) {
        case 'collapse':
            break;
        case 'backtrack':
            addLog(result.message, 'warning');
            break;
        case 'contradiction':
        case 'propagation_contradiction':
            addLog(result.message, 'error');
            break;
        case 'complete':
            addLog(result.message, 'success');
            stopAnimation();
            break;
        case 'failure':
            addLog(result.message, 'error');
            stopAnimation();
            break;
    }

    updateStats();
    draw();
}



function draw() {
    ctx.fillStyle = '#161616';
    ctx.fillRect(0, 0, canvasWidth, canvasHeight);

    if (!wfcEngine) return;

    const cellWidth = canvasWidth / wfcEngine.width;
    const cellHeight = canvasHeight / wfcEngine.height;

    for (let y = 0; y < wfcEngine.height; y++) {
        for (let x = 0; x < wfcEngine.width; x++) {
            const cell = wfcEngine.getCell(x, y);
            const px = x * cellWidth;
            const py = y * cellHeight;

            if (cell.collapsed) {
                drawCollapsedCell(cell, px, py, cellWidth, cellHeight);
            } else {
                drawUncollapsedCell(cell, px, py, cellWidth, cellHeight);
            }
        }
    }

    if (gridSize <= 30) {
        drawGridLines(cellWidth, cellHeight);
    }
}


function drawCollapsedCell(cell, x, y, width, height) {
    const tile = wfcEngine.tiles[cell.selectedTile];

    if (tile.drawFn) {
        tile.drawFn(ctx, x, y, width, height);
    } else {
        ctx.fillStyle = tile.color;
        ctx.fillRect(x, y, width, height);

        drawTilePattern(tile, x, y, width, height);
    }
}


function drawTilePattern(tile, x, y, width, height) {
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.3)';
    ctx.lineWidth = 2;

    const centerX = x + width / 2;
    const centerY = y + height / 2;
    const radius = Math.min(width, height) * 0.3;

    const edges = tile.edges;

    ctx.beginPath();

    // Top edge connection
    if (edges.up && edges.up.includes('B') || edges.up.includes('P') ||
        edges.up.includes('F') && edges.up !== 'FFF') {
        ctx.moveTo(centerX, y);
        ctx.lineTo(centerX, centerY);
    }

    // Right edge connection
    if (edges.right && edges.right.includes('B') || edges.right.includes('P') ||
        edges.right.includes('F') && edges.right !== 'FFF') {
        ctx.moveTo(x + width, centerY);
        ctx.lineTo(centerX, centerY);
    }

    // Bottom edge connection
    if (edges.down && edges.down.includes('B') || edges.down.includes('P') ||
        edges.down.includes('F') && edges.down !== 'FFF') {
        ctx.moveTo(centerX, y + height);
        ctx.lineTo(centerX, centerY);
    }

    // Left edge connection
    if (edges.left && edges.left.includes('B') || edges.left.includes('P') ||
        edges.left.includes('F') && edges.left !== 'FFF') {
        ctx.moveTo(x, centerY);
        ctx.lineTo(centerX, centerY);
    }

    ctx.stroke();

    // Junction point
    if (tile.name.includes('cross') || tile.name.includes('t_') ||
        tile.name.includes('chip')) {
        ctx.fillStyle = 'rgba(255, 255, 255, 0.5)';
        ctx.beginPath();
        ctx.arc(centerX, centerY, radius * 0.4, 0, Math.PI * 2);
        ctx.fill();
    }
}


function drawUncollapsedCell(cell, x, y, width, height) {
    // High entropy =dark, low entropy =bright
    const maxEntropy = wfcEngine.tiles.length;
    const normalizedEntropy = cell.options.length / maxEntropy;

    // Color gradient: purple -> blue -> cyan
    const hue = 260 - normalizedEntropy * 80;  // 260 (purple) -> 180 (cyan)
    const saturation = 50 + (1 - normalizedEntropy) * 30;
    const lightness = 15 + (1 - normalizedEntropy) * 20;

    ctx.fillStyle = `hsl(${hue}, ${saturation}%, ${lightness}%)`;
    ctx.fillRect(x, y, width, height);

    // Show option count (for large cells)
    if (width > 20) {
        ctx.fillStyle = 'rgba(255, 255, 255, 0.7)';
        ctx.font = `${Math.min(12, width * 0.4)}px Arial`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(cell.options.length, x + width / 2, y + height / 2);
    }

    // Entropy indicator (small dots)
    if (width > 15) {
        const dotRadius = Math.max(1, width * 0.03);
        const dotsToShow = Math.min(cell.options.length, 9);
        const cols = Math.ceil(Math.sqrt(dotsToShow));
        const rows = Math.ceil(dotsToShow / cols);

        ctx.fillStyle = 'rgba(0, 212, 255, 0.3)';

        let dotIndex = 0;
        for (let row = 0; row < rows && dotIndex < dotsToShow; row++) {
            for (let col = 0; col < cols && dotIndex < dotsToShow; col++) {
                const dotX = x + width * 0.2 + col * (width * 0.6 / (cols - 1 || 1));
                const dotY = y + height * 0.2 + row * (height * 0.6 / (rows - 1 || 1));

                ctx.beginPath();
                ctx.arc(dotX, dotY, dotRadius, 0, Math.PI * 2);
                ctx.fill();

                dotIndex++;
            }
        }
    }
}


function drawGridLines(cellWidth, cellHeight) {
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
    ctx.lineWidth = 0.5;

    ctx.beginPath();

    // Vertical lines
    for (let x = 0; x <= wfcEngine.width; x++) {
        ctx.moveTo(x * cellWidth, 0);
        ctx.lineTo(x * cellWidth, canvasHeight);
    }

    // Horizontal lines
    for (let y = 0; y <= wfcEngine.height; y++) {
        ctx.moveTo(0, y * cellHeight);
        ctx.lineTo(canvasWidth, y * cellHeight);
    }

    ctx.stroke();
}

/**
 * Updates statistics
 */
function updateStats() {
    if (!wfcEngine) return;

    const stats = wfcEngine.getStats();

    document.getElementById('collapsedCount').textContent = stats.collapsedCount;
    document.getElementById('totalCells').textContent = stats.totalCells;
    document.getElementById('backtrackCount').textContent = stats.backtrackCount;
    document.getElementById('contradictionCount').textContent = stats.contradictionCount;
    document.getElementById('elapsedTime').textContent = `${stats.elapsedTime}ms`;

    // Update progress bar
    const progressPercent = Math.round((stats.collapsedCount / stats.totalCells) * 100);
    const progressPercentEl = document.getElementById('progressPercent');
    const progressFillEl = document.getElementById('progressFill');

    if (progressPercentEl) progressPercentEl.textContent = `${progressPercent}%`;
    if (progressFillEl) progressFillEl.style.width = `${progressPercent}%`;

    updateStatus();
}


function updateStatus() {
    const statusDot = document.getElementById('statusDot');
    const statusText = document.getElementById('statusText');

    if (!statusDot || !statusText) return;

    // Clear all classes
    statusDot.classList.remove('on', 'pause', 'done');

    if (wfcEngine && wfcEngine.isComplete) {
        statusDot.classList.add('done');
        statusText.textContent = 'Complete';
    } else if (isRunning) {
        statusDot.classList.add('on');
        statusText.textContent = 'Running';
    } else {
        statusDot.classList.add('pause');
        statusText.textContent = 'Paused';
    }
}


function addLog(message, type = 'info') {
    const logOutput = document.getElementById('logOutput');
    const timestamp = new Date().toLocaleTimeString('en-US', { hour12: false });

    const logEntry = document.createElement('div');
    logEntry.className = `log-item ${type}`;
    logEntry.innerHTML = `<span class="ts">${timestamp}</span> <span class="msg">${message}</span>`;

    logOutput.insertBefore(logEntry, logOutput.firstChild);

    // Keep maximum 50 logs
    while (logOutput.children.length > 50) {
        logOutput.removeChild(logOutput.lastChild);
    }
}



function randomChoice(array) {
    return array[Math.floor(Math.random() * array.length)];
}


function clamp(value, min, max) {
    return Math.min(Math.max(value, min), max);
}


function hslToRgb(h, s, l) {
    s /= 100;
    l /= 100;
    const a = s * Math.min(l, 1 - l);
    const f = n => {
        const k = (n + h / 30) % 12;
        return l - a * Math.max(Math.min(k - 3, 9 - k, 1), -1);
    };
    return [Math.round(f(0) * 255), Math.round(f(8) * 255), Math.round(f(4) * 255)];
}


function updateTilePreview() {
    const grid = document.getElementById('tilePreviewGrid');
    if (!grid || !wfcEngine) return;

    grid.innerHTML = '';

    wfcEngine.tiles.forEach((tile, index) => {
        const item = document.createElement('div');
        item.className = 'tile-preview-item';
        item.setAttribute('data-tile-index', index);

        // Create mini canvas
        const miniCanvas = document.createElement('canvas');
        miniCanvas.width = 50;
        miniCanvas.height = 50;
        const miniCtx = miniCanvas.getContext('2d');

        // Draw the tile
        drawTileToCanvas(tile, miniCtx, 0, 0, 50, 50);

        item.appendChild(miniCanvas);

        // Info overlay
        const info = document.createElement('div');
        info.className = 'tile-info';
        info.textContent = tile.name.substring(0, 10);
        item.appendChild(info);

        // Click handler
        item.addEventListener('click', () => showTileRules(tile));

        grid.appendChild(item);
    });
}


function drawTileToCanvas(tile, ctx, x, y, w, h) {
    if (tile.drawFn) {
        // Use custom draw function if available
        tile.drawFn(ctx, x, y, w, h);
    } else {
        // Fallback: simple color
        ctx.fillStyle = tile.color;
        ctx.fillRect(x, y, w, h);

        // Edge indicators
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.3)';
        ctx.lineWidth = 2;

        const centerX = x + w / 2;
        const centerY = y + h / 2;

        ctx.beginPath();

        // Edge connections
        if (tile.edges.up && tile.edges.up.includes('B') ||
            tile.edges.up && tile.edges.up.includes('T') ||
            tile.edges.up && tile.edges.up.includes('P') ||
            tile.edges.up && tile.edges.up.includes('F') && tile.edges.up !== 'FFF') {
            ctx.moveTo(centerX, y);
            ctx.lineTo(centerX, centerY);
        }
        if (tile.edges.right && tile.edges.right.includes('B') ||
            tile.edges.right && tile.edges.right.includes('T') ||
            tile.edges.right && tile.edges.right.includes('P') ||
            tile.edges.right && tile.edges.right.includes('F') && tile.edges.right !== 'FFF') {
            ctx.moveTo(x + w, centerY);
            ctx.lineTo(centerX, centerY);
        }
        if (tile.edges.down && tile.edges.down.includes('B') ||
            tile.edges.down && tile.edges.down.includes('T') ||
            tile.edges.down && tile.edges.down.includes('P') ||
            tile.edges.down && tile.edges.down.includes('F') && tile.edges.down !== 'FFF') {
            ctx.moveTo(centerX, y + h);
            ctx.lineTo(centerX, centerY);
        }
        if (tile.edges.left && tile.edges.left.includes('B') ||
            tile.edges.left && tile.edges.left.includes('T') ||
            tile.edges.left && tile.edges.left.includes('P') ||
            tile.edges.left && tile.edges.left.includes('F') && tile.edges.left !== 'FFF') {
            ctx.moveTo(x, centerY);
            ctx.lineTo(centerX, centerY);
        }

        ctx.stroke();
    }
}


function showTileRules(tile) {
    const modal = document.getElementById('tileRulesModal');
    const titleEl = document.getElementById('tileRulesTitle');
    const detailCanvas = document.getElementById('tileDetailCanvas');
    const detailCtx = detailCanvas.getContext('2d');
    titleEl.textContent = tile.name.replace(/_/g, ' ').toUpperCase();
    detailCtx.clearRect(0, 0, 80, 80);
    drawTileToCanvas(tile, detailCtx, 0, 0, 80, 80);

    document.getElementById('edgeUp').textContent = tile.edges.up;
    document.getElementById('edgeRight').textContent = tile.edges.right;
    document.getElementById('edgeDown').textContent = tile.edges.down;
    document.getElementById('edgeLeft').textContent = tile.edges.left;

    document.getElementById('tileWeight').textContent = tile.weight.toFixed(1);
    document.getElementById('tileIndex').textContent = tile.index;

    modal.classList.add('active');
}

function closeTileRulesModal() {
    const modal = document.getElementById('tileRulesModal');
    modal.classList.remove('active');
}

// Modal close event listeners
document.addEventListener('DOMContentLoaded', () => {
    const closeBtn = document.getElementById('closeTileRules');
    const modal = document.getElementById('tileRulesModal');

    if (closeBtn) {
        closeBtn.addEventListener('click', closeTileRulesModal);
    }

    if (modal) {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                closeTileRulesModal();
            }
        });
    }

    // Close with ESC key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeTileRulesModal();
        }
    });
});
