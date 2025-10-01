import { useEffect, useMemo, useRef, useState } from "react";
import { Mic, MicOff } from "lucide-react";
import { motion } from "framer-motion";

interface VoiceInputProps {
  onResult: (transcript: string) => void;
  disabled?: boolean;
}

type SpeechRecognitionLike = {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  start: () => void;
  stop: () => void;
  abort: () => void;
  onresult: ((event: any) => void) | null;
  onerror: ((event: any) => void) | null;
  onend: (() => void) | null;
};

declare global {
  interface Window {
    webkitSpeechRecognition?: new () => SpeechRecognitionLike;
    SpeechRecognition?: new () => SpeechRecognitionLike;
  }
}

export const VoiceInput = ({ onResult, disabled }: VoiceInputProps) => {
  const [listening, setListening] = useState(false);
  const [supported, setSupported] = useState(true);
  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);

  useEffect(() => {
    const SpeechApi = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechApi) {
      setSupported(false);
      return;
    }

    const recognition = new SpeechApi();
    recognition.lang = "en-US";
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onresult = (event) => {
      const transcript = event.results?.[0]?.[0]?.transcript;
      if (transcript) {
        onResult(transcript);
      }
      setListening(false);
    };

    recognition.onerror = () => setListening(false);
    recognition.onend = () => setListening(false);

    recognitionRef.current = recognition;

    return () => {
      recognition.abort?.();
      recognitionRef.current = null;
    };
  }, [onResult]);

  const startListening = () => {
    if (!recognitionRef.current) return;
    setListening(true);
    recognitionRef.current.start();
  };

  const stopListening = () => {
    recognitionRef.current?.stop();
    setListening(false);
  };

  const handleClick = () => {
    if (!supported || disabled) return;
    listening ? stopListening() : startListening();
  };

  const Icon = listening ? MicOff : Mic;

  const tooltip = useMemo(() => {
    if (!supported) return "Voice input unsupported in this browser";
    return listening ? "Stop listening" : "Hold to speak";
  }, [listening, supported]);

  return (
    <motion.button
      type="button"
      onClick={handleClick}
      whileTap={{ scale: 0.94 }}
      title={tooltip}
      className={`relative flex h-11 w-11 items-center justify-center rounded-full border ${
        listening ? "border-rose-400/60 bg-rose-500/15" : "border-cyan-400/40 bg-cyan-500/10"
      } text-cyan-100 shadow-[0_0_18px_rgba(0,212,255,0.2)] transition focus:outline-none focus:ring-2 focus:ring-cyan-300 disabled:opacity-40`}
      disabled={disabled || !supported}
    >
      <Icon className="h-5 w-5" />
      {listening && (
        <span className="absolute -bottom-8 text-[10px] uppercase tracking-[0.4em] text-rose-200">
          Listening
        </span>
      )}
    </motion.button>
  );
};
