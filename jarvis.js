
/* =====================================
   J.A.R.V.I.S. - VERSION 1.0
   Created by Sidharth Yadav
===================================== */

// ELEMENTS

const chatForm = document.getElementById("chat-form");
const userInput = document.getElementById("user-input");
const chatMessages = document.getElementById("chat-messages");

const assistantState = document.getElementById("assistant-state");
const core = document.getElementById("core");

const clearChat = document.getElementById("clear-chat");
const micButton = document.getElementById("mic-btn");

const uploadButton = document.getElementById("upload-btn");
const imageInput = document.getElementById("image-input");
const imagePreview = document.getElementById("image-preview");

let selectedImage = null;
let recognition = null;
let voiceEnabled = true;


// =====================================
// ASSISTANT STATUS
// =====================================

function setStatus(message, state = "") {
    assistantState.textContent = message;

    core.classList.remove("listening", "thinking");

    if (state) {
        core.classList.add(state);
    }
}


// =====================================
// ADD MESSAGE TO CHAT
// =====================================

function addMessage(sender, message, image = null) {

    const messageBox = document.createElement("div");

    messageBox.classList.add("message");

    const isUser = sender === "user";

    messageBox.classList.add(
        isUser ? "user-message" : "assistant-message"
    );

    const avatar = document.createElement("div");
    avatar.className = "avatar";
    avatar.textContent = isUser ? "S" : "J";

    const content = document.createElement("div");
    content.className = "message-content";

    const senderName = document.createElement("span");
    senderName.className = "sender";
    senderName.textContent = isUser ? "YOU" : "J.A.R.V.I.S.";

    const bubble = document.createElement("div");
    bubble.className = "bubble";
    bubble.textContent = message;

    content.appendChild(senderName);
    content.appendChild(bubble);

    if (image) {
        const imageElement = document.createElement("img");

        imageElement.src = image;
        imageElement.alt = "Uploaded image";

        imageElement.style.maxWidth = "180px";
        imageElement.style.maxHeight = "160px";
        imageElement.style.display = "block";
        imageElement.style.objectFit = "contain";
        imageElement.style.marginTop = "10px";
        imageElement.style.borderRadius = "10px";

        content.appendChild(imageElement);
    }

    messageBox.appendChild(avatar);
    messageBox.appendChild(content);

    chatMessages.appendChild(messageBox);

    chatMessages.scrollTop = chatMessages.scrollHeight;
}


// =====================================
// VOICE RESPONSE
// =====================================

function speak(text) {

    if (!voiceEnabled || !("speechSynthesis" in window)) {
        return;
    }

    window.speechSynthesis.cancel();

    const speech = new SpeechSynthesisUtterance(text);

    speech.lang = "en-IN";
    speech.rate = 1;
    speech.pitch = 1;
    speech.volume = 1;

    window.speechSynthesis.speak(speech);
}


// =====================================
// NORMAL QUESTION ANSWERS
// =====================================

