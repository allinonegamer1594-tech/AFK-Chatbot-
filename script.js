const chatBox = document.getElementById("chat-box");
const userInput = document.getElementById("user-input");
const sendBtn = document.getElementById("send-btn");

sendBtn.addEventListener("click", sendMessage);
userInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") sendMessage();
});

async function sendMessage() {
  const text = userInput.value.trim();
  if (!text) return;
  addMessage(text, "user");
  userInput.value = "";

  try {
    const response = await fetch("http://localhost:3000/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: text })
    });

    const data = await response.json();

    if (data.type === "image") {
      addMessage(`<img class="generated" src="${data.url}" />`, "bot", true);
    } else {
      addMessage(data.text, "bot");
    }

  } catch (err) {
    console.error(err);
    addMessage("Error: Could not get response.", "bot");
  }
}

function addMessage(msg, sender, isHTML = false) {
  const div = document.createElement("div");
  div.className = "message " + sender;
  if (isHTML) {
    div.innerHTML = msg;
  } else {
    div.textContent = msg;
  }
  chatBox.appendChild(div);
  chatBox.scrollTop = chatBox.scrollHeight;
}