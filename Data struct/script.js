'use strict';

// Data needed for first part of the section
const weekdays = ['m', 'tue', 'w', 'thu', 'f', 'sat', 'sun'];

const openingHours = {
  [weekdays[3]]: {
    open: 12,
    close: 22,
  },
  fri: {
    open: 11,
    close: 23,
  },
  sun: {
    open: 0, // Open 24 hours
    close: 24,
  },
  // [`day-${2 + 4}`] -> day-6: {...}
};

const restaurant = {
  name: 'Classico Italiano',
  location: 'Via Angelo Tavanti 23, Firenze, Italy',
  categories: ['Italian', 'Pizzeria', 'Vegetarian', 'Organic'],
  starterMenu: ['Focaccia', 'Bruschetta', 'Garlic Bread', 'Caprese Salad'],
  mainMenu: ['Pizza', 'Pasta', 'Risotto'],
  // ES6 enhanced obj literals
  openingHours,

  // can shorten function here
  order(starterIndex, mainIndex) {
    return [this.starterMenu[starterIndex], this.mainMenu[mainIndex]];
  },

  orderDelivery: function ({
    starterIndex = 1,
    mainIndex = 0,
    time = '20:00',
    address,
  }) {
    // receive the obj and immediately destructure it w/ the exact names
    console.log(
      `Order received! ${this.starterMenu[starterIndex]} and ${this.mainMenu[mainIndex]} will to delivered to ${address} at ${time}`
    );
  },

  orderPasta: function (ing1, ing2, ing3) {
    console.log(`Here is your pasta with ${ing1}, ${ing2}, ${ing3}`);
  },

  orderPizza: function (mainIngred, ...otherIngred) {
    console.log(mainIngred);
    console.log(otherIngred);
  },
};

const flights =
  '_Delayed_Departure;fao93766109;txl2133758440;11:25+_Arrival;bru0943384722;fao93766109;11:45+_Delayed_Arrival;hel7439299980;fao93766109;12:05+_Departure;fao93766109;lis2323639855;12:30';

const getCode = str => str.slice(0, 3).toUpperCase();

for (const flight of flights.split('+')) {
  const [type, from, to, time] = flight.split(';');

  const output = `${type.startsWith('_Delayed') ? '🔴' : ''} ${type.replaceAll(
    '_',
    ' '
  )} from ${getCode(from)} to ${getCode(to)} (${time.replace(
    ':',
    'h'
  )})`.padStart(50);
  console.log(output);
}
/*
console.log('a+very+nice+string'.split('+')); // arr
const [firstName, lastName] = 'J S'.split(' ');

const newName = ['Mr.', firstName, lastName.toUpperCase()].join(' ');
console.log(newName);

const capitalizename = function (name) {
  const names = name.split(' ');
  const namesUpper = [];

  for (const n of names) {
    namesUpper.push(n[0].toUpperCase() + n.slice(1));

    // namesUpper.push(n.replace(n[0], n[0].toUpperCase()));
  }

  console.log(namesUpper.join(' '));
};
capitalizename('jessica ann smith davis');

// padding
const message = 'Go to gate 23!';
console.log(message.padStart(25, '+')); // add + at start so it's 25 characters
// padEnd() adds characters at the end

const maskCreditCard = function (number) {
  const str = number + ''; // or String()

  const last = str.slice(-4);
  return last.padStart(str.length, '*');
};
console.log(maskCreditCard(123890));
console.log(maskCreditCard('123890'));
// take out last 4 nums and mask the rest

// repeat
const message2 = 'Bad weather... All departures Delayed... ';
console.log(message2.repeat(5));

const planesInLine = function (n) {
  console.log(`There are ${n} planes in line ${'🛩️'.repeat(n)}`);
};
planesInLine(5);
*/

/*
const airline = 'TAP Air Portugal';
console.log(airline.toLowerCase());
console.log(airline.toUpperCase());

// fix capitalization in name
const passenger = 'jOnAS';
const passengerLower = passenger.toLowerCase();
const passengerCorrect =
  passengerLower[0].toUpperCase() + passengerLower.slice(1);
console.log(passengerCorrect);

// comparing email

const email = 'hello@jonas.io';
const loginEmail = '    Hello@Jonas.Io  \n';
// const lowerEmail = loginEmail.toLowerCase();
// const trimmedEmail = lowerEmail.trim();
const normalizedEmail = loginEmail.toLowerCase().trim();
console.log(normalizedEmail);
console.log(email === normalizedEmail);

// replacing
const priceGB = '288,97£';
const priceUS = priceGB.replace('£', '$').replace(',', '.');
console.log(priceUS);

const announcement =
  'All passengers come to boarding door 23. Boarding door 23!';
console.log(announcement.replaceAll('door', 'gate')); // replace only replaces the first, need replaceAll

console.log(announcement.replace(/door/g, 'gate')); // regular expression, g = global

// return bool:
const plane = 'Airbus 320neo';
console.log(plane.includes('A320'));
console.log(plane.startsWith('Air')); // doesn't have to be first word

if (plane.startsWith('Airbus') && plane.endsWith('neo'))
  console.log('New airbus fam');

// practice
const checkBaggage = function (items) {
  const baggage = items.toLowerCase();
  if (baggage.includes('knife') || baggage.includes('gun')) {
    console.log('Not allowed on board');
  } else {
    console.log('Welcome');
  }
};

checkBaggage('I have a laptop, some Food and a pocket Knife');
checkBaggage('Socks and camera');
checkBaggage('Got some snacks and a gun for protection');
*/

