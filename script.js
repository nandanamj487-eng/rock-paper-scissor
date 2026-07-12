let humanScore = 0;
let computerScore = 0;

const rockBtn = document.querySelector("#rock");
const paperBtn = document.querySelector("#paper");
const scissorBtn = document.querySelector("#scissor");

const result = document.querySelector("#result");
const score = document.querySelector("#score");

function getComputerChoice() {
    const randomNumber = Math.floor(Math.random() * 3);

    if (randomNumber === 0) return "rock";
    if (randomNumber === 1) return "paper";
    return "scissor";
}

function updateScore() {
    score.innerHTML = `
        Human: ${humanScore}<br>
        Computer: ${computerScore}
    `;
}

function playRound(humanChoice) {
    const computerChoice = getComputerChoice();

    if (humanChoice === computerChoice) {
        result.textContent = `Tie! Both chose ${humanChoice}.`;
    }
    else if (
        (humanChoice === "rock" && computerChoice === "scissor") ||
        (humanChoice === "paper" && computerChoice === "rock") ||
        (humanChoice === "scissor" && computerChoice === "paper")
    ) {
        humanScore++;
        result.textContent = `You Win! ${humanChoice} beats ${computerChoice}.`;
    }
    else {
        computerScore++;
        result.textContent = `You Lose! ${computerChoice} beats ${humanChoice}.`;
    }

    updateScore();

    if (humanScore === 5) {
        result.textContent = "🎉 You won the game!";
        rockBtn.disabled = true;
        paperBtn.disabled = true;
        scissorBtn.disabled = true;
    }

    if (computerScore === 5) {
        result.textContent = "💻 Computer won the game!";
        rockBtn.disabled = true;
        paperBtn.disabled = true;
        scissorBtn.disabled = true;
    }
}

rockBtn.addEventListener("click", () => playRound("rock"));
paperBtn.addEventListener("click", () => playRound("paper"));
scissorBtn.addEventListener("click", () => playRound("scissor"));

updateScore();
