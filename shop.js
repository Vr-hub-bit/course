const TAX_RATE = 0.08;
const PHONE_PRICE = 200;
const ACCESSORY_PRICE = 30;
let bankBalance = 1000;

function calculateTax(amount) {
    return amount * TAX_RATE;
}

function formatPrice(amount) {
    return '$' + amount.toFixed(2);
}

function canAfford(total) {
    return total <= bankBalance;
}

function buyPhones() {
    let totalSpent = 0;
    let phoneCount = 0;

    while (true) {
        let phoneCost = PHONE_PRICE;
        let accessoryCost = ACCESSORY_PRICE;
        let totalForOne = phoneCost + accessoryCost;
        let totalWithTax = totalForOne + calculateTax(totalForOne);

        if (!canAfford(totalSpent + totalWithTax)) {
            break;
        }

        totalSpent += totalWithTax;
        phoneCount++;
    }

    return {
        total: totalSpent,
        count: phoneCount
    };
}

const result = buyPhones();
console.log('\n===== Shopping =====');
console.log('Phones bought:', result.count);
console.log('Total spent:', formatPrice(result.total));
console.log('Bank balance:', formatPrice(bankBalance));
console.log('Money left:', formatPrice(bankBalance - result.total));

if (result.total > 0) {
    console.log('You bought ' + result.count + ' phones with accessories!');
} else {
    console.log('You cannot afford any phone.');
}