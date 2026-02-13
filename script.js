function addTask() {
    var input = document.getElementById("taskInput");
    var taskText = input.value;

    if (taskText === "") {
        alert("Please enter a task");
        return;
    }

    var li = document.createElement("li");
    li.textContent = taskText;

    li.onclick = function() {
        this.remove();
    };

    document.getElementById("taskList").appendChild(li);
    input.value = "";
}
