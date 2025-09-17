const books = [
  {
    title: 'Algorithms',
    author: ['Robert Sedgewick', 'Kevin Wayne'],
    publisher: 'Addison-Wesley Professional',
    publicationDate: '2011-03-24',
    edition: 4,
    keywords: [
      'computer science',
      'programming',
      'algorithms',
      'data structures',
      'java',
      'math',
      'software',
      'engineering',
    ],
    pages: 976,
    format: 'hardcover',
    ISBN: '9780321573513',
    language: 'English',
    programmingLanguage: 'Java',
    onlineContent: true,
    thirdParty: {
      goodreads: {
        rating: 4.41,
        ratingsCount: 1733,
        reviewsCount: 63,
        fiveStarRatingCount: 976,
        oneStarRatingCount: 13,
      },
    },
    highlighted: true,
  },
  {
    title: 'Structure and Interpretation of Computer Programs',
    author: [
      'Harold Abelson',
      'Gerald Jay Sussman',
      'Julie Sussman (Contributor)',
    ],
    publisher: 'The MIT Press',
    publicationDate: '2022-04-12',
    edition: 2,
    keywords: [
      'computer science',
      'programming',
      'javascript',
      'software',
      'engineering',
    ],
    pages: 640,
    format: 'paperback',
    ISBN: '9780262543231',
    language: 'English',
    programmingLanguage: 'JavaScript',
    onlineContent: false,
    thirdParty: {
      goodreads: {
        rating: 4.36,
        ratingsCount: 14,
        reviewsCount: 3,
        fiveStarRatingCount: 8,
        oneStarRatingCount: 0,
      },
    },
    highlighted: true,
  },
  {
    title: "Computer Systems: A Programmer's Perspective",
    author: ['Randal E. Bryant', "David Richard O'Hallaron"],
    publisher: 'Prentice Hall',
    publicationDate: '2002-01-01',
    edition: 1,
    keywords: [
      'computer science',
      'computer systems',
      'programming',
      'software',
      'C',
      'engineering',
    ],
    pages: 978,
    format: 'hardcover',
    ISBN: '9780130340740',
    language: 'English',
    programmingLanguage: 'C',
    onlineContent: false,
    thirdParty: {
      goodreads: {
        rating: 4.44,
        ratingsCount: 1010,
        reviewsCount: 57,
        fiveStarRatingCount: 638,
        oneStarRatingCount: 16,
      },
    },
    highlighted: true,
  },
  {
    title: 'Operating System Concepts',
    author: ['Abraham Silberschatz', 'Peter B. Galvin', 'Greg Gagne'],
    publisher: 'John Wiley & Sons',
    publicationDate: '2004-12-14',
    edition: 10,
    keywords: [
      'computer science',
      'operating systems',
      'programming',
      'software',
      'C',
      'Java',
      'engineering',
    ],
    pages: 921,
    format: 'hardcover',
    ISBN: '9780471694663',
    language: 'English',
    programmingLanguage: 'C, Java',
    onlineContent: false,
    thirdParty: {
      goodreads: {
        rating: 3.9,
        ratingsCount: 2131,
        reviewsCount: 114,
        fiveStarRatingCount: 728,
        oneStarRatingCount: 65,
      },
    },
  },
  {
    title: 'Engineering Mathematics',
    author: ['K.A. Stroud', 'Dexter J. Booth'],
    publisher: 'Palgrave',
    publicationDate: '2007-01-01',
    edition: 14,
    keywords: ['mathematics', 'engineering'],
    pages: 1288,
    format: 'paperback',
    ISBN: '9781403942463',
    language: 'English',
    programmingLanguage: null,
    onlineContent: true,
    thirdParty: {
      goodreads: {
        rating: 4.35,
        ratingsCount: 370,
        reviewsCount: 18,
        fiveStarRatingCount: 211,
        oneStarRatingCount: 6,
      },
    },
    highlighted: true,
  },
  {
    title: 'The Personal MBA: Master the Art of Business',
    author: 'Josh Kaufman',
    publisher: 'Portfolio',
    publicationDate: '2010-12-30',
    keywords: ['business'],
    pages: 416,
    format: 'hardcover',
    ISBN: '9781591843528',
    language: 'English',
    thirdParty: {
      goodreads: {
        rating: 4.11,
        ratingsCount: 40119,
        reviewsCount: 1351,
        fiveStarRatingCount: 18033,
        oneStarRatingCount: 1090,
      },
    },
  },
  {
    title: 'Crafting Interpreters',
    author: 'Robert Nystrom',
    publisher: 'Genever Benning',
    publicationDate: '2021-07-28',
    keywords: [
      'computer science',
      'compilers',
      'engineering',
      'interpreters',
      'software',
      'engineering',
    ],
    pages: 865,
    format: 'paperback',
    ISBN: '9780990582939',
    language: 'English',
    thirdParty: {
      goodreads: {
        rating: 4.7,
        ratingsCount: 253,
        reviewsCount: 23,
        fiveStarRatingCount: 193,
        oneStarRatingCount: 0,
      },
    },
  },
  {
    title: 'Deep Work: Rules for Focused Success in a Distracted World',
    author: 'Cal Newport',
    publisher: 'Grand Central Publishing',
    publicationDate: '2016-01-05',
    edition: 1,
    keywords: ['work', 'focus', 'personal development', 'business'],
    pages: 296,
    format: 'hardcover',
    ISBN: '9781455586691',
    language: 'English',
    thirdParty: {
      goodreads: {
        rating: 4.19,
        ratingsCount: 144584,
        reviewsCount: 11598,
        fiveStarRatingCount: 63405,
        oneStarRatingCount: 1808,
      },
    },
    highlighted: true,
  },
];

