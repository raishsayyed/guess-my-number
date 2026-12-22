'use strict';
const secretNumber = Math.trunc(Math.random() * 20) + 1;
document.querySelector('.number').textContent = secretNumber;
document.querySelector('.check').addEventListener('click', function () {
  const inputValue = document.querySelector('.guess').value;
  console.log(inputValue, typeof inputValue);
  if (!inputValue) {
    document.querySelector('.message').textContent = '😡 No number!';
  } else if (inputValue == secretNumber) {
    document.querySelector('.message').textContent = '☺️ Correct Number!';
  } else if (inputValue > secretNumber) {
    document.querySelector('.message').textContent = '😔 Too high!';
  } else if (inputValue < secretNumber) {
    document.querySelector('.message').textContent = '😑 Too low!';
  }
});
