const inputBox = document.getElementById("input-box");
const listContainer = document.getElementById("list-container");
const addTask = ()=>{
    if (inputBox.value === '') {
        alert("You must write something!");
    }
    else{
        let li = document.createElement("li");
        // document.createElement() is a JavaScript DOM method that creates a new HTML element dynamically.
        li.innerHTML = inputBox.value;
        listContainer.appendChild(li);
        let span = document.createElement("span");
        span.innerHTML = "\u00d7";//crss icone's code
        li.appendChild(span);
    }
    // Now I have to clear the input box after adding the task to the list, so I will set the value of the input box to an empty string.
    inputBox.value = "";
    saveData();
}
listContainer.addEventListener("click",(e)=>{
    if (e.target.tagName === "LI") {
        e.target.classList.toggle("checked");
        saveData();
    }
    else if (e.target.tagName === "SPAN") {
        e.target.parentElement.remove();
        saveData();
    }
},false)
// It's used for the cross icon to remove the task from the list when clicked. It checks if the clicked element is a "SPAN" (the cross icon), and if so, it removes the parent element (the corresponding "LI" task) from the list.
// Now we have store our task, when we refresh the browser
function saveData() {
    localStorage.setItem("data", listContainer.innerHTML);
}

function showTask() {
    listContainer.innerHTML = localStorage.getItem("data");
}
showTask();