function getAnswer(question) {

    const q = question.toLowerCase().trim();

    // GREETINGS

    if (
        /^(hi|hello|hey|hii|helo|good morning|good afternoon|good evening)\b/.test(q)
    ) {
        return "Hello! I am JARVIS. It is nice to talk with you. How can I assist you today?";
    }

    // IDENTITY

    if (
        q.includes("who are you") ||
        q.includes("your name") ||
        q.includes("introduce yourself")
    ) {
        return "I am J.A.R.V.I.S., which stands for Just A Rather Very Intelligent System. I am a frontend-based personal assistant created by Sidharth Yadav. My current version uses predefined answers.";
    }

    // CREATOR

    if (
        q.includes("who created you") ||
        q.includes("who made you") ||
        q.includes("your creator") ||
        q.includes("who developed you")
    ) {
        return "I was created by Sidharth Yadav. My interface and current JavaScript-based functionality were developed as a personal portfolio project.";
    }

    // ABOUT SIDHARTH

    if (
        q.includes("who is sidharth") ||
        q.includes("about sidharth") ||
        q.includes("tell me about sidharth") ||
        q.includes("about my creator")
    ) {
        return "Sidharth Yadav is a B.Tech Computer Science and Engineering student at Parul University. He is learning programming and web development and is interested in Artificial Intelligence, Robotics, Cybersecurity and humanoid robots. He enjoys building projects and wants to create intelligent systems in the future.";
    }

    // EDUCATION

    if (
        q.includes("education") ||
        q.includes("college") ||
        q.includes("university") ||
        q.includes("study") ||
        q.includes("degree")
    ) {
        return "Sidharth Yadav is pursuing B.Tech in Computer Science and Engineering at Parul University, Vadodara, Gujarat.";
    }

    // SKILLS

    if (
        q.includes("skill") ||
        q.includes("programming language") ||
        q.includes("what can sidharth do")
    ) {
        return "Sidharth is learning HTML, CSS, JavaScript and C programming. He is developing his programming and web development skills through practical projects. He is still learning, so I would not describe him as an expert yet.";
    }

    // PROJECTS

    if (
        q.includes("project") ||
        q.includes("portfolio") ||
        q.includes("website")
    ) {
        return "Sidharth is building a personal portfolio website with Home, About, Projects, Skills and Contact pages. He has also been developing a calculator and this JARVIS assistant as practical projects.";
    }

    // INTERESTS

    if (
        q.includes("interest") ||
        q.includes("hobby") ||
        q.includes("passion")
    ) {
        return "Sidharth is interested in Artificial Intelligence, Robotics, Cybersecurity and humanoid robots. He also wants to explore how intelligent systems can be created.";
    }

    // FUTURE GOALS

    if (
        q.includes("goal") ||
        q.includes("future") ||
        q.includes("dream") ||
        q.includes("ambition")
    ) {
        return "Sidharth wants to build a career through a combination of a job, entrepreneurship and freelancing. His long-term interests include creating intelligent systems, robotics projects and AI-powered applications.";
    }

    // JARVIS PROJECT

    if (
        q.includes("jarvis") ||
        q.includes("this assistant") ||
        q.includes("this system")
    ) {
        return "This is JARVIS Version 1.0, created by Sidharth Yadav. Currently, it works with HTML, CSS and JavaScript using predefined answers, browser voice features and image preview. A real AI model and backend can be added in a future version.";
    }

    // PROGRAMMING

    if (
        q.includes("programming") ||
        q.includes("coding") ||
        q.includes("programmer")
    ) {
        return "Programming is the process of writing instructions that a computer can execute. Popular programming languages include C, C++, Java, Python and JavaScript.";
    }

    // HTML

    if (q.includes("html")) {
        return "HTML stands for HyperText Markup Language. It is used to create the structure of web pages, such as headings, paragraphs, images, buttons and forms.";
    }

    // CSS

    if (q.includes("css")) {
        return "CSS stands for Cascading Style Sheets. It controls the appearance of websites, including colors, layouts, fonts, animations and responsive design.";
    }

    // JAVASCRIPT

    if (
        q.includes("javascript") ||
        q.includes("java script")
    ) {
        return "JavaScript is a programming language used to make websites interactive. It can handle buttons, forms, animations, user input and much more.";
    }

    // C LANGUAGE

    if (
        q.includes("c language") ||
        q.includes("language c") ||
        q.includes("what is c")
    ) {
        return "C is a general-purpose programming language. It is useful for understanding programming fundamentals, memory, variables, loops, functions and data structures.";
    }

    // ARTIFICIAL INTELLIGENCE

    if (
        q.includes("artificial intelligence") ||
        q.includes("what is ai") ||
        q.includes(" ai ")
    ) {
        return "Artificial Intelligence is a field of computer science that focuses on building systems capable of performing tasks that normally require human intelligence, such as understanding language, recognizing images and solving problems.";
    }

    // ROBOTICS

    if (q.includes("robot")) {
        return "Robotics is a field that combines mechanical engineering, electronics, programming and control systems to build machines that can perform tasks. Humanoid robots are designed to resemble or move like humans.";
    }

    // CYBERSECURITY

    if (
        q.includes("cybersecurity") ||
        q.includes("cyber security") ||
        q.includes("hacking")
    ) {
        return "Cybersecurity focuses on protecting computers, networks, applications and data from unauthorized access and cyber attacks. Ethical hacking helps identify security weaknesses with permission.";
    }

    // QUANTUM COMPUTING

    if (
        q.includes("quantum computing") ||
        q.includes("quantum computer")
    ) {
        return "Quantum computing is a type of computing that uses quantum-mechanical principles. Unlike classical bits, quantum computers use quantum bits called qubits.";
    }

    // TIME

    if (q.includes("time")) {
        return "The current time on your device is " +
            new Date().toLocaleTimeString();
    }

    // DATE

    if (
        q.includes("date") ||
        q.includes("today")
    ) {
        return "Today's date is " +
            new Date().toLocaleDateString();
    }

    // THANK YOU

    if (
        q.includes("thank you") ||
        q.includes("thanks")
    ) {
        return "You're welcome! I am always ready to assist you.";
    }

    // HELP

    if (q.includes("help") || q.includes("what can you do")) {
        return "You can ask me about Sidharth Yadav, his education, skills, projects, interests, programming, HTML, CSS, JavaScript, C, AI, robotics and cybersecurity. You can also use voice input and upload images for preview.";
    }

    // UNKNOWN QUESTION

    return "I understand that you are asking: \"" +
        question +
        "\". However, my current Version 1.0 uses predefined answers, so I don't have a reliable answer for this question yet. In a future version, Sidharth can connect me to an AI model so I can understand and answer new questions.";
}


