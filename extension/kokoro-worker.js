import { KokoroTTS } from 'kokoro-js';

let tts;

// Listener for messages from the background script
self.onmessage = async (event) => {
  const { text, action } = event.data;

  if (action === 'generate') {
    if (!tts) {
      self.postMessage({ status: 'loading' });
      const model_id = 'onnx-community/Kokoro-82M-v1.0-ONNX';
      tts = await KokoroTTS.from_pretrained(model_id, {
        dtype: 'q4f16',
        device: 'wasm',
      });
      self.postMessage({ status: 'ready' });
    }

    try {
      const audio = await tts.generate(text);
      self.postMessage({ status: 'success', audio: audio.get_audio_tensor() });
    } catch (error) {
      self.postMessage({ status: 'error', message: error.message });
    }
  }
};
