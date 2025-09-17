/*
const populations = new Array(10, 1441, 332, 83);

const percentageOfWorld = function (population) {
    return population / 7900 * 100;
}

const percentages3 = [];

let i = 0;
while (i < populations.length) {
    percentages3.push(percentageOfWorld(populations[i]));
    i++;
}

console.log(percentages3);
*/

/*
const listOfNeighbors = [['Canada', 'Mexico'], ['Spain'], ['Norway', 'Sweden', 'Russia']];
// log all one by one without inner arrays

for (let i = 0; i < listOfNeighbors.length; i++) {
    for (let j = 0; j < listOfNeighbors[i].length; j++) {
        console.log(`Neighbour: ${listOfNeighbors[i][j]}`);
    }
}
*/

/*
const populations = new Array(10, 1441, 332, 83);

const percentageOfWorld = function (population) {
    return population / 7900 * 100;
}

const percentages2 = [];
for (let i = 0; i < populations.length; i++) {
    percentages2.push(percentageOfWorld(populations[i]));
}

console.log(percentages2);


// for (let voter = 1; voter <= 50; voter++) {
//     console.log(`Voter number ${voter} is voting`);
// }

const myCountry = {
    country: 'Canada',
    capital: 'Ottawa',
    language: 'English',
    population: 3,
    neighbors: ["USA"],

    describe: function () {
        this.description = `${this.country} has ${this.population} million ${this.language}-speaking people, ${this.neighbors.length} neighboring countries and a capital called ${this.capital}`; // instead of myCountry. _
        return this.description;
    },

    checkIsland: function () {
        this.isIsland = this.neighbors.length === 0 ? true : false;
        // this.isIsland = !Boolean(this.neighbours.length);
    }
};

//myCountry.population += 2;
//myCountry["population"] -= 2;

console.log(myCountry.describe());
// or describe has console.log and just myCountry.describe() here

myCountry.checkIsland();
console.log(myCountry.isIsland);
*/

/*
const neighbours = ['Canada', 'Mexico'];
neighbours.push("Utopia");
neighbours.pop();
if (!neighbours.includes("Germany")) {
    console.log("Prob not a central european country");
}

const position = neighbours.indexOf("Canada");
neighbours[position] = "Republic of Sweden";
console.log(neighbours);
//neighbours[neighbours.indexOf('Canada')] = 'Republic of Sweden';
*/

/*
const populations = new Array(10, 1441, 332, 83);
if (populations.length = 4) {
    console.log("true");
}

const percentages = new Array(percentageOfWorld1(populations[0]), percentageOfWorld1(populations[1]), percentageOfWorld1(populations[2]), percentageOfWorld1(populations[3]));
console.log(percentages);

// answer:
const populations1 = [10, 1441, 332, 83];

console.log(populations1.length === 4);

const percentages1 = [
    percentageOfWorld1(populations1[0]),
    percentageOfWorld1(populations1[1]),
    percentageOfWorld1(populations1[2]),
    percentageOfWorld1(populations1[3])
];

console.log(percentages1);



function describePopulation(country, population) {
    const percentage = percentageOfWorld1(population);

    return console.log(`${country} has ${population} million people, which is about ${percentage}% of the world`);
}

describePopulation("A", 10);
// if console.log this, then it's undefined b/c return console.log = undef

const describePopulation1 = function (country, population) {
    const percentage = percentageOfWorld1(population);
    const description = `${country} has ${population} million people, which is about ${percentage}% of the world.`;
    console.log(description);
};

// arrow function:
const percentageOfWorld3 = population => population / 7900 * 100;

// world pop = 7900, function that receives population of a country and calc percentage
function percentageOfWorld1(population) {
    return population / 7900 * 100;
}

// console.log(percentageOfWorld1(100));

const percentageOfWorld2 = function (population) {
    return population / 7900 * 100;
}
*/


//console.log(percentageOfWorld2(100));

//const percPortugal1 = percentageOfWorld1(10);
//const percChina1 = percentageOfWorld1(1441);
//const percUSA1 = percentageOfWorld1(332);
//console.log(percPortugal1, percChina1, percUSA1);


/*
function describeCountry(country, population, capitalCity) {
    const string = `${country} has ${population} million people and its capital is ${capitalCity}`;
    return string;
}

const descPortugal = describeCountry('Portugal', 10, 'Lisbon');
const descGermany = describeCountry('Germany', 83, 'Berlin');
const descFinland = describeCountry('Finland', 6, 'Helsinki');

console.log(descPortugal, descGermany, descFinland);
*/