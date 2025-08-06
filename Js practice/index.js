//Capitalize first letter
const str1 = "hello world";
const res1 = str1
  .split(" ")
  .map((n) => n.charAt(0).toUpperCase() + n.slice(1))
  .join(" ");
console.log(res1);

//reverse string

const str2 = "javascript";
const res2 = str2.split("").reverse().join("");
console.log(res2);

// Palindrome

const str3 = "madam";
const res3 = str3.split("").reverse().join("");
const isPalindrome = str3 === res3;
console.log(isPalindrome);

//Vowels in string
let str4 = "Hello World";
let count = 0;
let vowels = "aeiouAEIOU";

for (let char of str4) {
  if (vowels.includes(char)) {
    count++;
  }
}
console.log(count);

//Replace all spaces with hypens
const str5 = "hello world js";
const res5 = str5.split(" ").join("-");
console.log(res5);

// Find index of first and last occurrence of a character
const str6 = "banana"; // for character a for last, character b for first
const char = "a";

const firstIndex = str6.indexOf(char);
const lastIndex = str6.lastIndexOf(char);
console.log(firstIndex);
console.log(lastIndex);

//Convert sentence to title case

const str7 = "this is a title";
const res7 = str7
  .split(" ")
  .map((i) => i.charAt(0).toUpperCase() + i.slice(1))
  .join(" ");
console.log(res7);

//Remove Duplicate characters
let str8 = "aabbcc";

let res8 = [...new Set(str8)].join("");

console.log(res8);

// Find Longest word

let sentence = "I am learning JavaScript";

let words = sentence.split(" ");
let longest = "";

for (let word of words) {
  if (word.length > longest.length) {
    longest = word;
  }
}

console.log(longest); // 👉 "JavaScript"

// count frequency of each character

const str9 = "hello";
const res9 = str9.split("").reduce((acc, item) => {
  acc[item] = (acc[item] || 0) + 1;
  return acc;
}, {});
console.log(res9);

//Truncate a string and add "..." if longer than N chars

let str10 = "Javascript is fun"; // limit = 10
let limit = 10;

let res10 = str10;
if (str10.length > limit) {
  res10 = str10.slice(0, limit) + "...";
}
console.log(res10);


//Find maximum age with data
const people = [
  {name:'Alice', age:45},
  {name:'Bob', age:67},
  {name:'Cipher', age:23}
]

const maxAge = [...people].sort((a,b) => b.age - a.age)[0]
console.log(maxAge)