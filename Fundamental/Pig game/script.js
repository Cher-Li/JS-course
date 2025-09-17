'use strict';

// Selecting elmts
const player0El = document.querySelector('.player--0');
const player1El = document.querySelector('.player--1');

const score0El = document.querySelector('#score--0');
const score1El = document.getElementById('score--1');
// the above is a bit faster, El = dom element not the values

// scores:
const cur0El = document.getElementById('current--0');
const cur1El = document.getElementById('current--1');

const diceEl = document.querySelector('.dice');
const btnNew = document.querySelector('.btn--new');
const btnRoll = document.querySelector('.btn--roll');
const btnHold = document.querySelector('.btn--hold');

let scores, curScore, activePlayer, playing;

const init = function () {
  score0El.textContent = 0;
  score1El.textContent = 0;

  diceEl.classList.add('hidden');

  scores = [0, 0]; // total scores overall
  curScore = 0;
  activePlayer = 0;
  playing = true;
  // scoped in init block if declare them here

  // document.getElementById(`score--0`).textContent = 0;
  // document.getElementById(`score--1`).textContent = 0;
  document.getElementById(`current--0`).textContent = 0;
  document.getElementById(`current--1`).textContent = 0;
  // oh oop do score0El, score1El, also cur0El and cur1El

  // reset player--active to player 0 and player-active not on player 1
  document.querySelector(`.player--0`).classList.remove('player--winner');
  player1El.classList.remove('player--winner');

  player1El.classList.remove('player--active');
  player0El.classList.add('player--active');
  // if already player 0 is active, adding it again doesn't do anything
};

init();

const switchPlayer = function () {
  curScore = 0; // reset counter
  document.getElementById(`current--${activePlayer}`).textContent = 0; // cur score for active player
  activePlayer = activePlayer === 0 ? 1 : 0;
  player0El.classList.toggle('player--active');
  player1El.classList.toggle('player--active');
  // toggle = add if not there, remove if otherwise
};

btnRoll.addEventListener('click', function () {
  if (playing) {
    // generate random dice roll
    const dice = Math.trunc(Math.random() * 6) + 1;
    //console.log(dice);

    // display dice
    diceEl.classList.remove('hidden');
    diceEl.src = `dice-${dice}.png`;

    // check for rolled 1
    if (dice !== 1) {
      // add dice to cur score
      curScore += dice;
      document.getElementById(`current--${activePlayer}`).textContent =
        curScore;
      // cur0El.textContent = curScore;
    } else {
      // switch player
      switchPlayer();
    }
  }
});

btnHold.addEventListener('click', function () {
  if (playing) {
    // add cur score to active player's score
    scores[activePlayer] += curScore;

    document.getElementById(`score--${activePlayer}`).textContent =
      scores[activePlayer];

    // check if score >= 100
    if (scores[activePlayer] >= 100) {
      // finish game
      playing = false;
      diceEl.classList.add('hidden');

      document
        .querySelector(`.player--${activePlayer}`)
        .classList.add('player--winner');
      document
        .querySelector(`.player--${activePlayer}`)
        .classList.remove('player--active');
    } else {
      switchPlayer();
    }
  }
});

btnNew.addEventListener('click', init);
// don't call the func w/ init()
