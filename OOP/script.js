'use strict';

// Public methods
// Private methods

class account {
  // Public fields (on instances not prototype)
  locale = navigator.language;
  // _movements = [];

  // Private fields
  #movements = [];
  #pin;

  constructor(owner, currency, pin) {
    this.owner = owner;
    this.currency = currency;
    // this._pin = pin;
    this.#pin = pin;

    // this._movements = []; // not based on any inputs
    // doesn't make property truly private, just a convention, "protected", knowing not supposed to be touched outside of the class
    // this.locale = navigator.language;

    console.log(`Thanks for opening an account, ${owner}`);
  }

  // public interface api, public methods already
  getMovements() {
    // return this._movements;
    return this.#movements;
  }

  deposit(val) {
    // this._movements.push(val);
    this.#movements.push(val);
    return this;
  }

  withdraw(val) {
    this.deposit(-val);
    return this;
  }

  _approveLoan(val) {
    return true;
  }

  requestLoan(val) {
    if (this._approveLoan(val)) {
      this.deposit(val);
      console.log('Loan approved');
      return this;
    }
  }

  static helper() {
    console.log('Helper');
  }

  // private methods, might not work yet
  // #approveLoan(val) {
  //   return true;
  // }
}

const acc1 = new account('J', 'EUR', 1111);
console.log(acc1);

// don't want to directly interact like this
// acc1.movements.push(250);
// acc1.movements.push(-140);

acc1.deposit(250);
acc1.withdraw(140); // not need to put in -140 here
console.log(acc1);
// console.log(acc1.pin); // shouldn't be accessible

acc1.requestLoan(1000);
// acc1.approveLoan(1000); // shouldn't be accessible either, need data encap + privacy to prevent manipulation of inner data

console.log(acc1.getMovements()); // can get but can't set / override

// console.log(acc1.#movements); // can't access
// console.log(acc1.#pin);
// console.log(acc1.#approveLoan(100));

// chaining
acc1.deposit(300).deposit(500).withdraw(35).requestLoan(25000).withdraw(4000);
console.log(acc1.getMovements());

/*
// inheritance between "classes": Object.create

const PersonProto = {
  calcAge() {
    console.log(2037 - this.birthYear);
  },

  init(firstName, birthYear) {
    this.firstName = firstName;
    this.birthYear = birthYear;
  },
};

const steven = Object.create(PersonProto);

const StudentProto = Object.create(PersonProto);
StudentProto.init = function (firstName, birthYear, course) {
  PersonProto.init.call(this, firstName, birthYear);
  this.course = course;
};

StudentProto.introduce = function () {
  console.log(`My name is ${this.firstName} and I study ${this.course}`);
};

const jay = Object.create(StudentProto);
jay.init('Jay', 2010, 'CS');
jay.introduce();
jay.calcAge();
// not faking classes, just linking objects together, but ES6 still most widely used
*/

/*
// inheritance between "classes": ES6
class PersonCl {
  constructor(fullName, birthYear) {
    this.fullName = fullName;
    this.birthYear = birthYear;
  }

  calcAge() {
    console.log(2037 - this.birthYear);
  }

  greet() {
    console.log(`Hey ${this.fullName}`);
  }

  get age() {
    return 2037 - this.birthYear;
  }

  set fullName(name) {
    console.log(name);
    if (name.includes(' ')) this._fullName = name;
    else alert(`${name} is not a full name!`);
  }

  get fullName() {
    return this._fullName;
  }

  static hey() {
    console.log('Hey there');
    // console.log(this);
  }
}

class StudentCl extends PersonCl {
  constructor(fullName, birthYear, course) {
    // Always needs to happen first:
    super(fullName, birthYear); // similar to PersonCl(...), set this keyword
    // also don't even need constructor at all if just pass in the same parameters as PersonCl

    this.course = course;
  }

  introduce() {
    console.log(`My name is ${this.fullName} and I study ${this.course}`);
  }

  // shadow the one in parent class:
  calcAge() {
    console.log(
      `I'm ${
        2037 - this.birthYear
      } years old, but as a student I feel more like ${
        2037 - this.birthYear + 10
      }`
    );
  }
}

const martha = new StudentCl('Martha Jones', 2012, 'CS');
martha.introduce();
martha.calcAge();
*/

/*
// inheritance between "classes": constructor func

const Person = function (firstName, birthYear) {
  this.firstName = firstName;
  this.birthYear = birthYear;
};

Person.prototype.calcAge = function () {
  console.log(2037 - this.birthYear);
};

const Student = function (firstName, birthYear, course) {
  // Person(firstName, birthYear); // regular func call so this is undef
  Person.call(this, firstName, birthYear);
  // this.firstName = firstName;
  // this.birthYear = birthYear;
  this.course = course;
};

Student.prototype = Object.create(Person.prototype); // student inherit from person, need to create this connection here before add new methods b/c obj.create returns empty obj (overwrite)
// Student.prototype = Person.prototype; // this doesn't work b/c obj points directly to Person.prototype and there's no actual student.prototype b/c student just points to Person.prototype

Student.prototype.introduce = function () {
  console.log(`My name is ${this.firstName} and I study ${this.course}`);
};

const mike = new Student('Mike', 2020, 'CS');
console.log(mike);
mike.introduce();
mike.calcAge();

console.log(mike instanceof Student);
console.log(mike instanceof Person);
console.log(mike instanceof Object);

console.dir(Student.prototype.constructor); // currently points to Person
Student.prototype.constructor = Student;
*/

