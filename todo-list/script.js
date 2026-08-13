const root = document.querySelector('#root');

const app = document.createElement('div');
app.classList.add('todo-app');

const title = document.createElement('h1');
title.textContent = 'Todo List';

const form = document.createElement('div');
form.classList.add('todo-form');

const input = document.createElement('input');
input.type = 'text';
input.placeholder = 'Новая задача';

const addButton = document.createElement('button');
addButton.type = 'button';
addButton.textContent = 'Добавить';

form.append(input, addButton);

const list = document.createElement('ul');
list.classList.add('todo-list');

function addTodo(text) {
    const item = document.createElement('li');
    item.classList.add('todo-item');

    const task = document.createElement('span');
    task.textContent = text;

    const deleteButton = document.createElement('button');
    deleteButton.type = 'button';
    deleteButton.textContent = '×';
    deleteButton.onclick = function () {
        item.remove();
    };

    item.append(task, deleteButton);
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

addTodo('Купить молоко');
addTodo('Сделать домашнее задание');
addTodo('Погулять');

app.append(title, form, list);
root.append(app);
