const TileSetFactory = {
    
    create(themeName) {
        switch (themeName) {
            case 'circuit':
                return this.createCircuitTiles();
            case 'pipes':
                return this.createPipeTiles();
            case 'terrain':
                return this.createTerrainTiles();
            case 'dungeon':
                return this.createDungeonTiles();
            case 'maze':
                return this.createMazeTiles();
            case 'neon':
                return this.createNeonTiles();
            case 'crystal':
                return this.createCrystalTiles();
            case 'organic':
                return this.createOrganicTiles();
            default:
                return this.createCircuitTiles();
        }
    },

   
    createCircuitTiles() {
        const tiles = [];
        let index = 0;
        const emptyTile = new Tile(index++, 'pcb_ground', {
            up: 'AAA', right: 'AAA', down: 'AAA', left: 'AAA'
        }, 2, '#0d1117');
        emptyTile.drawFn = (ctx, x, y, w, h) => {
            ctx.fillStyle = '#0d1117';
            ctx.fillRect(x, y, w, h);
            ctx.fillStyle = 'rgba(0, 255, 136, 0.03)';
            for (let i = 0; i < 3; i++) {
                for (let j = 0; j < 3; j++) {
                    ctx.fillRect(x + i * w/3 + 2, y + j * h/3 + 2, w/3 - 4, h/3 - 4);
                }
            }
        };
        tiles.push(emptyTile);
        const traceH = new Tile(index++, 'trace_h', {
            up: 'AAA', right: 'ATA', down: 'AAA', left: 'ATA'
        }, 2.5, '#00ff88');
        traceH.drawFn = (ctx, x, y, w, h) => {
            ctx.fillStyle = '#0d1117';
            ctx.fillRect(x, y, w, h);
            const gradient = ctx.createLinearGradient(x, y + h/2 - h*0.15, x, y + h/2 + h*0.15);
            gradient.addColorStop(0, 'rgba(0, 255, 136, 0.2)');
            gradient.addColorStop(0.5, '#00ff88');
            gradient.addColorStop(1, 'rgba(0, 255, 136, 0.2)');
            ctx.fillStyle = gradient;
            ctx.fillRect(x, y + h*0.4, w, h*0.2);
        };
        tiles.push(traceH);
        const traceV = new Tile(index++, 'trace_v', {
            up: 'ATA', right: 'AAA', down: 'ATA', left: 'AAA'
        }, 2.5, '#00ff88');
        traceV.drawFn = (ctx, x, y, w, h) => {
            ctx.fillStyle = '#0d1117';
            ctx.fillRect(x, y, w, h);
            const gradient = ctx.createLinearGradient(x + w/2 - w*0.15, y, x + w/2 + w*0.15, y);
            gradient.addColorStop(0, 'rgba(0, 255, 136, 0.2)');
            gradient.addColorStop(0.5, '#00ff88');
            gradient.addColorStop(1, 'rgba(0, 255, 136, 0.2)');
            ctx.fillStyle = gradient;
            ctx.fillRect(x + w*0.4, y, w*0.2, h);
        };
        tiles.push(traceV);
        const corners = [
            { name: 'corner_br', edges: { up: 'AAA', right: 'ATA', down: 'ATA', left: 'AAA' }, path: [[0.5, 1], [0.5, 0.5], [1, 0.5]] },
            { name: 'corner_bl', edges: { up: 'AAA', right: 'AAA', down: 'ATA', left: 'ATA' }, path: [[0, 0.5], [0.5, 0.5], [0.5, 1]] },
            { name: 'corner_tl', edges: { up: 'ATA', right: 'AAA', down: 'AAA', left: 'ATA' }, path: [[0, 0.5], [0.5, 0.5], [0.5, 0]] },
            { name: 'corner_tr', edges: { up: 'ATA', right: 'ATA', down: 'AAA', left: 'AAA' }, path: [[0.5, 0], [0.5, 0.5], [1, 0.5]] }
        ];
        
        corners.forEach(c => {
            const tile = new Tile(index++, c.name, c.edges, 1.8, '#00ff88');
            tile.drawFn = (ctx, x, y, w, h) => {
                ctx.fillStyle = '#0d1117';
                ctx.fillRect(x, y, w, h);
                ctx.strokeStyle = '#00ff88';
                ctx.lineWidth = w * 0.2;
                ctx.lineCap = 'round';
                ctx.lineJoin = 'round';
                ctx.shadowColor = '#00ff88';
                ctx.shadowBlur = 4;
                ctx.beginPath();
                ctx.moveTo(x + c.path[0][0] * w, y + c.path[0][1] * h);
                ctx.lineTo(x + c.path[1][0] * w, y + c.path[1][1] * h);
                ctx.lineTo(x + c.path[2][0] * w, y + c.path[2][1] * h);
                ctx.stroke();
                ctx.shadowBlur = 0;
            };
            tiles.push(tile);
        });
        const tJunc = new Tile(index++, 't_junction', {
            up: 'AAA', right: 'ATA', down: 'ATA', left: 'ATA'
        }, 1, '#00d4ff');
        tJunc.drawFn = (ctx, x, y, w, h) => {
            ctx.fillStyle = '#0d1117';
            ctx.fillRect(x, y, w, h);
            ctx.strokeStyle = '#00d4ff';
            ctx.lineWidth = w * 0.2;
            ctx.shadowColor = '#00d4ff';
            ctx.shadowBlur = 6;
            ctx.beginPath();
            ctx.moveTo(x, y + h/2);
            ctx.lineTo(x + w, y + h/2);
            ctx.moveTo(x + w/2, y + h/2);
            ctx.lineTo(x + w/2, y + h);
            ctx.stroke();
            ctx.shadowBlur = 0;
        };
        tiles.push(tJunc);
        const cross = new Tile(index++, 'cross', {
            up: 'ATA', right: 'ATA', down: 'ATA', left: 'ATA'
        }, 0.5, '#ff00ff');
        cross.drawFn = (ctx, x, y, w, h) => {
            ctx.fillStyle = '#0d1117';
            ctx.fillRect(x, y, w, h);
            ctx.strokeStyle = '#ff00ff';
            ctx.lineWidth = w * 0.2;
            ctx.shadowColor = '#ff00ff';
            ctx.shadowBlur = 8;
            ctx.beginPath();
            ctx.moveTo(x, y + h/2);
            ctx.lineTo(x + w, y + h/2);
            ctx.moveTo(x + w/2, y);
            ctx.lineTo(x + w/2, y + h);
            ctx.stroke();
            ctx.beginPath();
            ctx.arc(x + w/2, y + h/2, w*0.15, 0, Math.PI * 2);
            ctx.fillStyle = '#ff00ff';
            ctx.fill();
            ctx.shadowBlur = 0;
        };
        tiles.push(cross);
        const chip = new Tile(index++, 'microchip', {
            up: 'ATA', right: 'ATA', down: 'ATA', left: 'ATA'
        }, 0.3, '#ffd700');
        chip.drawFn = (ctx, x, y, w, h) => {
            ctx.fillStyle = '#0d1117';
            ctx.fillRect(x, y, w, h);
            ctx.fillStyle = '#1a1a2e';
            ctx.fillRect(x + w*0.15, y + h*0.15, w*0.7, h*0.7);
            ctx.strokeStyle = '#ffd700';
            ctx.lineWidth = 1;
            ctx.strokeRect(x + w*0.15, y + h*0.15, w*0.7, h*0.7);
            ctx.fillStyle = '#ffd700';
            ctx.shadowColor = '#ffd700';
            ctx.shadowBlur = 3;
            for (let i = 0; i < 3; i++) {
                ctx.fillRect(x + w*(0.25 + i*0.2), y, w*0.1, h*0.15);
                ctx.fillRect(x + w*(0.25 + i*0.2), y + h*0.85, w*0.1, h*0.15);
            }
            for (let i = 0; i < 3; i++) {
                ctx.fillRect(x, y + h*(0.25 + i*0.2), w*0.15, h*0.1);
                ctx.fillRect(x + w*0.85, y + h*(0.25 + i*0.2), w*0.15, h*0.1);
            }
            ctx.shadowBlur = 0;
        };
        tiles.push(chip);
        const led = new Tile(index++, 'led_indicator', {
            up: 'ATA', right: 'AAA', down: 'AAA', left: 'AAA'
        }, 0.8, '#ff3366');
        led.drawFn = (ctx, x, y, w, h) => {
            ctx.fillStyle = '#0d1117';
            ctx.fillRect(x, y, w, h);
            ctx.fillStyle = '#00ff88';
            ctx.fillRect(x + w*0.4, y, w*0.2, h*0.3);
            const gradient = ctx.createRadialGradient(x + w/2, y + h*0.6, 0, x + w/2, y + h*0.6, w*0.4);
            gradient.addColorStop(0, '#ff3366');
            gradient.addColorStop(0.5, 'rgba(255, 51, 102, 0.5)');
            gradient.addColorStop(1, 'rgba(255, 51, 102, 0)');
            ctx.fillStyle = gradient;
            ctx.beginPath();
            ctx.arc(x + w/2, y + h*0.6, w*0.4, 0, Math.PI * 2);
            ctx.fill();
            ctx.beginPath();
            ctx.arc(x + w/2, y + h*0.6, w*0.2, 0, Math.PI * 2);
            ctx.fillStyle = '#ff3366';
            ctx.fill();
        };
        tiles.push(led);
        const cap = new Tile(index++, 'capacitor', {
            up: 'ATA', right: 'AAA', down: 'ATA', left: 'AAA'
        }, 0.6, '#00d4ff');
        cap.drawFn = (ctx, x, y, w, h) => {
            ctx.fillStyle = '#0d1117';
            ctx.fillRect(x, y, w, h);
            ctx.fillStyle = '#00ff88';
            ctx.fillRect(x + w*0.4, y, w*0.2, h*0.3);
            ctx.fillRect(x + w*0.4, y + h*0.7, w*0.2, h*0.3);
            ctx.fillStyle = '#00d4ff';
            ctx.shadowColor = '#00d4ff';
            ctx.shadowBlur = 4;
            ctx.beginPath();
            ctx.arc(x + w/2, y + h/2, w*0.25, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#0d1117';
            ctx.beginPath();
            ctx.arc(x + w/2, y + h/2, w*0.12, 0, Math.PI * 2);
            ctx.fill();
            ctx.shadowBlur = 0;
        };
        tiles.push(cap);

        return tiles;
    },

    
    createPipeTiles() {
        const tiles = [];
        let index = 0;

        // Empty ground - metal flooring
        const ground = new Tile(index++, 'metal_floor', {
            up: 'GGG', right: 'GGG', down: 'GGG', left: 'GGG'
        }, 3, '#2d3436');
        ground.drawFn = (ctx, x, y, w, h) => {
            ctx.fillStyle = '#2d3436';
            ctx.fillRect(x, y, w, h);
            // Metal texture - bolts
            ctx.fillStyle = '#636e72';
            ctx.beginPath();
            ctx.arc(x + w*0.15, y + h*0.15, w*0.05, 0, Math.PI * 2);
            ctx.arc(x + w*0.85, y + h*0.15, w*0.05, 0, Math.PI * 2);
            ctx.arc(x + w*0.15, y + h*0.85, w*0.05, 0, Math.PI * 2);
            ctx.arc(x + w*0.85, y + h*0.85, w*0.05, 0, Math.PI * 2);
            ctx.fill();
        };
        tiles.push(ground);

        // Horizontal pipe
        const pipeH = new Tile(index++, 'pipe_h', {
            up: 'GGG', right: 'GPG', down: 'GGG', left: 'GPG'
        }, 2.5, '#cd6133');
        pipeH.drawFn = (ctx, x, y, w, h) => {
            ctx.fillStyle = '#2d3436';
            ctx.fillRect(x, y, w, h);
            // Pipe shadow
            ctx.fillStyle = '#8b4513';
            ctx.fillRect(x, y + h*0.3, w, h*0.45);
            // Pipe highlight
            const gradient = ctx.createLinearGradient(x, y + h*0.3, x, y + h*0.7);
            gradient.addColorStop(0, '#e17055');
            gradient.addColorStop(0.3, '#cd6133');
            gradient.addColorStop(1, '#8b4513');
            ctx.fillStyle = gradient;
            ctx.fillRect(x, y + h*0.32, w, h*0.36);
            // Rivets
            ctx.fillStyle = '#636e72';
            for (let i = 0; i < 3; i++) {
                ctx.beginPath();
                ctx.arc(x + w*(0.2 + i*0.3), y + h*0.5, w*0.04, 0, Math.PI * 2);
                ctx.fill();
            }
        };
        tiles.push(pipeH);

        // Vertical pipe
        const pipeV = new Tile(index++, 'pipe_v', {
            up: 'GPG', right: 'GGG', down: 'GPG', left: 'GGG'
        }, 2.5, '#cd6133');
        pipeV.drawFn = (ctx, x, y, w, h) => {
            ctx.fillStyle = '#2d3436';
            ctx.fillRect(x, y, w, h);
            const gradient = ctx.createLinearGradient(x + w*0.3, y, x + w*0.7, y);
            gradient.addColorStop(0, '#e17055');
            gradient.addColorStop(0.3, '#cd6133');
            gradient.addColorStop(1, '#8b4513');
            ctx.fillStyle = gradient;
            ctx.fillRect(x + w*0.32, y, w*0.36, h);
            ctx.fillStyle = '#636e72';
            for (let i = 0; i < 3; i++) {
                ctx.beginPath();
                ctx.arc(x + w*0.5, y + h*(0.2 + i*0.3), w*0.04, 0, Math.PI * 2);
                ctx.fill();
            }
        };
        tiles.push(pipeV);

        // Corner pipes
        const pipeCorners = [
            { name: 'elbow_br', edges: { up: 'GGG', right: 'GPG', down: 'GPG', left: 'GGG' }},
            { name: 'elbow_bl', edges: { up: 'GGG', right: 'GGG', down: 'GPG', left: 'GPG' }},
            { name: 'elbow_tl', edges: { up: 'GPG', right: 'GGG', down: 'GGG', left: 'GPG' }},
            { name: 'elbow_tr', edges: { up: 'GPG', right: 'GPG', down: 'GGG', left: 'GGG' }}
        ];

        pipeCorners.forEach((c, i) => {
            const tile = new Tile(index++, c.name, c.edges, 1.5, '#cd6133');
            tile.drawFn = (ctx, x, y, w, h) => {
                ctx.fillStyle = '#2d3436';
                ctx.fillRect(x, y, w, h);
                ctx.strokeStyle = '#cd6133';
                ctx.lineWidth = w * 0.36;
                ctx.lineCap = 'round';
                ctx.beginPath();
                const paths = [
                    [[0.5, 1], [0.5, 0.5], [1, 0.5]],
                    [[0, 0.5], [0.5, 0.5], [0.5, 1]],
                    [[0, 0.5], [0.5, 0.5], [0.5, 0]],
                    [[0.5, 0], [0.5, 0.5], [1, 0.5]]
                ];
                ctx.moveTo(x + paths[i][0][0] * w, y + paths[i][0][1] * h);
                ctx.quadraticCurveTo(x + paths[i][1][0] * w, y + paths[i][1][1] * h, 
                                     x + paths[i][2][0] * w, y + paths[i][2][1] * h);
                ctx.stroke();
                // Flange
                ctx.fillStyle = '#e17055';
                ctx.beginPath();
                ctx.arc(x + w*0.5, y + h*0.5, w*0.22, 0, Math.PI * 2);
                ctx.fill();
                ctx.fillStyle = '#636e72';
                ctx.beginPath();
                ctx.arc(x + w*0.5, y + h*0.5, w*0.08, 0, Math.PI * 2);
                ctx.fill();
            };
            tiles.push(tile);
        });

        // T-junction (with valve)
        const tValve = new Tile(index++, 'valve_t', {
            up: 'GPG', right: 'GPG', down: 'GPG', left: 'GGG'
        }, 0.8, '#27ae60');
        tValve.drawFn = (ctx, x, y, w, h) => {
            ctx.fillStyle = '#2d3436';
            ctx.fillRect(x, y, w, h);
            ctx.strokeStyle = '#cd6133';
            ctx.lineWidth = w * 0.3;
            ctx.beginPath();
            ctx.moveTo(x + w*0.5, y);
            ctx.lineTo(x + w*0.5, y + h);
            ctx.moveTo(x + w*0.5, y + h*0.5);
            ctx.lineTo(x + w, y + h*0.5);
            ctx.stroke();
            // Valve
            ctx.fillStyle = '#27ae60';
            ctx.fillRect(x + w*0.35, y + h*0.35, w*0.3, h*0.3);
            ctx.fillStyle = '#2ecc71';
            ctx.fillRect(x + w*0.4, y + h*0.2, w*0.2, h*0.15);
        };
        tiles.push(tValve);

        // Cross junction (large valve)
        const crossValve = new Tile(index++, 'valve_cross', {
            up: 'GPG', right: 'GPG', down: 'GPG', left: 'GPG'
        }, 0.4, '#f39c12');
        crossValve.drawFn = (ctx, x, y, w, h) => {
            ctx.fillStyle = '#2d3436';
            ctx.fillRect(x, y, w, h);
            ctx.strokeStyle = '#cd6133';
            ctx.lineWidth = w * 0.3;
            ctx.beginPath();
            ctx.moveTo(x, y + h*0.5);
            ctx.lineTo(x + w, y + h*0.5);
            ctx.moveTo(x + w*0.5, y);
            ctx.lineTo(x + w*0.5, y + h);
            ctx.stroke();
            // Large valve
            ctx.fillStyle = '#f39c12';
            ctx.beginPath();
            ctx.arc(x + w*0.5, y + h*0.5, w*0.25, 0, Math.PI * 2);
            ctx.fill();
            ctx.strokeStyle = '#e74c3c';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(x + w*0.35, y + h*0.5);
            ctx.lineTo(x + w*0.65, y + h*0.5);
            ctx.stroke();
        };
        tiles.push(crossValve);

        // Pipe end (cap)
        const capTiles = [
            { name: 'cap_up', edges: { up: 'GPG', right: 'GGG', down: 'GGG', left: 'GGG' }, dir: 'up' },
            { name: 'cap_right', edges: { up: 'GGG', right: 'GPG', down: 'GGG', left: 'GGG' }, dir: 'right' },
            { name: 'cap_down', edges: { up: 'GGG', right: 'GGG', down: 'GPG', left: 'GGG' }, dir: 'down' },
            { name: 'cap_left', edges: { up: 'GGG', right: 'GGG', down: 'GGG', left: 'GPG' }, dir: 'left' }
        ];

        capTiles.forEach(c => {
            const tile = new Tile(index++, c.name, c.edges, 0.6, '#e74c3c');
            tile.drawFn = (ctx, x, y, w, h) => {
                ctx.fillStyle = '#2d3436';
                ctx.fillRect(x, y, w, h);
                ctx.fillStyle = '#cd6133';
                const positions = {
                    up: [x + w*0.32, y, w*0.36, h*0.5],
                    right: [x + w*0.5, y + h*0.32, w*0.5, h*0.36],
                    down: [x + w*0.32, y + h*0.5, w*0.36, h*0.5],
                    left: [x, y + h*0.32, w*0.5, h*0.36]
                };
                ctx.fillRect(...positions[c.dir]);
                // Cap
                ctx.fillStyle = '#e74c3c';
                const capPos = {
                    up: [x + w*0.25, y + h*0.45, w*0.5, h*0.15],
                    right: [x + w*0.4, y + h*0.25, w*0.15, h*0.5],
                    down: [x + w*0.25, y + h*0.4, w*0.5, h*0.15],
                    left: [x + w*0.45, y + h*0.25, w*0.15, h*0.5]
                };
                ctx.fillRect(...capPos[c.dir]);
            };
            tiles.push(tile);
        });

        return tiles;
    },

    /**
     * TERRAIN TILE SET - ISOMETRIC NATURE
     *
     * Beautiful gradient water, grass, sand, forest
     */
    createTerrainTiles() {
        const tiles = [];
        let index = 0;

        // Deep water
        const deepWater = new Tile(index++, 'deep_water', {
            up: 'WWW', right: 'WWW', down: 'WWW', left: 'WWW'
        }, 2, '#1e3a5f');
        deepWater.drawFn = (ctx, x, y, w, h) => {
            const gradient = ctx.createLinearGradient(x, y, x + w, y + h);
            gradient.addColorStop(0, '#1e3a5f');
            gradient.addColorStop(0.5, '#2563eb');
            gradient.addColorStop(1, '#1e3a5f');
            ctx.fillStyle = gradient;
            ctx.fillRect(x, y, w, h);
            // Wave effect
            ctx.strokeStyle = 'rgba(255, 255, 255, 0.15)';
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(x + w*0.1, y + h*0.3);
            ctx.quadraticCurveTo(x + w*0.3, y + h*0.2, x + w*0.5, y + h*0.3);
            ctx.quadraticCurveTo(x + w*0.7, y + h*0.4, x + w*0.9, y + h*0.3);
            ctx.stroke();
            ctx.beginPath();
            ctx.moveTo(x + w*0.1, y + h*0.7);
            ctx.quadraticCurveTo(x + w*0.3, y + h*0.6, x + w*0.5, y + h*0.7);
            ctx.stroke();
        };
        tiles.push(deepWater);

        // Green grass
        const grass = new Tile(index++, 'lush_grass', {
            up: 'GGG', right: 'GGG', down: 'GGG', left: 'GGG'
        }, 4, '#22c55e');
        grass.drawFn = (ctx, x, y, w, h) => {
            const gradient = ctx.createRadialGradient(x + w/2, y + h/2, 0, x + w/2, y + h/2, w*0.7);
            gradient.addColorStop(0, '#4ade80');
            gradient.addColorStop(1, '#22c55e');
            ctx.fillStyle = gradient;
            ctx.fillRect(x, y, w, h);
            ctx.fillStyle = 'rgba(255, 255, 255, 0.1)';
            for (let i = 0; i < 5; i++) {
                const gx = x + (i * w/5) + w*0.1;
                const gy = y + h*0.5 + Math.sin(i) * h*0.2;
                ctx.beginPath();
                ctx.moveTo(gx, gy + h*0.1);
                ctx.lineTo(gx + w*0.02, gy);
                ctx.lineTo(gx + w*0.04, gy + h*0.1);
                ctx.fill();
            }
        };
        tiles.push(grass);

        // Golden sand
        const sand = new Tile(index++, 'golden_sand', {
            up: 'SSS', right: 'SSS', down: 'SSS', left: 'SSS'
        }, 2, '#f59e0b');
        sand.drawFn = (ctx, x, y, w, h) => {
            const gradient = ctx.createLinearGradient(x, y, x + w, y + h);
            gradient.addColorStop(0, '#fbbf24');
            gradient.addColorStop(0.5, '#f59e0b');
            gradient.addColorStop(1, '#d97706');
            ctx.fillStyle = gradient;
            ctx.fillRect(x, y, w, h);
            // Sand grains
            ctx.fillStyle = 'rgba(255, 255, 255, 0.2)';
            for (let i = 0; i < 8; i++) {
                ctx.beginPath();
                ctx.arc(x + Math.random() * w, y + Math.random() * h, 1, 0, Math.PI * 2);
                ctx.fill();
            }
        };
        tiles.push(sand);

        // Dense forest
        const forest = new Tile(index++, 'dense_forest', {
            up: 'FFF', right: 'FFF', down: 'FFF', left: 'FFF'
        }, 2, '#166534');
        forest.drawFn = (ctx, x, y, w, h) => {
            ctx.fillStyle = '#166534';
            ctx.fillRect(x, y, w, h);
            // Trees
            const treePositions = [[0.3, 0.3], [0.7, 0.3], [0.5, 0.6], [0.2, 0.7], [0.8, 0.7]];
            treePositions.forEach(([tx, ty]) => {
                const treeGrad = ctx.createRadialGradient(
                    x + tx*w, y + ty*h - h*0.05, 0,
                    x + tx*w, y + ty*h, w*0.15
                );
                treeGrad.addColorStop(0, '#22c55e');
                treeGrad.addColorStop(1, '#166534');
                ctx.fillStyle = treeGrad;
                ctx.beginPath();
                ctx.arc(x + tx*w, y + ty*h, w*0.12, 0, Math.PI * 2);
                ctx.fill();
            });
        };
        tiles.push(forest);

        // Coast transitions (water-sand)
        const coastEdges = [
            { name: 'coast_n', edges: { up: 'WWW', right: 'WSS', down: 'SSS', left: 'SSW' }, waterDir: 'top' },
            { name: 'coast_e', edges: { up: 'SSW', right: 'WWW', down: 'WSS', left: 'SSS' }, waterDir: 'right' },
            { name: 'coast_s', edges: { up: 'SSS', right: 'SSW', down: 'WWW', left: 'WSS' }, waterDir: 'bottom' },
            { name: 'coast_w', edges: { up: 'WSS', right: 'SSS', down: 'SSW', left: 'WWW' }, waterDir: 'left' }
        ];

        coastEdges.forEach(c => {
            const tile = new Tile(index++, c.name, c.edges, 1.2, '#87ceeb');
            tile.drawFn = (ctx, x, y, w, h) => {
                // Sand background
                ctx.fillStyle = '#f59e0b';
                ctx.fillRect(x, y, w, h);
                // Water section gradient
                const gradients = {
                    top: ctx.createLinearGradient(x, y, x, y + h*0.6),
                    right: ctx.createLinearGradient(x + w*0.4, y, x + w, y),
                    bottom: ctx.createLinearGradient(x, y + h*0.4, x, y + h),
                    left: ctx.createLinearGradient(x, y, x + w*0.6, y)
                };
                const gradient = gradients[c.waterDir];
                gradient.addColorStop(0, '#2563eb');
                gradient.addColorStop(0.7, '#60a5fa');
                gradient.addColorStop(1, 'rgba(96, 165, 250, 0)');
                ctx.fillStyle = gradient;
                const rects = {
                    top: [x, y, w, h*0.6],
                    right: [x + w*0.4, y, w*0.6, h],
                    bottom: [x, y + h*0.4, w, h*0.6],
                    left: [x, y, w*0.6, h]
                };
                ctx.fillRect(...rects[c.waterDir]);
                // Foam
                ctx.strokeStyle = 'rgba(255, 255, 255, 0.5)';
                ctx.lineWidth = 2;
                ctx.beginPath();
                if (c.waterDir === 'top') {
                    ctx.moveTo(x, y + h*0.5);
                    ctx.quadraticCurveTo(x + w*0.5, y + h*0.4, x + w, y + h*0.5);
                } else if (c.waterDir === 'bottom') {
                    ctx.moveTo(x, y + h*0.5);
                    ctx.quadraticCurveTo(x + w*0.5, y + h*0.6, x + w, y + h*0.5);
                }
                ctx.stroke();
            };
            tiles.push(tile);
        });
        const grassSandN = new Tile(index++, 'grass_sand_n', {
            up: 'GGG', right: 'GSS', down: 'SSS', left: 'SSG'
        }, 1.5, '#9acd32');
        grassSandN.drawFn = (ctx, x, y, w, h) => {
            ctx.fillStyle = '#f59e0b';
            ctx.fillRect(x, y, w, h);
            const gradient = ctx.createLinearGradient(x, y, x, y + h*0.7);
            gradient.addColorStop(0, '#22c55e');
            gradient.addColorStop(1, 'rgba(34, 197, 94, 0)');
            ctx.fillStyle = gradient;
            ctx.fillRect(x, y, w, h*0.7);
        };
        tiles.push(grassSandN);

        const grassSandS = new Tile(index++, 'grass_sand_s', {
            up: 'SSS', right: 'SSG', down: 'GGG', left: 'GSS'
        }, 1.5, '#9acd32');
        grassSandS.drawFn = (ctx, x, y, w, h) => {
            ctx.fillStyle = '#f59e0b';
            ctx.fillRect(x, y, w, h);
            const gradient = ctx.createLinearGradient(x, y + h*0.3, x, y + h);
            gradient.addColorStop(0, 'rgba(34, 197, 94, 0)');
            gradient.addColorStop(1, '#22c55e');
            ctx.fillStyle = gradient;
            ctx.fillRect(x, y + h*0.3, w, h*0.7);
        };
        tiles.push(grassSandS);
        const grassForestN = new Tile(index++, 'grass_forest_n', {
            up: 'FFF', right: 'FGG', down: 'GGG', left: 'GGF'
        }, 1.5, '#32cd32');
        grassForestN.drawFn = (ctx, x, y, w, h) => {
            ctx.fillStyle = '#22c55e';
            ctx.fillRect(x, y, w, h);
            const gradient = ctx.createLinearGradient(x, y, x, y + h*0.6);
            gradient.addColorStop(0, '#166534');
            gradient.addColorStop(1, 'rgba(22, 101, 52, 0)');
            ctx.fillStyle = gradient;
            ctx.fillRect(x, y, w, h*0.6);
            // Small trees
            ctx.fillStyle = '#166534';
            ctx.beginPath();
            ctx.arc(x + w*0.3, y + h*0.25, w*0.1, 0, Math.PI * 2);
            ctx.arc(x + w*0.7, y + h*0.2, w*0.08, 0, Math.PI * 2);
            ctx.fill();
        };
        tiles.push(grassForestN);

        const grassForestS = new Tile(index++, 'grass_forest_s', {
            up: 'GGG', right: 'GGF', down: 'FFF', left: 'FGG'
        }, 1.5, '#32cd32');
        grassForestS.drawFn = (ctx, x, y, w, h) => {
            ctx.fillStyle = '#22c55e';
            ctx.fillRect(x, y, w, h);
            const gradient = ctx.createLinearGradient(x, y + h*0.4, x, y + h);
            gradient.addColorStop(0, 'rgba(22, 101, 52, 0)');
            gradient.addColorStop(1, '#166534');
            ctx.fillStyle = gradient;
            ctx.fillRect(x, y + h*0.4, w, h*0.6);
            ctx.fillStyle = '#166534';
            ctx.beginPath();
            ctx.arc(x + w*0.4, y + h*0.75, w*0.1, 0, Math.PI * 2);
            ctx.arc(x + w*0.65, y + h*0.8, w*0.08, 0, Math.PI * 2);
            ctx.fill();
        };
        tiles.push(grassForestS);

        return tiles;
    },

    createDungeonTiles() {
        const tiles = [];
        let index = 0;

        // Stone floor
        const floor = new Tile(index++, 'stone_floor', {
            up: 'FFF', right: 'FFF', down: 'FFF', left: 'FFF'
        }, 4, '#4a4a4a');
        floor.drawFn = (ctx, x, y, w, h) => {
            ctx.fillStyle = '#3d3d3d';
            ctx.fillRect(x, y, w, h);
            // Stone texture
            ctx.strokeStyle = '#2a2a2a';
            ctx.lineWidth = 1;
            ctx.strokeRect(x + 2, y + 2, w - 4, h - 4);
            // Cracks
            ctx.strokeStyle = 'rgba(0,0,0,0.3)';
            ctx.beginPath();
            ctx.moveTo(x + w*0.2, y + h*0.3);
            ctx.lineTo(x + w*0.4, y + h*0.5);
            ctx.lineTo(x + w*0.3, y + h*0.7);
            ctx.stroke();
        };
        tiles.push(floor);

        // Stone wall
        const wall = new Tile(index++, 'stone_wall', {
            up: 'WWW', right: 'WWW', down: 'WWW', left: 'WWW'
        }, 2.5, '#1a1a2e');
        wall.drawFn = (ctx, x, y, w, h) => {
            ctx.fillStyle = '#1a1a2e';
            ctx.fillRect(x, y, w, h);
            // Brick pattern
            ctx.fillStyle = '#252542';
            ctx.fillRect(x + 2, y + 2, w*0.45, h*0.45);
            ctx.fillRect(x + w*0.52, y + 2, w*0.45, h*0.45);
            ctx.fillRect(x + w*0.25, y + h*0.52, w*0.45, h*0.45);
            // Dark edge
            ctx.fillStyle = 'rgba(0,0,0,0.5)';
            ctx.fillRect(x, y + h - 3, w, 3);
            ctx.fillRect(x + w - 3, y, 3, h);
        };
        tiles.push(wall);

        // Horizontal corridor
        const corridorH = new Tile(index++, 'corridor_h', {
            up: 'WWW', right: 'WFW', down: 'WWW', left: 'WFW'
        }, 2, '#5a5a5a');
        corridorH.drawFn = (ctx, x, y, w, h) => {
            // Walls
            ctx.fillStyle = '#1a1a2e';
            ctx.fillRect(x, y, w, h*0.25);
            ctx.fillRect(x, y + h*0.75, w, h*0.25);
            // Floor
            ctx.fillStyle = '#3d3d3d';
            ctx.fillRect(x, y + h*0.25, w, h*0.5);
            // Torch light effect
            const glow = ctx.createRadialGradient(x + w/2, y + h/2, 0, x + w/2, y + h/2, w*0.4);
            glow.addColorStop(0, 'rgba(255, 150, 50, 0.1)');
            glow.addColorStop(1, 'rgba(255, 150, 50, 0)');
            ctx.fillStyle = glow;
            ctx.fillRect(x, y + h*0.25, w, h*0.5);
        };
        tiles.push(corridorH);

        // Vertical corridor
        const corridorV = new Tile(index++, 'corridor_v', {
            up: 'WFW', right: 'WWW', down: 'WFW', left: 'WWW'
        }, 2, '#5a5a5a');
        corridorV.drawFn = (ctx, x, y, w, h) => {
            ctx.fillStyle = '#1a1a2e';
            ctx.fillRect(x, y, w*0.25, h);
            ctx.fillRect(x + w*0.75, y, w*0.25, h);
            ctx.fillStyle = '#3d3d3d';
            ctx.fillRect(x + w*0.25, y, w*0.5, h);
            const glow = ctx.createRadialGradient(x + w/2, y + h/2, 0, x + w/2, y + h/2, w*0.4);
            glow.addColorStop(0, 'rgba(255, 150, 50, 0.1)');
            glow.addColorStop(1, 'rgba(255, 150, 50, 0)');
            ctx.fillStyle = glow;
            ctx.fillRect(x + w*0.25, y, w*0.5, h);
        };
        tiles.push(corridorV);

        // Corner corridors
        const corridorCorners = [
            { name: 'corner_br', edges: { up: 'WWW', right: 'WFW', down: 'WFW', left: 'WWW' }},
            { name: 'corner_bl', edges: { up: 'WWW', right: 'WWW', down: 'WFW', left: 'WFW' }},
            { name: 'corner_tl', edges: { up: 'WFW', right: 'WWW', down: 'WWW', left: 'WFW' }},
            { name: 'corner_tr', edges: { up: 'WFW', right: 'WFW', down: 'WWW', left: 'WWW' }}
        ];

        corridorCorners.forEach((c, i) => {
            const tile = new Tile(index++, c.name, c.edges, 1.5, '#6a6a6a');
            tile.drawFn = (ctx, x, y, w, h) => {
                ctx.fillStyle = '#1a1a2e';
                ctx.fillRect(x, y, w, h);
                ctx.fillStyle = '#3d3d3d';
                // Corner floor areas
                const areas = [
                    [[0.25, 0.25], [0.75, 0.75]], // br
                    [[0, 0.25], [0.75, 0.75]],    // bl
                    [[0, 0], [0.75, 0.75]],       // tl
                    [[0.25, 0], [0.75, 0.75]]     // tr
                ];
                ctx.fillRect(x + areas[i][0][0]*w, y + areas[i][0][1]*h, 
                            areas[i][1][0]*w, areas[i][1][1]*h);
            };
            tiles.push(tile);
        });

        // T-junction
        const tJunctions = [
            { name: 't_up', edges: { up: 'WFW', right: 'WFW', down: 'WFW', left: 'WWW' }},
            { name: 't_down', edges: { up: 'WFW', right: 'WFW', down: 'WWW', left: 'WFW' }},
            { name: 't_left', edges: { up: 'WFW', right: 'WWW', down: 'WFW', left: 'WFW' }},
            { name: 't_right', edges: { up: 'WWW', right: 'WFW', down: 'WFW', left: 'WFW' }}
        ];

        tJunctions.forEach(c => {
            const tile = new Tile(index++, c.name, c.edges, 1, '#7a7a7a');
            tile.drawFn = (ctx, x, y, w, h) => {
                ctx.fillStyle = '#3d3d3d';
                ctx.fillRect(x, y, w, h);
                // Wall corner
                ctx.fillStyle = '#1a1a2e';
                if (c.name === 't_up') ctx.fillRect(x, y, w*0.25, h*0.25);
                if (c.name === 't_down') ctx.fillRect(x, y + h*0.75, w*0.25, h*0.25);
                if (c.name === 't_left') ctx.fillRect(x + w*0.75, y, w*0.25, h*0.25);
                if (c.name === 't_right') ctx.fillRect(x, y, w*0.25, h*0.25);
                // Torch
                ctx.fillStyle = '#ff6b35';
                ctx.beginPath();
                ctx.arc(x + w/2, y + h/2, w*0.1, 0, Math.PI * 2);
                ctx.fill();
                ctx.fillStyle = 'rgba(255, 107, 53, 0.3)';
                ctx.beginPath();
                ctx.arc(x + w/2, y + h/2, w*0.25, 0, Math.PI * 2);
                ctx.fill();
            };
            tiles.push(tile);
        });

        // 4-way junction
        const cross = new Tile(index++, 'crossroad', {
            up: 'WFW', right: 'WFW', down: 'WFW', left: 'WFW'
        }, 0.5, '#8a8a8a');
        cross.drawFn = (ctx, x, y, w, h) => {
            ctx.fillStyle = '#3d3d3d';
            ctx.fillRect(x, y, w, h);
            // Corner walls
            ctx.fillStyle = '#1a1a2e';
            ctx.fillRect(x, y, w*0.25, h*0.25);
            ctx.fillRect(x + w*0.75, y, w*0.25, h*0.25);
            ctx.fillRect(x, y + h*0.75, w*0.25, h*0.25);
            ctx.fillRect(x + w*0.75, y + h*0.75, w*0.25, h*0.25);
            // Center light
            const glow = ctx.createRadialGradient(x + w/2, y + h/2, 0, x + w/2, y + h/2, w*0.35);
            glow.addColorStop(0, 'rgba(255, 200, 100, 0.2)');
            glow.addColorStop(1, 'rgba(255, 200, 100, 0)');
            ctx.fillStyle = glow;
            ctx.beginPath();
            ctx.arc(x + w/2, y + h/2, w*0.35, 0, Math.PI * 2);
            ctx.fill();
        };
        tiles.push(cross);

        // Treasure room (special)
        const treasure = new Tile(index++, 'treasure_room', {
            up: 'WFW', right: 'FFF', down: 'FFF', left: 'FFF'
        }, 0.2, '#ffd700');
        treasure.drawFn = (ctx, x, y, w, h) => {
            ctx.fillStyle = '#3d3d3d';
            ctx.fillRect(x, y, w, h);
            ctx.fillStyle = '#1a1a2e';
            ctx.fillRect(x + w*0.25, y, w*0.5, h*0.25);
            // Gold glitter
            const glow = ctx.createRadialGradient(x + w/2, y + h*0.6, 0, x + w/2, y + h*0.6, w*0.3);
            glow.addColorStop(0, 'rgba(255, 215, 0, 0.4)');
            glow.addColorStop(1, 'rgba(255, 215, 0, 0)');
            ctx.fillStyle = glow;
            ctx.beginPath();
            ctx.arc(x + w/2, y + h*0.6, w*0.3, 0, Math.PI * 2);
            ctx.fill();
            // Chest
            ctx.fillStyle = '#8b4513';
            ctx.fillRect(x + w*0.35, y + h*0.5, w*0.3, h*0.25);
            ctx.fillStyle = '#ffd700';
            ctx.fillRect(x + w*0.42, y + h*0.55, w*0.16, h*0.1);
        };
        tiles.push(treasure);

        return tiles;
    },

   
    createMazeTiles() {
        const tiles = [];
        let index = 0;

        // Open path
        const path = new Tile(index++, 'open_path', {
            up: 'PPP', right: 'PPP', down: 'PPP', left: 'PPP'
        }, 2, '#f8fafc');
        path.drawFn = (ctx, x, y, w, h) => {
            ctx.fillStyle = '#f8fafc';
            ctx.fillRect(x, y, w, h);
            // Light grid
            ctx.strokeStyle = 'rgba(0, 0, 0, 0.05)';
            ctx.lineWidth = 1;
            ctx.strokeRect(x + w*0.1, y + h*0.1, w*0.8, h*0.8);
        };
        tiles.push(path);

        // Wall block
        const wall = new Tile(index++, 'solid_wall', {
            up: 'XXX', right: 'XXX', down: 'XXX', left: 'XXX'
        }, 2, '#1e293b');
        wall.drawFn = (ctx, x, y, w, h) => {
            ctx.fillStyle = '#1e293b';
            ctx.fillRect(x, y, w, h);
            // 3D effect
            ctx.fillStyle = '#334155';
            ctx.fillRect(x + 2, y + 2, w - 4, h - 4);
            ctx.fillStyle = '#1e293b';
            ctx.fillRect(x + 4, y + 4, w - 6, h - 6);
        };
        tiles.push(wall);

        // Wall edges
        const wallEdges = [
            { name: 'edge_n', edges: { up: 'XXX', right: 'XPP', down: 'PPP', left: 'PPX' }, dir: 'top' },
            { name: 'edge_e', edges: { up: 'PPX', right: 'XXX', down: 'XPP', left: 'PPP' }, dir: 'right' },
            { name: 'edge_s', edges: { up: 'PPP', right: 'PPX', down: 'XXX', left: 'XPP' }, dir: 'bottom' },
            { name: 'edge_w', edges: { up: 'XPP', right: 'PPP', down: 'PPX', left: 'XXX' }, dir: 'left' }
        ];

        wallEdges.forEach(c => {
            const tile = new Tile(index++, c.name, c.edges, 1.5, '#475569');
            tile.drawFn = (ctx, x, y, w, h) => {
                ctx.fillStyle = '#f8fafc';
                ctx.fillRect(x, y, w, h);
                ctx.fillStyle = '#1e293b';
                const rects = {
                    top: [x, y, w, h*0.4],
                    right: [x + w*0.6, y, w*0.4, h],
                    bottom: [x, y + h*0.6, w, h*0.4],
                    left: [x, y, w*0.4, h]
                };
                ctx.fillRect(...rects[c.dir]);
                ctx.fillStyle = 'rgba(0,0,0,0.1)';
                if (c.dir === 'top') ctx.fillRect(x, y + h*0.35, w, h*0.08);
                if (c.dir === 'bottom') ctx.fillRect(x, y + h*0.57, w, h*0.08);
                if (c.dir === 'left') ctx.fillRect(x + w*0.35, y, w*0.08, h);
                if (c.dir === 'right') ctx.fillRect(x + w*0.57, y, w*0.08, h);
            };
            tiles.push(tile);
        });

        // Wall corners
        const wallCorners = [
            { name: 'corner_nw', edges: { up: 'XXX', right: 'XPP', down: 'XPP', left: 'XXX' }},
            { name: 'corner_ne', edges: { up: 'XXX', right: 'XXX', down: 'PPX', left: 'XPP' }},
            { name: 'corner_se', edges: { up: 'PPX', right: 'XXX', down: 'XXX', left: 'PPX' }},
            { name: 'corner_sw', edges: { up: 'XPP', right: 'PPX', down: 'XXX', left: 'XXX' }}
        ];

        wallCorners.forEach((c, i) => {
            const tile = new Tile(index++, c.name, c.edges, 1, '#334155');
            tile.drawFn = (ctx, x, y, w, h) => {
                ctx.fillStyle = '#f8fafc';
                ctx.fillRect(x, y, w, h);
                ctx.fillStyle = '#1e293b';
                // L shape
                const shapes = [
                    () => { ctx.fillRect(x, y, w, h*0.4); ctx.fillRect(x, y, w*0.4, h); },
                    () => { ctx.fillRect(x, y, w, h*0.4); ctx.fillRect(x + w*0.6, y, w*0.4, h); },
                    () => { ctx.fillRect(x, y + h*0.6, w, h*0.4); ctx.fillRect(x + w*0.6, y, w*0.4, h); },
                    () => { ctx.fillRect(x, y + h*0.6, w, h*0.4); ctx.fillRect(x, y, w*0.4, h); }
                ];
                shapes[i]();
            };
            tiles.push(tile);
        });

        // Inner corners
        const innerCorners = [
            { name: 'inner_nw', edges: { up: 'PPP', right: 'PPP', down: 'PPX', left: 'PPP' }},
            { name: 'inner_ne', edges: { up: 'PPP', right: 'PPP', down: 'PPP', left: 'XPP' }},
            { name: 'inner_se', edges: { up: 'XPP', right: 'PPP', down: 'PPP', left: 'PPP' }},
            { name: 'inner_sw', edges: { up: 'PPX', right: 'XPP', down: 'PPP', left: 'PPP' }}
        ];

        innerCorners.forEach((c, i) => {
            const tile = new Tile(index++, c.name, c.edges, 0.8, '#64748b');
            tile.drawFn = (ctx, x, y, w, h) => {
                ctx.fillStyle = '#f8fafc';
                ctx.fillRect(x, y, w, h);
                ctx.fillStyle = '#1e293b';
                const corners = [
                    [x + w*0.6, y + h*0.6, w*0.4, h*0.4],
                    [x, y + h*0.6, w*0.4, h*0.4],
                    [x, y, w*0.4, h*0.4],
                    [x + w*0.6, y, w*0.4, h*0.4]
                ];
                ctx.fillRect(...corners[i]);
            };
            tiles.push(tile);
        });

        return tiles;
    },

    
    createNeonTiles() {
        const tiles = [];
        let index = 0;

        // Dark ground
        const dark = new Tile(index++, 'dark_ground', {
            up: 'DDD', right: 'DDD', down: 'DDD', left: 'DDD'
        }, 3, '#0a0a0f');
        dark.drawFn = (ctx, x, y, w, h) => {
            ctx.fillStyle = '#0a0a0f';
            ctx.fillRect(x, y, w, h);
            // Light grid
            ctx.strokeStyle = 'rgba(139, 92, 246, 0.1)';
            ctx.lineWidth = 0.5;
            ctx.strokeRect(x, y, w, h);
        };
        tiles.push(dark);

        // Horizontal neon
        const neonH = new Tile(index++, 'neon_h', {
            up: 'DDD', right: 'DND', down: 'DDD', left: 'DND'
        }, 2, '#8b5cf6');
        neonH.drawFn = (ctx, x, y, w, h) => {
            ctx.fillStyle = '#0a0a0f';
            ctx.fillRect(x, y, w, h);
            // Glow
            ctx.shadowColor = '#8b5cf6';
            ctx.shadowBlur = 15;
            ctx.fillStyle = '#8b5cf6';
            ctx.fillRect(x, y + h*0.45, w, h*0.1);
            ctx.shadowBlur = 0;
            // Core
            ctx.fillStyle = '#c4b5fd';
            ctx.fillRect(x, y + h*0.47, w, h*0.06);
        };
        tiles.push(neonH);

        // Vertical neon
        const neonV = new Tile(index++, 'neon_v', {
            up: 'DND', right: 'DDD', down: 'DND', left: 'DDD'
        }, 2, '#8b5cf6');
        neonV.drawFn = (ctx, x, y, w, h) => {
            ctx.fillStyle = '#0a0a0f';
            ctx.fillRect(x, y, w, h);
            ctx.shadowColor = '#8b5cf6';
            ctx.shadowBlur = 15;
            ctx.fillStyle = '#8b5cf6';
            ctx.fillRect(x + w*0.45, y, w*0.1, h);
            ctx.shadowBlur = 0;
            ctx.fillStyle = '#c4b5fd';
            ctx.fillRect(x + w*0.47, y, w*0.06, h);
        };
        tiles.push(neonV);

        // Neon corners
        const neonCorners = [
            { name: 'neon_br', edges: { up: 'DDD', right: 'DND', down: 'DND', left: 'DDD' }, color: '#ec4899' },
            { name: 'neon_bl', edges: { up: 'DDD', right: 'DDD', down: 'DND', left: 'DND' }, color: '#ec4899' },
            { name: 'neon_tl', edges: { up: 'DND', right: 'DDD', down: 'DDD', left: 'DND' }, color: '#ec4899' },
            { name: 'neon_tr', edges: { up: 'DND', right: 'DND', down: 'DDD', left: 'DDD' }, color: '#ec4899' }
        ];

        neonCorners.forEach((c, i) => {
            const tile = new Tile(index++, c.name, c.edges, 1.5, c.color);
            tile.drawFn = (ctx, x, y, w, h) => {
                ctx.fillStyle = '#0a0a0f';
                ctx.fillRect(x, y, w, h);
                ctx.strokeStyle = c.color;
                ctx.lineWidth = w * 0.1;
                ctx.lineCap = 'round';
                ctx.shadowColor = c.color;
                ctx.shadowBlur = 15;
                ctx.beginPath();
                const paths = [
                    [[0.5, 1], [0.5, 0.5], [1, 0.5]],
                    [[0, 0.5], [0.5, 0.5], [0.5, 1]],
                    [[0, 0.5], [0.5, 0.5], [0.5, 0]],
                    [[0.5, 0], [0.5, 0.5], [1, 0.5]]
                ];
                ctx.moveTo(x + paths[i][0][0] * w, y + paths[i][0][1] * h);
                ctx.lineTo(x + paths[i][1][0] * w, y + paths[i][1][1] * h);
                ctx.lineTo(x + paths[i][2][0] * w, y + paths[i][2][1] * h);
                ctx.stroke();
                ctx.shadowBlur = 0;
            };
            tiles.push(tile);
        });

        // Neon cross
        const neonCross = new Tile(index++, 'neon_cross', {
            up: 'DND', right: 'DND', down: 'DND', left: 'DND'
        }, 0.5, '#06b6d4');
        neonCross.drawFn = (ctx, x, y, w, h) => {
            ctx.fillStyle = '#0a0a0f';
            ctx.fillRect(x, y, w, h);
            ctx.shadowColor = '#06b6d4';
            ctx.shadowBlur = 20;
            ctx.strokeStyle = '#06b6d4';
            ctx.lineWidth = w * 0.1;
            ctx.beginPath();
            ctx.moveTo(x, y + h/2);
            ctx.lineTo(x + w, y + h/2);
            ctx.moveTo(x + w/2, y);
            ctx.lineTo(x + w/2, y + h);
            ctx.stroke();
            // Center
            ctx.beginPath();
            ctx.arc(x + w/2, y + h/2, w*0.12, 0, Math.PI * 2);
            ctx.fillStyle = '#06b6d4';
            ctx.fill();
            ctx.shadowBlur = 0;
        };
        tiles.push(neonCross);

        // Neon dot
        const neonDot = new Tile(index++, 'neon_node', {
            up: 'DND', right: 'DDD', down: 'DDD', left: 'DDD'
        }, 0.8, '#10b981');
        neonDot.drawFn = (ctx, x, y, w, h) => {
            ctx.fillStyle = '#0a0a0f';
            ctx.fillRect(x, y, w, h);
            ctx.shadowColor = '#10b981';
            ctx.shadowBlur = 15;
            ctx.fillStyle = '#10b981';
            ctx.fillRect(x + w*0.45, y, w*0.1, h*0.5);
            ctx.beginPath();
            ctx.arc(x + w/2, y + h*0.6, w*0.15, 0, Math.PI * 2);
            ctx.fill();
            ctx.shadowBlur = 0;
        };
        tiles.push(neonDot);

        return tiles;
    },

    
    createCrystalTiles() {
        const tiles = [];
        let index = 0;

        // Empty space
        const void_ = new Tile(index++, 'void', {
            up: 'VVV', right: 'VVV', down: 'VVV', left: 'VVV'
        }, 3, '#030712');
        void_.drawFn = (ctx, x, y, w, h) => {
            const gradient = ctx.createRadialGradient(x + w/2, y + h/2, 0, x + w/2, y + h/2, w*0.7);
            gradient.addColorStop(0, '#0f172a');
            gradient.addColorStop(1, '#030712');
            ctx.fillStyle = gradient;
            ctx.fillRect(x, y, w, h);
        };
        tiles.push(void_);

        // Crystal center
        const crystalCore = new Tile(index++, 'crystal_core', {
            up: 'VCV', right: 'VCV', down: 'VCV', left: 'VCV'
        }, 0.4, '#a855f7');
        crystalCore.drawFn = (ctx, x, y, w, h) => {
            ctx.fillStyle = '#030712';
            ctx.fillRect(x, y, w, h);
            // Crystal
            ctx.fillStyle = '#a855f7';
            ctx.shadowColor = '#a855f7';
            ctx.shadowBlur = 15;
            ctx.beginPath();
            ctx.moveTo(x + w/2, y + h*0.1);
            ctx.lineTo(x + w*0.8, y + h/2);
            ctx.lineTo(x + w/2, y + h*0.9);
            ctx.lineTo(x + w*0.2, y + h/2);
            ctx.closePath();
            ctx.fill();
            ctx.fillStyle = '#e879f9';
            ctx.beginPath();
            ctx.moveTo(x + w/2, y + h*0.25);
            ctx.lineTo(x + w*0.65, y + h/2);
            ctx.lineTo(x + w/2, y + h*0.75);
            ctx.lineTo(x + w*0.35, y + h/2);
            ctx.closePath();
            ctx.fill();
            ctx.shadowBlur = 0;
        };
        tiles.push(crystalCore);

        // Horizontal crystal arm
        const crystalH = new Tile(index++, 'crystal_arm_h', {
            up: 'VVV', right: 'VCV', down: 'VVV', left: 'VCV'
        }, 1.5, '#06b6d4');
        crystalH.drawFn = (ctx, x, y, w, h) => {
            ctx.fillStyle = '#030712';
            ctx.fillRect(x, y, w, h);
            ctx.fillStyle = '#06b6d4';
            ctx.shadowColor = '#06b6d4';
            ctx.shadowBlur = 10;
            // Crystal strip
            ctx.beginPath();
            ctx.moveTo(x, y + h*0.35);
            ctx.lineTo(x + w, y + h*0.35);
            ctx.lineTo(x + w, y + h*0.65);
            ctx.lineTo(x, y + h*0.65);
            ctx.closePath();
            ctx.fill();
            // Shine
            ctx.fillStyle = '#67e8f9';
            ctx.fillRect(x, y + h*0.45, w, h*0.1);
            ctx.shadowBlur = 0;
        };
        tiles.push(crystalH);

        // Vertical crystal arm
        const crystalV = new Tile(index++, 'crystal_arm_v', {
            up: 'VCV', right: 'VVV', down: 'VCV', left: 'VVV'
        }, 1.5, '#06b6d4');
        crystalV.drawFn = (ctx, x, y, w, h) => {
            ctx.fillStyle = '#030712';
            ctx.fillRect(x, y, w, h);
            ctx.fillStyle = '#06b6d4';
            ctx.shadowColor = '#06b6d4';
            ctx.shadowBlur = 10;
            ctx.beginPath();
            ctx.moveTo(x + w*0.35, y);
            ctx.lineTo(x + w*0.65, y);
            ctx.lineTo(x + w*0.65, y + h);
            ctx.lineTo(x + w*0.35, y + h);
            ctx.closePath();
            ctx.fill();
            ctx.fillStyle = '#67e8f9';
            ctx.fillRect(x + w*0.45, y, w*0.1, h);
            ctx.shadowBlur = 0;
        };
        tiles.push(crystalV);

        // Crystal tip
        const crystalTip = new Tile(index++, 'crystal_tip', {
            up: 'VCV', right: 'VVV', down: 'VVV', left: 'VVV'
        }, 0.8, '#f472b6');
        crystalTip.drawFn = (ctx, x, y, w, h) => {
            ctx.fillStyle = '#030712';
            ctx.fillRect(x, y, w, h);
            ctx.fillStyle = '#f472b6';
            ctx.shadowColor = '#f472b6';
            ctx.shadowBlur = 12;
            ctx.beginPath();
            ctx.moveTo(x + w*0.35, y);
            ctx.lineTo(x + w*0.65, y);
            ctx.lineTo(x + w/2, y + h*0.7);
            ctx.closePath();
            ctx.fill();
            ctx.shadowBlur = 0;
        };
        tiles.push(crystalTip);

        return tiles;
    },

   
    createOrganicTiles() {
        const tiles = [];
        let index = 0;

        // Empty space (cytoplasm)
        const cyto = new Tile(index++, 'cytoplasm', {
            up: 'CCC', right: 'CCC', down: 'CCC', left: 'CCC'
        }, 3, '#fdf4ff');
        cyto.drawFn = (ctx, x, y, w, h) => {
            const gradient = ctx.createRadialGradient(x + w/2, y + h/2, 0, x + w/2, y + h/2, w*0.7);
            gradient.addColorStop(0, '#fdf4ff');
            gradient.addColorStop(1, '#f5d0fe');
            ctx.fillStyle = gradient;
            ctx.fillRect(x, y, w, h);
            // Organelles
            ctx.fillStyle = 'rgba(217, 70, 239, 0.1)';
            ctx.beginPath();
            ctx.arc(x + w*0.3, y + h*0.4, w*0.08, 0, Math.PI * 2);
            ctx.arc(x + w*0.7, y + h*0.6, w*0.06, 0, Math.PI * 2);
            ctx.fill();
        };
        tiles.push(cyto);

        // Horizontal vein
        const veinH = new Tile(index++, 'vein_h', {
            up: 'CCC', right: 'CVC', down: 'CCC', left: 'CVC'
        }, 2, '#ec4899');
        veinH.drawFn = (ctx, x, y, w, h) => {
            ctx.fillStyle = '#fdf4ff';
            ctx.fillRect(x, y, w, h);
            // Vein
            ctx.fillStyle = '#ec4899';
            ctx.beginPath();
            ctx.moveTo(x, y + h*0.35);
            ctx.bezierCurveTo(x + w*0.25, y + h*0.3, x + w*0.75, y + h*0.7, x + w, y + h*0.65);
            ctx.lineTo(x + w, y + h*0.65);
            ctx.bezierCurveTo(x + w*0.75, y + h*0.55, x + w*0.25, y + h*0.45, x, y + h*0.5);
            ctx.closePath();
            ctx.fill();
            // Interior
            ctx.fillStyle = '#f9a8d4';
            ctx.beginPath();
            ctx.moveTo(x, y + h*0.4);
            ctx.bezierCurveTo(x + w*0.25, y + h*0.35, x + w*0.75, y + h*0.6, x + w, y + h*0.58);
            ctx.lineTo(x + w, y + h*0.6);
            ctx.bezierCurveTo(x + w*0.75, y + h*0.55, x + w*0.25, y + h*0.42, x, y + h*0.45);
            ctx.closePath();
            ctx.fill();
        };
        tiles.push(veinH);

        // Vertical vein
        const veinV = new Tile(index++, 'vein_v', {
            up: 'CVC', right: 'CCC', down: 'CVC', left: 'CCC'
        }, 2, '#ec4899');
        veinV.drawFn = (ctx, x, y, w, h) => {
            ctx.fillStyle = '#fdf4ff';
            ctx.fillRect(x, y, w, h);
            ctx.fillStyle = '#ec4899';
            ctx.beginPath();
            ctx.moveTo(x + w*0.35, y);
            ctx.bezierCurveTo(x + w*0.3, y + h*0.25, x + w*0.7, y + h*0.75, x + w*0.65, y + h);
            ctx.lineTo(x + w*0.5, y + h);
            ctx.bezierCurveTo(x + w*0.55, y + h*0.75, x + w*0.45, y + h*0.25, x + w*0.5, y);
            ctx.closePath();
            ctx.fill();
        };
        tiles.push(veinV);

        // Cell nucleus
        const nucleus = new Tile(index++, 'nucleus', {
            up: 'CVC', right: 'CVC', down: 'CVC', left: 'CVC'
        }, 0.4, '#a855f7');
        nucleus.drawFn = (ctx, x, y, w, h) => {
            ctx.fillStyle = '#fdf4ff';
            ctx.fillRect(x, y, w, h);
            // Vein connections
            ctx.fillStyle = '#ec4899';
            ctx.fillRect(x, y + h*0.4, w, h*0.2);
            ctx.fillRect(x + w*0.4, y, w*0.2, h);
            // Nucleus
            const gradient = ctx.createRadialGradient(x + w/2, y + h/2, 0, x + w/2, y + h/2, w*0.35);
            gradient.addColorStop(0, '#d946ef');
            gradient.addColorStop(0.7, '#a855f7');
            gradient.addColorStop(1, '#7c3aed');
            ctx.fillStyle = gradient;
            ctx.beginPath();
            ctx.arc(x + w/2, y + h/2, w*0.3, 0, Math.PI * 2);
            ctx.fill();
            // Nucleolus
            ctx.fillStyle = '#581c87';
            ctx.beginPath();
            ctx.arc(x + w*0.45, y + h*0.45, w*0.08, 0, Math.PI * 2);
            ctx.fill();
        };
        tiles.push(nucleus);

        // Vein end
        const veinEnd = new Tile(index++, 'vein_end', {
            up: 'CVC', right: 'CCC', down: 'CCC', left: 'CCC'
        }, 0.8, '#f472b6');
        veinEnd.drawFn = (ctx, x, y, w, h) => {
            ctx.fillStyle = '#fdf4ff';
            ctx.fillRect(x, y, w, h);
            ctx.fillStyle = '#ec4899';
            ctx.beginPath();
            ctx.moveTo(x + w*0.35, y);
            ctx.bezierCurveTo(x + w*0.3, y + h*0.2, x + w*0.7, y + h*0.3, x + w*0.5, y + h*0.6);
            ctx.bezierCurveTo(x + w*0.3, y + h*0.3, x + w*0.55, y + h*0.2, x + w*0.5, y);
            ctx.closePath();
            ctx.fill();
            // Tip
            ctx.fillStyle = '#f9a8d4';
            ctx.beginPath();
            ctx.arc(x + w/2, y + h*0.55, w*0.1, 0, Math.PI * 2);
            ctx.fill();
        };
        tiles.push(veinEnd);

        return tiles;
    }
};

// Export globally
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { TileSetFactory };
}
