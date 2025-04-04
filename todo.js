var sun = "images/icon-sun.svg";
var moon = "images/icon-moon.svg";
function changeTheme(){
    var body = document.body;
    var toggleImage = document.getElementById("ThemeImage");
    toggleImage.src.includes(sun) ? toggleImage.src = moon : toggleImage.src = sun;
    body.classList.toggle("light-mode");
}
function addInputToTodo(){
    var textInput = document.getElementById("input").innerHTML;
    
}