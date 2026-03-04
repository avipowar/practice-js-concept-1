const CreateButtonRef = document.getElementById("createBtn");
const todoInputRef = document.getElementById("todoInput");
const todoContainerRef = document.getElementById("todoContainer");

(async () => {
  try {
    const data = await fetch("https://api.freeapi.app/api/v1/public/quotes", {
      method: "GET",
    });
    const jsonData = await data.json();
    let needData = jsonData.data.data;

    for (let data of needData) {
      console.log(data);
      const li = document.createElement("li");
      li.innerText = data.content;

      li.addEventListener("click", function () {
        li.remove();
      });

      todoContainerRef.appendChild(li);
    }
  } catch (e) {
    console.log(e.message);
  }
})();

function addTodo() {
  const value = todoInputRef.value.trim();

  if (value === "") {
    todoInputRef.focus();
    return;
  }

  const createLi = document.createElement("li");
  createLi.innerText = value;
  createLi.style.animation = "slideIn 0.3s ease-out";

  createLi.addEventListener("click", function () {
    createLi.style.animation = "deleteTask 0.4s ease-out forwards";
    setTimeout(() => createLi.remove(), 400);
  });

  todoContainerRef.appendChild(createLi);
  todoInputRef.value = "";
  todoInputRef.focus();
}

CreateButtonRef.addEventListener("click", addTodo);

todoInputRef.addEventListener("keypress", function (e) {
  if (e.key === "Enter") {
    addTodo();
  }
});
