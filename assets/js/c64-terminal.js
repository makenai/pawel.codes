// C64 Terminal Interface
(function() {
    'use strict';
    
    // DOM Elements
    const display = document.getElementById('display');
    const output = document.getElementById('output');
    const input = document.getElementById('input');
    const inputDisplay = document.getElementById('input-display');
    const cursor = document.getElementById('cursor');
    
    // Terminal State
    let currentInput = '';
    let history = [];
    let historyIndex = -1;
    let currentProgram = '';
    let basicInterpreter = null;
    
    // Initialize
    function init() {
        // Focus on hidden input
        input.focus();
        
        // Re-focus when clicking anywhere
        document.addEventListener('click', () => input.focus());
        
        // Handle input
        input.addEventListener('input', handleInput);
        input.addEventListener('keydown', handleKeyDown);
        
        // Initialize starfield
        createStarfield();
        
        // Randomize the startup message
        randomizeStartupStats();
    }
    
    // Randomize startup statistics for fun
    function randomizeStartupStats() {
        const stats = [
            [Math.floor(Math.random() * 9999) + 1000, 'ENTROPY BITS', Math.floor(Math.random() * 32768) + 1000, 'BITS FREE'],
            [Math.floor(Math.random() * 512) + 256, 'CAFFEINE MG', Math.floor(Math.random() * 256) + 100, 'MG FREE'],
            [Math.floor(Math.random() * 42) + 1, 'QUBITS READY', Math.floor(Math.random() * 1024) + 100, 'QUANTUM FREE'],
            [Math.floor(Math.random() * 1337) + 100, 'NEUTRINOS', Math.floor(Math.random() * 9999) + 1000, 'DETECTED'],
            [Math.floor(Math.random() * 8) + 3, 'PIZZA SLICES', Math.floor(Math.random() * 5) + 1, 'REMAINING'],
            [Math.floor(Math.random() * 1024) + 256, 'STACK DEPTH', Math.floor(Math.random() * 512) + 100, 'CALLS FREE'],
            [Math.floor(Math.random() * 99) + 10, 'RUBBER DUCKS', Math.floor(Math.random() * 50) + 10, 'DEBUGGING'],
            [Math.floor(Math.random() * 88) + 1, 'TIME LOOPS', Math.floor(Math.random() * 44) + 1, 'RESOLVED'],
            [Math.floor(Math.random() * 50) + 10, 'BTC IGNORED', Math.floor(Math.random() * 100000) + 10000, 'SATOSHI'],
            [Math.floor(Math.random() * 99) + 1, 'REGEX', Math.floor(Math.random() * 50) + 10, 'ESCAPED'],
            [Math.floor(Math.random() * 100) + 1, 'CONFIDENCE', 100 - Math.floor(Math.random() * 50), '% FAKED'],
            [Math.floor(Math.random() * 3600) + 600, 'DEADLINE', Math.floor(Math.random() * 86400) + 3600, 'SECONDS'],
            [Math.floor(Math.random() * 404) + 1, 'SEGFAULTS', Math.floor(Math.random() * 200) + 100, 'CAUGHT'],
            [Math.floor(Math.random() * 2) + 1, 'UNCERTAINTY', Math.floor(Math.random() * 100) + 50, '% PROBABLE'],
            [Math.floor(Math.random() * 10) + 1, 'MONADS', Math.floor(Math.random() * 5) + 1, 'UNWRAPPED']
        ];
        
        const stat = stats[Math.floor(Math.random() * stats.length)];
        
        output.innerHTML = `<div class="c64-text">
**** WWW BASIC V1.1 ****<br><br>
${stat[0]}K ${stat[1]}  ${stat[2]} ${stat[3]}<br><br>
READY.<br>
</div>`;
    }
    
    // Handle input changes
    function handleInput(e) {
        currentInput = input.value.toUpperCase();
        inputDisplay.textContent = currentInput;
    }
    
    // Handle special keys
    function handleKeyDown(e) {
        switch(e.key) {
            case 'Enter':
                e.preventDefault();
                processCommand();
                break;
            case 'ArrowUp':
                e.preventDefault();
                navigateHistory(-1);
                break;
            case 'ArrowDown':
                e.preventDefault();
                navigateHistory(1);
                break;
        }
    }
    
    // Process entered command
    function processCommand() {
        const command = currentInput.trim();
        
        // Add to output
        print(command);
        
        // Add to history
        if (command) {
            history.push(command);
            historyIndex = history.length;
        }
        
        // Clear input
        input.value = '';
        currentInput = '';
        inputDisplay.textContent = '';
        
        // Process the command
        if (command) {
            executeCommand(command);
        }
        
        // Show ready prompt
        print('READY.');
        
        // Scroll to bottom
        display.scrollTop = display.scrollHeight;
    }
    
    // Execute command
    function executeCommand(command) {
        // Check if it's a line number (program entry)
        const lineMatch = command.match(/^(\d+)\s+(.*)$/);
        if (lineMatch) {
            const lineNum = lineMatch[1];
            const lineCode = lineMatch[2];
            addProgramLine(lineNum, lineCode);
            return;
        }
        
        // Create terminal interface for commands
        const terminal = {
            print: print,
            clear: () => { output.innerHTML = ''; },
            clearProgram: () => { currentProgram = ''; },
            getPrograms: () => Programs
        };
        
        // Check built-in commands first
        if (Commands[command]) {
            Commands[command](terminal);
            return;
        }
        
        // Check for RUN command with program name
        if (command.startsWith('RUN ')) {
            const progName = command.substring(4).toUpperCase();
            runProgram(progName);
            return;
        }
        
        // Check if it's just a program name
        const prog = Programs.find(p => p.name.toUpperCase() === command + '.BAS');
        if (prog) {
            loadAndRunProgram(prog);
            return;
        }
        
        // Handle LIST command
        if (command === 'LIST') {
            listProgram();
            return;
        }
        
        // Handle RUN command
        if (command === 'RUN') {
            runCurrentProgram();
            return;
        }
        
        // Try to execute as immediate BASIC command
        try {
            runBasicCommand(command);
        } catch (e) {
            print('?SYNTAX ERROR');
        }
    }
    
    // Print to output
    function print(text) {
        const line = document.createElement('div');
        line.className = 'c64-text';
        line.textContent = text;
        output.appendChild(line);
    }
    
    // Navigate command history
    function navigateHistory(direction) {
        if (history.length === 0) return;
        
        historyIndex += direction;
        historyIndex = Math.max(0, Math.min(history.length, historyIndex));
        
        if (historyIndex < history.length) {
            input.value = history[historyIndex];
            currentInput = history[historyIndex];
            inputDisplay.textContent = currentInput;
        } else {
            input.value = '';
            currentInput = '';
            inputDisplay.textContent = '';
        }
    }
    
    // Add a line to the current program
    function addProgramLine(lineNum, code) {
        const lines = currentProgram.split('\n').filter(line => line.trim());
        const newLine = `${lineNum} ${code}`;
        
        // Remove existing line with same number
        const filtered = lines.filter(line => {
            const match = line.match(/^(\d+)/);
            return !match || match[1] !== lineNum;
        });
        
        // Add new line and sort
        filtered.push(newLine);
        filtered.sort((a, b) => {
            const numA = parseInt(a.match(/^(\d+)/)[1]);
            const numB = parseInt(b.match(/^(\d+)/)[1]);
            return numA - numB;
        });
        
        currentProgram = filtered.join('\n');
    }
    
    // List current program
    function listProgram() {
        if (!currentProgram) {
            print('NO PROGRAM IN MEMORY');
        } else {
            print('\n' + currentProgram + '\n');
        }
    }
    
    // Run current program
    function runCurrentProgram() {
        if (!currentProgram) {
            print('NO PROGRAM IN MEMORY');
            return;
        }
        runBasicCode(currentProgram);
    }
    
    // Load and run a named program
    function loadAndRunProgram(prog) {
        currentProgram = prog.code;
        print(`LOADING ${prog.name}...`);
        runBasicCode(prog.code);
    }
    
    // Run a program by name
    function runProgram(name) {
        const prog = Programs.find(p => 
            p.name.toUpperCase() === name.toUpperCase() || 
            p.name.toUpperCase() === name.toUpperCase() + '.BAS'
        );
        
        if (prog) {
            loadAndRunProgram(prog);
        } else {
            print('?FILE NOT FOUND');
        }
    }
    
    // Run BASIC code using wwwbasic
    function runBasicCode(code) {
        try {
            // Create a custom console for BASIC output
            const customConsole = {
                log: (msg) => print(msg),
                error: (msg) => print('?ERROR: ' + msg),
                clear: () => output.innerHTML = ''
            };
            
            
            // Override console for BASIC output
            const originalLog = console.log;
            console.log = (msg) => {
                if (msg !== undefined && msg !== null) {
                    print(String(msg));
                }
            };
            
            // Override print function for wwwbasic
            window.print = function(text) {
                if (text !== undefined && text !== null) {
                    print(String(text));
                }
            };
            
            // Add CLS support
            window.cls = () => {
                output.innerHTML = '';
            };
            
            // Run the code with wwwbasic
            // Pass null for canvas to run in text-only mode
            window.Basic(code, null);
            
            // Restore console and overrides
            console.log = originalLog;
            delete window.print;
            delete window.cls;
            
        } catch (e) {
            print('?ERROR IN LINE ' + (e.lineNumber || '???'));
            console.error(e);
        }
    }
    
    // Run immediate BASIC command
    function runBasicCommand(command) {
        try {
            runBasicCode(command);
        } catch (e) {
            // Silent fail, will be caught by caller
            throw e;
        }
    }
    
    // Create static starfield background
    function createStarfield() {
        const starfield = document.getElementById('starfield');
        const numStars = 150;
        const colors = ['star-white', 'star-blue', 'star-yellow', 'star-red'];
        const colorWeights = [70, 15, 10, 5]; // Percentage weights for each color
        
        for (let i = 0; i < numStars; i++) {
            const star = document.createElement('div');
            
            // Choose color based on weights
            const rand = Math.random() * 100;
            let colorIndex = 0;
            let weightSum = 0;
            for (let j = 0; j < colorWeights.length; j++) {
                weightSum += colorWeights[j];
                if (rand < weightSum) {
                    colorIndex = j;
                    break;
                }
            }
            
            star.className = 'star ' + colors[colorIndex];
            
            // Random position
            star.style.left = Math.random() * 100 + '%';
            star.style.top = Math.random() * 100 + '%';
            
            // Random size (0.5-2.5px)
            const size = Math.random() * 2 + 0.5;
            star.style.width = size + 'px';
            star.style.height = size + 'px';
            
            // Vary opacity based on size and color
            const baseOpacity = size / 2.5;
            star.style.opacity = colorIndex === 0 ? baseOpacity : baseOpacity * 0.8;
            
            starfield.appendChild(star);
        }
    }
    
    // Start the terminal
    init();
})();