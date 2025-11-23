
//1- Rock, Paper, Scissors Game

function rpsGame(p1Choice, p2Choice) {
    if (p1Choice === p2Choice) return "Draw!";

    const wins =
    (p1Choice === "rock" && p2Choice === "scissors") ||
    (p1Choice === "scissors" && p2Choice === "paper") ||
    (p1Choice === "paper" && p2Choice === "rock");

    return wins ? "Player 1 won!" : "Player 2 won!";
};

//2- Flick Switch
function flickSwitch(arr) {
    let state = true;
    return arr.map(item => {
        if (item === "flick") state = !state;
        return state ? "on" : "off";
});
};

//3- Quarter of the year
function QuarterofYear(month) {
    return Math.ceil(month / 3);
};

//4- A wolf in sheep's clothing
function warnTheSheep(queue) {
    const wolfIndex = queue.indexOf("wolf");
    const dander = queue.length - wolfIndex - 1;
    if (danger === 0) {
        return "Pls go away and stop eating my sheep";
    } else {
        return `Oi! Sheep number ${dander}! You are about to be eaten by a wolf!`;
    }
};

//5- Total amount of points
function totalPoints(games) {
    let total = 0;

    for (let game of games) {
        const [x ,y] = game.split(":").map(Number);

        if (x > y) total += 3;
        else if (x === y) total+= 1;
    }
    return total;
};

//6- Sum of differences in array
function sumOfDifferences(arr) {
    if (arr.length < 2) return 0;

    const sorted = arr.slice().sort((a, b) => b - a);
    let sum = 0;

    for (let i = 0; i < sorted.length - 1; i++) {
        sum += sorted[i] - sorted[i + 1];
    }
    return sum;
};


//7- Student's Final Grade
function finalGrade(exam, projects) {
    if (exam > 90 || projects > 10) return 100;
    if (exam > 75 && projects >= 5) return 90;
    if (exam > 50 && projects >= 2) return 75;

    return 0;
};