const localStorageName = "todo_martinio91";
const sun = "images/icon-sun.svg";
const moon = "images/icon-moon.svg";

console.log(localStorage.length);


if(localStorage.length == 0){
    var data = ["dark", [/*["Example todo", true],["Example todo dupli", false]*/]];
    localStorage.setItem(localStorageName, JSON.stringify(data));
    console.log("New data added");
}
function setTheme(){
    if(getLocalItems(localStorageName)[0] == "light"){
        var toggleImage = document.getElementById("ThemeImage");
        toggleImage.src.includes(sun) ? toggleImage.src = moon : toggleImage.src = sun;
        document.body.classList.toggle("light-mode");
    }
}
function changeTheme(){
    var body = document.body;
    var toggleImage = document.getElementById("ThemeImage");
    toggleImage.src.includes(sun) ? toggleImage.src = moon : toggleImage.src = sun;
    body.classList.toggle("light-mode");
    toggleLightOrDarkMode(localStorageName);
}
function addInputToTodo(){
    var textInput = document.getElementById("main_input").value;
    if(textInput == "" | textInput == undefined){
        return;
    }
    var isChecked = document.getElementById("main_checkbox").checked;
    console.log(isChecked);
    var todoBox = document.getElementById("tasks_box");
    var div = createTodoDiv(textInput, isChecked);
    console.log(div);
    todoBox.insertBefore(div, todoBox.firstChild);
    addToDoItemStorage(localStorageName, textInput, isChecked);
    getToDoRemaining();
}

function createTodoDiv(text, isChecked){
    var div = document.createElement("div");
    div.setAttribute("class", "todo_item");
    var checkboxDiv = document.createElement("div");
    checkboxDiv.setAttribute("class", "checkbox_div");
    var checkbox = document.createElement("input");
    checkbox.setAttribute("type","checkbox");
    checkbox.setAttribute("class","checkbox");
    checkbox.setAttribute("onclick","tickCheckbox(this);")
    var title = document.createElement("p");
    title.setAttribute("class","taskbox_text");
    var deleteDiv = document.createElement("div");
    deleteDiv.setAttribute("class","delete_div");
    var deleteButton = document.createElement("div");
    deleteButton.setAttribute("class","delete_button");
    deleteButton.setAttribute("onclick","removeToDoItem(this);");
    var hr = document.createElement("hr");
    checkboxDiv.appendChild(checkbox);
    deleteDiv.appendChild(deleteButton);
    div.appendChild(checkboxDiv);
    div.appendChild(title);
    div.appendChild(deleteDiv);
    div.appendChild(hr);
    title.innerHTML = text;
    if(isChecked){
        checkbox.checked = true;
        tickCheckbox(checkbox);
    }
    return div;
}

function getTasks(){
    var items = getAllTodoItems(localStorageName);
    if(items == undefined){
        return;
    }
    var todoBox = document.getElementById("tasks_box");
    for(let i = 0; i < items.length; i++){
        var div = createTodoDiv(items[i][0], items[i][1] == true);
        todoBox.insertBefore(div, todoBox.firstChild);
    }
}

function tickCheckbox(element){
    var checkboxDiv = element.parentElement;
    var toDoText = checkboxDiv.nextElementSibling;
    var isChecked = element.checked;
    if(isChecked == true){
        toDoText.classList.add("completed");
    } else {
        toDoText.classList.remove("completed");
    }
    setCheckbox(localStorageName, toDoText.innerHTML, isChecked);
    getToDoRemaining();
}

function checkToDoItemsLeft(){
    var items = getAllTodoItems(localStorageName);
    if(items == undefined){
        return 0;
    }
    var filtered = items.filter(e => e[1] == false);
    return filtered.length;
}

function getToDoRemaining(){
    var element = document.getElementById("number_tasks_left");
    var count = checkToDoItemsLeft();
    element.innerHTML = count + (count == 1 ? " item " : " items ") + "left";
}

function optionAll(){
    filterTask("All");
    var elements = document.getElementsByClassName("todo_item");
    for(var e of elements){
        e.style.display = "block";
    }
}

function optionCompleted(){
    filterTask("Completed");
    var elements = document.getElementsByClassName("todo_item");
    for(var e of elements){
        if(checkIfElementIsComplete(e)){
            e.style.display = "block";
        } else {
            e.style.display = "none";
        }
    }
}

function optionActive(){
    filterTask("Active");
    var elements = document.getElementsByClassName("todo_item");
    console.log(elements.length);
    for(var e of elements){
        if(checkIfElementIsComplete(e)){
            e.style.display = "none";
        } else {
            e.style.display = "block";
        }
    }
}

function filterTask(option){
    var taskOptions = document.getElementsByClassName("tasks_option_button");
    for(const o of taskOptions){
        if(o.classList.contains("selected")){
            if(o.innerHTML == option){
                return;
            }
            o.classList.toggle("selected");
        }
        if(o.innerHTML == option){
            o.classList.toggle("selected");
        }
    }

}
function clearLocalStorage(){
    if(confirm("Are you sure you want to clear completed todo?")){
        localStorage.clear(localStorageName);
        console.log("All data should be cleared - " + localStorage.length);
    } else {
        console.log("No selected");
    }
}
function clearCompleted(){
    if(confirm("Are you sure you want to clear completed todo?")){
        var elements = document.getElementsByClassName("todo_item");
        var elementsToRemove = Array.from(elements).filter(e => checkIfElementIsComplete(e));
        for(var e of elementsToRemove){
            removeToDoItem(e);
        }
    } else {
        console.log("No selected");
    }
}
function checkIfElementIsComplete(element, index = 0){
    return getTextTypeOfElement(element, index).classList.contains("completed");
}
function getTextTypeOfElement(element, index = 0){
    return element.getElementsByTagName("p")[index];
}

function removeToDoItem(element){
    if(element.classList.contains("delete_button")){
        while(!element.classList.contains("todo_item")){
            element = element.parentElement;
        }
    }
    var text = getTextTypeOfElement(element).innerHTML;
    element.remove();
    removeToDoItemStorage(localStorageName, text);
    getToDoRemaining();
}