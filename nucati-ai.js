document.addEventListener("DOMContentLoaded", () => {
  const widgetHTML = `
    <button id="nucati-toggle-btn">💬 Nucati AI</button>
    <div id="nucati-chat-box">
      <div id="nucati-chat-header">
        <span>Nucati AI</span>
        <button id="nucati-close-btn">✕</button>
      </div>
      <div id="nucati-messages">
        <div class="nucati-msg nucati-bot">Hi! Happy New Year 2027! Ask me about bug checking, coding help, or our quiz!</div>
      </div>
      <div id="nucati-input-area">
        <input type="text" id="nucati-input" placeholder="Type a message..." />
        <button id="nucati-send-btn">Send</button>
      </div>
    </div>
  `;
  document.body.insertAdjacentHTML("beforeend", widgetHTML);

  const toggleBtn = document.getElementById("nucati-toggle-btn");
  const closeBtn = document.getElementById("nucati-close-btn");
  const chatBox = document.getElementById("nucati-chat-box");
  const input = document.getElementById("nucati-input");
  const sendBtn = document.getElementById("nucati-send-btn");
  const messages = document.getElementById("nucati-messages");

  const workerHost = "nucati-ai.aninnu" + ".workers.dev";
  const WORKER_URL = "https://" + workerHost + "/";

  toggleBtn.onclick = () => {
    chatBox.style.display = chatBox.style.display === "flex" ? "none" : "flex";
  };

  closeBtn.onclick = () => {
    chatBox.style.display = "none";
  };

  async function sendMessage() {
    const text = input.value.trim();
    if (!text) return;

    const userDiv = document.createElement("div");
    userDiv.className = "nucati-msg nucati-user";
    userDiv.textContent = text;
    messages.appendChild(userDiv);
    input.value = "";

    const botDiv = document.createElement("div");
    botDiv.className = "nucati-msg nucati-bot";
    botDiv.textContent = "Thinking...";
    messages.appendChild(botDiv);
    messages.scrollTop = messages.scrollHeight;

    try {
      const response = await fetch(WORKER_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text }),
      });

      const data = await response.json();
      botDiv.textContent = data.reply || "Sorry, I couldn't generate a response.";
    } catch (error) {
      botDiv.textContent = "Error: " + error.message;
    }

    messages.scrollTop = messages.scrollHeight;
  }

  sendBtn.onclick = sendMessage;
  input.addEventListener("keypress", (e) => {
    if (e.key === "Enter") sendMessage();
  });
});
