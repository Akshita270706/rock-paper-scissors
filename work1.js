const stone = document.getElementById("stone");
const paper = document.getElementById("paper");
const scissors = document.getElementById("scissors");

const turn = document.getElementById("turn");
const user = document.getElementById("user");
const computer = document.getElementById("computer");
const draw = document.getElementById("draw");
const result = document.getElementById("result");

let totalTurn = 0;
let userScore = 0;
let computerScore = 0;
let drawScore = 0;

const choice = ["stone","paper","scissors"];

stone.addEventListener("click",()=>play("stone"));
paper.addEventListener("click",()=>play("paper"));
scissors.addEventListener("click",()=>play("scissors"));

function play(userChoice){

totalTurn++;
turn.innerHTML = totalTurn;

const computerChoice =
choice[Math.floor(Math.random()*3)];

if(userChoice===computerChoice){

drawScore++;
draw.innerHTML=drawScore;

result.innerHTML=
"😐 Draw! Both selected "+userChoice;

}

else if(

(userChoice=="stone" && computerChoice=="scissors") ||

(userChoice=="paper" && computerChoice=="stone") ||

(userChoice=="scissors" && computerChoice=="paper")

){

userScore++;

user.innerHTML=userScore;

result.innerHTML=
"🎉 You Win! Computer selected "+computerChoice;

}

else{

computerScore++;

computer.innerHTML=computerScore;

result.innerHTML=
"😢 Computer Wins! Computer selected "+computerChoice;

}

}