/*
// Object.create, no prototype properties, constructor, new operator
// least used way for prototypal inheritance tho

const PersonProto = {
  calcAge() {
    console.log(2037 - this.birthYear);
  },

  init(firstName, birthYear) {
    this.firstName = firstName;
    this.birthYear = birthYear;
    // not constructor b/c don't need new keyword
  },
};

const steven = Object.create(PersonProto); // linked w/ prototype of the above
console.log(steven);
steven.name = 'Steven';
steven.birthYear = 2002;
steven.calcAge();

console.log(steven.__proto__ === PersonProto);

const sarah = Object.create(PersonProto);
sarah.init('Sarah', 1979);
sarah.calcAge();
*/

/*
// Array.from works, [...].from doesn't because .from is only on the Array constructor itself not all arrays
// Number.parseFloat another static method, static on Number constructor

const account = {
  owner: 'Jonas',
  movements: [200, 530, 120, 300],

  get latest() {
    return this.movements.slice(-1).pop();
  },

  set latest(mov) {
    this.movements.push(mov);
  },
};

console.log(account.latest); // don't call the method
account.latest = 50;
console.log(account.movements);

// ES6 classes
// class expression
// const PersonCl = class {};

// class declaration
class PersonCl {
  constructor(fullName, birthYear) {
    this.fullName = fullName;
    this.birthYear = birthYear;
  }

  // methods still on protoype of objs, these are instance methods
  calcAge() {
    console.log(2037 - this.birthYear);
  }

  greet() {
    console.log(`Hey ${this.fullName}`);
  }

  get age() {
    return 2037 - this.birthYear;
  }

  // set property that already exists
  set fullName(name) {
    console.log(name);
    if (name.includes(' ')) this._fullName = name;
    // _fullName to avoid naming conflict w/ this.fullName, but now the property is called _fullName
    else alert(`${name} is not a full name!`);
  }

  get fullName() {
    return this._fullName;
  }

  static hey() {
    console.log('Hey there');
    console.log(this);
  }
}
const jessica = new PersonCl('Jessica Davis', 1996);
console.log(jessica);
jessica.calcAge();
console.log(jessica.age); // acts more of a property than method
console.log(jessica.__proto__ === PersonCl.prototype);

// PersonCl.prototype.greet = function () {
//   console.log(`Hey ${this.firstName}`);
// };
jessica.greet();

PersonCl.hey();

// 1. Classes aren't hoisted, need to declare before use
// 2. First class citizens - pass into functions and return from functions, special type of func
// 3. Executed in strict mode

// previously just use object literals, constructor function, convention of starting w/ capital
const Person = function (firstName, birthYear) {
  //   console.log(this);
  // not really classes, instance properties:
  this.firstName = firstName;
  this.birthYear = birthYear;

  // never create method inside constructor function, would create copies of this func for each instance
  //   this.calcAge = function () {
  //     console.log(2037 - this.birthYear);
  //   };
};

const jonas = new Person('Jonas', 1991);
console.log(jonas);

// 1. New {} empty obj is created
// 2. function is called, this = {}
// 3. {} linked to prototype
// 4. function auto return {}

const matilda = new Person('Matilda', 2017);
const jack = new Person('Jack', 1975);
// obj from constructor func, simulate classes, "instance of Person"

console.log(jonas instanceof Person);

// static methods
Person.hey = function () {
  console.log('Hey there');
  console.log(this); // constructor function
};
Person.hey();
// not inherited, so jonas.hey(); wouldn't work

// prototypes
console.log(Person.prototype);

Person.prototype.calcAge = function () {
  console.log(2037 - this.birthYear);
};
jonas.calcAge(); // jonas has no calcAge method but this still works

console.log(jonas.__proto__);
console.log(jonas.__proto__ === Person.prototype); // Person.prototype not the prototype of Person but the prototype of objs of "type Person"

console.log(Person.prototype.isPrototypeOf(jonas));
console.log(Person.prototype.isPrototypeOf(Person));

Person.prototype.species = 'Homo Sapiens';
console.log(jonas.species, matilda.species); // inherit properties but not own property, not directly in the ob
console.log(jonas.hasOwnProperty('species'));

console.log(jonas.__proto__.__proto__); // Object.prototype, top of prototype chain
console.log(jonas.__proto__.__proto__.__proto__); // null

console.log(Person.prototype.constructor); // func itself
console.dir(Person.prototype.constructor);

const arr = [3, 5, 4, 5]; // new Array === []
console.log(arr.__proto__);
console.log(arr.__proto__ === Array.prototype);
console.log(arr.__proto__.__proto__);

Array.prototype.unique = function () {
  return [...new Set(this)]; // all arrays inherit this, generally not a good idea tho b/c next version of JS might end up w/ duplicate name but work in different way, also prob if in team and same method but differ name -> bugs
};

console.log(arr.unique());

const h1 = document.querySelector('h1');
console.dir(h1); // chain going very far to obj
console.dir(x => x + 1); // prototype having bind and etc, can call methods on funcs b/c objs and objs all have prototypes (function prototype)
*/
