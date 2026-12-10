document.getElementById("todoForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const task = document.getElementById("taskInput").value.trim();

    if (task === "") {
        alert("Please enter a task");
        return;
    }

    const newItem = document.createElement("li");
    newItem.textContent = task;
    newItem.classList.add("list-item");

    document.getElementById("taskList").appendChild(newItem);

    document.getElementById("taskInput").value = "";

    newItem.addEventListener("click", (event) => {
        event.stopPropagation();
        newItem.classList.toggle("completed");
        updateCounts();
    });
    const btn = document.createElement("button");
    btn.textContent = "Delete";
    btn.classList.add("newItem");
    newItem.appendChild(btn);
    

    btn.addEventListener("click", (eve) => {
        eve.stopPropagation();
        newItem.remove();
        updateCounts();

    });
updateCounts();
});
function updateCounts(){
    const tcount=document.querySelectorAll(".list-item");
    const ccount=document.querySelectorAll(".completed");
document.getElementById("totalCount").textContent=tcount.length;
document.getElementById("completedCount").textContent=ccount.length;
}