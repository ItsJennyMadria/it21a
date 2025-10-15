// console.log("Hello world");

// num1 = 2;
// num2 = 3;

// sum = num1 + num2;
// diff = num1 - num2;
// prod = num1 * num2;
// quo = num1 / num2;

// console.log("The sum of " + num1 + " & " + num2 + " is " + sum);
// console.log("The difference of " + num1 + " & " + num2 + " is " + diff);
// console.log("The product of " + num1 + " & " + num2 + " is " + prod);
// console.log("The quotient of " + num1 + " & " + num2 + " is " + quo);

// let letters = ["a", "b", "c", "d",];
// let highest = letters.reduce((max,char) => char.charCodeAt(0)> max.charCodeAt(0)?char:max);
// console.log("the hightest letter is: " + highest);
// const readline = require("readline");

// const rl = readline.createInterface({
//     input: process.stdin,
//     output: process.stdout,

const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
});

rl.question("Enter a letter: ", ch => {
    let letters = ["a", "e", "i", "o", "u"];
    if (ch == 'a' || ch == 'e' || ch == 'i' || ch == 'o' || ch == 'u') {
    console.log(ch + " is a vowel");
    } else {
    console.log(ch + " is not a vowel, please try again");
    }
});


// let numbers = [1,2,3,4,5];
// let a = Math.max(...numbers);
// console.log("the highest number is " + a);

// let letters = ["a", "e", "i", "o", "u"];
// let highest = letters.reduce((max,char)=> char.charCodeAt(0)>max.charCodeAt(0)?char:max);
// console.log("the highest letter is " + highest);


