const form = document.getElementById("create-todo-form") as HTMLFormElement;
const list = document.querySelector("ul") as HTMLUListElement;
const input = document.querySelector("input") as HTMLInputElement;

form.addEventListener("submit", adicionarTarefa);

function adicionarTarefa(event: Event): void {
    event.preventDefault();

    const info: string = input.value.trim();
    if (!info) return;

    const topic: HTMLLIElement = document.createElement("li");
    topic.innerHTML = `${info} <span class="delete-btn">❌</span>`;
    list.appendChild(topic);

    input.value = "";
    input.focus();
const span = topic.querySelector(".delete-btn") as HTMLSpanElement;
    span.addEventListener("click", () => deletTask(topic));
}

function deletTask(li: HTMLLIElement): void {
    li.remove();
}
