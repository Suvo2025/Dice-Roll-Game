let score1 = 0;
let score2 = 0;
let rounds = 0;
const maxRounds = 5;

document.getElementById("rollBtn").addEventListener("click", rollDice);
document.getElementById("resetBtn").addEventListener("click", resetGame);

function rollDice() {
  if (rounds >= maxRounds) {
    document.getElementById("winner").innerText = "Game over! 🔄 Reset to play again.";
    return;
  }

  const diceFaces = ["⚀","⚁","⚂","⚃","⚄","⚅"];

  let dice1 = document.getElementById("dice1");
  let dice2 = document.getElementById("dice2");
  dice1.classList.add("roll");
  dice2.classList.add("roll");

  setTimeout(() => {
    let roll1 = Math.floor(Math.random() * 6) + 1;
    let roll2 = Math.floor(Math.random() * 6) + 1;

    dice1.innerText = diceFaces[roll1 - 1];
    document.getElementById("number1").innerText = "Rolled: " + roll1;

    dice2.innerText = diceFaces[roll2 - 1];
    document.getElementById("number2").innerText = "Rolled: " + roll2;

    let winnerText = "";
    if (roll1 > roll2) {
      score1++;
      winnerText = "🏆 Player 1 Wins this round!";
    } else if (roll2 > roll1) {
      score2++;
      winnerText = "🏆 Player 2 Wins this round!";
    } else {
      winnerText = "🤝 It's a Draw!";
    }

    rounds++;
    document.getElementById("score1").innerText = score1;
    document.getElementById("score2").innerText = score2;
    document.getElementById("winner").innerText = winnerText;

    if (rounds === maxRounds) {
      setTimeout(() => {
        if (score1 > score2) {
          document.getElementById("winner").innerText = "🎉 Player 1 is the Champion!";
        } else if (score2 > score1) {
          document.getElementById("winner").innerText = "🎉 Player 2 is the Champion!";
        } else {
          document.getElementById("winner").innerText = "🤝 The Tournament Ends in a Draw!";
        }
      }, 1000);
    }

    dice1.classList.remove("roll");
    dice2.classList.remove("roll");
  }, 600);
}

function resetGame() {
  score1 = 0;
  score2 = 0;
  rounds = 0;

  document.getElementById("score1").innerText = score1;
  document.getElementById("score2").innerText = score2;

  document.getElementById("dice1").innerText = "🎲";
  document.getElementById("dice2").innerText = "🎲";
  document.getElementById("number1").innerText = "Waiting...";
  document.getElementById("number2").innerText = "Waiting...";

  document.getElementById("winner").innerText = "Click Roll to start!";
}
