document.addEventListener("DOMContentLoaded", () => {
  // Inject chatbot HTML safely into the page
  const widgetHTML = `
    <button id="nucati-toggle-btn">💬 Nucati AI</button>
    <div id="nucati-chat-box">
      <div id="nucati-chat-header">
        <span>Nucati AI</span>
        <button id="nucati-close-btn">✕</button>
      </div>
      <div id="nucati-messages">
        <div class="nucati-msg nucati-bot">Hi! I'm Nucati AI. Ask me about bug checking, coding help, or our quiz!</div>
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

  toggleBtn.onclick = () => {
    chatBox.style.display = chatBox.style.display === "flex" ? "none" : "flex";
  };

  closeBtn.onclick = () => {
    chatBox.style.display = "none";
  };

  function getBotReply(text) {
    const q = text.toLowerCase();
    if (q.includes("hello") || q.includes("hi")) {
      return "Hello! How can Nucati AI help you today?";
    }
    if (q.includes("bug") || q.includes("error") || q.includes("fix")) {
      return "Paste the error message or describe the bug you are seeing, and I'll point you in the right direction.";
    }
    if (q.includes("quiz")) {
      return "You can test your skills on our Quiz page! Look for the Quiz link in the menu or visit quiz.html.";
    }
    if (q.includes("nucati") || q.includes("about")) {
      return "Nucati Maldives Bug Checker helps developers find and fix code issues fast.";
    }
    return "I'm still learning! Try asking about 'bugs', 'quiz', or 'Nucati'.";
  }

  function sendMessage() {
    const text = input.value.trim();
    if (!text) return;

    messages.innerHTML += `<div class="nucati-msg nucati-user">${text}</div>`;
    input.value = "";

    setTimeout(() => {
      const reply = getBotReply(text);
      messages.innerHTML += `<div class="nucati-msg nucati-bot">${reply}</div>`;
      messages.scrollTop = messages.scrollHeight;
    }, 300);
  }

  sendBtn.onclick = sendMessage;
  input.addEventListener("keypress", (e) => {
    if (e.key === "Enter") sendMessage();
  });
});
