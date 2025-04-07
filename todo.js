const localStorageName = "todo_martinio91";
const sun = "images/icon-sun.svg";
const moon = "images/icon-moon.svg";
var remaining_todo = 0;

console.log(localStorage.length);
if(localStorage.length == 0){
    var data = ["dark", [["Example todo", true],["Example todo dupli", false]]];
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
    
    
}
function getTasks(){
    var items = getAllTodoItems(localStorageName);
    var todoBox = document.getElementById("tasks_box");
    for(let i = 0; i < items.length; i++){
        var div = document.createElement("div");
        div.setAttribute("class", "todo_item");
        var checkboxDiv = document.createElement("div");
        checkboxDiv.setAttribute("class", "checkbox_div")
        var checkbox = document.createElement("input");
        checkbox.setAttribute("type","checkbox");
        checkbox.setAttribute("class","checkbox");
        checkbox.setAttribute("onclick","tickCheckbox(this);")
        var title = document.createElement("p");
        title.setAttribute("class","taskbox_text")
        checkboxDiv.appendChild(checkbox);
        div.appendChild(checkboxDiv);
        div.appendChild(title);
        var hr = document.createElement("hr");
        todoBox.insertBefore(hr, todoBox.firstChild);
        todoBox.insertBefore(div, todoBox.firstChild);
        
        title.innerHTML = items[i][0];
        if(items[i][1] == true){
            checkbox.checked = true;
            tickCheckbox(checkbox);
        }
    }
}

function tickCheckbox(element){
    var checkboxDiv = element.parentElement;
    var toDoText = checkboxDiv.nextElementSibling;
    if(element.checked == true){
        toDoText.classList.add("completed");
    } else {
        toDoText.classList.remove("completed");
    }
}

function checkToDoItemsLeft(){
    var items = getAllTodoItems(localStorageName);
    var filtered = items.filter(e => e[1] == false);
    return filtered.length;
}

function optionAll(){
   var element = document.getElementById("number_tasks_left");
   for(var i = 0; i < localStorage.length; i++){
    console.log(localStorage.key(i) + "");
   }
   var count = localStorage.length;
   console.log(count);
   element.innerHTML = count + " items left";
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
function clearCompleted(){
    if(confirm("Are you sure you want to clear completed todo?")){
        localStorage.clear(localStorageName);
        console.log("All data should be cleared - " + localStorage.length);
    } else {
        console.log("No selected");
    }
}