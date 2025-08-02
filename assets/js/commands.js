// Built-in commands for the C64 terminal
const Commands = {
    // HELP command
    HELP: function(terminal) {
        terminal.print('\nAVAILABLE COMMANDS:');
        terminal.print('================');
        terminal.print('HELP        - SHOW THIS MESSAGE');
        terminal.print('DIR         - LIST AVAILABLE PROGRAMS');
        terminal.print('LOAD "$"    - LIST AVAILABLE PROGRAMS');
        terminal.print('RUN [NAME]  - RUN A PROGRAM');
        terminal.print('LIST        - LIST CURRENT PROGRAM');
        terminal.print('NEW         - CLEAR CURRENT PROGRAM');
        terminal.print('CREDITS     - SHOW CREDITS');
        terminal.print('CLS         - CLEAR SCREEN');
        terminal.print('\nBASIC PROGRAMMING:');
        terminal.print('TYPE LINES WITH NUMBERS TO ENTER PROGRAMS');
        terminal.print('TYPE COMMANDS WITHOUT NUMBERS TO EXECUTE\n');
    },
    
    // CREDITS command
    CREDITS: function(terminal) {
        terminal.print('\nPAWEL.CODES C64 BASIC TERMINAL');
        terminal.print('==============================');
        terminal.print('BUILT WITH:');
        terminal.print('- WWWBASIC BY GOOGLE');
        terminal.print('  HTTPS://GOOGLE.GITHUB.IO/WWWBASIC/');
        terminal.print('- C64 TRUETYPE FONTS BY STYLE');
        terminal.print('  HTTP://STYLE64.ORG/C64-TRUETYPE');
        terminal.print('- MADE WITH ♥ BY PAWEL\n');
    },
    
    // DIR command (alias for LOAD "$")
    DIR: function(terminal) {
        this['LOAD "$"'](terminal);
    },
    
    // LOAD "$" command - list programs
    'LOAD "$"': function(terminal) {
        terminal.print('\nLOADING DIRECTORY...\n');
        const programs = terminal.getPrograms();
        if (programs.length === 0) {
            terminal.print('NO PROGRAMS FOUND\n');
        } else {
            terminal.print('0 "PAWEL.CODES     " C64');
            programs.forEach(prog => {
                const size = Math.floor(Math.random() * 64) + 1;
                const name = prog.name.toUpperCase().padEnd(16, ' ');
                terminal.print(`${size} "${name}" PRG`);
            });
            terminal.print(`${programs.length} PROGRAMS.\n`);
        }
    },
    
    // CLS command - clear screen
    CLS: function(terminal) {
        terminal.clear();
    },
    
    // NEW command - clear program and variables
    NEW: function(terminal) {
        terminal.clearProgram();
        // Also clear BASIC variable state for a complete reset
        if (window.BasicClearState) {
            window.BasicClearState();
        }
        terminal.print('READY.');
    }
};