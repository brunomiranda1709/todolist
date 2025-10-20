"use strict";
const form = document.getElementById("create-todo-form");
const list = document.querySelector("ul");
const input = document.querySelector("input");
form.addEventListener("submit", adicionarTarefa);
function adicionarTarefa(event) {
    event.preventDefault();
    const info = input.value.trim();
    if (!info)
        return;
    const topic = document.createElement("li");
    topic.innerHTML = `${info} <span class="delete-btn">❌</span>`;
    list.appendChild(topic);
    input.value = "";
    input.focus();
    const span = topic.querySelector(".delete-btn");
    span.addEventListener("click", () => deletTask(topic));
}
function deletTask(li) {
    li.remove();
}
