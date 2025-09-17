'use strict';

///////////////////////////////////////
// Modal window

const modal = document.querySelector('.modal');
const overlay = document.querySelector('.overlay');
const btnCloseModal = document.querySelector('.btn--close-modal');
const btnsOpenModal = document.querySelectorAll('.btn--show-modal');

const openModal = function (e) {
  e.preventDefault();
  modal.classList.remove('hidden');
  overlay.classList.remove('hidden');
};

const closeModal = function () {
  modal.classList.add('hidden');
  overlay.classList.add('hidden');
};

btnsOpenModal.forEach(btn => btn.addEventListener('click', openModal));

// for (let i = 0; i < btnsOpenModal.length; i++)
//   btnsOpenModal[i].addEventListener('click', openModal);

btnCloseModal.addEventListener('click', closeModal);
overlay.addEventListener('click', closeModal);

document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
    closeModal();
  }
});

const btnScrollTo = document.querySelector('.btn--scroll-to');
const section1 = document.querySelector('#section--1');

btnScrollTo.addEventListener('click', function (e) {
  const s1coords = section1.getBoundingClientRect();
  // console.log(s1coords);

  console.log(e.target.getBoundingClientRect); // rect for the button, relative to visible view port
  console.log('Current scroll(X/Y)', window.pageXOffset, window.pageYOffset); // current view to top of page for ex
  console.log(
    'height/width viewport',
    document.documentElement.clientHeight,
    document.documentElement.clientWidth // excludes scroll bars
  );

  // scrolling
  // window.scrollTo(s1coords.left, s1coords.top); // top is relative to view port not top of pg
  // window.scrollTo(
  //   s1coords.left + window.pageXOffset,
  //   s1coords.top + window.pageYOffset
  // );

  // window.scrollTo({
  //   left: s1coords.left + window.pageXOffset,
  //   top: s1coords.top + window.pageYOffset,
  //   behavior: 'smooth',
  // });

  section1.scrollIntoView({ behavior: 'smooth' }); // only in modern browsers
});

const h1 = document.querySelector('h1');

// h1.addEventListener('mouseenter', function (e) {
//   // hovering over the heading
//   alert('addEventListener: Great! You are reading the heading :D');
// });

// h1.onmouseenter = function (e) {
//   // hovering over the heading
//   alert('addEventListener: Great! You are reading the heading :D');
// };
// less modern ^, addEventListener better b/c allows us to add multiple event listeners to same event, for onmouseenter it will override

const alertH1 = function (e) {
  alert('addEventListener: Great! You are reading the heading :D');

  // h1.removeEventListener('mouseenter', alertH1); // listen only once
};
h1.addEventListener('mouseenter', alertH1);
setTimeout(() => h1.removeEventListener('mouseenter', alertH1), 3000);

// rgb(255, 255, 255)
const randomInt = (min, max) =>
  Math.floor(Math.random() * (max - min + 1) + min);
const randomColor = () =>
  `rgb(${randomInt(0, 255)}, ${randomInt(0, 255)}, ${randomInt(0, 255)})`;
// console.log(randomColor(0, 255));

// page navigation

// use event delegation, put event listener on parent so can catch event and handle it there
// 1. Add event listener to common parent elmt
// 2. Determine what elmt originated the event

document.querySelector('.nav__links').addEventListener('click', function (e) {
  e.preventDefault();
  console.log(e.target);

  // matching strategy so only select link elmts not the nav itself
  if (e.target.classList.contains('nav__link')) {
    // console.log('LINK');
    const id = e.target.getAttribute('href');
    console.log(id);
    document.querySelector(id).scrollIntoView({ behavior: 'smooth' });
  }
});

// this works but inefficient
// document.querySelectorAll('.nav__link').forEach(function (el) {
//   el.addEventListener('click', function (e) {
//     e.preventDefault(); // automatically anchor, suppress and replace w/ smooth scrolling

//     const id = this.getAttribute('href'); // not this.href
//     // console.log(id);
//     document.querySelector(id).scrollIntoView({ behavior: 'smooth' });
//   });
// });

// tabbed component, basically set the correct one active and hide the others
const tabs = document.querySelectorAll('.operations__tab');
const tabsContainer = document.querySelector('.operations__tab-container');
const tabsContent = document.querySelectorAll('.operations__content');

