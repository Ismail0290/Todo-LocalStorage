document.addEventListener("DOMContentLoaded", () => {
  const todoInput = document.getElementById("todo-input");
const addTaskButton = document.getElementById("add-task-btn");
const todoList = document.getElementById("todo-list");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

tasks.forEach(task => renderTask(task));

addTaskButton.addEventListener("click", () => {
  const taskText = todoInput.value.trim();
  if(taskText === "") return;
  const newTask = {
    id: Date.now(),
    text: taskText,
    completed: false
  };
  tasks.push(newTask);
  saveTask();
  renderTask(newTask);
  todoInput.value = "";
  console.log(tasks);
})

function renderTask(task){
  const li = document.createElement('li');
  li.setAttribute("data-id", task.id);
  li.innerHTML = `
  <span>${task.text}</span>
  <button>delete</button>
  `;

  li.addEventListener("click", (e) =>{
    if(e.target.tagName === 'BUTTON') return;
    task.completed = !task.completed;
    li.classList.toggle('completed');
    saveTask();
  })

  if(task.completed === true){
    li.classList.toggle('completed');
  }

  li.querySelector("button").addEventListener('click', (e) => {
    e.stopPropagation(); // to stop from event bubbling, prevent toggle from firing
    tasks = tasks.filter((t) => t.id !== task.id);//whatever button i am clicking on, that particular task will get out of the tasks array. it will be filtered out from it. tasks array will now have all the elements despite of the li that we have clicked 'delete'
    li.remove();
    saveTask();
  })

  todoList.appendChild(li);

  console.log(task.text);
}

function saveTask() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}
})