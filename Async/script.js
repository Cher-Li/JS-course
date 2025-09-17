'use strict';

const btn = document.querySelector('.btn-country');
const countriesContainer = document.querySelector('.countries');

///////////////////////////////////////
// XML HTTP request function, old school way
// CORS = cross origin resource sharing, w/o it can't access 3rd party API from own code

/*
const getCountryData = function (country) {
  const request = new XMLHttpRequest();
  request.open('GET', `https://restcountries.com/v3.1/name/${country}`);
  request.send(); // happens in background so can't directly assign

  request.addEventListener('load', function () {
    //   console.log(this); // the request itself
    //   console.log(this.responseText); // JSON

    const [data] = JSON.parse(this.responseText);
    console.log(data);

    const html = `
    <article class="country">
        <img class="country__img" src="${data.flags.png}" />
        <div class="country__data">
            <h3 class="country__name">${data.name.common}</h3>
            <h4 class="country__region">${data.region}</h4>
            <p class="country__row"><span>👫</span>${(
              +data.population / 1000000
            ).toFixed(1)} people</p>
            <p class="country__row"><span>🗣️</span>${'Languages'}</p>
            <p class="country__row"><span>💰</span>${
              data.currencies.EUR.name
            }</p>
        </div>
    </article>
    `;

    countriesContainer.insertAdjacentHTML('beforeend', html);
    countriesContainer.style.opacity = 1;
  });
};

getCountryData('france');
getCountryData('spain');
// two AJAX calls in parallel, no set order which data comes first, what if wanted sequence / chaining of calls?
*/

const renderCountry = function (data, className = '') {
  console.log(data);
  const html = `
      <article class="country ${className}">
          <img class="country__img" src="${data.flags.png}" />
          <div class="country__data">
              <h3 class="country__name">${data.name.common}</h3>
              <h4 class="country__region">${data.region}</h4>
              <p class="country__row"><span>👫</span>${(
                +data.population / 1000000
              ).toFixed(1)} people</p>
              <p class="country__row"><span>🗣️</span>${'Languages'}</p>
              <p class="country__row"><span>💰</span>${
                data.currencies.EUR.name
              }</p>
          </div>
      </article>
      `;

  countriesContainer.insertAdjacentHTML('beforeend', html);
  // countriesContainer.style.opacity = 1;
};

const getCountryAndNeighbour = function (country) {
  // Ajax call country 1
  const request = new XMLHttpRequest();
  request.open('GET', `https://restcountries.com/v3.1/name/${country}`);
  request.send(); // happens in background so can't directly assign

  request.addEventListener('load', function () {
    //   console.log(this); // the request itself
    //   console.log(this.responseText); // JSON

    const [data] = JSON.parse(this.responseText);
    console.log(data);

    // render country 1
    renderCountry(data);

    // get neighbor country (2)
    const neighbour = data.borders?.[0];
    // console.log(neighbour);

    // ajax call country 2
    const request2 = new XMLHttpRequest();
    request2.open('GET', `https://restcountries.com/v3.1/alpha/${neighbour}`);
    request2.send();

    request2.addEventListener('load', function () {
      // callback inside another so really depends on the previous one, always after ajax 1, nested callback, callback hell
      console.log(this.responseText);

      const [data2] = JSON.parse(this.responseText);
      console.log(data2);

      renderCountry(data2, 'neighbour');
    });
  });
};

// getCountryAndNeighbour('france');

setTimeout(() => {
  console.log('1 sec passed');
  setTimeout(() => {
    console.log('2 sec passed');
    setTimeout(() => {
      console.log('3 sec passed');
      setTimeout(() => {
        console.log('4 sec passed');
      }, 1000);
    }, 1000);
  }, 1000);
}, 1000);

// old way of doing it:
// const request = new XMLHttpRequest();
// request.open('GET', `https://restcountries.com/v3.1/name/${country}`);
// request.send();

// modern way:
// const request = fetch('https://restcountries.com/v3.1/name/canada');
// console.log(request);

// const getCountryData = function (country) {
//   fetch(`https://restcountries.com/v3.1/name/${country}`)
//     .then(function (response) {
//       // handle fulfilled promise
//       console.log(response);
//       return response.json(); // new promise lol
//     })
//     .then(function (data) {
//       console.log(data);
//       renderCountry(data[0]);
//     });
// };

// const getCountryData = function (country) {
//   fetch(`https://restcountries.com/v3.1/name/${country}`)
//     .then(response => response.json())
//     .then(data => renderCountry(data[0]));
// };

const renderError = function (msg) {
  countriesContainer.insertAdjacentText('beforeend', msg);
  // countriesContainer.style.opacity = 1;
};

const getJSON = function (url, errorMsg = 'Something went wrong') {
  return fetch(url).then(response => {
    if (!response.ok) throw new Error(`${errorMsg} ${response.status}`);

    return response.json();
  });
};

// const getCountryData = function (country) {
//   // country 1
//   fetch(`https://restcountries.com/v3.1/name/${country}`)
//     .then(response => {
//       console.log(response);

