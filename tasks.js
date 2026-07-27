console.log('===== Задача 1 =====');
let name = 'Алексей';
let student = name;
console.log('name:', name);
console.log('student:', student);

console.log('\n===== Задача 2 =====');
let text = 'Hello';
let counter = 100500;
let isOpen = true;
let someValue = null;

let typeText = typeof text;
let typeCounter = typeof counter;
let typeIsOpen = typeof isOpen;
let typeSomeValue = typeof someValue;

console.log('typeText:', typeText);
console.log('typeCounter:', typeCounter);
console.log('typeIsOpen:', typeIsOpen);
console.log('typeSomeValue:', typeSomeValue);

console.log('\n===== Задача 3 =====');
console.log('String(5):', String(5));
console.log('String(-2):', String(-2));
console.log("Boolean('Some string'):", Boolean('Some string'));
console.log("Boolean(''):", Boolean(''));
console.log("Boolean(' '):", Boolean(' '));
console.log('String(0):', String(0));
console.log('String(NaN):', String(NaN));
console.log('Number(false):', Number(false));
console.log("Number('Hi'):", Number('Hi'));
console.log('Boolean(-25):', Boolean(-25));
console.log("+ ' ':", +' ');
console.log("Number(' \\n \\t '):", Number(' \n \t '));
console.log('String(undefined):', String(undefined));
console.log('+null:', +null);
console.log('Boolean(undefined):', Boolean(undefined));
console.log('Number(undefined):', Number(undefined));

console.log('\n===== Задача 4 =====');
let firstName = prompt('Введите ваше имя');
let lastName = prompt('Введите вашу фамилию');
let fullName = firstName + ' ' + lastName;
alert(fullName);

console.log('\n===== Задача 5 =====');
let salaryPavel = 1500;
let salaryOlga = 1200;
let salaryMark = 2100;
let totalSalary = salaryPavel + salaryOlga + salaryMark;
alert('Суммарная зарплата: ' + totalSalary);

console.log('\n===== Задача 1 (базовый) =====');
let x = 20;
let y = 58;
let z = 42;
let sum = x + y + z;
console.log('Сумма x + y + z:', sum);

console.log('\n===== Задача 2 (базовый) =====');
let secondsInMinute = 60;
let minutesInHour = 60;
let hoursInDay = 24;
let daysInYear = 365;
let age = 25;
let myAgeInSeconds = age * daysInYear * hoursInDay * minutesInHour * secondsInMinute;
console.log('Мой возраст в секундах:', myAgeInSeconds);

console.log('\n===== Задача 3 (базовый) =====');
let count = 42;
let userName = '42';
let countToString = String(count);
let userNameToNumber = Number(userName);
console.log('count как строка:', countToString);
console.log('userName как число:', userNameToNumber);
console.log('Способ 2 - count + "" :', count + '');
console.log('Способ 2 - +userName:', +userName);

console.log('\n===== Задача 4 (базовый) =====');
let a = 1;
let b = 2;
let c = 'белых медведей';
let result = '' + a + b + ' ' + c;
console.log(result);

console.log('\n===== Задача 5 (базовый) =====');
let word1 = 'доступ';
let word2 = 'морпех';
let word3 = 'наледь';
let word4 = 'попрек';
let word5 = 'рубило';
let lengthWords = word1.length + word2.length + word3.length + word4.length + word5.length;
console.log('Суммарная длина слов:', lengthWords);

console.log('\n===== Задача 6 (базовый) =====');
let var1 = 10;
let var2 = 'Hello';
let var3 = true;
console.log('Variable: var1 have type: ' + typeof var1);
console.log('Variable: var2 have type: ' + typeof var2);
console.log('Variable: var3 have type: ' + typeof var3);

console.log('\n===== Задача 7 (базовый) =====');
let userNamePrompt = prompt('Введите ваше имя');
let userAgePrompt = prompt('Введите ваш возраст');
console.log('Имя:', userNamePrompt);
console.log('Возраст:', userAgePrompt);

console.log('\n===== Задача 1 (продвинутый) =====');
let a1 = 4;
let b1 = 3;
a1 = a1 + b1;
b1 = a1 - b1;
a1 = a1 - b1;
console.log('a1 =', a1);
console.log('b1 =', b1);

console.log('\n===== Задача 2 (продвинутый) =====');
let codeWord1 = 'обернись';
let codeWord2 = 'неужели';
let codeWord3 = 'огурцы';
let codeWord4 = 'липкие';
let codeWord5 = '?!';
let cipher = codeWord1[1] + codeWord2[1] + codeWord3[1] + codeWord4[1] + codeWord5[1];
console.log('Шифр:', cipher);