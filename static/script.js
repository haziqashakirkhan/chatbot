
const messagesContainer = document.getElementById("messages");
const input = document.getElementById("messageInput");
const form = document.getElementById("chatForm");
const sendBtn = document.getElementById("sendBtn");
const welcome = document.getElementById("welcome");
const historyContainer = document.getElementById("history");

let conversation = [];
let isLoading = false;

function addMessage(role, content) {
    const message = document.createElement("div");
    message.className = `message ${role === "user" ? "user" : "bot"}`;

    if (role === "assistant") {
        const avatar = document.createElement("div");
        avatar.className = "message-avatar";
        avatar.textContent = "✳";
        message.appendChild(avatar);
    }

    const text = document.createElement("div");
    text.className = "message-content";
    text.textContent = content;

    message.appendChild(text);
    messagesContainer.appendChild(message);

    messagesContainer.scrollIntoView({ behavior: "smooth", block: "end" });
    return message;
}

function showTyping() {
    const typing = document.createElement("div");
    typing.className = "typing";
    typing.textContent = "AI is thinking...";
    messagesContainer.appendChild(typing);
    return typing;
}

async function sendMessage(text) {
    if (!text.trim() || isLoading) return;

    isLoading = true;
    welcome.style.display = "none";
    sendBtn.disabled = true;

    conversation.push({
        role: "user",
        content: text
    });

    addMessage("user", text);

    input.value = "";
    input.style.height = "auto";

    const typing = showTyping();

    try {
        const response = await fetch("/chat", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                messages: conversation
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Something went wrong");
        }

        conversation.push({
            role: "assistant",
            content: data.response
        });

        typing.remove();
        addMessage("assistant", data.response);

    } catch (error) {
        typing.remove();

        addMessage(
            "assistant",
            `Sorry, I couldn't process that request. ${error.message}`
        );

        conversation.pop();

    } finally {
        isLoading = false;
        sendBtn.disabled = false;
        input.focus();
    }
}

form.addEventListener("submit", (event) => {
    event.preventDefault();
    sendMessage(input.value);
});

input.addEventListener("keydown", (event) => {
    if (event.key === "Enter" && !event.shiftKey) {
        event.preventDefault();
        form.requestSubmit();
    }
});

input.addEventListener("input", () => {
    input.style.height = "auto";
    input.style.height = Math.min(input.scrollHeight, 150) + "px";
});

document.querySelectorAll(".suggestion").forEach(button => {
    button.addEventListener("click", () => {
        sendMessage(button.dataset.prompt);
    });
});

document.getElementById("newChat").addEventListener("click", () => {
    if (isLoading) return;

    conversation = [];
    messagesContainer.replaceChildren();
    welcome.style.display = "block";
    historyContainer.innerHTML =
        '<div class="history-item active">◈ &nbsp; New conversation</div>';

    input.focus();
});

document.getElementById("menuBtn").addEventListener("click", () => {
    document.getElementById("sidebar").classList.toggle("open");
});
