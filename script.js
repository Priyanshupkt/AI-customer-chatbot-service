const chatBox = document.getElementById("chatBox");

const userInput = document.getElementById("userInput");

const sendBtn = document.getElementById("sendBtn");

const voiceBtn = document.getElementById("voiceBtn");

const clearBtn = document.getElementById("clearBtn");


// Bot Replies
const replies = {

  "hello":
    "👋 Hello! Welcome to customer support.",

  "hi":
    "😊 Hi! How can I help you today?",

  "what are your working hours":
    "⏰ Our working hours are 9 AM to 6 PM.",

  "where is my order":
    "📦 Please share your order ID to track your order.",

  "how can i contact support":
    "📞 You can contact support at support@email.com",

  "what is your return policy":
    "🔄 You can return products within 7 days.",

  "thank you":
    "😊 You're welcome!",

  "bye":
    "👋 Have a great day!"
};


// Add Messages
function addMessage(message, className) {

  let msg = document.createElement("div");

  msg.classList.add(className);

  msg.innerText = message;

  chatBox.appendChild(msg);

  chatBox.scrollTop = chatBox.scrollHeight;
}


// Send Message
function sendMessage() {

  let question = userInput.value.toLowerCase().trim();

  if (question === "") return;

  addMessage("👤 " + userInput.value, "user-message");

  userInput.value = "";

  let typing = document.createElement("div");

  typing.classList.add("bot-message");

  typing.innerText = "🤖 Typing...";

  chatBox.appendChild(typing);

  chatBox.scrollTop = chatBox.scrollHeight;


  setTimeout(() => {

    typing.remove();

    let answer =
      replies[question] ||
      "😅 Sorry, I don't understand your question.";

    addMessage(answer, "bot-message");

  }, 1000);
}


// Send Button
sendBtn.addEventListener("click", sendMessage);


// Enter Key
userInput.addEventListener("keypress", function(event) {

  if (event.key === "Enter") {

    sendMessage();

  }

});


// Clear Chat
clearBtn.addEventListener("click", () => {

  chatBox.innerHTML = `
  <div class="bot-message">
    🤖 Hello Mr Priyanshu! Ask me about our services ✨
  </div>
  `;

});


// Voice Recognition
voiceBtn.addEventListener("click", () => {

  const SpeechRecognition =
    window.SpeechRecognition || window.webkitSpeechRecognition;

  if (!SpeechRecognition) {

    alert("Speech Recognition not supported");

    return;

  }

  const recognition = new SpeechRecognition();

  recognition.lang = "en-US";

  recognition.start();

  recognition.onresult = function(event) {

    userInput.value =
      event.results[0][0].transcript;

  };

});