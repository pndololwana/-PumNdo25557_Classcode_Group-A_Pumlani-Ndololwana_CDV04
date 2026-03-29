document.addEventListener("DOMContentLoaded", () => {
  
  // 1. Select Elements
  const addTaskBtn = document.getElementById("add-task-btn");
  const todoContainer = document.querySelector("#todo-col .tasks-container");
  const doingContainer = document.querySelector("#doing-col .tasks-container");
  const doneContainer = document.querySelector("#done-col .tasks-container");

  // 2. Setup Modal
  const modal = document.createElement("div");
  modal.style.position = "fixed";
  modal.style.top = "0";
  modal.style.left = "0";
  modal.style.width = "100%";
  modal.style.height = "100%";
  modal.style.background = "rgba(0,0,0,0.5)";
  modal.style.display = "none";
  modal.style.alignItems = "center";
  modal.style.justifyContent = "center";
  modal.style.zIndex = "1000";
  document.body.appendChild(modal);

  // 3. Add Event Listener to Button
  if (addTaskBtn) {
    addTaskBtn.addEventListener("click", () => {
      openModal(); 
    });
  }

  // 4. Open Modal Function
  function openModal() {
    modal.innerHTML = `
      <div style="background:#fff; width:420px; border-radius:8px; padding:24px; font-family:'Plus Jakarta Sans', sans-serif;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:20px;">
          <h3 style="margin:0;">Add New Task</h3>
          <span id="closeModal" style="cursor:pointer;font-weight:bold;color:#828fa3;font-size:20px;">✕</span>
        </div>

        <label style="font-size:12px;color:#828fa3;display:block;margin-bottom:8px;">Title</label>
        <input id="taskTitle" style="width:100%; padding:10px; border:1px solid #e4ebfa; border-radius:4px; margin-bottom:16px; box-sizing: border-box;"/>

        <label style="font-size:12px;color:#828fa3;display:block;margin-bottom:8px;">Description</label>
        <textarea id="taskDescription" style="width:100%; padding:10px; border:1px solid #e4ebfa; border-radius:4px; margin-bottom:16px; height:80px; box-sizing: border-box; font-family: inherit;"></textarea>

        <label style="font-size:12px;color:#828fa3;display:block;margin-bottom:8px;">Status</label>
        <select id="taskStatus" style="width:100%; padding:10px; border:1px solid #e4ebfa; border-radius:4px; margin-bottom:24px; box-sizing: border-box;">
          <option value="todo">Todo</option>
          <option value="doing">Doing</option>
          <option value="done">Done</option>
        </select>

        <button id="saveTask" style="background:#635FC7; color:white; border:none; padding:12px; width:100%; border-radius:20px; cursor:pointer; font-weight: 700;">Create Task</button>
      </div>
    `;

    modal.style.display = "flex";

    // Close Logic
    document.getElementById("closeModal").onclick = () => modal.style.display = "none";
    window.onclick = (e) => { if (e.target == modal) modal.style.display = "none"; };

    // Save Logic
    document.getElementById("saveTask").onclick = () => {
      const title = document.getElementById("taskTitle").value;
      const status = document.getElementById("taskStatus").value;

      if (!title) return alert("Please enter a title");

      // Create new Task Element
      const newTask = document.createElement("div");
      newTask.className = "task-div";
      newTask.textContent = title;

      // Append to correct column
      if (status === "todo") todoContainer.appendChild(newTask);
      if (status === "doing") doingContainer.appendChild(newTask);
      if (status === "done") doneContainer.appendChild(newTask);

      modal.style.display = "none";
    };
  }
});


