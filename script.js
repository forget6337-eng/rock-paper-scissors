// --- Вспомогательные функции (Helper Functions) ---

function getComputerChoice() {
    const randomNumber = Math.random();
    if (randomNumber < 0.33) {
        return "rock";
    } else if (randomNumber < 0.66) {
        return "paper";
    } else {
        return "scissors";
    }
}

function getHumanChoice() {
    let choice = prompt("Enter rock, paper, or scissors:");
   
    return choice ? choice.toLowerCase() : "";
}



function playGame() {
    let humanScore = 0;
    let computerScore = 0;

   
    function playRound(humanChoice, computerChoice) {
        if (humanChoice === computerChoice) {
            console.log(`Tie! Both chose ${humanChoice}`);
        } 
        else if (
            (humanChoice === "rock" && computerChoice === "scissors") ||
            (humanChoice === "paper" && computerChoice === "rock") ||
            (humanChoice === "scissors" && computerChoice === "paper")
        ) {
            humanScore++;
            console.log(`You win! ${humanChoice} beats ${computerChoice}`);
        } 
        else {
            computerScore++;
            console.log(`You lose! ${computerChoice} beats ${humanChoice}`);
        }
    }

    
    console.log("Starting the game! Best of 5 rounds.");

    for (let i = 1; i <= 5; i++) {
        console.log(`--- Round ${i} ---`);
        const humanSelection = getHumanChoice();
        const computerSelection = getComputerChoice();
        
        playRound(humanSelection, computerSelection);
        console.log(`Score: Human ${humanScore} - Computer ${computerScore}`);
    }

   
    console.log("====================");
    if (humanScore > computerScore) {
        console.log("FINAL RESULT: YOU WON THE GAME! ");
    } else if (humanScore < computerScore) {
        console.log("FINAL RESULT: COMPUTER WON THE GAME! ");
    } else {
        console.log("FINAL RESULT: IT'S A DRAW!");
    }
}


playGame();