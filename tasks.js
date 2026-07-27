let x = 5;
let y = 10;
let z = 3;

console.log('===== Задача 1 =====');
console.log('Сумма x + y + z:', x + y + z);
console.log('Разность z - x:', z - x);
console.log('Произведение x * y:', x * y);
console.log('z в степени y:', z ** y);
console.log('Остаток от деления y на x:', y % x);

console.log('\n===== Задача 2 =====');
let someString = prompt('Введите что-нибудь') ?? 'Default string';
console.log(someString);

console.log('\n===== Задача 3 =====');
console.log("'' + 1 + 0 =", '' + 1 + 0);
console.log("'' - 1 + 0 =", '' - 1 + 0);
console.log('true + false =', true + false);
console.log("6 / '3' =", 6 / '3');
console.log("'2' * '3' =", '2' * '3');
console.log("4 + 5 + 'px' =", 4 + 5 + 'px');
console.log("'$' + 4 + 5 =", '$' + 4 + 5);
console.log("'4' - 2 =", '4' - 2);
console.log("'4px' - 2 =", '4px' - 2);
console.log("' -9 ' + 5 =", ' -9 ' + 5);
console.log("' -9 ' - 5 =", ' -9 ' - 5);
console.log('null + 1 =', null + 1);
console.log('undefined + 1 =', undefined + 1);
console.log("' \\t \\n' - 2 =", ' \t \n' - 2);

console.log('\n===== Задача 4 =====');
let num = prompt('Введите число');
if (isNaN(num) || num === '' || num === null) {
    alert('Ошибка ввода');
} else {
    num = Number(num);
    if (num % 2 === 0) {
        console.log('Число ' + num + ' четное');
    } else {
        console.log('Число ' + num + ' нечетное');
    }
}

console.log('\n===== Задача 5 =====');
let a = 15;
let b = -8;
let c = 23;
if (a > b && a > c) {
    console.log('Наибольшее число:', a);
} else if (b > a && b > c) {
    console.log('Наибольшее число:', b);
} else {
    console.log('Наибольшее число:', c);
}

console.log('\n===== Задача 6 =====');
let i = 0;
while (i < 10) {
    console.log(i * i);
    i++;
}

console.log('\n===== Задача 7 =====');
let sum = 0;
for (let j = 0; j <= 20; j++) {
    if (j % 5 === 0) {
        continue;
    }
    sum += j;
    if (sum > 15) {
        break;
    }
}
console.log('Сумма чисел от 0 до 20 (пропуская кратные 5, до 15):', sum);

console.log('\n===== Задача 8 =====');
let number;
while (true) {
    number = prompt('Введите число больше 100');
    if (number === null) {
        break;
    }
    number = Number(number);
    if (number > 100) {
        break;
    }
}