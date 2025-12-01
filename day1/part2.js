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
    return commands;
}

function starting(sum, start) {
    let low = (start * -1),
        high = (start - 100) * -1;
    if (start === 0) {
        low = -100;
    }
    if (sum >= low && sum <= high) return 0
    let situation = 0;
    if (sum < 0) {
        situation = sum - low;
    } else {
        situation = sum - high;
    }
    if (situation < 0) {
        situation = situation * -1;
    }
    return Math.ceil(situation / 100)
}

function main() {
    let start = 50,
        actualpwd = 0;
    input = fs.readFileSync(__dirname + "/input.txt", "utf-8");
    let turns = parseInput(input);
    for (let i = 0; i < turns.length; i++) {
        //console.log(starting(turns[i], start));
        actualpwd += starting(turns[i], start);
        start += turns[i];
        if (start > 99 || start < 0) {
            start = start % 100
        }
        if (start < 0) {
            start += 100;
        }
        if (start === 0) {
            actualpwd++;
        }
    }
    console.log(actualpwd)
}

main();
