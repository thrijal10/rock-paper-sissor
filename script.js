
// Store the scores
let playerScore = 0;
let computerScore = 0;

// Function to play the game
function playGame(playerChoice) {

    // Computer randomly selects a choice
    let choices = ["rock", "paper", "scissors"];

    let computerChoice = choices[
        Math.floor(Math.random() * 3)
    ];

    // Display both choices
    document.getElementById("playerChoice").innerText =
        "Your choice: " + playerChoice;

    document.getElementById("computerChoice").innerText =
        "Computer choice: " + computerChoice;

    // Find the winner
    let result = "";

    if (playerChoice === computerChoice) {

        result = "It's a Draw!";

    }

    else if (
        (playerChoice === "rock" && computerChoice === "scissors") ||
        (playerChoice === "paper" && computerChoice === "rock") ||
        (playerChoice === "scissors" && computerChoice === "paper")
    ) {

        result = "You Win!";
        playerScore++;

    }

    else {

        result = "Computer Wins!";
        computerScore++;

    }

    // Display the result
    document.getElementById("resultMessage").innerText = result;

    // Update the scoreboard
    document.getElementById("playerScore").innerText = playerScore;

    document.getElementById("computerScore").innerText = computerScore;

}

// Function to reset the game
function resetGame() {

    playerScore = 0;
    computerScore = 0;

    document.getElementById("playerScore").innerText = 0;
    document.getElementById("computerScore").innerText = 0;

    document.getElementById("playerChoice").innerText = "Your choice: -";

    document.getElementById("computerChoice").innerText = "Computer choice: -";

    document.getElementById("resultMessage").innerText = "Let's Play!";

}
