// Remember, we're gonna use strict mode in all scripts now!
'use strict';

//const x = 23;
//const calcAge = birthYear => 2037 - birthYear;
// write cl and enter to get console.log();

/*
//given an array of temperatures, calc temp amplitude, sometimes might be a sensor error

const temperature = [3, -2, -6, -1, 'error', 9, 13, 17, 15, 14, 9, 5];
// 1) understand prob:
// - what's temp amp - difference between highest and lowest temp
// - how to compute min and max
// - what's a sensor error and what to do

// 2) breaking into sub problems:
// - how to ignore sensor errors
// - find max value
// - find min value
// - sub min from max then return

const calcTempAmp = function (temps) {
  let max = temps[0];
  let min = temps[0];

  for (let i = 0; i < temps.length; i++) {
    const curTemp = temps[i];

    if (typeof curTemp != 'number') continue; // skips errors

    if (curTemp > max) max = curTemp;
    if (curTemp < min) min = curTemp;
  }
  console.log(max, min);
  return max - min;
};

const amp = calcTempAmp(temperature);
console.log(amp);

// same problem but with two arrays
// 1) understand prob:
// - is this just same functionality twice? -> merge arrays

// 2) breaking into sub probs:
// how to merge 2 arrays, then just the same as prev func

const calcTempAmpNew = function (t1, t2) {
  const temps = t1.concat(t2);
  console.log(temps);

  let max = temps[0];
  let min = temps[0];

  for (let i = 0; i < temps.length; i++) {
    const curTemp = temps[i];

    if (typeof curTemp != 'number') continue; // skips errors

    if (curTemp > max) max = curTemp;
    if (curTemp < min) min = curTemp;
  }
  console.log(max, min);
  return max - min;
};

const ampNew = calcTempAmpNew([3, 5, 1], [9, 0, 5]);
console.log(ampNew);

const measureKelvin = function () {
  const measurement = {
    type: 'temp',
    unit: 'celsius',
    value: Number(prompt('Degrees Celcius: ')), // need number() here so don't concat
  };

  //console.warn and console.error

  console.log(measurement); // shows that value is a string
  console.table(measurement);

  debugger;
  const kelvin = measurement.value + 273;
  return kelvin;
};

console.log(measureKelvin());
*/

// coding challenge
// [17, 21, 23] prints a string of "...17C in 1 days...21C in 2 days...23C in 3 days..."
// create func 'printForcast' which takes array and logs the above to the console

const printForcast = function (arr) {
  let description = '';

  for (let i = 0; i < arr.length; i++) {
    // i being the counter for index, add one for number of days
    description += `...${arr[i]}°C in ${i + 1} days`;
  }

  description += '...';

  console.log(description);
};

printForcast([17, 21, 23]);
printForcast([12, 5, -5, 0, 4]);