//       if (!response.ok)
//         // if ok is false
//         throw new Error(`Country not found ${response.status}`);
//       // promise immediately reject

//       return response.json();
//       // err => alert(err)
//       // no uncaught error ^
//     })
//     .then(data => {
//       renderCountry(data[0]);
//       // const neighbour = data[0].borders?.[0];
//       // console.log(neighbour);
//       // note, returning from promise = fulfilled value
//       const neighbour = 'askdjf'; // need to manually throw err here as well

//       // country 2
//       return fetch(`https://restcountries.com/v3.1/alpha/${neighbour}`); // don't chain the promise here, back to callback hell
//     })
//     .then(response => {
//       if (!response.ok) throw new Error(`Country not found ${response.status}`);
//       return response.json();
//     }) // also have to catch error here
//     .then(data => renderCountry(data[0], 'neighbour'))
//     .catch(err => {
//       console.error(`${err}`); // appears in console
//       renderError(`Something went wrong ${err.message}. Try again!`); // appears on the website
//     })
//     .finally(() => {
//       // gonna be called no matter promise fulfilled or rejected
//       countriesContainer.style.opacity = 1;
//       // catch also returns a promise
//     });
//   // flat chain of promises, catch method catches all errors no matter where in promise chain
// };

const getCountryData = function (country) {
  // country 1
  getJSON(`https://restcountries.com/v3.1/name/${country}`, 'Country not found')
    .then(data => {
      renderCountry(data[0]);
      const neighbour = data[0].borders?.[0];
      // also if there's no neighbor throw new error no neighbor found
      // console.log(neighbour);
      // note, returning from promise = fulfilled value

      // const neighbour = 'askdjf'; // need to manually throw err here as well

      // country 2
      return getJSON(
        `https://restcountries.com/v3.1/alpha/${neighbour}`,
        'Country not found'
      );
    })
    .then(data => renderCountry(data[0], 'neighbour'))
    .catch(err => {
      console.error(`${err}`); // appears in console
      renderError(`Something went wrong ${err.message}. Try again!`); // appears on the website
    })
    .finally(() => {
      // gonna be called no matter promise fulfilled or rejected
      countriesContainer.style.opacity = 1;
      // catch also returns a promise
    });
  // flat chain of promises, catch method catches all errors no matter where in promise chain
};

btn.addEventListener('click', function () {
  getCountryData('france');
});

// getCountryData('asdjf'); // still gets fulfilled so catch handler doesn't pick up

// console.log('test start');
// setTimeout(() => console.log('0 sec timer'), 0); // so yea 0 secs not a guarantee
// Promise.resolve('Resolved promise 1').then(res => console.log(res));
// // immediately resolved, microtasks queue so the above priority over callback, the 3rd

// Promise.resolve('Resolved promise 2').then(res => {
//   for (let i = 0; i < 1000000000; i++) {
//     // microtask takes a long time
//   }
//   console.log(res);
// });

// console.log('test end');

/*
const lotteryPromise = new Promise(function (resolve, reject) {
  // executor

  console.log('lottery draw is happening');

  setTimeout(function () {
    if (Math.random() >= 0.5) {
      resolve('You WIN'); // set promise as fulfilled, pass in fulfilled value for consumed by then
    } else {
      reject(new Error('You lost your money'));
    }
  }, 2000);
});

lotteryPromise.then(res => console.log(res)).catch(err => console.error(err));

// promisifying setTimeout
const wait = function (seconds) {
  return new Promise(function (resolve) {
    // no reject b/c timer can't fail
    setTimeout(resolve, seconds * 1000);
  });
};

wait(2)
  .then(() => {
    console.log('I waited for 2 seconds');
    return wait(1);
  })
  .then(() => console.log('I waited for 1 second'));
// essentially resolves the callback hell of timers previously

Promise.resolve('abc').then(x => console.log(x));
Promise.reject('abc').catch(x => console.error(x));
*/

/*
const getPosition = function () {
  return new Promise(function (resolve, reject) {
    // navigator.geolocation.getCurrentPosition(
    //   position => resolve(position),
    //   err => reject(err)
    // );
    navigator.geolocation.getCurrentPosition(resolve, reject);
  });
};

// getPosition().then(pos => console.log(pos));

const whereAmI = function () {
  getPosition()
    .then(pos => {
      // console.log(pos.coords);
      const { latitude: lat, longitude: lng } = pos.coords;
      return fetch(`https://geocode.xyz/${lat},${lng}?geoit=json`);
    })
    .then(response => {
      if (!response.ok)
        throw new Error(`Problem with geocoding ${response.status}`);
      return response.json(); // uncaught promise if just add this without catch method
    })
    .then(function (data) {
      console.log(data);
      console.log(`You are in ${data.city}, ${data.country}`);
      return fetch(`https://restcountries.com/v3.1/name/${data.country}`);
    })
    .then(response => {
      if (!response.ok) throw new Error(`Country not found ${response.status}`);
      return response.json();
    })
    .then(data => renderCountry(data[0]))
    .catch(err => {
      console.error(`${err.message}`);
    });
};

// btn.addEventListener('click', whereAmI);
*/

