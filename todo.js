var sun = "images/icon-sun.svg";
var moon = "images/icon-moon.svg";
function changeTheme(){
    var theme = document.body;
    var image = document.getElementById("ThemeImage");
    image.src.includes(sun) ? image.src = moon : image.src = sun;
    theme.classList.toggle("toggle_body")
}