const localStorageName = "todo_martinio91";
const sun = "images/icon-sun.svg";
const moon = "images/icon-moon.svg";
var remaining_todo = 0;

console.log(localStorage.length);
if(localStorage.length == 0){
    var data = ["dark", []];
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
    var textInput = document.getElementById("main_input").innerHTML;
    
}
function getTasks(){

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
    localStorage.clear(localStorageName);
    console.log("All data should be cleared - " + localStorage.length);
}