const readline = require("readline");
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

const questions = [
    {
        q: "What is the capital of UK?\nA) Paris\nB) London\nC) Rome",
        answer: "B"
    },
    {
        q: "Which planet do we live in?\nA) Earth\nB) Mars\nC) Jupiter",
        answer: "A"
    },
    {
        q: "Where do you code?\nA) NotePad\nB) HTML\nC) Visual Studio Code",
        answer: "C"
    }
];

let currentIndex = 0;
let score = 0;

const startTime = Date.now();

function askQuestion() {
    const current = questions[currentIndex];

    console.log("\n" + current.q);

    rl.question("> ", (input) => {
        if (input.toUpperCase() === current.answer) {
            console.log("Correct!");
            score++;
        } else {
            console.log("Wrong");
        }

        currentIndex++;

        if (currentIndex < questions.length) {
            askQuestion();
        } else {

            const endTime = Date.now();
            const totalSeconds = Math.floor((endTime - startTime) / 1000);

            console.log(`Score: ${score}/3`);
            console.log(`Time taken: ${totalSeconds} seconds`);

            rl.close();
        }
    });
}


askQuestion();
