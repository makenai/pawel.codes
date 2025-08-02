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
    
    // Execute command (stub for now)
    function executeCommand(command) {
        // This is where we'll integrate with commands.js, programs.js, and wwwbasic
        // For now, just echo back
        if (command === 'HELP') {
            print('\nAVAILABLE COMMANDS:');
            print('HELP     - SHOW THIS MESSAGE');
            print('DIR      - LIST PROGRAMS');
            print('CREDITS  - SHOW CREDITS');
            print('\nMORE FEATURES COMING SOON!\n');
        } else if (command === 'DIR' || command === 'LOAD "$"') {
            print('\nLOADING DIRECTORY...');
            print('NO PROGRAMS FOUND YET\n');
        } else if (command === 'CREDITS') {
            print('\nPAWEL.CODES C64 BASIC');
            print('BUILT WITH:');
            print('- WWWBASIC BY GOOGLE');
            print('- C64 FONTS BY STYLE64.ORG\n');
        } else {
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