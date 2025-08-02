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
        
        // Randomize the startup message
        randomizeStartupStats();
    }
    
    // Randomize startup statistics for fun
    function randomizeStartupStats() {
        const ram = 64 + Math.floor(Math.random() * 128);
        const free = 38911 + Math.floor(Math.random() * 1000) - 500;
        const version = 1 + Math.floor(Math.random() * 3);
        
        output.innerHTML = `<div class="c64-text">
**** WWW COMMODORE 64 BASIC V${version} ****<br><br>
${ram}K RAM SYSTEM  ${free} BASIC BYTES FREE<br><br>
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
    
    // Start the terminal
    init();
})();