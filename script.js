'use strict';

const difficultySelect = document.getElementById('difficulty');

const difficultySettings = {
  easy: { maxScore: 20, range: 20 },
  medium: { maxScore: 15, range: 30 },
  hard: { maxScore: 10, range: 50 },
  expert: { maxScore: 5, range: 100 },
};

let score = difficultySettings[difficultySelect.value].maxScore;
let highScore = 0;
let message = 'Start guessing...';
let defaultBG = '#222';
let secretNumber =
  Math.trunc(Math.random() * difficultySettings[difficultySelect.value].range) +
  1;

const displayMessage = function (message) {
  document.querySelector('.message').textContent = message;
};

// Event listener for the "Check" button
document.querySelector('.check').addEventListener('click', function () {
  const inputValue = document.querySelector('.guess').value;
  if (inputValue == secretNumber) {
    message = '☺️ Correct Number!';
    document.querySelector('.number').textContent = secretNumber;
    document.querySelector('body').style.backgroundColor = '#60b347';
    document.querySelector('.number').style.width = '30rem';
    if (score > highScore) {
      highScore = score;
    }
  } else {
    if (score > 1) {
      message = inputValue > secretNumber ? '😔 Too high!' : '😑 Too low!';
      score--;
    } else {
      message = '😢 You lost the game!';
      document.querySelector('body').style.backgroundColor = '#f06161';
    }
  }
  document.querySelector('.highScore').textContent = highScore;
  displayMessage(message);
  document.querySelector('.score').textContent = score;
});

// Reset the game when the "Again" button is clicked
document.querySelector('.again').addEventListener('click', function () {
  score = difficultySettings[difficultySelect.value].maxScore;
  secretNumber =
    Math.trunc(
      Math.random() * difficultySettings[difficultySelect.value].range,
    ) + 1;
  document.querySelector('.score').textContent = score;
  displayMessage('Start guessing...');
  document.querySelector('.number').textContent = '?';
  document.querySelector('.guess').value = '';
  document.querySelector('body').style.backgroundColor = '#222';
  document.querySelector('.number').style.width = '15rem';
});

difficultySelect.addEventListener('change', function () {
  document.querySelector('.score').textContent =
    difficultySettings[difficultySelect.value].maxScore;
  document.querySelector('.between').textContent =
    `(Between 1 and ${difficultySettings[difficultySelect.value].range})`;
  secretNumber =
    Math.trunc(
      Math.random() * difficultySettings[difficultySelect.value].range,
    ) + 1;
  score = difficultySettings[difficultySelect.value].maxScore;
  displayMessage('Start guessing...');
  document.querySelector('.number').textContent = '?';
  document.querySelector('.guess').value = '';
  document.querySelector('body').style.backgroundColor = '#222';
  document.querySelector('.number').style.width = '15rem';
});
