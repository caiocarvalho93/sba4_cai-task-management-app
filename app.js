const taskNam = document.getElementById("taskNam");          
const taskCat = document.getElementById("taskCat");        
const taskDeadLine = document.getElementById("taskDeadLine"); 
const taskStatus = document.getElementById("taskStatus");   
const addTaskButton = document.getElementById("addTaskButton");    

const filterStatus = document.getElementById("filterStatus");       
const filterCategory = document.getElementById("filterCategory");   
const filterButton = document.getElementById("filterButton");       
const clearFilterButton = document.getElementById("clearFilterButton"); 

const counter = document.getElementById("counter"); 
const taskList = document.getElementById("taskList"); 

let tasks = [];

function createTask() {
    return { 
        name: taskNam.value,
        category: taskCat.value,
        deadline: taskDeadLine.value,
        status: taskStatus.value
    }   
}

// here i just update and count outside so it will always run after i refresh
function updateCounter() {
  counter.textContent = taskList.children.length; //tasklist my ul list
}

function renderTasks(list = tasks) {
  taskList.innerHTML = ""; //.innerHTML, just means everything inside it
  list.forEach((task, index) => {
    const li = document.createElement("li"); 
    li.textContent = `${task.name} | ${task.category} | ${task.deadline} | ${task.status}`;
    if (task.status === "Completed") {
      li.classList.add("completed");
    }
    if (task.status !== "Completed" && task.deadline) {
      const today = new Date().toISOString().split("T")[0]; //use this for time reference input, i split
      if (task.deadline < today) {
        task.status = "Overdue";
        li.classList.add("overdue");
      }
    }

    const select = document.createElement("select");
    ["In Progress", "Completed", "Overdue"].forEach(opt => {
      const option = document.createElement("option");
      option.value = opt;
      option.textContent = opt;
      if (task.status === opt) option.selected = true;
      select.appendChild(option);
    });
    select.addEventListener("change", () => {
      task.status = select.value;
      renderTasks();
    });

    // Remove button
    const removeBtn = document.createElement("button");
    removeBtn.textContent = "Remove";
    removeBtn.addEventListener("click", () => {
      tasks.splice(index, 1);
      renderTasks();
    });

    li.appendChild(select);
    li.appendChild(removeBtn);
    taskList.appendChild(li);
  });

  updateCounter();
}

// perfectly making sure that the ! means user will need to choose one, i need to c
addTaskButton.addEventListener("click", () => {
  if (!taskNam.value || !taskCat.value || !taskDeadLine.value) {
    alert("here i make sure all fields are chosen!");
    return;
  }

  const task = { 
    name: taskNam.value,
    category: taskCat.value,
    deadline: taskDeadLine.value,
    status: taskStatus.value
  };

  tasks.push(task);
  renderTasks();

  // Clear inputs & brings it back to how it was prior to filling 
  taskNam.value = "";
  taskCat.value = "";
  taskDeadLine.value = "";
  taskStatus.value = "In Progress";
});

filterButton.addEventListener("click", () => {
  let filtered = tasks;
//so in JS .filter is like a loop goin though an array & giving back an array :
//for me would be List<Task> filtered = new ArrayList<>();
// for (Task t : tasks) {
//     if (t.getStatus().equals(filterStatusValue)) {
//         filtered.add(t);
//     }
// }
//
  if (filterStatus.value !== "all") {
    filtered = filtered.filter(t => t.status === filterStatus.value);
  }

  if (filterCategory.value.trim() !== "") {
    filtered = filtered.filter(
      t => t.category.toLowerCase() === filterCategory.value.toLowerCase()
    );
  }

  renderTasks(filtered); //so here will only show smaller created array
});


clearFilterButton.addEventListener("click", () => {
  filterStatus.value = "all";
  filterCategory.value = "";
  renderTasks();
});

// Initial render
renderTasks();