/*
const getPosition = function () {
  return new Promise(function (resolve, reject) {
    navigator.geolocation.getCurrentPosition(resolve, reject);
  });
};

const whereAmI = async function (country) {
  try {
    // Geolocation
    const pos = await getPosition();
    const { latitude: lat, longitude: lng } = pos.coords;

    // reverse geocoding
    const resGeo = await fetch(`https://geocode.xyz/${lat},${lng}?geoit=json`);

    if (!resGeo.ok) throw new Error('Problem getting location data');

    const dataGeo = await resGeo.json();
    console.log(dataGeo);

    // country data
    // runs in background, auto returns promise when done
    // const res = await fetch(
    //   `https://restcountries.com/v3.1/name/${dataGeo.country}`
    // ); // stop code execution until promise fulfilled, stop in async function not a prob since async in background, not block call stack
    // still the same as fetch.then(res => cl res)
    const res = await fetch(`https://restcountries.com/v3.1/name/${country}`);
    if (!resGeo.ok) throw new Error('Problem getting country');

    console.log(res);
    const data = await res.json();
    console.log(data);
    renderCountry(data[0]);

    // returning values from async func
    return `You are in ${dataGeo.city}, ${dataGeo.country}`;
  } catch (err) {
    console.error(err); // can't attach error handling elsewhere
    renderError(`Something went wrong ${err.message}`);

    // reject promise returned from async func
    throw err;
  }
};


// console.log('1: Get location');
// // const city = whereAmI();
// // console.log(city); // returns a promise, JS no way of knowing the returned string b/c func still running but also not blocking code
// whereAmI()
//   .then(city => console.log(`2: ${city}`)) // executed, 2: undefined, how to catch that err? throw the error again up in whereAmI
//   .catch(err => console.error(`2. ${err.message}`));
// // the above still occurs after the below, but returned value, still fulfilled not rejected if error
// console.log('3: Finished getting location'); // if want this to print after whereAmI, add it in finally method, (() => cl)


// convert to async await, right now await can only be used inside async so use IIFE
(async function () {
  try {
    const city = await whereAmI();
    console.log(`2: ${city}`);
  } catch (err) {
    console.error(`2: ${err.message}`);
  }
  console.log('3: Finished');
})();

// try {
//   let y = 1;
//   const x = 2;
//   x = 3;
// } catch (err) {
//   alert(err.message); // no error in script itself
// }
*/

/*
const get3Countries = async function (c1, c2, c3) {
  try {
    // const [data1] = await getJSON(`https://restcountries.com/v3.1/name/${c1}`);
    // const [data2] = await getJSON(`https://restcountries.com/v3.1/name/${c2}`); // 3 ajax calls in order even tho these don't depend on the first
    // const [data3] = await getJSON(`https://restcountries.com/v3.1/name/${c3}`);

    const data = await Promise.all([
      await getJSON(`https://restcountries.com/v3.1/name/${c1}`),
      await getJSON(`https://restcountries.com/v3.1/name/${c2}`),
      await getJSON(`https://restcountries.com/v3.1/name/${c3}`),
    ]); // if one of the promises rejected, the whole thing does, short circuits
    console.log(data.map(d => d[0].capital[0]));

    // console.log([...data1.capital, ...data2.capital, ...data3.capital]);
    // console.log(data);
  } catch (err) {
    console.error(err);
  }
};

get3Countries('portugal', 'canada', 'tanzania');
*/

// Promise.race, settled as soon as one of input promise settles (has value, no matter rejected or fulfilled)
(async function () {
  const res = await Promise.race([
    getJSON(`https://restcountries.com/v3.1/name/italy`),
    getJSON(`https://restcountries.com/v3.1/name/egypt`),
    getJSON(`https://restcountries.com/v3.1/name/mexico`),
  ]);

  console.log(res[0]);
})();

const timeout = function (sec) {
  return new Promise(function (_, reject) {
    setTimeout(function () {
      reject(new Error('request took too long'));
    }, sec * 1000);
  });
};

Promise.race([
  getJSON(`https://restcountries.com/v3.1/name/tanzania`),
  timeout(0.1),
])
  .then(res => console.log(res[0]))
  .catch(err => console.error(err));

// Promise.allSettled, return all settled promises, doesn't short circuit
Promise.allSettled([
  Promise.resolve('Success'),
  Promise.reject('ERROR'),
  Promise.resolve('Another success'),
]).then(res => console.log(res));

Promise.all([
  Promise.resolve('Success'),
  Promise.reject('ERROR'),
  Promise.resolve('Another success'),
])
  .then(res => console.log(res))
  .catch(err => console.error(err));

// Promise.any [ES2021]
Promise.any([
  Promise.resolve('Sucess'),
  Promise.reject('ERROR'),
  Promise.resolve('Another success'),
])
  .then(res => console.log(res))
  .catch(err => console.error(err));
// returns first fulfilled promise, rejected are ignored unless all rejected
