const input = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const list = document.getElementById("taskList");

addBtn.addEventListener("click", addTask);
input.addEventListener("keypress", (e) => {
  if (e.key === "Enter") addTask();
});

function addTask() {
  const text = input.value.trim();
  if (text === "") return;

  const li = document.createElement("li");

  const span =document.createElement("span")
  span.innerText=text

  li.addEventListener("click", () => {
    li.classList.toggle("completed");
  });

  const delBtn = document.createElement("button");
  delBtn.textContent = "✖";
  delBtn.classList.add("delete");
  delBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    li.remove();
  });

const edit = document.createElement("button")
edit.innerText="Edit"
edit.classList.add="editBtn"
edit.onclick=()=>{
  const newText=prompt("Edit your text",span.innerText)
  if(newText !==null && newText.trim()!==""){
    span.innerText=newText.trim()
  }
}
li.appendChild(span)
  li.appendChild(edit)
  li.appendChild(delBtn);
  list.appendChild(li);

  input.value = "";
}














