document.addEventListener("DOMContentLoaded", () => {

console.log("JavaScript is connected");


// ---------------- TASK DATA ----------------

const tasks = [
{
id:1,
title:"Launch Epic Career 🚀",
description:"Build the foundation of your career",
status:"todo"
},
{
id:2,
title:"Conquer React ⚛️",
description:"Learn React fundamentals",
status:"todo"
},
{
id:3,
title:"Understand Databases ⚙️",
description:"Study SQL and NoSQL",
status:"todo"
},
{
id:4,
title:"Crush Frameworks 🖼️",
description:"Learn everything about React Frameworks",
status:"todo"
},
{
id:5,
title:"Master JavaScript 💛",
description:"Deep dive into JavaScript",
status:"doing"
},
{
id:6,
title:"Never Give Up 🏆",
description:"Stay motivated",
status:"doing"
},
{
id:7,
title:"Explore ES6 Features 🚀",
description:"Arrow functions, destructuring etc",
status:"done"
},
{
id:8,
title:"Have fun 🥳",
description:"Enjoy the learning process",
status:"done"
}
];


// ---------------- SELECT CONTAINERS ----------------

const containers = document.querySelectorAll(".tasks-container");

const todoContainer = containers[0];
const doingContainer = containers[1];
const doneContainer = containers[2];


// ---------------- MODAL ----------------

const modal = document.createElement("div");

modal.style.position="fixed";
modal.style.top="0";
modal.style.left="0";
modal.style.width="100%";
modal.style.height="100%";
modal.style.background="rgba(0,0,0,0.5)";
modal.style.display="none";
modal.style.alignItems="center";
modal.style.justifyContent="center";

document.body.appendChild(modal);


// ---------------- RENDER TASKS ----------------

function renderTasks(){

todoContainer.innerHTML="";
doingContainer.innerHTML="";
doneContainer.innerHTML="";

tasks.forEach(task=>{

const taskElement=document.createElement("div");

taskElement.className="task-div";
taskElement.textContent=task.title;

taskElement.addEventListener("click",()=>openModal(task));

if(task.status==="todo") todoContainer.appendChild(taskElement);
if(task.status==="doing") doingContainer.appendChild(taskElement);
if(task.status==="done") doneContainer.appendChild(taskElement);

});

}

renderTasks();


// ---------------- OPEN MODAL ----------------

function openModal(task){

modal.innerHTML=`
<div style="
background:#fff;
width:420px;
border-radius:8px;
padding:24px;
font-family:'Plus Jakarta Sans', sans-serif;
position:relative;
">

<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:20px;">
<h3 style="margin:0;">Task</h3>
<span id="closeModal" style="cursor:pointer;font-weight:bold;color:red;">✕</span>
</div>

<label style="font-size:12px;color:#828fa3;">Title</label>
<input id="taskTitle" value="${task.title}" style="
width:100%;
padding:10px;
border:1px solid #e4ebfa;
border-radius:4px;
margin-bottom:16px;
"/>

<label style="font-size:12px;color:#828fa3;">Description</label>
<textarea id="taskDescription" style="
width:100%;
padding:10px;
border:1px solid #e4ebfa;
border-radius:4px;
margin-bottom:16px;
height:80px;
">${task.description}</textarea>

<label style="font-size:12px;color:#828fa3;">Status</label>
<select id="taskStatus" style="
width:100%;
padding:10px;
border:1px solid #e4ebfa;
border-radius:4px;
margin-bottom:16px;
">

<option value="todo" ${task.status==="todo"?"selected":""}>Todo</option>
<option value="doing" ${task.status==="doing"?"selected":""}>Doing</option>
<option value="done" ${task.status==="done"?"selected":""}>Done</option>

</select>

<button id="saveTask" style="
background:#635FC7;
color:white;
border:none;
padding:10px;
width:100%;
border-radius:6px;
cursor:pointer;
">Save Changes</button>

</div>
`;

modal.style.display="flex";


// CLOSE
document.getElementById("closeModal").onclick=()=>{
modal.style.display="none";
};


// SAVE
document.getElementById("saveTask").onclick=()=>{

task.title=document.getElementById("taskTitle").value;
task.description=document.getElementById("taskDescription").value;
task.status=document.getElementById("taskStatus").value;

modal.style.display="none";

renderTasks();

};

}

});
