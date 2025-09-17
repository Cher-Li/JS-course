'use strict';

// example 1
let f;

const g = function () {
  const a = 23;

  f = function () {
    console.log(a * 2);
  };
};

const h = function () {
  const b = 777;
  f = function () {
    console.log(b * 2);
  };
};

g();
f();
// close over any variables at birth, even when var itself, f, not even defined inside of that VE, can access a even after g finished execution

// reassign f function
h();
f(); // still works, close over VE of h, access b variable
console.dir(f); // no longer value of a, old closure disappears

// example 2
const boardPassengers = function (n, wait) {
  const perGroup = n / 3; // boarding in 3 groups

  setTimeout(function () {
    console.log(`We are not boarding all ${n} passengers`);
    console.log(`There are 3 groups, each with ${perGroup} passengers`);
  }, wait * 1000);
  // second argument is 1000 ms, so after 1 sec
  // wait is in seconds, multiply to get ms

  console.log(`Will start boarding in ${wait} seconds`); // doesn't wait for the 3 seconds above, so prints first
};

const perGroup = 1000; // close over the perGroup = n / 3, so closure takes priority over scope chain
boardPassengers(180, 3);

// setTimeout(function () {
//   console.log('Timer');
// }, 1000);

/*
const secureBooking = function () {
  // closures happen automatically
  let passengerCount = 0;

  return function () {
    passengerCount++;
    console.log(`${passengerCount} passengers`);
  };
};

const booker = secureBooking();

booker();
booker();
booker(); // increment passengerCount to 3
// inner booker function still able to access passengerCount even tho environment of secureBooking no longer active
// closure makes a function remember all the vars that existed at func's birthplace
console.dir(booker);
// scope = VE of booker func, closure (secureBooking), internal property and can't access from code
*/

/*
// need function that's only executed once, like for async / wait

const runOnce = function () {
  console.log('this will never run again');
};
runOnce();
// but can run it again later on
// want to execute w/o even having to save it elsewhere

(function () {
  console.log('this will never run again');
  const isPrivate = 23;
})();
// immediately invoked function expression

(() => console.log('this will also never run again'))();

// console.log(isPrivate);
// all data inside scope is encapsulated / private

{
  const isPrivate = 23; // also not accessible globally
  var notPrivate = 23;
}
console.log(notPrivate);
*/

/*
const lufthansa = {
  airline: 'Lufthansa',
  iataCode: 'LH',
  bookings: [],
  // don't need book:function() {}
  book(flightNum, name) {
    console.log(
      `${name} booked a seat on ${this.airline} flight ${this.iataCode}${flightNum}`
    );

    this.bookings.push({ flight: `${this.iataCode}${flightNum}`, name });
  },
};

lufthansa.book(239, 'Jonas');
lufthansa.book(635, 'John');
console.log(lufthansa);

const eurowings = {
  airline: 'Eurowings', // all properties the same as original
  iataCode: 'EW',
  bookings: [],
};

const book = lufthansa.book; // can do b/c first class functions, just assign function value
// book(23, 'Sarah');
// ^ just regular function call, so "this" is undefined
// need to tell JS what "this" is referring to

book.call(eurowings, 23, 'Sarah');
// call method calls book func w/ "this" set to eurowings
console.log(eurowings);

book.call(lufthansa, 239, 'Mary');
console.log(lufthansa);

// apply method kinda the same except no list but arr of arguments
const flightData = [583, 'George'];
book.apply(lufthansa, flightData);
console.log(lufthansa);
// apply isn't as used b/c could do the following
book.call(lufthansa, ...flightData);

// *BIND METHOD*, doesn't immediately call func but returns func where the "this" is bound

const bookEW = book.bind(eurowings);
bookEW(23, 'Steven'); // and so on

// bind doesn't just bind the this keyword if you give it more keywords

const bookEW23 = book.bind(eurowings, 23);
bookEW23('Martha'); // first argument already set in stone, partial application

// W/ event listeners
lufthansa.planes = 300;
lufthansa.buyPlane = function () {
  console.log(this);

  this.planes++;
  console.log(this.planes);
};
document
  .querySelector('.buy')
  .addEventListener('click', lufthansa.buyPlane.bind(lufthansa)); // this keyword points to the button itself so need bind

// Partial application

const addTax = (rate, value) => value + value * rate;
console.log(addTax(0.1, 200));

const addVAT = addTax.bind(null, 0.23); // this being null to get to the rate
console.log(addVAT(100));
// challenge: func returning another func that works the same as addVAT

const addTax1 = function (rate) {
  return function (value) {
    return value + value * rate;
  };
};
const addVAT1 = addTax1(0.23);
console.log(addVAT(100));
*/

/*
const greet = function (greeting) {
  return function (name) {
    console.log(`${greeting} ${name}`);
  };
};

const greeterHey = greet('Hey'); // becomes a function
greeterHey('Jonas');

greet('Hello')('Jonas');

// functional programming

const greet2 = greeting => {
  return name => console.log(`${greeting} ${name}`);
};

// const greetArr = greeting => name => console.log(`${greeting} ${name}`);

greet2('Hello')('J');
*/

/*
const oneWord = function (str) {
  return str.replace(/ /g, '').toLowerCase();
};

const upperFirstWord = function (str) {
  const [first, ...others] = str.split(' ');
  return [first.toUpperCase(), ...others].join(' ');
};

const transformer = function (str, fn) {
  // higher order func
  console.log(`Original str: ${str}`);
  console.log(`Transformed string: ${fn(str)}`);

  console.log(`Transformed by: ${fn.name}`);
};

transformer('JavaScript is the best', upperFirstWord);
transformer('JavaScript is the best', oneWord);

const high5 = function () {
  console.log('Waving');
};

document.body.addEventListener('click', high5);

['J', 'M', 'A'].forEach(high5); // for each of the 3, call high5, callback function
// callback func allow abstraction: hide detail of some code implementation, delegate other details in other functions
// higher order b/c higher level of abstraction, leaving low level details to "low" functions
*/

/*
// how passing arguments work
const flight = 'LH234';
const jonas = {
  name: 'J S',
  passport: 12389,
};

const checkIn = function (flightNum, passenger) {
  flightNum = 'LH999'; // usually don't do this
  passenger.name = 'Mr.' + passenger.name;

  if (passenger.passport === 12389) {
    alert('Checked in');
  } else {
    alert('Wrong passport!');
  }
};

checkIn(flight, jonas);
console.log(flight); // primitive, flightNum is copy so doesn't change when inside func -> const flightNum = flight;
console.log(jonas); // reference, so changed within the checkIn -> const passenger = jonas;

const newPassport = function (person) {
  person.passport = Math.trunc(Math.random() * 1000000000);
};

newPassport(jonas); // pass in obj, change value of passport so the below says wrong passport
checkIn(flight, jonas);

// pass a reference to the function but doesn't pass by reference
*/

/*
// default parameters
const bookings = [];

const createBooking = function (
  flightNum,
  numPassengers = 1,
  price = 199 * numPassengers
) {
  // numPassengers need to be before price
  //   numPassengers = numPassengers || 1; // undefined at first so default 1
  //   price = price || 199;
  //   // ES5 way above

  const booking = {
    flightNum,
    numPassengers,
    price,
  };

  console.log(booking);
  bookings.push(booking);
};

createBooking('LH123');
createBooking('LH123', 2, 800);
createBooking('LH123', 2);
createBooking('LH123', 5);
createBooking('LH123', undefined, 1000); // can't skip arguments directly
*/