function printBookInfo({ title, author, year = 'year unknown' }) {
  console.log(`${title} by ${author}, ${year}`);
}

printBookInfo({
  title: 'Algorithms',
  author: 'Robert Sedgewick',
  year: '2011',
});
printBookInfo({ title: 'Algorithms', author: 'Robert Sedgewick' }); // no year so default year unknown

const [firstBook, secondBook] = books;
console.log(firstBook, secondBook);
const [, , thirdBook] = books;
console.log(thirdBook);

const ratings = [
  ['rating', 4.19],
  ['ratingsCount', 144584],
];
const [[, rating], [, ratingsCount]] = ratings;
console.log(rating, ratingsCount);

const ratingStars = [63405, 1808];
const [fiveStarRatings, oneStarRatings, threeStarRatings = 0] = ratingStars;

// destructuring objs
const { title, author, ISBN } = firstBook; // in answer key firstBook is replaced by books[0]
console.log(title);

// Destructure the first book object from the books array into a variable called tags
// The tags variable should be assigned with the value of the keywords property.

const { keywords: tag } = books[0];
console.log(tag);
// "tags" doesn't work here for some reason

const { language, programminglanguage = 'unknown' } = books[6];
console.log(programminglanguage);

let bookTitle = 'unknown';
let bookAuthor = 'unknown';
// reassign w/ values of title / author of the first book
const { title: title0, author: author0 } = books[0];
bookTitle = title0;
bookAuthor = author0;
console.log(bookTitle, bookAuthor);
// answer key below which is neater
({ title: bookTitleAns, author: bookAuthorAns } = books[0]);
console.log(bookTitleAns, bookAuthorAns);

const {
  thirdParty: {
    goodreads: { rating: bookRating },
  },
} = books[0];
// assign the new variable directly where the position of the value is
// first thing in {} is always the actual name of it, and the final = _ is where it should be found
console.log(bookRating);

// {
//     thirdParty: {
//       goodreads: {
//         rating: 4.41,
//         ratingsCount: 1733,
//         reviewsCount: 63,
//         fiveStarRatingCount: 976,
//         oneStarRatingCount: 13,
//       }
//     }
//   }

// spread operator
// Declare an array called bookAuthors, and fill it with authors of the first two books from the books array. The bookAuthors array should have just one level (no nested arrays).

// const { author: firstAuthors } = books[0];
// const { author: secondAuthors } = books[1];
// const bookAuthors = { ...firstAuthors, ...secondAuthors };
// console.log(bookAuthors);
// // oh whoops this isn't an array
const bookAuthors = [...books[0].author, ...books[1].author];
console.log(bookAuthors);

// Write a function called spellWord that accepts a single string as an argument
// This function should log to the console each letter of the argument separated by a space.
function spellWord(string) {
  console.log(...string);
}
spellWord('JavaScript');

const [mainKeyword, ...rest] = books[0].keywords;
console.log(mainKeyword, rest);

const { publisher: bookPublisher, ...restOfTheBook } = books[1];
// oh yea it's {} not []

// Write a function called printBookAuthorsCount that has two parameters called title and authors
// This function should log to the console a string formatted like that: "The book "${title}" has ${authors.length} authors".

function printBookAuthorsCount(title, ...authors) {
  console.log(`The book "${title}" has ${authors.length} authors`);
}

printBookAuthorsCount('Algorithms', 'Robert Sedgewick', 'Kevin Wayne');

// short circuiting:
function hasExamplesInJava(object) {
  // return true if the book uses Java, or a string 'no data available' if it uses other language or no programming language at all
  // console.log(object.programmingLanguage == 'Java' || 'No data available');
  return object.programmingLanguage === 'Java' || 'no data available';
}
hasExamplesInJava(books[0]);

