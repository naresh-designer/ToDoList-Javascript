const inputElm = document.querySelector(".todo__input");
const todoListingElm = document.querySelector(".todo__container");
const formElm = document.querySelector(".todo__form");

formElm.addEventListener("submit", (e) => {
  e.preventDefault();
  let value = inputElm.value;
  if (value) {
    let listDiv = document.createElement("div");
    listDiv.classList.add("todo__listing");
    listDiv.innerHTML = `${value} <span>&#10007;</span>`;
    todoListingElm.appendChild(listDiv);
    inputElm.value = "";
  }
  saveData();
});

todoListingElm.addEventListener("click", (e) => {
  e.target.parentElement.remove();
});

const saveData = () => {
  localStorage.setItem("data", todoListingElm.innerHTML);
};

const showData = () => {
  todoListingElm.innerHTML = localStorage.getItem("data");
};

showData();
