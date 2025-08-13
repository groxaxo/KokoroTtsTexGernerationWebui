// This script will be injected into the Oobabooga WebUI page.
// It will be responsible for adding a TTS button and interacting with the page.

let audioQueue = [];
let isPlaying = false;

function createSpeakButton(text) {
    const button = document.createElement('button');
    button.textContent = '🔊 Speak';
    button.style.marginLeft = '10px';
    button.style.cursor = 'pointer';
    button.onclick = () => {
        chrome.runtime.sendMessage({ action: 'generate', text: text });
    };
    return button;
}

function playAudio(audioData) {
    audioQueue.push(audioData);
    if (!isPlaying) {
        playNextInQueue();
    }
}

function playNextInQueue() {
    if (audioQueue.length === 0) {
        isPlaying = false;
        return;
    }
    isPlaying = true;
    const audioData = audioQueue.shift();
    const blob = new Blob([audioData], { type: 'audio/wav' });
    const url = URL.createObjectURL(blob);
    const audio = new Audio(url);
    audio.onended = () => {
        playNextInQueue();
    };
    audio.play();
}


const observer = new MutationObserver((mutations) => {
    for (const mutation of mutations) {
        for (const node of mutation.addedNodes) {
            if (node.nodeType === Node.ELEMENT_NODE) {
                // This selector might need to be adjusted to match the Oobabooga WebUI's structure.
                const textBlocks = node.querySelectorAll('.prose');
                textBlocks.forEach(block => {
                    if (!block.querySelector('button')) {
                        const text = block.innerText;
                        const button = createSpeakButton(text);
                        block.appendChild(button);
                    }
                });
            }
        }
    }
});

observer.observe(document.body, { childList: true, subtree: true });

chrome.runtime.onMessage.addListener((request) => {
    if (request.action === 'playAudio') {
        playAudio(request.audio);
    }
});

console.log("Kokoro TTS content script loaded and observing.");
