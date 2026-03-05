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
    
    let choice = prompt("Your choice: ").toLowerCase(); 

    if (choice === "rock") {
            return "Rock";
   } else if (choice === "scissors") {
        return "Scissors"
   } else if (choice === "paper") {
        return "Paper";
   } else {
      return "not a valid option"
    }
  
} 

//  let humanSelection = getHumanChoice();
//  let computerSelection = getComputerChoice();


// console.log(getHumanChoice());


 
   function playRound(humanChoice, computerChoice) {
     
      
   if (humanChoice === computerChoice) {
      draw++;
      console.log(`Human chose ${humanChoice}, Computer chose ${computerChoice}`)
      return console.log("Its a Draw!");
   }
      else if (humanChoice === "Paper" && computerChoice === "Rock") {
        console.log(`Human chose ${humanChoice}, Computer chose ${computerChoice}`)
        console.log("Human Wins!, Paper beats Rock!")
        humanScore++;
     } else if (humanChoice === "Paper" && computerChoice === "Scissors") {
         console.log(`Human chose ${humanChoice}, Computer chose ${computerChoice}`)

        computerScore++;
        return console.log("Computer wins!, Scissors beats paper!")
        
     } else if (humanChoice === "Rock" && computerChoice === "Paper") {
         console.log(`Human chose ${humanChoice}, Computer chose ${computerChoice}`)

        console.log("Computer Wins!, Paper beats Rock!")
        computerScore++;
     } else if (humanChoice === "Rock" && computerChoice === "Scissors") {
         console.log(`Human chose ${humanChoice}, Computer chose ${computerChoice}`)

        humanScore++;
        return console.log("Human wins!, Rock beats Scissors!")
      
     } else if (humanChoice === "Scissors" && computerChoice === "Paper") {
         console.log(`Human chose ${humanChoice}, Computer chose ${computerChoice}`)

        console.log("Human wins!, Scissors beat paper!")
        humanScore++;
     } else if(humanChoice === "Scissors" && computerChoice === "Rock") {
        console.log(`Human chose ${humanChoice}, Computer chose ${computerChoice}`)

        computerScore++;
        return console.log("Computer wins!, Rock beats Scissors!")
        
     } else {
      return "Not a valid input"
     }



}



   function playGame() {

      for(let i = 1; i <= 5; i++) {
          let humanSelection = getHumanChoice();
          let computerSelection = getComputerChoice();
         playRound(humanSelection, computerSelection);
      }


   }

   playGame();

   



// playRound(humanSelection, computerSelection);
// console.log(humanScore);
// console.log(computerScore);


















