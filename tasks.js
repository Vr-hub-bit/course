console.log('===== Задача 3 =====');
const numbers = [5, 43, 63, 23, 90];
numbers.length = 0;
console.log(numbers);

const numbers2 = [5, 43, 63, 23, 90];
numbers2.splice(0, numbers2.length);
console.log(numbers2);

console.log('\n===== Задача 4 =====');
const students = ['Polina', 'Dasha', 'Masha'];
students.pop();
students.push('Borya');
students.shift();
students.unshift('Andrey');
console.log(students);

console.log('\n===== Задача 5 =====');
const cats = ['Gachito', 'Tom', 'Batman'];

for (let i = 0; i < cats.length; i++) {
    console.log(cats[i]);
}

for (let cat of cats) {
    console.log(cat);
}

console.log('\n===== Задача 6 =====');
const evenNumbers = [2, 4, 6, 8, 10];
const oddNumbers = [1, 3, 5, 7, 9];
const allNumbers = evenNumbers.concat(oddNumbers);
console.log(allNumbers);
console.log('Индекс числа 8:', allNumbers.indexOf(8));

console.log('\n===== Задача 7 =====');
const binary = [0, 0, 0, 0];
let binaryString = binary.join('1');
console.log(binaryString);

console.log('\n===== Задача 1 (продвинутый) =====');
function isPalindrome(word) {
    let lowerWord = word.toLowerCase();
    let reversed = '';
    for (let i = lowerWord.length - 1; i >= 0; i--) {
        reversed = reversed + lowerWord[i];
    }
    return lowerWord === reversed;
}

console.log(isPalindrome('шалаш'));
console.log(isPalindrome('привет'));
console.log(isPalindrome('Алла'));

console.log('\n===== Задача 2 (продвинутый) =====');
const matrix = [
    [12, 98, 78, 65, 23],
    [54, 76, 98, 43, 65],
    [13, 324, 65, 312],
    [9092, 22, 45, 90000],
];

let sum = 0;
let count = 0;

for (let row of matrix) {
    for (let num of row) {
        sum = sum + num;
        count = count + 1;
    }
}

let average = sum / count;
console.log('Среднее значение:', average);

console.log('\n===== Задача 3 (продвинутый) =====');
const mixedNumbers = [-14, 24, -89, 43, 0, -1, 412, 4];
let positive = [];
let negative = [];

for (let num of mixedNumbers) {
    if (num >= 0) {
        positive.push(num);
    } else {
        negative.push(num);
    }
}

console.log(positive);
console.log(negative);

console.log('\n===== Задача 4 (продвинутый) =====');
let randomNumbers = [];
for (let i = 0; i < 5; i++) {
    randomNumbers.push(Math.floor(Math.random() * 100));
}

let cubedNumbers = [];
for (let num of randomNumbers) {
    cubedNumbers.push(num ** 3);
}

console.log(randomNumbers);
console.log(cubedNumbers);
