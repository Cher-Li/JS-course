'use strict'; // detailed error message abt stuff not defined
// also forbids using keywords like interface / private as var names

/*
let rep = 1;
while (rep <= 10) {
    console.log(`Lifting weights rep ${rep}`);
    rep++;
}

let dice = Math.trunc(Math.random() * 6) + 1; // *6 is decimal, trunc to get int
while (dice != 6) {
    console.log(`You rolled a ${dice}`); // infinite loop if just this
    dice = Math.trunc(Math.random() * 6) + 1;
    if (dice === 6) console.log('Loop is about to end'); // this line also doesn't run if dice was never 6
}
*/

/*
const jonas = [
    'Jonas',
    'S',
    2037 - 1991,
    'teacher',
    ['Michael', 'Peter', 'Steven'],
];

for (let i = jonas.length - 1; i >= 0; i--) {
    console.log(i, jonas[i]);
}

for (let exercise = 1; exercise < 4; exercise++) {
    console.log(`Starting exercise ${exercise}`);

    for (let rep = 1; rep < 6; rep++) {
        console.log(`Exercise ${exercise} Lifting weight repetition ${rep}`);
    }
}
*/

/*
const jonasArray = [
    'Jonas',
    'S',
    2037 - 1991,
    'teacher',
    ['Michael', 'Peter', 'Steven'],
    true
];

const types = [];

for (let i = 0; i < jonasArray.length; i++) {
    // jonas[5] doesn't exist so i < not <= length
    console.log(jonasArray[i], typeof jonasArray[i]);

    // types[i] = typeof jonasArray[i];

    types.push(typeof jonasArray[i]);
}

console.log(types);

const years = [1991, 2007, 1969, 2020];
const ages = [];

for (let i = 0; i < years.length; i++) {
    ages.push(2037 - years[i]);
}

console.log(ages);


for (let i = 0; i < jonasArray.length; i++) {
    if (typeof jonasArray[i] != 'string') {
        continue; // only log strings, otherwise skip to next increment of i
    }

    console.log(jonasArray[i], typeof jonasArray[i]);
}

for (let i = 0; i < jonasArray.length; i++) {
    if (typeof jonasArray[i] === 'number') break; // break after first number, completely terminate loop

    console.log(jonasArray[i], typeof jonasArray[i]);
}
*/

/*
for (let rep = 1; rep <= 10; rep++) {
    console.log(`lifting weights repetition number ${rep}`);
}
*/

/*
const jonas = {
    firstName: 'Jonas',
    lastName: 'S',
    birthYear: 1991,
    job: 'teacher',
    friends: ['Michael', 'Peter', 'Steven'],
    hasDriversLicense: true,
    
    // version 1
    // calcAge: function (birthYear) {
    //     return 2037 - birthYear;
    // }
    
    // function expression, can't use function declaration

    
    // version 2
    // calcAge: function () {
    //     // this calls the function so refers to jonas obj
    //     return 2037 - this.birthYear;
    // }

    calcAge: function () {
        this.age = 2037 - this.birthYear;
        return this.age;
    },

    createDesc: function () {
        this.description = `${this.firstName} is a ${this.calcAge()}-year old ${this.job}, and he ${this.hasDriversLicense ? "has" : "does not have"} a driver's license`;
        // this.calcAge() b/c no guarantee jonas.age already assigned
        return this.description;
    }
};

console.log(jonas.calcAge());
console.log(jonas.age); // most efficient, just retrieve

console.log(jonas.createDesc());

// version 2
// console.log(jonas.calcAge());

// version 1
//console.log(jonas.calcAge(1991));
//console.log(jonas['calcAge'](1991));
// don't change to jonas.birthYear down here b/c what if change jonas to another name, need to change these manually
*/

/*
const jonas = {
    firstName: 'Jonas',
    lastName: 'S',
    age: 2037 - 1991,
    job: 'teacher',
    friends: ['Michael', 'Peter', 'Steven']
};

console.log(jonas.lastName);
console.log(jonas['lastName']);

const nameKey = 'Name';
console.log(jonas['first' + nameKey]);

const interestedIn = prompt("What do you want to know about jonas");
// jonas.interestedIn becomes undefined

if (jonas[interestedIn]) {
    console.log(jonas[interestedIn]);
} else {
    console.log("Wrong request");
}

jonas.location = 'Portugal';
jonas['twitter'] = '@';

console.log(`${ jonas.firstName } has ${ jonas.friends.length } friends, and his best friend is ${ jonas.friends[0] } `);
*/

