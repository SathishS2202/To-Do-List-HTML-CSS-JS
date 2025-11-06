const addBtn = document.getElementById("btn");
const input = document.getElementById("input");
const list = document.getElementById("list");
addBtn.addEventListener("click", function() {
    const task = input.value.trim();
    if (task === "") {
        alert("Please enter a task!");
        return;
    }
    const li = document.createElement("li");
    li.textContent = task;
    li.addEventListener("click", function() {
        li.classList.toggle("completed"); 
    });
    const delBtn = document.createElement("button");
    delBtn.textContent = "Delete";
    delBtn.addEventListener("click", function(e) {
        e.stopPropagation();
        li.remove();
    });
    li.appendChild(delBtn);
    list.appendChild(li); 
    input.value = ""; 
});
