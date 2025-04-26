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

function addToDoItemStorage(website, title, checked) {
    var items = getLocalItems(website);
    items[1].push([title,checked]);
    setLocalItems(website, items);
}
function removeToDoItemStorage(website, title) {
    var items = getLocalItems(website);
    var todo = items[1].find(e => e[0] == title)
    var index = items[1].indexOf(todo);
    if(index == -1){
        return;
    }
    items[1].splice(index, 1);
    setLocalItems(website, items);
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
    obj.IsComplete = !obj.IsComplete;
}