/*
const airline = 'TAP Air Portugal';
const plane = 'A320';

console.log(plane[0]); // and so on, all strings
console.log('B737'[0]);
console.log(airline.length);
console.log('B737'.length);

console.log(airline.indexOf('r'));
console.log(airline.lastIndexOf('r'));
console.log(airline.indexOf('Portugal'));
console.log(airline.indexOf('portugal')); // case sensitive

console.log(airline.slice(4)); // begin parameter, strings are 0 based, substring, doesn't change str itself b/c immutatable (primitives)
console.log(airline.slice(4, 7)); // 7 not included

console.log(airline.slice(0, airline.indexOf(' ')));
console.log(airline.slice(airline.lastIndexOf(' ') + 1)); // Portugal

console.log(airline.slice(-2));
console.log(airline.slice(1, -1)); // cuts off last character

const checkMiddleSeat = function (seat) {
  // B and E are middle seats
  const s = seat.slice(-1);
  if (s === 'B' || s === 'E') {
    console.log('You got the middle seat');
  } else {
    console.log('You are lucky');
  }
};

checkMiddleSeat('11B');
checkMiddleSeat('23C');
checkMiddleSeat('3E');

// JS convert str to str obj, boxing, then call method on str, then convert back to primitive
// new String('jonas')
*/

/*
const question = new Map([
  ['question', 'What is the best programming language?'],
  [1, 'C'],
  [2, 'Java'],
  [3, 'JS'],
  ['correct', 3],
  [true, 'Correct'],
  [false, 'Try again!'],
]);
console.log(question);
console.log(Object.entries(openingHours));
// also arr of arrays, convert fron objs to maps
const hoursMap = new Map(Object.entries(openingHours));
console.log(hoursMap);

// quiz app
console.log(question.get('question'));
for (const [key, value] of question) {
  // for objs need obj.entries b/c obj itself not iterable
  if (typeof key === 'number') console.log(`Answer ${key}: ${value}`);
}
// const answer = Number(prompt('Your answer: '));
const answer = 3;
console.log(answer);
console.log(question.get(answer === question.get('correct')));

// map to arr
console.log([...question]);
// console.log(question.entries());
console.log([...question.keys()]);
console.log([...question.values()]);
*/

/*
// map: map values in keys, keys can have any type not only strings

const rest = new Map();
rest.set('name', 'Classico');
rest.set(1, 'Italy');
rest.set(2, 'Portugal');
// .set() also returns the map

rest
  .set('categories', ['Italian'])
  .set('open', 11)
  .set('close', 23)
  .set(true, 'open')
  .set(false, 'closed'); // chaining
console.log(rest.get('name'));

const time = 21;
console.log(rest.get(time > rest.get('open') && time < rest.get('close'))); // returns a bool of whether open or closed which directly maps to string of open / closed

console.log(rest.has('categories'));
rest.delete(2);
console.log(rest.size);
// rest.clear();

rest.set([1, 2], 'Test');
console.log(rest.get([1, 2])); // doesn't work b/c [1, 2] aren't the same obj in the heap, so need to set arr = [1, 2] and use the var instead
// so can use objs as map keys

rest.set(document.querySelector('h1'), 'Heading');
*/

/*
// set = unique values, no duplicates
const ordersSet = new Set([
  'Pasta',
  'Pizza',
  'Pizza',
  'Risotto',
  'Pasta',
  'Pizza',
]);
console.log(ordersSet); // duplicates gone
// order in set irrevalent
console.log(new Set('Jonas'));
console.log(ordersSet.size);
console.log(ordersSet.has('Pizza')); // bool
ordersSet.add('Garlic Bread');
ordersSet.delete('Risotto');
// no indices, no way of getting values out of sets b/c only need to know whether it's in it or not since all elmts are unique
// ordersSet.clear();
console.log(ordersSet);

for (const order of ordersSet) console.log(order);

// Ex.
const staff = ['Waiter', 'Chef', 'Waiter', 'Manager', 'Chef', 'Waiter'];
// want unique arr of this for all positions
const staffUnique = [...new Set(staff)];
console.log(staffUnique);
console.log(new Set(staff).size);
console.log(new Set('jonasschemdtmann').size); // unique letters
*/

