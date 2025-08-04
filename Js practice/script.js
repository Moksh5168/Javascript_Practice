const message = "hello world!";
const index = message[4];
console.log(index);
// uperCase, lowerCase, trim, trimStart, trimEnd, length
const message1 = "Hello World!";
const capitalMessage = message.toUpperCase();
capitalMessage;
const lowerCase = message.toLowerCase();
console.log(lowerCase);
const count = message1.length;
console.log(count);

const faltu = "Hi,I am anurag.   ";
const final = faltu.trim().toLowerCase().toUpperCase();
final;

const before = faltu.trimStart().trimEnd();
before;

//includes
const finalMessage = faltu.includes("am");
finalMessage;
//indexOf
finalStr = faltu.indexOf("a");
finalStr;

//replace
const replace = faltu.replace("am", "the");
replace;

//replaceAll
const replaceAll = faltu.replaceAll("a", "A");
replaceAll;

//concat
const result = faltu.concat(replaceAll);
result;

//padStart

const padStart = "7893";
const fourDigit = padStart.padStart(16, "*");
fourDigit;
const maskedAccount = padStart.padEnd(16, "*");
maskedAccount;

//charAt
const charAt = faltu.charAt(1);
charAt;

//charCodeAt

const charCode = faltu.charCodeAt(1);
charCode;

//split

const str = "My name is anurag";
const split = str.split(" ");
split;

//Template literal

const templateString = `Last four digit of my mobile is ${fourDigit}`;
templateString;

const templateString2 = `I have $${padStart} in my account`;
templateString2;

// alert("Are you sure?");
// confirm("Your message goes here"); // result is always is in boolean like true(Ok) or false(Cancel) value
// const userInput = prompt("Please enter your name");
// console.log(userInput);