/*
const friends = ['Michael', 'Steven', 'Peter'];
const newLength = friends.push('Jay'); // length of new array = 4
friends.unshift('John'); // add to beginning of array
friends.pop(); // remove last element, returns popped element
friends.shift(); // remove first elmt
console.log(friends.indexOf('Steven')); // get -1 if can't find it
console.log(friends.includes('Steven')); // boolean, strict equality, so includes ('23') won't detect 23 the number

if (friends.includes('Peter')) {
    console.log('You have a friend called peter');
}
*/

/*
const friend1 = 'Michael';
const friend2 = 'Steven';
const friend3 = 'Peter';
// want to bundle all these together
const friends = ['Michael', 'Steven', 'Peter'];
const years = new Array(1991, 1984, 2008);
console.log(friends[0]);
console.log(friends.length);
console.log(friends[friends.length - 1]);
friends[2] = 'Jay'; // mutable even tho friends itself is const, can't do friends = []; 

const firstName = 'Jonas';
const jonas = [firstName, 'S', 2037 - 1991, friends];

const calcAge = function (birthYear) {
    return 2037 - birthYear;
}
const birthyears = [1990, 1967, 2002, 2010, 2018];
const ages = [calcAge(years[0]), calcAge(years[1])];
*/

/*
const calcAge = function (birthYear) {
    return 2037 - birthYear;
}

const yearsUntilRetirement = function (birthYear, firstName) {
    const age = calcAge(birthYear);
    const retirement = 65 - age;

    if (retirement > 0) {
        console.log(`${ firstName } retires in ${ retirement } years`);
        return retirement;
    } else {
        console.log(`${ firstName } has already retired`);
        return -1;
    }
}
*/

/*
function cutFruitPieces(fruit) {
    return fruit * 4;
}

function fruitProcessor(apples, oranges) {
    const applePieces = cutFruitPieces(apples);
    const orangePieces = cutFruitPieces(oranges);

    console.log(apples, oranges);
    const juice = `Juice with ${ applePieces } pieces of apples and ${ orangePieces } pieces of oranges`;
    return juice;
}

console.log(fruitProcessor(2, 3));
*/

/*
// arrow function, no curly braces, automatically returned if only one line, no this keyword
const calcAge3 = birthYear => 2037 - birthYear;
const age3 = calcAge3(1991);
console.log(age3);

const yearsUntilRetirement = birthYear => {
    const age = 2037 - birthYear;
    const retirement = 65 - age;
    return retirement;
}

console.log(yearsUntilRetirement(1991));

// what if more than one parameter
const yearsUntilRetirement2 = (birthYear, firstName) => {
    const age = 2037 - birthYear;
    const retirement = 65 - age;
    return `${ firstName } retires in ${ retirement } years`;
}

console.log(yearsUntilRetirement2(1991, "John"));
*/

/*
// declaration
function calcAge1(birthYear) {
    return 2037 - birthYear;
}

// parameter is the one in the function, argument is what's actually passed in 

// expression
const calcAge2 = function (birthYear) {
    return 2037 - birthYear;
}

const age2 = calcAge2(1991);
console.log(age2);
*/

/*
function logger() {
    console.log("My name is John");
}

logger(); // invoking, calling, running function, basically returns undefined

function fruitProcessor(apples, oranges) {
    console.log(apples, oranges);
    const juice = `Juice with ${ apples } apples and ${ oranges } oranges`;
    return juice;
}

const appleJuice = fruitProcessor(5, 0);
console.log(appleJuice);

const appleOrangeJuice = fruitProcessor(2, 4);
console.log(appleOrangeJuice);
*/

/*
let hasDriversLicense = false;
const passTest = true;

if (passTest) hasDriversLicense = true; // if hasDriverLicense = true, doesn't work since differ var

if (hasDriversLicense) console.log("I can drive"); 
*/