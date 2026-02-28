let humanScore = 0;
let computerScore = 0;
let draw = 0;

function getComputerChoice() {
   let rock = Math.random();
   let scissors = Math.random();
   let paper = Math.random();

   if (rock > scissors && rock > paper) {
    return "Rock"
   } else if (scissors > rock && scissors > paper) {
    return "Scissors"
   } else {
    return "Paper" 
   }
  
}

// console.log(getComputerChoice());

function getHumanChoice() {
    let rock = "Rock";
    let scissors = "Scissors";
    let paper = "Paper";

    let choice = prompt("Your choice: ").toLowerCase(); 

    if (choice === "rock") {
            return rock;
   } else if (choice === "scissors") {
        return scissors
   } else if (choice === "paper") {
        return paper;
   } else {
      return "not a valid option"
    }
  
} 

// console.log(getHumanChoice());

const humanSelection = getHumanChoice();
const computerSelection = getComputerChoice();

function playRound(humanSelection, computerSelection) {


     
   if (humanSelection === computerSelection) {
      draw++;
      console.log("Human chose "+ humanSelection + ", Computer chose " + computerSelection)
      return console.log("Its a Draw!");
   }
      else if (humanSelection === "Paper" && computerSelection === "Rock") {
        console.log("Human chose "+ humanSelection + ", Computer chose " + computerSelection)
        console.log("Human Wins!, Paper beats Rock!")
        humanScore++;
     } else if (humanSelection === "Paper" && computerSelection === "Scissors") {
         console.log("Human chose "+ humanSelection + ", Computer chose " + computerSelection)

        computerScore++;
        return console.log("Computer wins!, Scissors beats paper!")
        
     } else if (humanSelection === "Rock" && computerSelection === "Paper") {
         console.log("Human chose "+ humanSelection + ", Computer chose " + computerSelection)

        console.log("Computer Wins!, Paper beats Rock!")
        computerScore++;
     } else if (humanSelection === "Rock" && computerSelection === "Scissors") {
         console.log("Human chose "+ humanSelection + ", Computer chose " + computerSelection)

        humanScore++;
        return console.log("Human wins!, Rock beats Scissors!")
      
     } else if (humanSelection === "Scissors" && computerSelection === "Paper") {
         console.log("Human chose "+ humanSelection + ", Computer chose " + computerSelection)

        console.log("Human wins!, Scissors beat paper!")
        humanScore++;
     } else if(humanSelection === "Scissors" && computerSelection === "Rock") {
        console.log("Human chose "+ humanSelection + ", Computer chose " + computerSelection)

        computerScore++;
        return console.log("Computer wins!, Rock beats Scissors!")
        
     } else {
      return "Not a valid input"
     }

   }


function playGame(num) {
   num = 0;
  while(num <= 5) {
   num++;
   playRound(humanSelection, computerSelection);

  }
}



















