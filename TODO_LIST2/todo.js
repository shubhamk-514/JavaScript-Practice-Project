// Load data from localStorage if available
let todoList = JSON.parse(localStorage.getItem('todo-list')) || [];
displayItems();

function addtodo() {
    let inputElement = document.querySelector('#todo-input');
    let dateElement = document.querySelector('#todo-date');
    
    let todoItem = inputElement.value.trim();
    let todoDate = dateElement.value;

    if(todoItem === ""){
        alert("Please enter a task!");
        return;
    }

    todoList.push({ item: todoItem, dueDate: todoDate });

    inputElement.value = '';
    dateElement.value = '';

    saveStorage();
    displayItems();
}

function displayItems() {
    let containerElement = document.querySelector('.todo-container');
    let newHtml = '';

    for (let i = 0; i < todoList.length; i++) {
        let { item, dueDate } = todoList[i];
        newHtml += `
            <span>${item}</span>
            <span>${dueDate ? dueDate : "No Date"}</span>
            <button class="btn-delete" onclick="deleteItem(${i})">Delete</button>
        `;
    }

    containerElement.innerHTML = newHtml;
}

function deleteItem(index) {
    todoList.splice(index, 1);
    saveStorage();
    displayItems();
}

function saveStorage() {
    localStorage.setItem('todo-list', JSON.stringify(todoList));
}
