const randomNumber = Math.floor(Math.random() * 100) + 1;
const currentYear = new Date().getFullYear();
document.getElementById("footer").textContent = `©${currentYear}  Fabiano`;
let guessesRemaining = 8;

attValues();

function attValues() {
  return (document.getElementById("remaining").textContent = `Guesses Remaining: ${guessesRemaining}`);
}

function getUserNumber() {
  return parseInt(document.getElementById("user-guess").value, 10);
}

function getHints(message) {
  return (document.getElementById("hints").textContent = message);
}

function checkUserGuess() {
  const typedNumber = getUserNumber();
  if (isNaN(typedNumber) || typedNumber < 1 || typedNumber > 100) {
    getHints("Please enter a valid number!");
    return;
  }

  guessesRemaining--;

  if (typedNumber > randomNumber) {
    getHints("My number is lower!");
  } else if (typedNumber < randomNumber) {
    getHints("My number is higher!");
  } else {
    alert("You win! Congratulations 🎉");
    return;
  }

  attValues();

  if (guessesRemaining === 0) {
    alert(`You lost! The number was ${randomNumber}`);
  }
}

function guess() {
  if (guessesRemaining > 0) {
    checkUserGuess();
  }
}