// =====================================
// SEND MESSAGE
// =====================================

function sendMessage(question) {

    question = question.trim();

    if (!question && !selectedImage) {
        return;
    }

    const uploadedImage = selectedImage;

    addMessage("user", question || "Please look at this image.", uploadedImage);

    userInput.value = "";

    selectedImage = null;
    imagePreview.innerHTML = "";

    setStatus("PROCESSING YOUR REQUEST", "thinking");

    // Small delay for assistant effect

    setTimeout(() => {

        let answer;

        if (uploadedImage && !question) {
            answer = "I have received your image. However, my current version cannot understand or analyze image contents. Image recognition will be added when an AI model is connected.";
        } else if (uploadedImage && question) {
            answer = "I have received your question and image. I can answer text questions using my current knowledge, but I cannot analyze the image itself yet. " + getAnswer(question);
        } else {
            answer = getAnswer(question);
        }

        addMessage("assistant", answer);

        setStatus("READY TO ASSIST YOU");

        speak(answer);

    }, 700);
}


// =====================================
// FORM SUBMISSION
// =====================================

chatForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const question = userInput.value;

    sendMessage(question);

});


// =====================================
// QUICK QUESTIONS
// =====================================

document.querySelectorAll(".quick-questions button")
    .forEach(button => {

        button.addEventListener("click", () => {

            const question = button.dataset.question;

            sendMessage(question);

        });

    });


// =====================================
// CLEAR CHAT
// =====================================

clearChat.addEventListener("click", () => {

    chatMessages.innerHTML = "";

    selectedImage = null;
    imagePreview.innerHTML = "";

    window.speechSynthesis?.cancel();

    addMessage(
        "assistant",
        "Conversation cleared. Hello again! How may I help you?"
    );

    setStatus("READY TO ASSIST YOU");

});


// =====================================
// IMAGE UPLOAD
// =====================================

uploadButton.addEventListener("click", () => {
    imageInput.click();
});

imageInput.addEventListener("change", () => {

    const file = imageInput.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
        alert("Please select a valid image file.");
        imageInput.value = "";
        return;
    }

    if (file.size > 5 * 1024 * 1024) {
        alert("Image must be smaller than 5 MB.");
        imageInput.value = "";
        return;
    }

    const reader = new FileReader();

    reader.onload = function(event) {

        selectedImage = event.target.result;

        imagePreview.innerHTML = "";

        const row = document.createElement("div");
        row.className = "preview-row";

        const preview = document.createElement("img");
        preview.src = selectedImage;
        preview.alt = "Selected image preview";

        const removeButton = document.createElement("button");
        removeButton.type = "button";
        removeButton.className = "remove-image";
        removeButton.textContent = "Remove image";

        removeButton.addEventListener("click", () => {

            selectedImage = null;
            imagePreview.innerHTML = "";
            imageInput.value = "";

        });

        row.appendChild(preview);
        row.appendChild(removeButton);

        imagePreview.appendChild(row);

    };

    reader.readAsDataURL(file);

});


// =====================================
// VOICE LISTENER
// =====================================

const SpeechRecognition =
    window.SpeechRecognition ||
    window.webkitSpeechRecognition;

if (SpeechRecognition) {

    recognition = new SpeechRecognition();

    recognition.lang = "en-IN";
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onstart = function() {

        setStatus("LISTENING TO YOUR VOICE", "listening");

        micButton.textContent = "🔴";

    };

    recognition.onresult = function(event) {

        const spokenText =
            event.results[0][0].transcript;

        userInput.value = spokenText;

        sendMessage(spokenText);

    };

    recognition.onerror = function() {

        setStatus("VOICE INPUT ERROR");

    };

    recognition.onend = function() {

        micButton.textContent = "🎙";

        if (assistantState.textContent === "LISTENING TO YOUR VOICE") {
            setStatus("READY TO ASSIST YOU");
        }

    };

    micButton.addEventListener("click", () => {

        try {
            recognition.start();
        } catch (error) {
            setStatus("VOICE LISTENER IS BUSY");
        }

    });

} else {

    micButton.addEventListener("click", () => {

        alert(
            "Voice recognition is not supported in this browser. Try a supported version of Chrome."
        );

    });

}


// =====================================
// ENTER KEY SUPPORT
// =====================================

userInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {

        event.preventDefault();

        chatForm.requestSubmit();

    }

});


// =====================================
// INITIAL MESSAGE
// =====================================

setStatus("READY TO ASSIST YOU");

console.log("JARVIS Version 1.0 initialized.");
console.log("Created by Sidharth Yadav.");