/*
//property names
const properties = Object.keys(openingHours);
console.log(properties);
let openStr = `We are open on ${properties.length} days: `;

for (const day of Object.keys(openingHours)) {
  openStr += `${day} `;
}
console.log(openStr);

//property values
const values = Object.values(openingHours);
console.log(values);

//entries is name and value together
const entries = Object.entries(openingHours);
console.log(entries);

// [key, value]
for (const [day, { open, close }] of entries) {
  console.log(`On ${day} we open at ${open} and close at ${close}`);
}
*/

/*
// console.log(restaurant.openingHours.mon.open);
// mon is undef so mon.open is an error
if (restaurant.openingHours && restaurant.openingHours.mon)
  console.log(restaurant.openingHours.mon.open);
// check whether openingHours and openingHours on monday exists, optional properties
// use optional chaining, if a property doesn't exist return undefined immediately

console.log(restaurant.openingHours.mon?.open);
// only if mon and everything before exists read the property, nullish, so 0 and '' still counts as values
console.log(restaurant.openingHours?.mon?.open);
// if openingHours doesn't exist mon won't be read either

const days = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'];
for (const day of days) {
  // console.log(day);
  const open = restaurant.openingHours[day]?.open || 'n/a';
  console.log(`On ${day}, we open at ${open}`);
}
// same prob of, on sat, open at 0, but it's a falsy value so it says open at n/a so need to use ?? instead of ||

// optional chaining on methods
console.log(restaurant.order?.(0, 1) ?? 'Method does not exist');
console.log(restaurant.orderR?.(0, 1) ?? 'Method does not exist');

// on arrays
const users = [{ name: 'J', email: 'hello' }];
console.log(users[0]?.name ?? 'User array empty'); // before ?. need to use users.length > 0
console.log(users[1]?.name ?? 'No second name');
*/

/*
const menu = [...restaurant.starterMenu, ...restaurant.mainMenu];

for (const item of menu) console.log(item);

for (const item of menu.entries()) {
  console.log(`${item[0] + 1}: ${item[1]}`);
}

for (const [i, el] of menu.entries()) {
  console.log(`${i + 1}: ${el}`);
}
*/

// console.log([...menu.entries()]);
// arr of arr of index and item

/*
const rest1 = {
  name: 'C',
  numGuests: 0,
};

const rest2 = {
  name: 'L',
  owner: 'G',
};

// rest1.numGuests = rest1.numGuests || 10;
// rest2.numGuests = rest2.numGuests || 10;
// numGuests set to rest1.numGuests if exists, 10 otherwise

// OR assignment operator, assign to 10 if that value is currently falsy, problem if 0
// rest1.numGuests ||= 10;
// rest2.numGuests ||= 10;

// nullish assignment operator
rest1.numGuests ??= 10;
rest2.numGuests ??= 10;
// only assign if null / undefined

// rest1.owner = rest1.owner && '<ANONYMOUS>'; // undefined
// rest2.owner = rest2.owner && '<ANONYMOUS>';
// first value isn't falsy so assign anon to the owner

rest1.owner &&= '<ANONYMOUS>'; // no undefined owner, just skip altogether
rest2.owner &&= '<ANONYMOUS>';
// just assign if truthy

console.log(rest1);
console.log(rest2);
*/

/*
restaurant.numGuests = 0;
const guests = restaurant.numGuests || 10;
console.log(guests); // should be 0 but since 0 is falsy, ends up being 10

const guestCorrect = restaurant.numGuests ?? 10;
console.log(guestCorrect);
// nullish values instead of falsy values
// null and undefined only, not 0 or ''
*/

/*
// can use any data type and return any, short circuit evaluation
// if first is truthy, return it
console.log(3 || 'Jonas'); // gives 3
console.log('' || 'J'); // J b/c first is false
console.log(true || 0); // true
console.log(undefined || null); // null even tho null also falsy value

console.log(undefined || 0 || '' || 'Hello' || 23 || null); // returns hellow b/c first truthy value

restaurant.numGuests = 23;
const guests1 = restaurant.numGuests ? restaurant.numGuests : 10;
console.log(guests1);

const guests2 = restaurant.numGuests || 10;
console.log(guests2);
// if undefined, default 10, otherwise print numGuests
// also both wouldn't work if guests = 0 since falsy value

console.log('AND OPERATOR');
console.log(0 && 'J'); // 0 b/c first value is falsy
console.log(7 & 'J'); // returns J

console.log('Hello' && 23 && null && 'jonas'); // null b/c whole thing is false anyway after null

if (restaurant.orderPizza) {
  restaurant.orderPizza('mushrooms', 'spinach');
}
// check if orderPizza exists
restaurant.orderPizza && restaurant.orderPizza('mushrooms', 'spinach');
// if doesn't exist, first thing is false and doesn't do anything, otherwise call that existing function
*/

