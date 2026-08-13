const root = document.querySelector('#root');

const teal = '#3ee0d0';
const gray = '#d6d6d6';
const border = '2px solid #111';

function apply(el, styles) {
    for (let key in styles) {
        el.style[key] = styles[key];
    }
}

apply(document.body, {
    margin: '0',
    minHeight: '100vh',
    background: '#ffffff',
    fontFamily: 'Arial, sans-serif',
    boxSizing: 'border-box'
});

const app = document.createElement('div');
apply(app, {
    boxSizing: 'border-box',
    width: '760px',
    margin: '40px auto',
    padding: '28px',
    background: gray,
    border: border,
    borderRadius: '22px',
    minHeight: '520px'
});

const header = document.createElement('div');
apply(header, {
    display: 'flex',
    alignItems: 'center',
    gap: '18px',
    marginBottom: '32px'
});

function createTealButton(text) {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = text;
    apply(button, {
        boxSizing: 'border-box',
        background: teal,
        border: border,
        borderRadius: '12px',
        padding: '10px 22px',
        fontSize: '18px',
        fontFamily: 'Arial, sans-serif',
        cursor: 'pointer',
        color: '#111',
        whiteSpace: 'nowrap'
    });
    return button;
}

function createSquareButton(text) {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = text;
    apply(button, {
        boxSizing: 'border-box',
        width: '40px',
        height: '40px',
        background: teal,
        border: border,
        borderRadius: '8px',
        fontSize: '20px',
        fontFamily: 'Arial, sans-serif',
        cursor: 'pointer',
        color: '#111',
        lineHeight: '1',
        padding: '0'
    });
    return button;
}

const deleteAllButton = createTealButton('Удалить все');

const input = document.createElement('input');
input.type = 'text';
input.placeholder = 'Введите задачу...';
apply(input, {
    boxSizing: 'border-box',
    flex: '1',
    height: '48px',
    border: border,
    borderRadius: '12px',
    padding: '0 16px',
    fontSize: '18px',
    fontFamily: 'Arial, sans-serif',
    outline: 'none',
    background: '#fff',
    color: '#111'
});

const addButton = createTealButton('Добавить');
header.append(deleteAllButton, input, addButton);

const list = document.createElement('div');
apply(list, {
    display: 'flex',
    flexDirection: 'column',
    gap: '18px'
});

function getDate() {
    const now = new Date();
    const day = String(now.getDate()).padStart(2, '0');
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const year = now.getFullYear();
    return day + '.' + month + '.' + year;
}

function addTodo(text) {
    const item = document.createElement('div');
    apply(item, {
        boxSizing: 'border-box',
        display: 'flex',
        alignItems: 'stretch',
        gap: '14px',
        padding: '14px',
        background: gray,
        border: border,
        borderRadius: '16px',
        minHeight: '110px'
    });

    const checkButton = createSquareButton('✓');
    checkButton.style.alignSelf = 'center';

    const textBox = document.createElement('div');
    textBox.textContent = text;
    apply(textBox, {
        boxSizing: 'border-box',
        flex: '1',
        background: '#fff',
        border: border,
        borderRadius: '10px',
        padding: '14px 16px',
        fontSize: '18px',
        color: '#111'
    });

    const right = document.createElement('div');
    apply(right, {
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        alignItems: 'flex-end'
    });

    const deleteButton = createSquareButton('X');

    const dateBox = document.createElement('div');
    dateBox.textContent = getDate();
    apply(dateBox, {
        boxSizing: 'border-box',
        background: '#fff',
        border: border,
        borderRadius: '8px',
        padding: '6px 12px',
        fontSize: '16px',
        color: '#111'
    });

    let done = false;
    checkButton.onclick = function () {
        done = !done;
        if (done) {
            textBox.style.textDecoration = 'line-through';
            textBox.style.opacity = '0.55';
        } else {
            textBox.style.textDecoration = 'none';
            textBox.style.opacity = '1';
        }
    };

    deleteButton.onclick = function () {
        item.remove();
    };

    right.append(deleteButton, dateBox);
    item.append(checkButton, textBox, right);
    list.append(item);
}

addButton.onclick = function () {
    const text = input.value.trim();
    if (text === '') {
        return;
    }
    addTodo(text);
    input.value = '';
};

input.onkeydown = function (event) {
    if (event.key === 'Enter') {
        addButton.click();
    }
};

deleteAllButton.onclick = function () {
    list.innerHTML = '';
};

app.append(header, list);
root.append(app);

addTodo('Текст задачи');
addTodo('Текст задачи');
