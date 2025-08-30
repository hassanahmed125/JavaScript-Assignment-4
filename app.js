// Q1. Declare 3 variables in one statement.

// Concatenation Es5

let myName, myCity, myCountry;
myName = 'Naseem Ahmed';
myCity = 'Karachi';
myCountry = 'Pakistan';

let myData = myName + myCity + myCountry
myData = 'my name is ' + myName + ', my city name is ' + myCity + ', my country name is ' + myCountry

// Template Littrel Es6

// let myData = myName + myCity + myCountry
// myData = my name is ${myName}, my city name is ${myCity}, my country name is ${myCountry};

// document.writeln(myData);
console.log(myData);
// alert(myData);

// Q2. Declare 5 legal & 5 illegal variable names.

// 5 Legal Variable Name

let legalVariableName;
legalVariableName = ['userName', ' age', ' $totalAmount', ' isLoggedIn', ' _userId'];

console.log(legalVariableName);

let illegalVariableName;
illegalVariableName = ['123name', ' var', ' user-name', ' my name', ' let'];

console.log(illegalVariableName);

// Q3. Display this in your browser
// a)  A heading stating “Rules for naming JS variables”
// b) Variable names can only contain __, __, __ and __.
// For example $my_1stVariable
// c) Variables must begin with a __, __ or ___. For example $name, _name or name
// d) Variable names are case ___
// e) Variable names should not be JS ___

// a
document.writeln('<h1>“Rules for naming JS variables”</h1>');

// b
document.writeln('<h3>letter, numbers, underscore, dollar signs</h3>');

// c
document.writeln('<h3>name, _name, $name</h3>');

// d
document.writeln('<h3>case-sensitive</h3>');

// e
document.writeln('<h3>keywords</h3>');