/*
// destructuring:
// spread b/c on the right side of =
const arr = [1, 2, ...[3, 4]];
console.log(arr);

// rest b/c on left side of =
const [a, b, ...others] = [1, 2, 3, 4, 5];
console.log(a, b, others);

const [pizza, , risotto, ...otherFood] = [
  ...restaurant.mainMenu,
  ...restaurant.starterMenu,
];
console.log(pizza, risotto, otherFood);
// otherFood doesn't include skipped elmts aka pasta

// for objs
const { sat, ...weekdays } = restaurant.openingHours;
console.log(weekdays);

// functions:
const add = function (...numbers) {
  // any arbitrary number of arguments
  console.log(numbers);
  // packs all arguments into one array, rest parameters
  let sum = 0;
  for (let i = 0; i < numbers.length; i++) {
    sum += numbers[i];
  }
  console.log(sum);
};

add(2, 3);
add(5, 3, 7, 2);

const x = [23, 5, 7];
add(...x);

restaurant.orderPizza('mushrooms', 'onion', 'olives', 'spinach');
restaurant.orderPizza('mushrooms');
// other ingred = []
*/

/*
const arr = [7, 8, 9];
const badNewArr = [1, 2, arr[0], arr[1], arr[2]];
console.log(badNewArr);

const newArr = [1, 2, ...arr];
// spread operator, take all values and spread them out individually
console.log(newArr);

console.log(...newArr);
// same as cl 1, 2, 7, 8, 9

const newMenu = [...restaurant.mainMenu, 'Gnocci']; // building new array from scratch so didn't alter old one
console.log(newMenu);

// copy arr
const mainMenuCopy = [...restaurant.mainMenu]; // shallow copy, syntax easier to use

// join 2 arrays
const menu = [...restaurant.mainMenu, ...restaurant.starterMenu];
console.log(menu);

const str = 'Jonas';
const letters = [...str, ' ', 'S.'];
console.log(letters);

console.log(...str); // same as 'j', 'o', and so on

// const ingredients = [
//   prompt("Let's make pasta! Ingredient 1?"),
//   prompt('Ingredient 2?'),
//   prompt('Ingredient 3?'),
// ];
// console.log(ingredients);
// don't need to write ingred[0] and so on
// restaurant.orderPasta(...ingredients);

// since ES 2018 spread also works on objs
const newRestaurant = { ...restaurant, founder: 'Guiseppe' };
console.log(newRestaurant);

const restCopy = { ...restaurant };
restCopy.name = 'New Name';
console.log(restCopy.name);
console.log(restaurant.name);
*/

/*
restaurant.orderDelivery({
  time: '22:30',
  address: 'Via del Sole, 21',
  mainIndex: 2,
  starterIndex: 2,
});
// pass obj into function
restaurant.orderDelivery({
  address: 'Via del Sole, 21',
  starterIndex: 1,
});

// don't need to manually skip in objs
const { name, openingHours, categories } = restaurant;
console.log(name, openingHours, categories);

const {
  name: restaurantName,
  openingHours: hours,
  categories: tags,
} = restaurant;
console.log(restaurantName, hours, tags);
// new variable names

const { menu = [], starterMenu: starters = [] } = restaurant;
// starterMenu being renamed to starters but if it's not present, set to default []

// mutating variables
let a = 111;
let b = 999;
const obj = { a: 23, b: 7, c: 14 };
// let { a, b } = obj;
// doesn't work b/c already defined
// {a, b} = objs; also doesn't work
({ a, b } = obj);
console.log(a, b);

// nested objects
const {
  fri: { open: o, close: c },
} = openingHours;
console.log(o, c);
*/

/*
const arr = [2, 3, 4];
// const a = arr[0];
// w/o destructuring, need all three lines

const [x, y, z] = arr; // arr unchanged
console.log(x, y, z);

let [main, , secondary] = restaurant.categories;
console.log(main, secondary);

// w/o destructuring:
// const temp = main;
// main = secondary;
// secondary = temp;

[main, secondary] = [secondary, main];
console.log(main, secondary);
// switches the two var

console.log(restaurant.order(2, 0));
// index 2 from starter, index 0 from main
// receieve 2 return values from a function
const [starter, mainCourse] = restaurant.order(2, 0);
console.log(starter, mainCourse);

const nested = [2, 4, [5, 6]];
// const [i, , j] = nested;
// console.log(i, j);
const [i, , [j, k]] = nested;
console.log(i, j, k); // gives 2 5 6

// default values if don't know length of arr
const [p = 1, q = 1, r = 1] = [8, 9];
console.log(p, q, r);
*/
