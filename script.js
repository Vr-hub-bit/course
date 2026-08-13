const root = document.querySelector('#root');

const teal = '#12e4c2';
const gray = '#d6d6d6';
const doneGray = '#9a9a9a';
const border = '2px solid #111';

let todos = [];
let nextId = 1;
let filter = 'all';
let searchText = '';

function apply(el, styles) {
    for (let key in styles) {
        el.style[key] = styles[key];
    }
}

function getDate() {
    const now = new Date();
    const day = String(now.getDate()).padStart(2, '0');
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const year = now.getFullYear();
    return day + '.' + month + '.' + year;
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
    width: '960px',
    margin: '40px auto',
    padding: '28px',
    background: gray,
    border: border,
    borderRadius: '22px',
    minHeight: '560px'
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
        padding: '10px 18px',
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

function createField(placeholder, width) {
    const field = document.createElement('input');
    field.type = 'text';
    field.placeholder = placeholder;
    apply(field, {
        boxSizing: 'border-box',
        flex: width ? 'none' : '1',
        width: width || 'auto',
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
    return field;
}

const header = document.createElement('div');
apply(header, {
    display: 'flex',
    alignItems: 'center',
    gap: '14px',
    marginBottom: '18px'
});

const deleteAllButton = createTealButton('Удалить все');
const deleteLastButton = createTealButton('Удалить последнее');
const input = createField('Введите задачу...');
const addButton = createTealButton('Добавить');
header.append(deleteAllButton, deleteLastButton, input, addButton);

const toolbar = document.createElement('div');
apply(toolbar, {
    display: 'flex',
    alignItems: 'center',
    gap: '14px',
    marginBottom: '28px'
});

const stats = document.createElement('div');
apply(stats, {
    flex: '1',
    fontSize: '18px',
    color: '#111'
});

const allCount = document.createElement('span');
const completedCount = document.createElement('span');
apply(completedCount, {
    marginLeft: '18px'
});
stats.append(allCount, completedCount);

const showAllButton = createTealButton('Показать все');
const showCompletedButton = createTealButton('Показать выполненные');
const searchInput = createField('Поиск...', '220px');
toolbar.append(stats, showAllButton, showCompletedButton, searchInput);

const list = document.createElement('div');
apply(list, {
    display: 'flex',
    flexDirection: 'column',
    gap: '18px'
});

function visibleTodos() {
    const query = searchText.toLowerCase();
    const result = [];
    for (let i = 0; i < todos.length; i++) {
        const todo = todos[i];
        const matchesFilter = filter === 'all' || todo.done === true;
        const matchesSearch = todo.text.toLowerCase().indexOf(query) !== -1;
        if (matchesFilter && matchesSearch) {
            result.push(todo);
        }
    }
    return result;
}

function updateStats() {
    let completed = 0;
    for (let i = 0; i < todos.length; i++) {
        if (todos[i].done) {
            completed = completed + 1;
        }
    }
    allCount.textContent = 'Всего: ' + todos.length;
    completedCount.textContent = 'Выполнено: ' + completed;
}

function render() {
    list.innerHTML = '';
    updateStats();
    const items = visibleTodos();
    for (let i = 0; i < items.length; i++) {
        list.append(createCard(items[i]));
    }
}

function createCard(todo) {
    const item = document.createElement('div');
    apply(item, {
        boxSizing: 'border-box',
        display: 'flex',
        alignItems: 'stretch',
        gap: '14px',
        padding: '14px',
        background: todo.done ? doneGray : gray,
        border: border,
        borderRadius: '16px',
        minHeight: '110px'
    });

    const checkButton = createSquareButton(todo.done ? '✓' : '');
    checkButton.style.alignSelf = 'center';

    const textBox = document.createElement('div');
    textBox.textContent = todo.text;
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
    dateBox.textContent = todo.date;
    apply(dateBox, {
        boxSizing: 'border-box',
        background: '#fff',
        border: border,
        borderRadius: '8px',
        padding: '6px 12px',
        fontSize: '16px',
        color: '#111'
    });

    checkButton.onclick = function () {
        todo.done = !todo.done;
        render();
    };

    deleteButton.onclick = function () {
        const next = [];
        for (let i = 0; i < todos.length; i++) {
            if (todos[i].id !== todo.id) {
                next.push(todos[i]);
            }
        }
        todos = next;
        render();
    };

    right.append(deleteButton, dateBox);
    item.append(checkButton, textBox, right);
    return item;
}

function addTodo(text, done) {
    todos.push({
        id: nextId,
        text: text,
        done: done === true,
        date: getDate()
    });
    nextId = nextId + 1;
    render();
}

addButton.onclick = function () {
    const text = input.value.trim();
    if (text === '') {
        return;
    }
    addTodo(text, false);
    input.value = '';
};

input.onkeydown = function (event) {
    if (event.key === 'Enter') {
        addButton.click();
    }
};

deleteAllButton.onclick = function () {
    todos = [];
    render();
};

deleteLastButton.onclick = function () {
    if (todos.length === 0) {
        return;
    }
    todos.pop();
    render();
};

showAllButton.onclick = function () {
    filter = 'all';
    render();
};

showCompletedButton.onclick = function () {
    filter = 'completed';
    render();
};

searchInput.oninput = function () {
    searchText = searchInput.value;
    render();
};

app.append(header, toolbar, list);
root.append(app);

addTodo('Текст задачи', true);
addTodo('Текст задачи', false);
