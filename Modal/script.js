'use strict';

const modal = document.querySelector('.modal');
const overlay = document.querySelector('.overlay');
const btnCloseModal = document.querySelector('.close-modal');
const btnsOpenModal = document.querySelectorAll('.show-modal');
// need All b/c get all 3 buttons instead of first

// console.log(btnsOpenModal);
// for (let i = 0; i < btnsOpenModal.length; i++)
//   console.log(btnsOpenModal[i].textContent);

const clodeModal = function () {
  modal.classList.add('hidden');
  overlay.classList.add('hidden');
};

const openModal = function () {
  // console.log('Button clicked');
  modal.classList.remove('hidden');
  overlay.classList.remove('hidden');
  // don't use the .hidden for the above

  // modal.style.display = 'block';
  // the above also works but use the first to aggregate properties
};

for (let i = 0; i < btnsOpenModal.length; i++)
  btnsOpenModal[i].addEventListener('click', openModal);

// btnCloseModal.addEventListener('click', function () {
//   modal.classList.add('hidden');
//   overlay.classList.add('hidden');
// });
// but have to repeat for overlay

btnCloseModal.addEventListener('click', clodeModal);
overlay.addEventListener('click', clodeModal);

// keyboard events = global events
document.addEventListener('keydown', function (e) {
  // keydown is any key press
  // console.log('key');
  // as event occurs, JS calls function w/ the event e obj as an argument
  // console.log(e.key);

  if (e.key === 'Escape' && !modal.classList.contains('.hidden')) {
    clodeModal();
  }
});
