// Interactive hover glow effect
const handleOnMouseMove = e => {
    const { currentTarget: target } = e;

    const rect = target.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    target.style.setProperty("--mouse-x", `${x}px`);
    target.style.setProperty("--mouse-y", `${y}px`);
}

for(const section of document.querySelectorAll(".interactive")) {
    section.onmousemove = e => handleOnMouseMove(e);
}

// Navbar scroll effect
window.addEventListener('scroll', () => {
    const navbar = document.getElementById('navbar');
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(4, 5, 8, 0.9)';
        navbar.style.borderBottom = '1px solid rgba(255, 255, 255, 0.15)';
    } else {
        navbar.style.background = 'rgba(4, 5, 8, 0.7)';
        navbar.style.borderBottom = '1px solid rgba(255, 255, 255, 0.08)';
    }
});

// Typewriter effect for terminal code
const codeLines = [
    { text: "helm repo add mantrix https://charts.mantrix.ai", type: "cmd" },
    { text: "\"mantrix\" has been added to your repositories", type: "out" },
    { text: "helm install my-release mantrix/engine", type: "cmd" },
    { text: "NAME: my-release", type: "out" },
    { text: "STATUS: deployed", type: "out" },
    { text: "Starting multi-provider cloud initialization...", type: "out" },
    { text: "Connecting local LLM runtime... [OK]", type: "out" },
    { text: "Mantrix Inference Engine is running on port 8080.", type: "success" }
];

const typewriterElement = document.getElementById('typewriter-code');
let currentLine = 0;
let currentChar = 0;
let typingTimeout = null;

function typeWriter() {
    if (currentLine < codeLines.length) {
        const line = codeLines[currentLine];

        if (line.type === 'cmd') {
            if (currentChar === 0) {
                const lineDiv = document.createElement('div');
                lineDiv.className = 'shell-prompt';
                typewriterElement.appendChild(lineDiv);
            }

            const currentDiv = typewriterElement.lastChild;
            if (currentChar < line.text.length) {
                currentDiv.innerHTML += line.text.charAt(currentChar);
                currentChar++;
                typingTimeout = setTimeout(typeWriter, 50 + Math.random() * 50);
            } else {
                currentChar = 0;
                currentLine++;
                typingTimeout = setTimeout(typeWriter, 500); // Wait after a command
            }
        } else {
            // Instant print output
            const lineDiv = document.createElement('div');
            lineDiv.style.color = line.type === 'success' ? '#27c93f' : '#8b949e';
            lineDiv.style.marginBottom = '0.5rem';
            lineDiv.innerText = line.text;
            typewriterElement.appendChild(lineDiv);

            currentChar = 0;
            currentLine++;
            typingTimeout = setTimeout(typeWriter, 400); // Wait after rendering output
        }
    } else {
        // Restart loop
        setTimeout(() => {
            typewriterElement.innerHTML = '';
            currentLine = 0;
            currentChar = 0;
            typeWriter();
        }, 5000);
    }
}

// Start typewriter when element is visible
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            if (!typingTimeout) typeWriter();
        } else {
            clearTimeout(typingTimeout);
            typingTimeout = null;
        }
    });
}, { threshold: 0.5 });

if(typewriterElement) observer.observe(typewriterElement);
