import * as Speech from 'expo-speech';

export function speakEnglish(text: string) {
  Speech.stop();
  Speech.speak(text, {
    language: 'en-US',
    pitch: 1,
    rate: 0.85,
  });
}

export function stopSpeech() {
  Speech.stop();
}
