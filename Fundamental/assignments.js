/*
const populationNumber = 13;
console.log(`population is ${populationNumber > 33 ? 'above' : 'below'} avg`);
// console.log(`${country}'s population is ${population > 33 ? 'above' : 'below'} average`);
*/

/*
const language = "english";
switch (language) {
    case 'chinese':
    case 'mandarin':
        console.log("Most number of native speakers");
        break;
    case 'spanish':
        console.log("2nd place in number of native speakers");
        break;
    default:
        console.log("Great lang too");
}
*/

/*
const country = "Canada";
const language = "english";
const populationNumber = 30;
const isIsland = false;

if (language === 'english' && populationNumber < 50 && !isIsland) {
    // english needs to be in quotes
    console.log(`You should live in ${ country } : )`);
} else {
    console.log(`${ country } doesn't meet criteria :(`);
}
* /

// She wants to live in a country that speaks English, has less than 50 million people and is not an island

/*
const numNeighbours = prompt('How many neighbour countries does your contry have?');

if (numNeighbours === 1) {
    console.log("Only 1 border!");
} else if (numNeighbours > 1) {
    console.log("More than 1 border");
} else {
    console.log("No borders");
} // currently if input 1, it prints no borders b/c '1' isn't equal to 1
// use const numNeighbours = Number(prompt('How many neighbour countries does your contry have?'));
*/

/*
let isIsland = false; // might be const
let language;
language = "english";

console.log(typeof isIsland);
console.log(typeof language);


let country = "Canada"; // might not change -> const
let continent = "North America"; // might not change -> const
let populationNumber = 39069049; // can change

console.log(country);
console.log(continent);
console.log(populationNumber);
console.log(populationNumber / 2);

populationNumber++;
console.log(populationNumber);

console.log(populationNumber > 6000000);
console.log(populationNumber < 33000000);
const description = country + " is in " + continent + ", and its " + populationNumber + " people speak " + language;
console.log(description);

// template literal
const descriptionNew = `${country} is in ${continent}, and its ${populationNumber} people speak ${language}`;
console.log(descriptionNew);

// if commands
if (populationNumber <= 33000000) {
    console.log(`${country}'s population is ${33000000 - populationNumber} below average`)
} else {
    console.log(`${country}'s population is greater than average`)
}
*/