// Loop over the books array, and for the books that provide online content, log to the console a string in this format: "${title}" provides online content. Use short-circuiting.
for (let i = 0; i < books.length; i++) {
  books[i].onlineContent &&
    console.log(`${books[i].title} provides online content`);
}

console.log('Testing');
// nullish coalescing operator
for (let i = 0; i < books.length; i++) {
  books[i].onlineContent ??
    console.log(`${books[i].title} provides no data about its online content`);
}
// essentially acts as || but only "false" if not defined, so false is a non-nullish value
// so if there's online content, skip, otherwise console.log it

console.log('With or');
for (let i = 0; i < books.length; i++) {
  books[i].onlineContent ||
    console.log(`${books[i].title} provides no data about its online content`);
}
// this one also includes if online content = false

for (let i = 0; i < books.length; i++) {
  // assign "edition" property with 1 if it doesn't already exist
  books[i].edition ||= 1;
}

// some have highlighted property, default is true
// if the thirdParty.goodreads.rating property is less than 4.2, reassign it with false
for (let i = 0; i < books.length; i++) {
  books[i].highlighted &&= !(books[i].thirdParty.goodreads.rating < 4.2);
  // so this also skips ones w/o highlighted property, basically reassign it to true if it is more than 4.2 as well
}

let pageSum = 0;
// for ([i, el] of books.entries()) {
//   pageSum += el.pages;
// }
// console.log(pageSum);

for (let book of books) {
  pageSum += book.pages;
}
console.log(pageSum);

const allAuthors = [];
for (let book of books) {
  // oh for both lets in this block use const instead
  if (typeof book.author === 'string') {
    allAuthors.push(book.author);
  } else {
    // an arr, multiple authors
    for (let author of book.author) {
      allAuthors.push(author);
    }
  }
}
console.log(allAuthors);

for (const [i, author] of allAuthors.entries()) {
  console.log(`${i + 1}. ${author}`);
}

const bookData = [
  ['title', 'Computer Networking: A Top-Down Approach'],
  ['author', ['James F. Kurose', 'Keith W. Ross']],
  ['publisher', 'Addison Wesley'],
];

const newBook = {
  [bookData[0][0]]: bookData[0][1],
  [bookData[1][0]]: bookData[1][1],
  [bookData[2][0]]: bookData[2][1],
};

const pages = 880;

const newBook2 = {
  title: 'The C Programming Language',
  author: ['Brian W. Kernighan', 'Dennis M. Ritchie'],
  pages,
};

function getFirstKeyword(book) {
  return book.keywords?.[0];
}
console.log(getFirstKeyword(books[0]));
console.log(getFirstKeyword(newBook2));

const entries = [];

// const test = Object.entries(books[0].thirdParty.goodreads);
// console.log(test);
// for (const x of test) {
//   entries.push([x[0]]);
// }
// console.log(entries);

for (const key of Object.keys(books[0].thirdParty.goodreads)) {
  entries.push([key]);
}
// Object.values() return array, so can call entries() on it
// ex. Object.entries(books[0].thirdParty.goodreads).entries()
// entries() returns [index, value] for each elmt

// Use the for-of loop together with the Object.values() method and Array's entries() method to loop over thirdParty.goodreads property of the first book from the books array.
for (const [index, value] of Object.values(
  books[0].thirdParty.goodreads
).entries()) {
  entries[index].push(value);
}
console.log(entries);

const entries2 = Object.entries(books[0].thirdParty.goodreads);
console.log(entries2);
// entries = entries2

const allKeywords = [];
// loop over books arr, fill allKeywords, no nested arrays

// const set = new Set();
// for (const book of books) {
//   for (const keyword of book.keywords) set.add(keyword);
// }
// allKeywords = [...set];
// console.log(allKeywords);

for (const book of books) {
  allKeywords.push(...book.keywords);
}
// console.log(allKeywords);
const uniqueKeywords = new Set(allKeywords);

uniqueKeywords.add('coding');
uniqueKeywords.add('science');
uniqueKeywords.delete('business');
console.log(uniqueKeywords);

const uniqueKeywordsArr = [...uniqueKeywords];
console.log(uniqueKeywordsArr);
uniqueKeywords.clear();
console.log(uniqueKeywords);

const bookMap = new Map([
  ['title', 'Clean Code'],
  ['author', 'Robert C. Martin'],
]);
bookMap.set('pages', 464);
console.log(`"${bookMap.get('title')}" by ${bookMap.get('author')}`);
console.log(bookMap.size);
if (bookMap.has('author')) console.log('The author is known');

const firstBookMap = new Map(Object.entries(books[0]));
// not books[0].entries()
console.log(firstBookMap);

