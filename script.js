function getComputerChoice() {
    let i = Math.floor(Math.random() * 3);
    let arr = ["rock", "paper", "scissors"];

    return arr[i];
}

function getHumanChoice() {
    let message = "Enter your input for the game.";
    let input = prompt(message);
    return input;
}

let humanScore = 0;
let computerScore = 0;

function playRound(humanChoice, computerChoice) {
    humanChoice = humanChoice.toLowerCase();

    if (humanChoice == "rock" && computerChoice == "rock") {
        console.log("Its a draw!");
    }
    else if (humanChoice == "rock" && computerChoice == "scissors") {
        console.log("You Win! Rock beats scissors!");
        humanScore++;
    }
    else if (humanChoice == "rock" && computerChoice == "paper") {
        console.log("You lost! Paper beats rock!");
        computerScore++;
    }
    else if (humanChoice == "paper" && computerChoice == "rock") {
        console.log("You Win! Paper beats rock");
        humanScore++;
    }
    else if (humanChoice == "paper" && computerChoice == "scissors") {
        console.log("You lost! Scissors beats paper!");
        computerScore++;
    }
    else if (humanChoice == "paper" && computerChoice == "paper") {
        console.log("Its a draw!");
    }
    else if (humanChoice == "scissors" && computerChoice == "rock") {
        console.log("You lost! Rock beats scissors");
        computerScore++;
    }
    else if (humanChoice == "scissors" && computerChoice == "scissors") {
        console.log("Its a draw!");
    }
    else if (humanChoice == "scissors" && computerChoice == "paper") {
        console.log("You Win! Scissors beats paper!");
        humanScore++;
    }
}

function playGame() {
    for (let i = 0; i < 5; i++) {
        const humanSelection = getHumanChoice();
        const computerSelection = getComputerChoice();
        playRound(humanSelection, computerSelection);
    }
    if (humanScore > computerScore) {
        console.log("You won the game!");
    } else if (humanScore < computerScore) {
        console.log("You lost the game!");
    }
    else {
        console.log("This game is a draw!");
    }
    console.log("You Score : " + humanScore);
    console.log("Computer Score : " + computerScore);
}

playGame();