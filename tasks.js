console.log('===== Задача 3 =====');
const student = {
    name: 'John',
    age: 19,
    isHappy: true
};

for (let key in student) {
    console.log(key);
}

for (let key in student) {
    console.log(student[key]);
}

console.log('\n===== Задача 4 =====');
const colors = {
    'ru pum pu ru rum': {
        red: 'красный',
        green: 'зеленый',
        blue: 'синий'
    },
};

console.log(colors['ru pum pu ru rum'].red);
console.log(colors['ru pum pu ru rum'].blue);

console.log('\n===== Задача 5 =====');
let salaries = {
    andrey: 500,
    sveta: 413,
    anton: 987,
    igor: 664,
    alexandra: 199
};

let sum = 0;
let count = 0;

for (let key in salaries) {
    sum = sum + salaries[key];
    count = count + 1;
}

let averageSalary = sum / count;
console.log('Средняя зарплата:', averageSalary);

console.log('\n===== Задача 6 =====');
let login = prompt('Придумайте логин');
let password = prompt('Придумайте пароль');

let user = {
    login: login,
    password: password
};

let confirmLogin = prompt('Подтвердите логин');
let confirmPassword = prompt('Подтвердите пароль');

if (confirmLogin === user.login && confirmPassword === user.password) {
    alert('Добро пожаловать');
} else {
    alert('Логин или пароль введены неверно');
}

console.log('\n===== Задача 1 (продвинутый) =====');
let numbers = {
    0: 'ноль',
    1: 'один',
    2: 'два',
    3: 'три',
    4: 'четыре',
    5: 'пять',
    6: 'шесть',
    7: 'семь',
    8: 'восемь',
    9: 'девять'
};

let score = prompt('Введите счет матча (например 2:5)');
let scoreParts = score.split(':');
let firstTeam = numbers[scoreParts[0]];
let secondTeam = numbers[scoreParts[1]];
console.log(firstTeam + ':' + secondTeam);

console.log('\n===== Задача 2 (продвинутый) =====');
let student1 = {
    name: 'Polina',
    age: 27,
};

let student2 = {
    name: 'Polina',
    age: 27,
};

let areEqual = JSON.stringify(student1) === JSON.stringify(student2);
console.log('Объекты равны:', areEqual);

console.log('\n===== Задача 3 (продвинутый) =====');
const animals = {
    cat: {
        name: 'Енчик',
        age: 3,
    },
    dog: {
        name: 'Орео',
        age: 2,
    }
};

console.log(animals.bird?.name);
