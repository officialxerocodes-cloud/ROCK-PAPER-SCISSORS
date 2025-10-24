let userScore = 0;
let compScore = 0;
const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");
const userScoreId = document.querySelector("#user-score");
const compScoreId = document.querySelector("#comp-score");

const genCompChoice = () => {
    let options = ["rock", "paper", "scissors"];
    let randomIdx = Math.floor(Math.random()*3);
    return options[randomIdx];
};

const drawGame = () => {
    msg.innerText = "Game was draw! Play again";
    msg.style.backgroundColor = "#081b31";
};

const showWinner = (userWin, userChoice,compChoice) => {
    if (userWin) {
        msg.innerText = `You win! Your ${userChoice} beats ${compChoice}`;
        msg.style.backgroundColor = "green";
        userScore++;
        userScoreId.innerText = userScore;
    }else {
        msg.innerText = `You lose! ${compChoice} beats your ${userChoice}`;
        msg.style.backgroundColor = "red";
        compScore++;
        compScoreId.innerText = compScore;
    }
};

const playGame = (userChoice) => {
    let userWin = true;
    const compChoice = genCompChoice();
    console.log("user choice = ", userChoice);
    console.log("comp choice = ",compChoice);
    //Modular way of coding
    
    if (userChoice === compChoice) {
        drawGame();
    } else if (userChoice === "rock") {
        //paper, scissors
        userWin = compChoice === "paper"? false: true;
        showWinner(userWin,userChoice,compChoice);
    } else if (userChoice === "paper") {
        //rock, scissors
        userWin = compChoice === "rock"? true: false;
        showWinner(userWin, userChoice, compChoice);
    } else {
        //rock, paper
        userWin = compChoice === "rock"? false: true;
        showWinner(userWin, userChoice, compChoice);
    }

    

};

choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        const userChoice = choice.getAttribute("id");
        console.log("choice was clicked!", userChoice);
        playGame(userChoice);
    })
});


