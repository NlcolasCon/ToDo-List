let todoList = [];
function addTask(){
    todoList.push({name: document.querySelector(".js-input").value, date: document.querySelector(".js-date-input").value});
    document.querySelector(".js-input").value = '';
    document.querySelector(".js-date-input").value = '';
    printList();
}
function addTaskKeydown(event){
    if(event.key === 'Enter'){
        addTask();
    }
}
function printList(){
    let tasks = '';
    for(let i = 0; i < todoList.length; i++){
        tasks += '<div class="todo-name">' + todoList[i].name + '</div>';
        tasks += '<div class="todo-date">' + todoList[i].date + '</div>';
        tasks += '<button class="delete-button" onclick="deleteTask('+ i +');">Delete</button>';
    }
    document.querySelector(".js-tasks").innerHTML = tasks;
}
function deleteTask(index){
    todoList.splice(index, 1);
    printList();
}
