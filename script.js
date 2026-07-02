let humanScore=0;
let computerScore=0;
function getComputerChoice() {
    let randomNumber = Math.floor(Math.random() * 3);

    console.log(randomNumber);
    if (randomNumber === 0) {
    return "rock";
    }
    else if (randomNumber === 1) {
    return "paper";
    }
    else {
    return "scissor";
    }
}
//console.log(getComputerChoice());
function getHumanChoice() {
    let choice = prompt("Enter rock, paper or scissor:");
    return choice;
}
//console.log(getHumanChoice());
function playRound(humanChoice, computerChoice){
    humanChoice = humanChoice.toLowerCase();
    if (humanChoice === computerChoice) {
    console.log("It's a tie!");
    }
    else if (humanChoice === "rock" && computerChoice === "scissor") {
    console.log("You win! Rock beats Scissors");
    humanScore++;
    }
    else if (humanChoice === "scissor" && computerChoice === "paper") {
    console.log("You win!Scissors beats paper ");
    humanScore++;
    }
    else if (humanChoice === "paper" && computerChoice === "rock") {
    console.log("You win! Paper beats Rock");
    humanScore++;
    }
    else {
    console.log("You lose!");
    computerScore++;
    }
}
const humanSelection = getHumanChoice();
    const computerSelection = getComputerChoice();

    playRound(humanSelection, computerSelection);

    console.log("Human Score:", humanScore);
    console.log("Computer Score:", computerScore);