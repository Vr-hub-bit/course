console.log('===== Задача 1 =====');
console.log(location.href);

// location.href = 'about.html';
// location.reload();
// history.back();

const heading = document.querySelector('h1');
const textParagraph = document.querySelector('.text');
const listItem3 = document.querySelector('#listItem3');
const listItems = document.querySelectorAll('.list-item');

if (textParagraph && listItem3) {
    console.log('\n===== Задача 2 =====');
    console.log(heading);
    console.log(textParagraph);
    console.log(listItem3);
    console.log(listItems);

    console.log('\n===== Задача 3 =====');
    console.log(textParagraph.textContent);
    heading.textContent = 'Title level 1';
    listItem3.innerHTML = '<strong>List item 3</strong>';

    console.log('\n===== Задача 4 =====');
    const link = document.querySelector('p a');
    link.setAttribute('target', '_blank');
    link.setAttribute('rel', 'noopener');
    link.removeAttribute('role');
    link.setAttribute('href', 'https://learn.javascript.ru');
    console.log(link);

    console.log('\n===== Задача 5 =====');
    const imageUrl = 'https://upload.wikimedia.org/wikipedia/commons/6/6a/JavaScript-logo.png';
    const image = document.createElement('img');
    image.src = imageUrl;
    heading.after(image);
    const imageCopy = image.cloneNode(true);
    document.body.append(imageCopy);

    console.log('\n===== Задача 6 =====');
    const links = [
        'https://learn.javascript.ru',
        'https://learn.javascript.ru/searching-elements-dom',
        'https://learn.javascript.ru/structure',
        '#test'
    ];

    links.forEach((href, index) => {
        const a = document.createElement('a');
        a.href = href;
        a.textContent = 'Link ' + (index + 1);
        a.classList.add('link');
        document.body.append(a);
    });
}
