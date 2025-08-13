# Kokoro TTS On-Device Browser Extension

This is a browser extension that provides on-device Text-to-Speech functionality for the Oobabooga Text Generation WebUI, using the `kokoro-js` library.

## Prerequisites

Before you can build and run this extension, you need to have [Node.js](https://nodejs.org/) and `npm` installed on your system.

## Building the Extension

1.  **Navigate to the extension directory:**
    Open a terminal and change your directory to the `extension` folder within this project.

    ```bash
    cd extension
    ```

2.  **Install dependencies:**
    Run the following command to install the necessary dependencies, including `kokoro-js` and `webpack`.

    ```bash
    npm install
    ```

3.  **Build the extension:**
    After the dependencies are installed, run the build script to bundle the extension files.

    ```bash
    npm run build
    ```

    This will create a `dist` directory inside the `extension` folder. The `dist` directory contains the final, packaged extension.

## Loading the Extension

### For Chrome

1.  Open Chrome and navigate to `chrome://extensions`.
2.  Enable **Developer mode** by toggling the switch in the top-right corner.
3.  Click the **Load unpacked** button.
4.  Select the `extension/dist` directory.

### For Firefox

1.  Open Firefox and navigate to `about:debugging`.
2.  Click on **This Firefox** in the left-hand menu.
3.  Click the **Load Temporary Add-on...** button.
4.  Select the `manifest.json` file located inside the `extension/dist` directory.

Once loaded, the extension will be active. Navigate to your Oobabooga Text Generation WebUI, and you should see a "🔊 Speak" button appear next to the generated text.
