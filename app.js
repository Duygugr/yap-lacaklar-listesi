const form = document.querySelector("#add");
const ul = document.querySelector(".list-group");
const input1 = document.querySelector("#input-add")
const row = document.querySelector(".row");

todos = [];
runEvents();

function runEvents(){
    form.addEventListener("submit",addTodo);
    ul.addEventListener("click",deleteTodo);
    document.addEventListener("DOMContentLoaded", pageLoaded);

}

function addTodo(e){
    todoValue = input1.value.trim();
    if(todoValue == "" || todoValue == null){
        showAlert("warning","Ürün eklenemedi.");
    }else{
        addTodoUI(todoValue);
        addTodoStorage(todoValue);
        showAlert("success","Ürün eklendi.")
    }

    input1.value = "";

    e.preventDefault();
}

function addTodoUI(newTodo){
    // <li>
    //                 <label>
    //                     <input type="checkbox" class="check">
    //                     task 1
    //                 </label>
    //                     <i class="fa-solid fa-xmark"></i>
    //                 </li>

    const li = document.createElement("li");
    li.className = "li";
    

    const label = document.createElement("label");
    label.textContent = newTodo

    const input = document.createElement("input");
    input.type = "checkbox";
    input.className = "check";
    label.prepend(input);

    const i = document.createElement("i");
    i.className = "fa-solid fa-xmark";

    ul.appendChild(li);
    li.appendChild(label);
    li.appendChild(i);

}

function addTodoStorage(newTodo){
    checkStorage();
    todos.push(newTodo);
    localStorage.setItem("todos",JSON.stringify(todos));
}

function checkStorage(){
   if(localStorage.getItem("todos")== null){
    todos = [];
   }else{
    todos = JSON.parse(localStorage.getItem("todos"));
}
}

function deleteTodo(e){
    if(e.target.className == "fa-solid fa-xmark"){
       const todo =  e.target.parentElement;
       todo.remove();

       removeToStorage(todo.textContent.trim());
       showAlert("success", "Ürün silindi.")
    }
}

function removeToStorage(removeTodo){
    checkStorage();
    todos.forEach(function(todo,index){
        if(removeTodo == todo){
            todos.splice(index,1);
        }
    })

    localStorage.setItem("todos",JSON.stringify(todos));
}

function pageLoaded(){
    checkStorage();
    todos.forEach(function(todo){
        addTodoUI(todo);
    })
}


function showAlert (type,message){
    const alert = document.createElement("div");
    alert.className = `alert alert-${type}`;
    alert.textContent = message;

    row.appendChild(alert);

    setTimeout (function(){
        alert.remove();
    },2000)


}