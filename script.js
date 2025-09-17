'use strict';

let lastName = 'Williams';
let oldLastName = lastName;
lastName = 'Davis';
console.log(lastName, oldLastName); // different

const jessica = {
  firstName: 'Jessica',
  lastName: 'Williams',
  age: 27,
};

const marriedJess = jessica;
marriedJess.lastName = 'Davis';
console.log('Before marriage:', jessica);
console.log('After marriage:', marriedJess);
// can alter properties even w/ const, but can't do jessica = {};

// what if do want to copy the object
const jessica2 = {
  firstName: 'Jessica',
  lastName: 'Williams',
  age: 27,
  family: ['Alice', 'Bob'],
};

const jessicaCopy = Object.assign({}, jessica2);
jessicaCopy.lastName = 'Davis';
console.log('Before marriage:', jessica2);
console.log('After marriage:', jessicaCopy);
// note, only a shallow copy, copy things in first level, contrast deep clone

jessicaCopy.family.push('Mary');
console.log('Before marriage:', jessica2); // also arr = 3

/*
let age = 30;
let oldAge = age;
age = 31;
console.log(age);
console.log(oldAge); // still 30

const me = {
  name: 'J',
  age: 30,
};

const friend = me;
friend.age = 27;
console.log('Friend: ', friend);
console.log('Me: ', me);
// shows that Me.age is also changed
*/

/*
var firstName = 'Matilda'; // now jonas.greet(); gives hey metilda b/c var changes properties

const jonas = {
  // obj literal not code block, still global scope
  firstName: 'Jonas',
  year: 1991,
  calcAge: function () {
    console.log(this); // this = jonas b/c jonas.calcAge()
    console.log(2037 - this.year);

    // soln 1:
    // const self = this; // self or that
    // const isMillenial = function () {
    //   console.log(this);
    //   console.log(self);
    //   console.log(self.year >= 1981 && self.year <= 1996);
    //   // console.log(this.year >= 1981 && this.year <= 1996);
    // };

    // soln 2, arrow func b/c no own this keyword, parent scope so inherit this of jonas
    const isMillenial = () => {
      console.log(this);
      console.log(this.year >= 1981 && this.year <= 1996);
    };

    isMillenial(); // regular function call even if inside method, so this = undefined
  },

  // use greet: function() {} instead
  greet: () => {
    console.log(this);
    console.log(`Hey ${this.firstName}`);
  },
  // so don't use arrow func as method
};
jonas.greet(); // Hey undefined b/c arrow func, this = window obj

jonas.calcAge();

//arguments keyword
const addExpr = function (a, b) {
  console.log(arguments);
  return a + b;
};
addExpr(2, 5);
// array of 2, 5
// this is lega:
addExpr(2, 5, 8, 12); // arguments of 4

var addArrow = (a, b) => {
  // console.log(arguments);
  // arguments only exist in regular func not in arrow func
  return a + b;
};
addArrow(2, 5, 8);
*/

/*
console.log(this); // window obj

const calcAge = function (birthYear) {
  console.log(2037 - birthYear);
  console.log(this);
};

calcAge(1991); // undefined b/c strict mode

const calcAgeArrow = birthYear => {
  console.log(2037 - birthYear);
  console.log(this);
};

calcAgeArrow(1980); // window obj b/c lexical key word

const jonas = {
  year: 1991,
  calcAge: function () {
    console.log(this); // this = jonas b/c jonas.calcAge()
    console.log(2037 - this.year);
  },
};

jonas.calcAge();

const matilda = {
  year: 2017,
};

matilda.calcAge = jonas.calcAge; // method borrowing, literally borrow function from jonas
matilda.calcAge(); // this = matilda even tho function technically written inside jonas obj

const f = jonas.calcAge;
// f();
// regular function call, no owner so this = undefined and this gives an error
*/

/*
console.log(me);
// console.log(job);
// console.log(year);

var me = 'J'; // hoisted to undef
let job = 'teacher'; // can't access before init, TDZ, from global scope to this line
const year = 1991; // same w/ year

console.log(addDecl(2, 3)); // works before declared
// console.log(addExpr(2, 3));
// console.log(addArrow(2, 3));

// functions
function addDecl(a, b) {
  return a + b;
}

// the two below are const so work the same as const, TDZ
const addExpr = function (a, b) {
  return a + b;
};

const addArrow = (a, b) => a + b;
// if change these to var, the error becomes uncaught typeError, not a function
// basically undefined(2, 3), and console.log(addArrow) if use var is undefined

// example
if (!numProducts) deleteShoppingCart();
// want if not zero, delete, but since hoist, it's not undefined so will call the function

var numProducts = 10; // just don't use var lmao, and declare var at the top, use functions after they're declared

function deleteShoppingCart() {
  console.log('All products deleted!');
}

var x = 1; // in window, x: 1
let y = 2;
const z = 3;
// can't find the above 2 in window b/c do not create properties on the window obj
console.log(x === window.x);
console.log(y === window.y);
*/

/*
function calcAge(birthYear) {
  const age = 2037 - birthYear;
  //console.log(firstName); // var lookup to global scope, even if firstName defined after this func

  function printAge() {
    let output = `${firstName}, you are ${age}, born in ${birthYear}`;
    console.log(output);
    // goes to parent scope of calcAge then global scope

    if (birthYear >= 1981 && birthYear <= 1996) {
      // block scope
      const firstName = 'S'; // can have repeated var names

      const str = `Oh, and you're a millenial, ${firstName}`; // uses S b/c only look in cur scope then go up to parent scope
      console.log(str);

      var millenial = true;

      function add(a, b) {
        return a + b;
      }

      output = 'NEW OUTPUT!';
    }
    // console.log(str); won't work down here
    console.log(millenial); // this one works b/c not let or const, function scoped, not if block scoped
    // add(2, 3); functions are block scoped so this doesn't work, but this is only b/c strict mode
    console.log(output); // no new var so child scope manipulated / redefined parent one, will be the original output if use const output = 'NEW';
  }
  printAge();

  return age;
}
// function scope = var env of execution context

const firstName = 'J';
calcAge(1991);
// console.log(age); <- no access to child
// printAge(); <- also not defined
*/
