// This script runs in the background and handles communication
// between the content script and the web worker.

let worker;

function createWorker() {
    worker = new Worker(chrome.runtime.getURL('kokoro-worker.js'));
    worker.onmessage = (event) => {
        const { status, audio, message } = event.data;
        if (status === 'success') {
            chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
                chrome.tabs.sendMessage(tabs[0].id, { action: 'playAudio', audio: audio });
            });
        } else {
            console.log(`Worker status: ${status}`);
            if (message) {
                console.error(`Worker error: ${message}`);
            }
        }
    };
}

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.action === 'generate') {
        if (!worker) {
            createWorker();
        }
        worker.postMessage({ action: 'generate', text: request.text });
    }
    return true; // Indicates that the response is sent asynchronously
});

console.log("Kokoro TTS background script loaded.");
