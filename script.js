let todos = [];
let filter = "all";

const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const todoList = document.getElementById("todoList");
const emptyState = document.getElementById("emptyState");
const itemsLeft = document.getElementById("itemsLeft");
const filterButtons = document.querySelectorAll(".filter");
const clearCompleteBtn = document.getElementById("clearCompleted");
const clearAllBtn = document.getElementById("clearAll");


//----Storage-----
function loadTodos()
{
    const data = localStorage.getItem("todos");
    if(data)
    {
        todos = JSON.parse(data);
    }
}

function saveTodos(){
    localStorage.setItem("todos", JSON.stringify(todos));
}

//---Generate ID for each to do item
function generateID()
{
    return Date.now().toString();
}

//---Actions functions
function addTodo(text)
{
    if(!text.trim())
    {
        return;
    }
    todos.unshift({
        id: generateID(),
        text,
        completed: false
    });
    saveTodos();
    render();
}

function toggleTodo(id)
{
    
}