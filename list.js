

            const taskList = document.getElementById("taskList");
            const inputTask = document.getElementById("inputTask");
            const addBtn = document.getElementById("addBtn");

            addBtn.addEventListener("click", addTask);

        function addTask() {
             const taskValue = inputTask.value.trim();
             if (taskValue === "") {
              alert("Please enter a task");
             return;
            }

            const newTask = document.createElement("li");
            newTask.textContent = inputTask.value;
            taskList.appendChild(newTask);
            inputTask.value = "";
            deleteTask(newTask);
        }
        
        function deleteTask(newTask) {
            const deleteBtn = document.createElement("button")
            deleteBtn.className = "delete";
            deleteBtn.textContent = "Delete"
            newTask.appendChild(deleteBtn)
            deleteBtn.onclick = function () {
            newTask.remove()
            deleteBtn.style.display = "none";                
            }
        }

        const arrow = document.getElementById("backArrow");
        arrow.addEventListener("click",function(){
        window.location.href = "index.html";
         });