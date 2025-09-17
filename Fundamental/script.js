/*
const age = 23;
const drink = age >= 18 ? 'wine' : 'water';
console.log(drink);

console.log(`I like to drink ${age >= 18 ? 'wine' : 'water'}`);
*/

/*
const day = 'monday';
switch (day) {
    case 'monday': // day === 'monday'
        console.log("Plan course structure");
        console.log("Go to coding meet up");
        break;
    // need break for each b/c keep running the following until a break
    case 'tuesday':
        console.log("Prepare theory vids");
        break;
    case 'wednesday':
    case 'thursday':
        // weds and thurs both run the following
        console.log("Write code examples");
        break;
    case 'friday':
        console.log("Record vids");
        break;
    default:
        console.log("Otherwise");
}
*/

/*
const hasDriversLicense = true;
const hasGoodVision = false;

console.log(hasDriversLicense && hasGoodVision);
console.log(hasDriversLicense || hasGoodVision);
console.log(!hasDriversLicense);

const shouldDrive = hasDriversLicense && hasGoodVision;
if (shouldDrive) {
    console.log("Can drive");
}

const isTired = true;
if (hasDriversLicense && hasGoodVision && !isTired) {
    console.log("Can drive");
}
*/

/*
const age = 18;
if (age === 18) console.log("You just became an adult");
// === returns true / false, 18 === 19 return false

const fav = Number(prompt("What's your fav number?"));
console.log(fav); // string
*/

/*
console.log(Boolean(0));
console.log(Boolean(undefined));
console.log(Boolean(""));
console.log(Boolean('Jonas')); // T
console.log(Boolean({})); // T
// Bool usually type coercion

const money = 0;
if (money) { // convert to bool, which is false if 0
    console.log("Don't spend it all!");
} else {
    console.log("You don't have money");
}

let height;
height = 123; // altho this is a bug if height = 0 since defined but still false
if (height) {
    console.log("Height is defined");
}
*/

/*
// type conversion
const inputYear = '1991'; // '1991'+18 becomes 199118
console.log(Number(inputYear), inputYear);
console.log(Number(inputYear) + 18);
console.log(String(23), 23);

// type coercion
console.log("I am " + 23); // coercion to string
console.log('23' - '10' - 3); // minus sign means coercion to number

let n = '1' + 1; // '11'
n--;
console.log(n); // 10
*/

/*
const age = 15;
const isLegalAge = age >= 18;

// or if (age >= 18) {}
if (isLegalAge) {
    console.log("Can start driving license in europe 😇")
} else {
    const yearsLeft = 18 - age;
    console.log(`wait another ${yearsLeft} years`)
}

const birthYear = 2012;
let century;

if (birthYear <= 2000) {
    century = 20;
} else {
    century = 21;
}
console.log(century);
*/

/*
const firstName = 'J';
const job = 'teacher';
const birthYear = 1991;
const year = 2037;

const jonas = "I'm " + firstName + ', a ' + (year - birthYear) + ' year old ' + job + '!';
console.log(jonas);

const jonasNew = `I'm ${firstName}, a ${year - birthYear} year old ${job}!`;
console.log(jonasNew);
*/

/*
let x, y;
x = y = 25 - 10 - 5; // math operators first, x = y = 10, = is executed right to left
console.log(x, y);
const avg = 50 + 25 / 2; // need (50 + 25) if want avg
*/

/*
const now = 2037;
const ageJonas = now - 1991;
const ageSarah = now - 2018;
console.log(ageJonas, ageSarah);

console.log(ageJonas * 2, ageJonas / 10, 2 ** 3);

const firstName = 'Jonas';
const lastName = 'S';
console.log(firstName + ' ' + lastName);

let x = 10 + 5; // + and = both operators
x += 10;
console.log(x);

console.log(ageJonas > ageSarah);
console.log(ageSarah >= 18);
*/

// const birthYear = 2000;
// birthYear = 1990; gives type error

/*
let javascriptIsFun = true;
console.log(javascriptIsFun);
console.log(typeof javascriptIsFun);

javascriptIsFun = "Yes";
console.log(typeof javascriptIsFun);

let year;
console.log(year);
console.log(typeof year);

console.log(typeof null); // outputs type object, is a buck / error in JS, just legacy
*/

/*
let js = 'amazing';
//if (js === 'amazing') alert('JS is fun!');
//40 + 8 + 23 - 10;
console.log(40 + 8 + 23 - 10);

let firstName = "Jonas";
console.log(firstName); 
*/