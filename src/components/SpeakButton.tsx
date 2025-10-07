import { Volume2 } from 'lucide-react';

interface SpeakButtonProps {
  text: string;
  language?: string;
}

export default function SpeakButton({ text, language = 'de-DE' }: SpeakButtonProps) {
  const handleSpeak = () => {
    if ('speechSynthesis' in window) {
      // Stop any ongoing speech
      window.speechSynthesis.cancel();
      
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = language;
      utterance.rate = 0.4; // Much slower for better learning
      utterance.volume = 0.8;
      
      window.speechSynthesis.speak(utterance);
    } else {
      alert('Text-to-Speech wird von diesem Browser nicht unterstützt.');
    }
  };

  return (
    <button
      onClick={handleSpeak}
      className="ml-2 p-1 text-gray-500 hover:text-green-600 hover:bg-green-50 rounded transition-colors duration-150"
      title={`"${text}" vorlesen`}
    >
      <Volume2 className="w-4 h-4" />
    </button>
  );
}