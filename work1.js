document.addEventListener("DOMContentLoaded", function() {
const stone = document.getElementById("stone");
const paper = document.getElementById("paper");
const scissors = document.getElementById("scissors");
const user = document.getElementById("user");
const com = document.getElementById("comp");

const choice = ["stone", "paper", "scissors"];
stone.addEventListener("click", () => fun("stone"));
paper.addEventListener("click", () => fun("paper"));
scissors.addEventListener("click", () => fun("scissors"));

function fun(ch) {
    const computer = choice[Math.floor(Math.random() * choice.length)];

    if (computer === ch) {
        alert(`It's a tie! with you select ${ch} and computer select ${computer}`);
    } else if (
        (ch === "stone" && computer === "scissors") ||
        (ch === "paper" && computer === "stone") ||
        (ch === "scissors" && computer === "paper")
    ) {
        user.innerHTML = `1 ! Win with ${ch}`;
        com.innerHTML = `::loses! ${computer} `;
    } else {
        user.innerHTML = `:: lose! ${ch} `;
        com.innerHTML = ` 1 ! wins! with ${computer} `;
    }
}
});