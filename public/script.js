const form = document.getElementById('chat-form');
const input = document.getElementById('user-input');
const chatBox = document.getElementById('chat-box');

form.addEventListener('submit', async (e) => {
  e.preventDefault();

  const userMessage = input.value.trim();
  if (!userMessage) return;

  // tampilkan pesan user
  appendMessage('user', userMessage);
  input.value = '';

  // tampilkan typing bubble
  const thinkingMessage = appendMessage('bot', 'Gemini is typing...', true);

  try {
    const response = await fetch('http://localhost:3000/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ messages: [{ role: 'user', content: userMessage }] }),
    });

    const data = await response.json();

    // ganti bubble typing dengan respon bot
    thinkingMessage.querySelector('.bubble').textContent = data.result || "No response.";
  } catch (err) {
    console.error("Error:", err);
    thinkingMessage.querySelector('.bubble').textContent = "⚠️ Failed to connect.";
  }
});

function appendMessage(sender, text, isThinking = false) {
  const message = document.createElement('div');
  message.classList.add('message', sender);

  const bubble = document.createElement('div');
  bubble.classList.add('bubble');
  bubble.textContent = text;

  message.appendChild(bubble);
  chatBox.appendChild(message);

  // kalau bot lagi typing → tambahin animasi titik2
  if (isThinking) {
    bubble.classList.add('thinking');
  }

  chatBox.scrollTop = chatBox.scrollHeight;
  return message;
}