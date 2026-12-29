// Write a function called add7 that takes one number and returns that number + 7.
// add7(10) should return 17
// Write a function called multiply that takes 2 numbers and returns their product.
// multiply(3, 2) should return 6
// Write a function called capitalize that takes a string and returns that string with only the first letter capitalized. Make sure that it can take strings that are lowercase, UPPERCASE or BoTh.
// capitalize("abcd") should return "Abcd"
// capitalize("ABCD") should return "Abcd"
// capitalize("aBcD") should return "Abcd"
// Write a function called lastLetter that takes a string and returns the very last letter of that string:
// lastLetter("abcd") should return "d"

function add7(n) {
    return n + 7;
}

function multiply(a, b) {
    return a * b;
}

function capitalize(str) {
    return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
}

function lastLetter(str) {
    return str.at(-1);
}


console.log(add7(10));           // 17
console.log(multiply(3, 2));     // 6

console.log(capitalize("abcd")); // Abcd
console.log(capitalize("ABCD")); // Abcd
console.log(capitalize("aBcD")); // Abcd

console.log(lastLetter("abcd")); // d