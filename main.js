


async function getComments2() {
    let list = document.createElement('div');
    list.classList.add('list');
    try {
        let res = await fetch('https://jsonplaceholder.typicode.com/comments');
        let data = await res.json();
        data.forEach((comment) => {
            let { body, email, name } = comment;
            let title = document.createElement('h2');
            let text = document.createElement('p');
            let emailLink = document.createElement('a'); 
            let item = document.createElement('div');
            item.classList.add('item');
            title.innerHTML = `Имя: ${name}`;
            text.innerHTML = `Сообщение: ${body}`;
            emailLink.innerHTML = `Почта: ${email}`;
            emailLink.href = `mailto:${email}`;
            item.append(title, text, emailLink);
            list.append(item);
        });
        document.body.append(list);
    } catch (error) {
        console.log('Ошибка:', error);
    }
}

getComments2();