function getSum(a, b) {
    const min = Math.min(a, b);
    const max = Math.max(a, b);
    const count = max - min + 1;
    return count * (min + max) / 2;
}

console.log('===== getSum =====');
console.log('getSum(1, 0):', getSum(1, 0));
console.log('getSum(1, 2):', getSum(1, 2));
console.log('getSum(0, 1):', getSum(0, 1));
console.log('getSum(1, 1):', getSum(1, 1));
console.log('getSum(-1, 0):', getSum(-1, 0));
console.log('getSum(-1, 2):', getSum(-1, 2));

function fooBoo(boolValue, foo, boo) {
    if (boolValue === true) {
        foo();
    } else {
        boo();
    }
}

function foo() {
    console.log('foo');
}

function boo() {
    console.log('boo');
}

console.log('\n===== fooBoo =====');
console.log('fooBoo(true, foo, boo):');
fooBoo(true, foo, boo);
console.log('fooBoo(false, foo, boo):');
fooBoo(false, foo, boo);

function isTriangle(a, b, c) {
    if (a <= 0 || b <= 0 || c <= 0) {
        return false;
    }
    return a + b > c && a + c > b && b + c > a;
}

console.log('\n===== isTriangle =====');
console.log('isTriangle(3, 4, 5):', isTriangle(3, 4, 5));
console.log('isTriangle(1, 1, 3):', isTriangle(1, 1, 3));
console.log('isTriangle(0, 5, 5):', isTriangle(0, 5, 5));
console.log('isTriangle(5, 5, 5):', isTriangle(5, 5, 5));
console.log('isTriangle(-1, 2, 3):', isTriangle(-1, 2, 3));

function breakChocolate(n, m) {
    if (n <= 0 || m <= 0) {
        return 0;
    }
    return n * m - 1;
}

console.log('\n===== breakChocolate =====');
console.log('breakChocolate(2, 1):', breakChocolate(2, 1));
console.log('breakChocolate(3, 1):', breakChocolate(3, 1));
console.log('breakChocolate(2, 2):', breakChocolate(2, 2));
console.log('breakChocolate(1, 1):', breakChocolate(1, 1));
console.log('breakChocolate(0, 5):', breakChocolate(0, 5));
console.log('breakChocolate(-1, 3):', breakChocolate(-1, 3));

function sumFromZero(n) {
    let sum = 0;
    for (let i = 0; i <= n; i++) {
        sum += i;
    }
    return sum;
}

function creditOverpayment(amount) {
    const rate = 0.17;
    const years = 5;
    return amount * rate * years;
}

function trimString(str, from, to) {
    return str.slice(from, to);
}

function getSumNumbers(num) {
    let sum = 0;
    let str = String(num);
    for (let i = 0; i < str.length; i++) {
        sum += Number(str[i]);
    }
    return sum;
}

console.log('\n===== Дополнительные задачи =====');
console.log('sumFromZero(100):', sumFromZero(100));
console.log('creditOverpayment(100000):', creditOverpayment(100000));
console.log('trimString("Hello world", 0, 5):', trimString('Hello world', 0, 5));
console.log('getSumNumbers(2021):', getSumNumbers(2021));