for (const [key, value] of firstBookMap) {
  // console.log(key, value);
  if (typeof value === 'number') {
    console.log(key);
  }
}

const isbn = books[0].ISBN;
console.log(isbn);
console.log(isbn[6], isbn[4], isbn[9], isbn[8]);
// console.log(books[0].ISBN['6'], books[0].ISBN['4'], books[0].ISBN['9'], books[0].ISBN[8]);

const quote =
  'A computer once beat me at chess, but it was no match for me at kick boxing';
console.log(quote.indexOf('chess'));
console.log(quote.slice(-6));
console.log(quote.slice(quote.lastIndexOf(' ') + 1));

// function isContributor(string) {
//   return string.indexOf('(Contributor)') !== -1;
// }
function isContributor(author) {
  return author.lastIndexOf('(Contributor)') !== -1;
}

console.log(isContributor('Julie Sussman (Contributor)'));
console.log(isContributor('Robert Sedgewick'));

// Write a function called normalizeAuthorName that takes an author's name (string) as an argument, and returns the same string, but the first name and last name are capitalized, and the "(Contributor)" part is removed (if exists).
normalizeAuthorName = function (string) {
  // returns the same string but first name and last name properly
  if (string.includes('(Contributor)')) {
    string = string.replace('(Contributor)', '');
  }
  const newString = string.trim().toLowerCase();
  // console.log(newString);
  const index = newString.indexOf(' ');
  return (
    newString[0].toUpperCase() +
    newString.slice(1, index + 1) +
    newString[index + 1].toUpperCase() +
    newString.slice(index + 2)
  );
};
console.log(normalizeAuthorName('  JuliE sussMan (Contributor)   '));

// function normalizeAuthorName(author) {
//   author = author.trim();
//   const firstName = author.slice(0, author.indexOf(' '));
//   let lastName = '';
//   if (author.indexOf(' ') === author.lastIndexOf(' ')) {
//     lastName = author.slice(author.indexOf(' ') + 1, author.length);
//   } else {
//     lastName = author.slice(author.indexOf(' ') + 1, author.lastIndexOf(' '));
//   }
//   const capitalizedFirstName = firstName[0].toUpperCase() + firstName.slice(1).toLowerCase();
//   const capitalizedLastName = lastName[0].toUpperCase() + lastName.slice(1).toLowerCase();
//   return capitalizedFirstName + ' ' + capitalizedLastName;
// }

// Replace the word "Programs" with "Software". Assign the new string to the newBookTitle variable.
const titleToReplace = books[1].title;
const newBookTitle = titleToReplace.replace('Programs', 'Software');
console.log(newBookTitle);
// const newBookTitle = books[1].title.replace('Programs', 'Software');

logBookTheme = function (title) {
  title = title.toLowerCase();

  if (title.startsWith('computer')) {
    console.log('This book is about computers');
  } else if (title.includes('algorithms') && title.includes('structures')) {
    console.log('This book is about algorithms and data structures');
  } else if (
    title.endsWith('system') ||
    (title.endsWith('systems') && !title.includes('operating'))
  ) {
    console.log(
      'This book is about some systems, but definitely not about operating systems'
    );
  }
};

logBookCategories = function (string) {
  const categories = string.split(';');
  for (const c of categories) {
    console.log(c);
  }
};

const bookCategories =
  'science;computing;computer science;algorithms;business;operating systems;networking;electronics';
logBookCategories(bookCategories);

// Write a function called getKeywordsAsString that takes the books array as an argument, collects keywords from each book, removes duplicates, and then joins them to create a single string where keywords are separated by a semicolon.

getKeywordsAsString = function (books) {
  const set = new Set();
  for (const book of books) {
    for (const keyword of book.keywords) {
      set.add(keyword);
    }
  }
  const arr = [...set];

  return arr.join(';');
};
console.log(getKeywordsAsString(books));

// function getKeywordsAsString(books) {
//   const keywords = [];
//   for (const book of books) {
//     keywords.push(...book.keywords); // oh it's push not add
//   }
//   const uniqueKeywords = [...new Set(keywords)];
//   return uniqueKeywords.join(';');
// }

logBookChapters = function (arrays) {
  for (const [title, pages] of arrays) {
    const firstHalf = title.padEnd(20, '_');
    console.log(`${firstHalf} ${pages}`);
  }
};
// padEnd until it's 20 characters, not how many to add

// function logBookChapters(chapters) {
//   for (const [chapter, pages] of chapters) {
//     console.log(chapter.padEnd(20, '_') + ' ' + pages);
//   }
// }

const bookChapters = [
  ['The Basics', 14],
  ['Sorting', 254],
  ['Searching', 372],
  ['Graphs', 526],
  ['Strings', 706],
];
logBookChapters(bookChapters);
