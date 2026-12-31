document.addEventListener("DOMContentLoaded", () => {
  // Inject chatbot HTML into the page
  const widgetHTML = `
    <button id="nucati-toggle-btn">💬 Nucati AI</button>
    <div id="nucati-chat-box">
      <div id="nucati-chat-header">
        <span>Nucati AI</span>
        <button id="nucati-close-btn">✕</button>
      </div>
      <div id="nucati-messages">
        <div class="nucati-msg nucati-bot">Hi! Happy New Year 2027! Ask me about bug checking, coding help, or our quiz. Please don't share personal info or passwords here.</div>
      </div>
      <div id="nucati-input-area">
        <input type="text" id="nucati-input" placeholder="Type a message..." maxlength="500" />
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

  // Full Cloudflare Worker URL
  const WORKER_URL = "https://" + "nucati-ai.aninnu.workers.dev/";

  let busy = false;

  // Removes markdown symbols so answers look clean
  function clean(text) {
    return String(text)
      .replace(/```/g, "")
      .replace(/\*\*/g, "")
      .replace(/^#{1,6}\s*/gm, "")
      .replace(/^\s*---+\s*$/gm, "")
      .replace(/^\s*[*]\s+/gm, "• ")
      .replace(/\n{3,}/g, "\n\n")
      .trim();
  }

  toggleBtn.onclick = () => {
    chatBox.style.display = chatBox.style.display === "flex" ? "none" : "flex";
  };

  closeBtn.onclick = () => {
    chatBox.style.display = "none";
  };

  async function sendMessage() {
    const text = input.value.trim();
    if (!text || busy) return;
    busy = true;

    // Show user message safely
    const userDiv = document.createElement("div");
    userDiv.className = "nucati-msg nucati-user";
    userDiv.textContent = text;
    messages.appendChild(userDiv);
    input.value = "";

    // Show temporary "Thinking..." bubble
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
      botDiv.textContent = data.reply
        ? clean(data.reply)
        : "Sorry, I couldn't generate a response.";
    } catch (error) {
      botDiv.textContent = "Connection error. Please try again in a moment.";
    }

    busy = false;
    messages.scrollTop = messages.scrollHeight;
  }

  sendBtn.onclick = sendMessage;
  input.addEventListener("keypress", (e) => {
    if (e.key === "Enter") sendMessage();
  });
});
