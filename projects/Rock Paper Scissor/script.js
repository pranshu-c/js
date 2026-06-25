let userscore = 0;
let compscore = 0;
let usp = document.querySelector('#user-score');
let csp = document.querySelector('#comp-score');

let choices = document.querySelectorAll('.choice');
let msg = document.querySelector('#msg');

const gencompchoice = () => {
  const option = ['rock', 'paper', 'scissor'];
  const randidx = Math.floor(Math.random() * 3);
  return option[randidx];
};

const showWinner = (userwin) => {
  if (userwin) {
    userscore++;
    usp.innerText = userscore;
    console.log('you win');
    msg.innerText = 'you win';
    msg.style.backgroundColor = 'green';
  } else {
    compscore++;
    csp.innerText = compscore;
    console.log('you lose');
    msg.innerText = 'you loose';
    msg.style.backgroundColor = 'red';
  }
};
const playgame = (userChoice) => {
  console.log('userChoice = ', userChoice);
  const compChoice = gencompchoice();
  console.log('compChoice=', compChoice);

  if (userChoice === compChoice) {
    console.log('game was draw');
    msg.innerText = 'game was a draw';
  } else {
    let userwin = true;
    if (userChoice === 'rock') {
      userwin = compChoice === 'scissors' ? false : true;
    } else if (userChoice === 'paper') {
      userwin = compChoice === 'scissors' ? false : true;
    } else {
      userwin = compChoice === 'rock' ? false : true;
    }
    showWinner(userwin);
  }
};

choices.forEach((choice) => {
  choice.addEventListener('click', () => {
    const userChoice = choice.getAttribute('id');
    console.log('choice was selected', userChoice);
    playgame(userChoice);
  });
});
