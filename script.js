// Задача 1. 
const numbers = [5, 43, 63, 23, 90];
numbers.length = 0;
console.log(numbers);

const numbers2 = [5, 43, 63, 23, 90];
numbers2.splice(0, numbers2.length);
console.log(numbers2);

// Задача 4. 
const students = ['Polina', 'Dasha', 'Masha'];
students.pop();
students.push('Borya');
students.shift();
students.unshift('Andrey');
console.log(students);

// Задача 5. 
const cats = ['Gachito', 'Tom', 'Batman'];
for (let i = 0; i < cats.length; i++) {
    console.log(cats[i]);
}
for (let cat of cats) {
    console.log(cat);
}

// Задача 6.
const evenNumbers = [2, 4, 6, 8, 10];
const oddNumbers = [1, 3, 5, 7, 9];
const allNumbers = evenNumbers.concat(oddNumbers);
console.log(allNumbers);
console.log(allNumbers.indexOf(8));

// Задача 7. 
const binary = [0, 0, 0, 0];
const binaryString = binary.join('');
console.log(binaryString);
const result = '0' + binaryString + '10' + '10';
console.log(result);

// Палиндром
function isPalindrome(word) {
    const reversed = word.split('').reverse().join('');
    return word === reversed;
}
console.log(isPalindrome('шалаш'));
console.log(isPalindrome('привет'));

// Среднее значение в многомерном массиве
const matrix = [
    [12, 98, 78, 65, 23],
    [54, 76, 98, 43, 65],
    [13, 324, 65, 312],
    [9092, 22, 45, 90000]
];
let sum = 0;
let count = 0;
for (let row of matrix) {
    for (let num of row) {
        sum += num;
        count++;
    }
}
console.log(sum / count);

// Положительные и отрицательные числа
const mixedNumbers = [-14, 24, -89, 43, 0, -1, 412, 4];
const positive = [];
const negative = [];
for (let num of mixedNumbers) {
    if (num >= 0) {
        positive.push(num);
    } else {
        negative.push(num);
    }
}
console.log(positive);
console.log(negative);

// Случайные числа и куб
const randomArray = [];
for (let i = 0; i < 5; i++) {
    randomArray.push(Math.floor(Math.random() * 10) + 1);
}
const cubedArray = [];
for (let num of randomArray) {
    cubedArray.push(num ** 3);
}
console.log(randomArray);
console.log(cubedArray);