const fs = require("fs");

function parseInput(input) {
    let commands = input.split("\n");
    for (let i = 0; i < commands.length; i++) {
        if (commands[i].includes("R")) {
            commands[i] = parseInt(commands[i].replace("R", ""))
        } else if (commands[i].includes("L")) {
            commands[i] = parseInt(commands[i].replace("L", "")) * -1
        }
    }
    commands.pop()
    return commands;
}

function main() {
    let start = 50,
        actualpwd = 0;
    input = fs.readFileSync(__dirname + "/input.txt", "utf-8");
    let turns = parseInput(input);
    for (let i = 0; i < turns.length; i++) {
        start += turns[i]
        if (start > 99 || start < 0) {
            start = start % 100
        }
        if (start < 0) {
            start += 100;
        }
        if (start === 0 || start === -0) {
            start = 0;
            actualpwd++;
        }
        //console.log(start)
    }
    console.log(actualpwd)
}

main();