// tabs.forEach(t => t.addEventListener('click', () => console.log('TAB'))); // bad b/c inefficient
// using event delegation:
tabsContainer.addEventListener('click', function (e) {
  // want to get the button no matter if click button or the number which is a span
  // const clicked = e.target.parentElement;
  const clicked = e.target.closest('.operations__tab'); // another prob of null if click elsewhere in container
  console.log(clicked);

  // guard clause, return early if nothing clicked b/c null is falsy
  if (!clicked) return;

  tabs.forEach(t => t.classList.remove('operations__tab--active')); // clearing class then add
  clicked.classList.add('operations__tab--active');

  // if(clicked) {
  //   clicked.classList.add('operations__tab--active');
  // }
  // ^ works the same way but previous method more modern

  tabsContent.forEach(c => c.classList.remove('operations__content--active'));

  // activate content area
  console.log(clicked.dataset.tab);
  document
    .querySelector(`.operations__content--${clicked.dataset.tab}`)
    .classList.add('operations__content--active');
});

// menu fade animation, event delegation
// refactoring:
const handleHover = function (e, opacity) {
  // console.log(this, e.currentTarget);
  // opacity not needed b/c this === opacity, and handler function can really only take one argument aka e

  if (e.target.classList.contains('nav__link')) {
    // don't need closest b/c no child elmt
    const link = e.target;
    // need to move up twice since nav__link contains the link, so use closest method
    const stiblings = link.closest('.nav').querySelectorAll('.nav__link');
    const logo = link.closest('.nav').querySelector('img');

    stiblings.forEach(el => {
      // if (el !== link) el.style.opacity = opacity;
      if (el !== link) el.style.opacity = this;
    });

    // logo.style.opacity = opacity;
    logo.style.opacity = this;
  }
};

const nav = document.querySelector('nav'); // add to top actually
// nav.addEventListener('mouseover', handleHover(e, 0.5));
// the above doesn't work b/c addEventListener expects a function not a called func
// mouseenter doesn't bubble

// nav.addEventListener('mouseover', function (e) {
//   handleHover(e, 0.5);
// });
// nav.addEventListener('mouseout', function (e) {
//   handleHover(e, 1);
// });

// nav.addEventListener('mouseout', function (e) {
//   if (e.target.classList.contains('nav__link')) {
//     // don't need closest b/c no child elmt
//     const link = e.target;
//     // need to move up twice since nav__link contains the link, so use closest method
//     const stiblings = link.closest('.nav').querySelectorAll('.nav__link');
//     const logo = link.closest('.nav').querySelector('img');

//     stiblings.forEach(el => {
//       if (el !== link) el.style.opacity = 1;
//     });

//     logo.style.opacity = 1;
//   }
// });

// do even better w/ bind method b/c it's an actual function
// passing an "argument" into handler
nav.addEventListener('mouseover', handleHover.bind(0.5));
nav.addEventListener('mouseout', handleHover.bind(1));

/*
// sticky nav
const initialCoords = section1.getBoundingClientRect(); // basically coords of first sec to top, use to add sticky nav right when get to sec 1
console.log(initialCoords);

window.addEventListener('scroll', function (e) {
  // console.log(e);
  // not efficient but just use it for now
  console.log(window.scrollY); // view port to top of pg

  if (this.window.scrollY > initialCoords.top) nav.classList.add('sticky');
  else nav.classList.remove('sticky');
});
*/

// sticky nav better way, intersection observer API, observe changes to the way certain target elmt intersects another elmt / intersects viewport
const header = document.querySelector('.header');
const navHeight = nav.getBoundingClientRect().height;
// console.log(navHeight);

const stickyNav = function (entries) {
  const [entry] = entries; // same as entries[0]
  // console.log(entry);

  if (!entry.isIntersecting) nav.classList.add('sticky');
  else nav.classList.remove('sticky'); // when scrolling up and get to sec 1
};

const headerObserver = new IntersectionObserver(stickyNav, {
  root: null,
  threshold: 0,
  // rootMargin: '-90px',
  rootMargin: `-${navHeight}px`,
  // box of 90 pixels applied outside target elmt aka header
  // so now 90 px before the start of sec 1 the nav becomes sticky
});
headerObserver.observe(header);

// reveal sections
const allSections = document.querySelectorAll('.section');

const revealSection = function (entries, observer) {
  const [entry] = entries;
  // console.log(entry);

  if (!entry.isIntersecting) return;
  entry.target.classList.remove('section--hidden');
  observer.unobserve(entry.target); // no more events when scrolling back up
};

const sectionObserver = new IntersectionObserver(revealSection, {
  root: null,
  threshold: 0.15, // reveal when only 15% visible
});

allSections.forEach(function (section) {
  sectionObserver.observe(section);
  section.classList.add('section--hidden');
});

// lazy loading imgs, right now really pixellated and blurred
// impacts the most how site works
const imgTargets = document.querySelectorAll('img[data-src]');
// console.log(imgTargets); // so exclude stuff like the logo

