// Select Elements

const form = document.getElementById("todoForm");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");


// Load tasks from localStorage

let tasks =
JSON.parse(localStorage.getItem("tasks"))
|| [];


// Display Existing Tasks

displayTasks();


// Submit Event

form.addEventListener("submit", function(event){

    event.preventDefault();

    const task = taskInput.value.trim();

    if(task === ""){

        alert("Please Enter A Task");
        return;

    }

    tasks.push(task);

    saveTasks();

    displayTasks();

    taskInput.value = "";

});


// Save Tasks To localStorage

function saveTasks(){

    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );

}


// Display Tasks

function displayTasks(){

    taskList.innerHTML = "";

    tasks.forEach(function(task, index){

        const li =
        document.createElement("li");

        li.innerText = task;

        const deleteBtn =
        document.createElement("button");

        deleteBtn.innerText = "Delete";

        deleteBtn.addEventListener(
        "click",
        function(){

            deleteTask(index);

        });

        li.appendChild(deleteBtn);

        taskList.appendChild(li);

    });

}


// Delete Task

function deleteTask(index){

    tasks.splice(index, 1);

    saveTasks();

    displayTasks();

}
