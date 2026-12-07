// Save memories in the browser using localStorage.
function getMemories() {
  return JSON.parse(localStorage.getItem("travelMemories") || "[]");
}
function showMemories() {
  const list = document.getElementById("memoryList");
  if (!list) return;
  const memories = getMemories();
  if (memories.length === 0) {
    list.innerHTML = "<p>No personal memories saved yet. Visit Add Memory to create one.</p>";
    return;
  }
  list.innerHTML = "";
  memories.forEach((memory, index) => {
    const item = document.createElement("article");
    item.className = "saved-memory";
    const title = document.createElement("h3");
    title.textContent = memory.place + " - " + memory.date;
    const story = document.createElement("p");
    story.textContent = memory.story;
    const remove = document.createElement("button");
    remove.textContent = "Delete";
    remove.type = "button";
    remove.addEventListener("click", () => deleteMemory(index));
    item.append(title, story, remove);
    list.appendChild(item);
  });
}
function deleteMemory(index) {
  const memories = getMemories();
  memories.splice(index, 1);
  localStorage.setItem("travelMemories", JSON.stringify(memories));
  showMemories();
}
document.addEventListener("DOMContentLoaded", () => {
  showMemories();
  const form = document.getElementById("memoryForm");
  if (form) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const place = document.getElementById("place").value.trim();
      const date = document.getElementById("date").value;
      const story = document.getElementById("story").value.trim();
      const message = document.getElementById("formMessage");
      // Form validation: all fields must contain useful information.
      if (!place || !date || story.length < 5) {
        message.textContent = "Please fill every field. Memory must be at least 5 characters.";
        message.style.color = "#a43d3d";
        return;
      }
      const memories = getMemories();
      memories.push({ place, date, story });
      localStorage.setItem("travelMemories", JSON.stringify(memories));
      message.textContent = "Your travel memory has been saved!";
      message.style.color = "#176b45";
      form.reset();
    });
  }
});
