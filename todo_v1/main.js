let tasksData = {
    todo: [],
    progress: [],
    done: []
};

// initialize the local storage
if(localStorage.getItem("tasksData")){    
    tasksData = JSON.parse(localStorage.getItem("tasksData"));
    
}else {
    localStorage.setItem("tasksData", JSON.stringify(tasksData));
}



const todo = document.querySelector('#todo');
const progress = document.getElementById('progress');
const done = document.getElementById('done');
const columns = [todo, progress, done];
let draggedItem = null;
let draggedFrom = null;
let deleteBtns = null;

// show data.
showData("todo");
showData("progress");
showData("done");
deleteTaskFunc(todo);
deleteTaskFunc(progress);
deleteTaskFunc(done);

// events on columns [todo, progress, done].
const colAddEvetFunc = (col_name) => {
    col_name.addEventListener("dragenter", ()=>{
        col_name.classList.add("hover_over");
    });
    col_name.addEventListener("dragleave", ()=>{
        col_name.classList.remove("hover_over");
    });
    // by default bowser not allow drop elements. so we need to allow it.
    col_name.addEventListener("dragover", (e)=>{
        e.preventDefault();
    });

    col_name.addEventListener("drop", (e)=>{
        e.preventDefault();
        const currentCol = e.currentTarget;
        col_name.appendChild(draggedItem);
        col_name.classList.remove("hover_over");
        // counting the task.
        countFunc();
        // add task
        let tempTasksData = {
            title: draggedItem.querySelector('.title').innerText.trim(),
            desc: draggedItem.querySelector('.short_content').innerText.trim() 
        };
        eventIntFunc(col_name);
        addInStore(col_name.id, tempTasksData);               
        removeInStore(draggedFrom, draggedItem.id);
        idReassignFunc(draggedFrom, col_name.id);
        deleteTaskFunc(col_name);
        
    });

    
}
colAddEvetFunc(todo);
colAddEvetFunc(progress);
colAddEvetFunc(done);




/*------- modal related logic -----------*/
const addTaskBtn = document.getElementById("add_task_btn");
const modal = document.querySelector(".modal");
const modalBg = document.querySelector(".bg");
const addNewTask = document.querySelector("#add_new_task");
addTaskBtn.addEventListener("click", ()=>{        
    modal.classList.toggle("active");
});
modalBg.addEventListener("click", ()=>{
    modal.classList.remove("active");
});

addNewTask.addEventListener("click", ()=>{
    addNewTaskFunc();
    // counting the task.
    countFunc();
    modal.classList.remove("active");
});
/* ----- modal related logic end ------------*/


/*------ assential functions  -------------*/
function countFunc () {
    columns.forEach( col => {
        const tasks = col.querySelectorAll(".task");
        const count = col.querySelector(".count");
        count.innerHTML = tasks.length;
        
    });
}


const addNewTaskFunc = () => {
    const taskTitle = document.querySelector("#task_title").value;
    const taskDesc = document.querySelector("#task_desc").value;
    // adding data to the local store
    let tempTasksData = {
        title : taskTitle,
        desc : taskDesc
    };
    // clear the insert form
    document.querySelector("#task_title").value = "";
    document.querySelector("#task_desc").value = "";
    addInStore(todo.id, tempTasksData);
    showData("todo");
}

function deleteTaskFunc (col_name){
    col_name.addEventListener("click", (e)=>{
        if(e.target.classList.contains("deleteBtn")){
            const targetTaskElement = e.target.parentElement;
            removeInStore(col_name.id, targetTaskElement.id);
            console.log(col_name.id, targetTaskElement);
            targetTaskElement.remove();
            countFunc();
        }
    })
}



const addInStore = (col, data) => { // here  col is string
    // getting data
    tasksData = JSON.parse(localStorage.getItem("tasksData"));    
    tasksData[col].push(data); // here data is a object.
    localStorage.setItem("tasksData", JSON.stringify(tasksData));
}

const removeInStore = (col, id) => {    
    tasksData = JSON.parse(localStorage.getItem("tasksData"));
    let indexToRemove = Number(id);
    tasksData[col] = tasksData[col].filter((_, index) => index !== indexToRemove);
    localStorage.setItem("tasksData", JSON.stringify(tasksData));

}

function showData(col){ // here col is string
    const colElem = document.querySelector(`#${col}`);    
    tasksData[col].map((data, idx) => {
        
        if(colElem.querySelector(`[id="${idx}"]`) == null){
            const div = document.createElement('div');
            div.classList.add("task");
            div.setAttribute("id", `${idx}`)
            div.setAttribute("draggable", "true");
            const template = `
                    <h2 class="title">${data.title}</h2>
                    <p class="short_content">${data.desc}</p>
                    <button class="btn deleteBtn">Delete Task</button>
                `;
            div.innerHTML = template;
            document.querySelector(`#${col}`).appendChild(div);
            // adding event to the new div (drag event init)
            div.addEventListener("drag", ()=>{
                draggedItem = div;
                draggedFrom = col; // this an id.
            });
        }
    })
    countFunc();
}

function eventIntFunc(col_name){
    const tasks = col_name.querySelectorAll(".task");
    tasks.forEach(task => {
        task.addEventListener("drag", (e)=>{
            draggedItem = task;
            draggedFrom = col_name.id; // this an id.
        });
    });
}

function idReassignFunc(draggedFrom, draggedIn){
    const fromTasks = document.querySelector(`#${draggedFrom}`).querySelectorAll(".task");
    const inTasks = document.querySelector(`#${draggedIn}`).querySelectorAll(".task");
    fromTasks.forEach((task, idx) => {
        // console.log(task, idx);
        task.id = idx;
        
    })
    inTasks.forEach((task, idx)=>{
        // console.log(task, idx);
        task.id = idx;
        
    })
    
}

/*-------- assential functions end -------------*/




