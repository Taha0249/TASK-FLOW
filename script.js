
let addedTaskSpace = document.querySelector(".added-task-space");

let addTaskBtn = document.querySelector(".add-task-btn");
let inputField = document.querySelector(".task-input");
let selectPriority = document.querySelector("#select-priority");

let nextTaskId = 1;
let arrAddedTask =[];

addTaskBtn.addEventListener("click", () => {    
    let userTextLowCase = inputField.value;
    let userText = userTextLowCase.charAt(0).toUpperCase() + userTextLowCase.slice(1);
    let choosenPriority = selectPriority.value;
    
    if(userText === ""){
        alert("Enter a task!");
        return;
    }
    if(choosenPriority === ""){
        alert("Choose the priority of task!");
        return;
    }
    let taskId = nextTaskId;
    arrAddedTask.push({
        id: taskId, userText, choosenPriority, isCompleted: false
    });
    nextTaskId++;

    document.querySelector(".display-num p").textContent = arrAddedTask.length;

    let task = document.createElement('div');
    task.className = "added-task";
    task.dataset.id = taskId;

    let checkBox = document.createElement('i');
    checkBox.className = "fa-regular fa-square checkbox";

    checkBox.addEventListener("click", () => {
        let currentTask = arrAddedTask.find((item) => {
            return item.id === taskId;
        });
        if(!currentTask) return;
        if (checkBox.classList.contains("fa-square")) {
            checkBox.classList.remove("fa-square");
            checkBox.classList.add("fa-square-check");
            task.querySelector(".task-details").style.textDecoration = "line-through";
            currentTask.isCompleted = true;
        } else  {
            checkBox.classList.remove("fa-square-check");
            checkBox.classList.add("fa-square");
            task.querySelector(".task-details").style.textDecoration = "none";
            currentTask.isCompleted = false;    
        }
        updateCounter();
        filterTasks(currentFilter);
    });

    let taskDetails = document.createElement('p');
    taskDetails.className = "task-details";
    taskDetails.textContent = userText;

    let priority = document.createElement("div");
    priority.className = "priority";
    priority.textContent = choosenPriority;

    let trashCan = document.createElement("i");
    trashCan.className = "fa-solid fa-trash delete-task";
    
    trashCan.addEventListener("click", () =>{
        
        let index = arrAddedTask.findIndex((item) =>{
            return item.id === taskId;
        });
        if (index !== -1){
            arrAddedTask.splice(index, 1);
        }
        
        addedTaskSpace.removeChild(task);
        updateCounter();
    });

    if(choosenPriority === "low"){
        priority.classList.add("low");
    }else if(choosenPriority === "medium"){
        priority.classList.add("med");
    }else{
        priority.classList.add("high");
    }

    task.appendChild(checkBox);
    task.appendChild(taskDetails);
    task.appendChild(priority);
    task.appendChild(trashCan);

    addedTaskSpace.appendChild(task);
    updateCounter();
    filterTasks(currentFilter);

    inputField.value="";
    selectPriority.value = "";
});


function updateCounter () {
    let pending = 0;
    let completed = 0;

    for(let i=0; i<arrAddedTask.length; i++){
        if(arrAddedTask[i].isCompleted){
            completed++;
        }
        else{
            pending++;
        }
    }
    document.querySelector("#num-of-total p").textContent = pending + completed;
    document.querySelector("#num-of-pending p").textContent = pending;
    document.querySelector("#num-of-completed p").textContent = completed;
}

let clearCompletedBtn = document.querySelector("#clear-completed");
clearCompletedBtn.addEventListener("click", () =>{
    for(let i=arrAddedTask.length-1; i>=0; i--){
        if(arrAddedTask[i].isCompleted){
            let taskId = arrAddedTask[i].id;

            let taskElement = addedTaskSpace.querySelector(
                `[data-id="${taskId}"]`
            );

            if(taskElement){
                addedTaskSpace.removeChild(taskElement);
            }
            arrAddedTask.splice(i, 1);
        }
    }
    updateCounter();
});

let filterAll = document.querySelector("#all");
let filterPending = document.querySelector("#pending");
let filterCompleted = document.querySelector("#completed");

let currentFilter = "all";

function filterTasks(filterType) {

    currentFilter = filterType;

    for (let i = 0; i < arrAddedTask.length; i++) {

        let taskId = arrAddedTask[i].id;

        let taskElement = addedTaskSpace.querySelector(
            `[data-id="${taskId}"]`
        );

        if (filterType === "all") {
            taskElement.style.display = "flex";
        }

        else if (filterType === "pending") {
            taskElement.style.display =
                arrAddedTask[i].isCompleted ? "none" : "flex";
        }

        else if (filterType === "completed") {
            taskElement.style.display =
                arrAddedTask[i].isCompleted ? "flex" : "none";
        }
    }
}

filterAll.addEventListener("click", () => {
    filterTasks("all");
    filterAll.style.backgroundColor = " #751bca"
    filterPending.style.backgroundColor = "#151B2B"
    filterCompleted.style.backgroundColor = " #151B2B"
});

filterPending.addEventListener("click", () => {
    filterTasks("pending");
    filterAll.style.backgroundColor = "#151B2B"
    filterPending.style.backgroundColor = "#751bca"
    filterCompleted.style.backgroundColor = "#151B2B"
});

filterCompleted.addEventListener("click", () => {
    filterTasks("completed");
    filterAll.style.backgroundColor = " #151B2B"
    filterPending.style.backgroundColor = "#151B2B"
    filterCompleted.style.backgroundColor = "#751bca"
});

let themeBtn = document.querySelector("#theme-btn");

themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("light-theme");

    if (document.body.classList.contains("light-theme")) {
        themeBtn.classList.remove("fa-moon");
        themeBtn.classList.add("fa-sun");
    } else {
        themeBtn.classList.remove("fa-sun");
        themeBtn.classList.add("fa-moon");
    }
});