const loadImg = function (entries, observer) {
  const [entry] = entries;
  // console.log(entry);

  if (!entry.isIntersecting) return;

  // replace src with data-src
  entry.target.src = entry.target.dataset.src;
  // entry.target.classList.remove('lazy-img');
  // remove the filter only when finished loading

  entry.target.addEventListener('load', function () {
    entry.target.classList.remove('lazy-img');
  });

  observer.unobserve(entry.target);
};

const imgObserver = new IntersectionObserver(loadImg, {
  root: null,
  threshold: 0,
  rootMargin: '200px',
});

imgTargets.forEach(img => imgObserver.observe(img));

// slider component
// right now all on top of each other, want them to be side by side and then adjust percentage of transform
const slider = function () {
  // put this all in a function so we don't pollute the global variables
  const slides = document.querySelectorAll('.slide');
  const btnLeft = document.querySelector('.slider__btn--left');
  const btnRight = document.querySelector('.slider__btn--right');
  const dotContainer = document.querySelector('.dots');

  let curSlide = 0;
  const maxSlide = slides.length; // so at the end it loops

  // for testing:
  // const slider = document.querySelector('.slider');
  // slider.style.transform = 'scale(0.5)';
  // slider.style.overflow = 'visible';

  // slides.forEach((s, i) => (s.style.transform = `translateX(${100 * i}%)`));

  // functions
  const createDots = function () {
    slides.forEach(function (_, i) {
      dotContainer.insertAdjacentHTML(
        'beforeend',
        `<button class="dots__dot" data-slide="${i}"></button>`
      );
    });
  };

  const activateDot = function (slide) {
    // remove active class then add the proper one
    document
      .querySelectorAll('.dots__dot')
      .forEach(dot => dot.classList.remove('dots__dot--active'));

    document
      .querySelector(`.dots__dot[data-slide="${slide}"]`)
      .classList.add('dots__dot--active');
  };

  const goToSlide = function (slide) {
    slides.forEach(
      (s, i) => (s.style.transform = `translateX(${100 * (i - slide)}%)`)
    );
  };

  // next slide, change transform percentage
  const nextSlide = function () {
    if (curSlide === maxSlide - 1) {
      curSlide = 0;
    } else {
      curSlide++;
    }

    // curSlide = 1; -100%, 0%, 100%, active slide = 0%
    goToSlide(curSlide);
    activateDot(curSlide);
  };

  const prevSlide = function () {
    if (curSlide === 0) {
      curSlide = maxSlide - 1;
    } else {
      curSlide--;
    }
    goToSlide(curSlide);
    activateDot(curSlide);
  };

  const init = function () {
    goToSlide(0); // 100 * (i - 0)
    createDots();
    activateDot(0);
  };

  init();

  // event handlers
  btnRight.addEventListener('click', nextSlide);
  btnLeft.addEventListener('click', prevSlide);

  document.addEventListener('keydown', function (e) {
    // console.log(e);
    if (e.key === 'ArrowLeft') prevSlide();
    e.key === 'ArrowRight' && nextSlide();
  });

  // need to implement the dots
  dotContainer.addEventListener('click', function (e) {
    if (e.target.classList.contains('dots__dot')) {
      // console.log('DOT');
      // const slide = e.target.dataset.slide;
      const { slide } = e.target.dataset;
      goToSlide(slide);
      activateDot(slide);
    }
  });
};
slider(); // can even pass in options

// LECTURES

// Lifecycle DOM events
// DOM content loaded, fire when HTML parsed (DOM tree)
document.addEventListener('DOMContentLoaded', function (e) {
  // doesn't wait for imgs / ext resources
  console.log('HTML parsed', e);
  // execute code only after DOM is available, technically want all code after DOM but don't need to wrap all code in this b/c script tag of importing JS into HTML is already at the bottom (HTML already parsed)
});

// if from jQuery, not needed here
// document.ready;

// load event, fired by window when html / css all loaded
window.addEventListener('load', function (e) {
  console.log('Page fully loaded', e);
});

// before unload
// window.addEventListener('beforeunload', function (e) {
//   // created immediately before user leave pg
//   e.preventDefault();
//   console.log(e);
//   e.returnValue = ''; // can't change this message
// });

/*
// testing intersection observer API
const obsCallback = function (entries, observer) {
  // target intersect root elmt at threshold defined
  // entries = arr of threshold entries
  entries.forEach(entry => {
    console.log(entry);
  });
};

const obsOptions = {
  root: null, // elmt target intersecting, null = viewport
  // threshold: 0.1,
  // percentage of intersection at which callback called
  // essentially percentage want visible in root
  threshold: [0, 0.2], // 0: trigger each time target moves out of /enter view, 1 if entirely in viewport
};

const observer = new IntersectionObserver(obsCallback, obsOptions);
observer.observe(section1);
*/

