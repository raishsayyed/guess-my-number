'use strict';
const secretNumber = Math.trunc(Math.random() * 20) + 1;
let score = 20;
let highScore = 0;

// Event listener for the "Check" button
document.querySelector('.check').addEventListener('click', function () {
  const inputValue = document.querySelector('.guess').value;
  console.log(inputValue, typeof inputValue);
  if (score <= 0) {
    document.querySelector('.message').textContent = '😢 You lost the game!';
  } else {
    if (!inputValue) {
      document.querySelector('.message').textContent = '😡 No number!';
      score--;
    } else if (inputValue == secretNumber) {
      document.querySelector('.message').textContent = '☺️ Correct Number!';
      document.querySelector('.number').textContent = secretNumber;
      document.querySelector('body').style.backgroundColor = '#60b347';
      document.querySelector('.number').style.width = '30rem';
      if (score > highScore) {
        highScore = score;
        document.querySelector('.highscore').textContent = highScore;
      }
    } else if (inputValue > secretNumber) {
      document.querySelector('.message').textContent = '😔 Too high!';
      score--;
    } else if (inputValue < secretNumber) {
      document.querySelector('.message').textContent = '😑 Too low!';
      score--;
    }
  }
  document.querySelector('.score').textContent = score;
});

// Reset the game when the "Again" button is clicked
document.querySelector('.again').addEventListener('click', function () {
  score = 20;
  document.querySelector('.score').textContent = score;
  document.querySelector('.message').textContent = 'Start guessing...';
  document.querySelector('.number').textContent = '?';
  document.querySelector('.guess').value = '';
  document.querySelector('body').style.backgroundColor = '#222';
  document.querySelector('.number').style.width = '15rem';
});
