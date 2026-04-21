let input;
let addButton;
let filter;
let taskList;
document.addEventListener("DOMContentLoaded",async function(){
    input = document.getElementById("taskInput");
    addButton = document.getElementById("addBtn");
    filter = document.getElementById("filter");
    taskList = document.getElementById("taskList");  
    await loadTask();
    addButton.addEventListener("click",async function(){
        let taskName = input.value.trim();
        if(taskName === ""){
            alert("Please Enter Task Name");
            return;
        }else{
            await postNotes(taskName,false)
            await loadTask();
            input.value = "";
        }
    })
    input.addEventListener("keypress", async function(e){
        if(e.key === "Enter"){
            let taskName = input.value.trim();
            if(taskName === ""){
                alert("Please Enter Task Name");
                return;
            }else{
                await postNotes(taskName,false)
                await loadTask();
                input.value = "";
            }
        }
    })
    
    taskList.addEventListener("click",async function(e){
        if(e.target.classList.contains("complete-btn")){
            let li = e.target.closest("li");
            let tid = li.dataset.id;
            let task = li.querySelector(".task-text").textContent
            let completed = !li.classList.contains("completed")
            await putNotes(tid,task,completed)
            await loadTask();
        }else if(e.target.classList.contains("delete-btn")){
            let li = e.target.closest("li");
            let tid = li.dataset.id;
            await deleteNote(tid)
            await loadTask();
        }
    })
    
})

function getUUid(){
    const id = crypto.randomUUID();
    return id;
}

function generateTask(taskName, isCompleted){
    let task = {
                "text":taskName,
                "completed":isCompleted
           }
    return task;
}

function getTaskHtml(taskName){
   return `
        <span class = "task-text"> ${taskName}  </span>
        <div class="actions">
            <button class="complete-btn">✔</button>
            <button class="edit-btn">✏️</button>
            <button class="delete-btn">❌</button>
        </div>
    `;
}


async function deleteNote(id){
    const res = await fetch(`http://localhost:3000/notes/${id}`,{
        method:"DELETE"
    })
    return await res.json()
}



async function postNotes(taskName,completed){
    const res = await fetch("http://localhost:3000/notes",{
        method:"POST",
        headers:{
            "Content-Type":"application/json"
        },
        body:JSON.stringify({
            "text":taskName,
            "completed":completed
        })
        
    })
    
    const data = await res.json();
    return data;
}

async function putNotes(id,taskName,completed){
    const res = await fetch(`http://localhost:3000/notes/${id}`,{
        method:"PUT",
        headers:{
            "Content-Type":"application/json"
        },
        body:JSON.stringify({
            "text":taskName,
            "completed":completed
        })
        
    })
    
    return await res.json();
}



async function fetchNotes(){
    const res = await fetch("http://localhost:3000/notes",{
        method:"GET",
        headers:{
            "Content-Type":"application/json"
        }
        
    })
    
    const data = await res.json();
    return data;
}


async function loadTask(){
    tasks = await fetchNotes();
    
    taskList.innerHTML = ""
    tasks.forEach(task =>{
        let taskSchema = document.createElement("li")
        taskSchema.dataset.id = task.id;
        if(task.content.completed){taskSchema.classList.add("completed")}
        taskSchema.innerHTML = getTaskHtml(task.content.text);
        taskList.append(taskSchema);
    })
}