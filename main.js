 {
    let num = prompt("Введите число");

    if (isNaN(num)) {
        alert("введите только числа");
    } else {let tasks = [];

function addTask() {
    let input = document.getElementById("taskInput");
    let text = input.value;

    if (text === "") return;

    let task = {
        title: text,
        completed: false
    };

    tasks.push(task);

    input.value = "";
    renderTasks();
}

function toggleTask(index) {
    tasks[index].completed = !tasks[index].completed;
    renderTasks();
}

function renderTasks() {
    let list = document.getElementById("taskList");
    let filter = document.getElementById("filter").value;

    list.innerHTML = "";

    tasks.forEach((task, index) => {

        if (filter === "done" && !task.completed) return;
        if (filter === "notdone" && task.completed) return;

        let li = document.createElement("li");

        li.textContent = task.title;

        if (task.completed) {
            li.style.background = "green";
        } else {
            li.style.background = "red";
        }

        li.onclick = function() {
            toggleTask(index);
        };

        list.appendChild(li);
    });
}
        num = Number(num);

        if (num % 2 === 0) {
            alert("четное");
        } else {
            alert("нечетное");
        }
    }
}

;