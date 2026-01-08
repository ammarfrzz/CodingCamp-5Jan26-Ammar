const inputBox = document.getElementById("input-box");
const listContainer = document.getElementById("list-container");
const dateBox = document.getElementById("date-box");

function addTask() {
    if (inputBox.value === '') {
        alert("You must write something!");
    }
    else {
        let li = document.createElement("li");
        li.innerHTML = inputBox.value;
        let small = document.createElement("small");
        small.innerHTML = dateBox.value;
        li.appendChild(small);
        listContainer.appendChild(li);
        let span = document.createElement("span");
        span.innerHTML = "\u00d7";
        li.appendChild(span);
    }
    inputBox.value = "";
    saveData();
}

listContainer.addEventListener("click", function(e) {
    if (e.target.tagName === "LI") {
        e.target.classList.toggle("checked");
        saveData();
    }
    else if (e.target.tagName === "SPAN") {
        e.target.parentElement.remove();
        saveData();
    }
}, false);

function saveData() {
    localStorage.setItem("data", listContainer.innerHTML);
}

function showTask() {
    listContainer.innerHTML = localStorage.getItem("data");
}
showTask();

function filterTasks(type) {
    let tasks = document.querySelectorAll("li");

    tasks.forEach(task => {
        switch(type) {
            case "all":
                task.style.display = "block";
                break;
            case "completed":
                task.style.display = task.classList.contains("checked") ? "block" : "none";
                break;
            case "uncompleted":
                task.style.display = !task.classList.contains("checked") ? "block" : "none";
                break;
        }
    });
}

