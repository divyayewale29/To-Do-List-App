let tasks=[]; //to add tasks in this array


//for saving all data in localStorage :- permanently
const saveTasks = ()=>{
    localStorage.setItem("tasks",JSON.stringify(tasks));
}


//For Input field
const addTask=  ()=>{
    const taskInput=document.getElementById("taskInput"); 
    const text= taskInput.value.trim();
    if(text){
        tasks.push({text:text,completed:false});
        taskInput.value="";

        updateTaskList();

        updateStats();
        saveTasks();

    }
};


const toggleTaskComplete=(index)=>{
    tasks[index].completed = !tasks[index].completed;
    updateTaskList();

    updateStats();
    saveTasks();
};

//for delete icon
const deleteTask=(index)=>{
    tasks.splice(index,1);
    updateTaskList();

    updateStats();
    saveTasks();
};


//For Edit icon
const editTask=(index)=>{
    const taskInput = document.getElementById("taskInput");
    taskInput.value = tasks[index].text;
    tasks.splice(index,1);
    updateTaskList();

    updateStats();
    saveTasks(); 
};




//for progress bar
function updateStats (){
    const completedTasks = tasks.filter(task => task.completed).length;     
    const totalTasks = tasks.length;
    const progress = (completedTasks / totalTasks) * 100;
    const progressBar = document.getElementById("progress");

    progressBar.style.width = progress + "%";
    
      //for number updation
    document.getElementById("numbers").innerText = `${completedTasks} / ${totalTasks} `;

    if (tasks.length && completedTasks === totalTasks) {
        fireConfetti();

}
};

const updateTaskList=()=>{
    const taskList = document.getElementById("task-list")
    taskList.innerHTML=''; 

    tasks.forEach((task , index)=>{
        const listItem = document.createElement("li");
        listItem.innerHTML = `
         <div class="taskItem">
        <div class="task ${task.completed ? 'completed' : ''} ">
            <input type="checkbox" class="checkbox" ${task.completed ? 'checked' : ''}>
            <p>${task.text}</p>
        </div>
        <div class="icons">
            <img src="./img/edit.png" onclick="editTask(${index})">  
            <img src="./img/bin.png" onclick="deleteTask(${index})">

        </div>
    </div> `;



        listItem.addEventListener("change", ()=> toggleTaskComplete(index));
        taskList.append(listItem);
     
    });
};


document.getElementById("btn").addEventListener("click",function(e){
    e.preventDefault();

    addTask();
});


//for animations
  function fireConfetti() {
    const count = 200,
  defaults = {
    origin: { y: 0.7 },
  };

function fire(particleRatio, opts) {
  confetti(
    Object.assign({}, defaults, opts, {
      particleCount: Math.floor(count * particleRatio),
    })
  );
}

fire(0.25, {
  spread: 26,
  startVelocity: 55,
});

fire(0.2, {
  spread: 60,
});

fire(0.35, {
  spread: 100,
  decay: 0.91,
  scalar: 0.8,
});

fire(0.1, {
  spread: 120,
  startVelocity: 25,
  decay: 0.92,
  scalar: 1.2,
});

fire(0.1, {
  spread: 120,
  startVelocity: 45,
});
}



