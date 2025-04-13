//structure of data = {websiteName, {theme, [[toDoTitle, isCompleted],[toDoTitle, isCompleted]]}}
function addData(website, data) {
    let options = {
        "data":data
    }
    let str = JSON.stringify(options);
    localStorage.setItem(website, str);
}
function getAllTodoItems(website){
    var items = getLocalItems(website);
    return items[1];
}

function toggleLightOrDarkMode(website){
    var items = getLocalItems(website);
    var theme = items[0] == "dark" ? "light" : "dark";
    items[0] = theme;
    setLocalItems(website, items);
}

function setCheckbox(website, title, boolean){
    var items = getLocalItems(website);
    var obj = items[1];
    for(var o of obj) {
        if(o[0] == title) {
            o[1] = boolean;
            setLocalItems(website,items);
            return;
        }
    }
}

function addToDoItem(website, title) {
    var items = getLocalItems(website);
    var obj = new Array(items);
    obj[1].push([title,false]);
    setLocalItems(website, obj)
}
function removeToDoItem(website, title) {
    var items = getLocalItems(website);
    var obj = new Array(items);
    var index = obj.indexOf(e => e[0] == title);
    if(index !== -1){
        obj.splice(index, 1);
    }
    setLocalItems(website, obj)
}

function getLocalItems(website){
    let original = localStorage.getItem(website);
    return JSON.parse(original);
}

function setLocalItems(website, obj){
    let newObj = JSON.stringify(obj);
    localStorage.setItem(website, newObj);
}

function setItemAsCompleteOrIncomplete(title){
    var items = localStorage.getItem(title);
    let obj = JSON.parse(items);
    console.log(obj.IsComplete);
    obj.IsComplete = !obj.IsComplete;
    console.log(obj.IsComplete);
}