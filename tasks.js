console.log('===== Задача 1 =====');
const rgb = (r = 0, g = 0, b = 0) => `rgb(${r}, ${g}, ${b})`;

console.log(rgb(23, 100, 134));
console.log(rgb());
console.log(rgb(23));
console.log(rgb(23, 100));

console.log('\n===== Задача 3 =====');
const ask = (question, yes, no) => {
    if (confirm(question)) {
        yes();
    } else {
        no();
    }
};

ask(
    'Вы согласны?',
    () => alert('Вы согласились.'),
    () => alert('Вы отменили выполнение.')
);

console.log('\n===== Задача 3 =====');
function confirmPassword(password, runSuccess, runError) {
    const value = prompt('Подтвердите пароль');
    if (value === password) {
        runSuccess();
    } else {
        runError();
    }
}

confirmPassword(
    '1234',
    () => {
        alert('Пароль успешно подтвержден');
    },
    () => {
        alert('Пароль не совпадает');
    }
);

console.log('\n===== Задача 4 =====');
const numbers = [32, -7, 74, 0, -46, -2, 101, -13];

numbers.forEach((num) => {
    if (num > 0) {
        console.log(num);
    }
});

const absNumbers = numbers.map((num) => Math.abs(num));
console.log(absNumbers);

const zero = numbers.find((num) => num === 0);
console.log(zero);

const negatives = numbers.filter((num) => num < 0);
console.log(negatives);

const sum = numbers.reduce((acc, num) => acc + num, 0);
console.log(sum);

console.log('\n===== Задача 5 =====');
(function (x, y) {
    const coords = { x, y };
    console.log(coords);
})(108, 45);

console.log('\n===== Задача 6 =====');
function HtmlElement(name, content, styles) {
    this.name = name;
    this.content = content;
    this.styles = styles;
    this.show = function () {
        this.styles.display = 'block';
    };
    this.hide = function () {
        this.styles.display = 'none';
    };
}

const element = new HtmlElement('div', 'Hello world', {
    fontSize: '12px',
    backgroundColor: 'gray'
});

console.log(element);
element.hide();
console.log(element.styles);
element.show();
console.log(element.styles);

console.log('\n===== Задача 7 =====');
function changeUserName(newUserName) {
    this.userName = newUserName;
}

const user = {
    userName: ''
};

changeUserName.call(user, 'Ivan');
console.log(user);

changeUserName.apply(user, ['Petr']);
console.log(user);

const boundChangeUserName = changeUserName.bind(user);
boundChangeUserName('Alex');
console.log(user);