/*
// const h1 = document.querySelector('h1');
// going downwards: child
console.log(h1.querySelectorAll('.highlight')); // only children of h1 elmt, this also goes as deep as necessary
console.log(h1.childNodes);
console.log(h1.children); // only direct children
h1.firstElementChild.style.color = 'white';
h1.lastElementChild.style.color = 'orangered';

// going upwards: parents
console.log(h1.parentNode); // direct parent
console.log(h1.parentElement);

h1.closest('.header').style.background = 'var(--gradient-secondary)';
// closest parent elmt w/ .header class, no matter how far up the tree, kinda opposite querySelector
h1.closest('h1').style.background = 'var(--gradient-primary)';

// going sideways: siblings
console.log(h1.previousElementSibling); // more used than the previous sib
console.log(h1.nextElementSibling);

console.log(h1.previousSibling);
console.log(h1.nextSibling);

// if need all siblings, trick of moving to parent and read children from there
[...h1.parentElement.children].forEach(function (el) {
  if (el !== h1) el.style.transform = 'scale(0.5)'; // all sibs other than h1 now 50% smaller
});
*/

/*
document.querySelector('.nav__link').addEventListener('click', function (e) {
  // only listening for events in bubbling phase not in capture phase
  this.style.backgroundColor = randomColor();
  console.log('LINK', e.target, e.currentTarget); // where the click happened vs where the actual event listener is called
  console.log(e.currentTarget === this);

  // stop propagation if need it
  // e.stopPropagation();
});

document.querySelector('.nav__links').addEventListener('click', function (e) {
  this.style.backgroundColor = randomColor();
  // parent of prev link, since propagate, event listener from prev link also got to here
  console.log('CONTAINER', e.target, e.currentTarget);
});

document.querySelector('.nav').addEventListener(
  'click',
  function (e) {
    this.style.backgroundColor = randomColor();
    // parent of nav links as well so if press first link, all three "containers" are colored
    console.log('NAV', e.target, e.currentTarget);
  },
  false
); // capture parameter true, listen to capture events, so first console.log is nav since travel down instead of travel back up
*/

/*
console.log(document.documentElement);
console.log(document.head);
console.log(document.body);

const header = document.querySelector('.header');
const allSections = document.querySelectorAll('.section');
console.log(allSections);

document.getElementById('section--1');
const allButtons = document.getElementsByTagName('button');
console.log(allButtons); // HTML collection, live collection, update auto, unlike nodelists

console.log(document.getElementsByClassName('btn'));

// create + insert elmts
// .insertAdjacentHTML

const message = document.createElement('div'); // DOM elmt not yet in DOM
message.classList.add('cookie-message');
// message.textContent =
//   'We use cookies for improved functionality and analytics.';
message.innerHTML =
  'We use cookies for improved functionality and analytics. <button class="btn btn--close-cookie">Got it!</button>';

header.prepend(message);
// header.append(message);
// DOM elmt is unique, so also use this to "move" elmts

// header.append(message.cloneNode(true)); // if actually want two

// header.before(message);
// header.after(message);

// delete elmts
document
  .querySelector('.btn--close-cookie')
  .addEventListener('click', function () {
    message.remove();
    // message.parentElement.removeChild(message);
    // beforehand, DOM traversing
  });

// styles
message.style.backgroundColor = '#37383d';
message.style.width = '120%';
// inline styles

console.log(message.style.height); // hidden inside class
console.log(message.style.width); // inline - can read it b/c manually set ourselves

console.log(getComputedStyle(message).height);

// message.style.height = getComputedStyle(message).height + 40 + 'px';
// trying to add num to str so doesn't work
message.style.height =
  Number.parseFloat(getComputedStyle(message).height, 10) + 30 + 'px';

// CSS custom properties / var
document.documentElement.style.setProperty('--color-primary', 'orangered');

// attributes
const logo = document.querySelector('.nav__logo');
console.log(logo.className);

console.log(logo.alt);
logo.alt = 'Beautiful minimalist logo';
console.log(logo.alt);

console.log(logo.designer); // undef b/c not a standard property
console.log(logo.getAttribute('designer'));

logo.setAttribute('company', 'Bankist');

console.log(logo.src); // gives absolute url, while in html it's the relative url, relative to folder
console.log(logo.getAttribute('src')); // relative url

const link = document.querySelector('.nav__link--btn');
console.log(link.href);
console.log(link.getAttribute('href'));

// data attributes
console.log(logo.dataset.versionNumber);
// transform html to camel case

// classes
logo.classList.add('c', 'j');
// remove, toggle, contains not includes like in arr

// DON'T USE, override all existing classes, only one class on any elmt
// logo.className = 'jonas';
*/
