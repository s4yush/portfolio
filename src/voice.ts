// Speech comes from the browser itself. Firefox cannot listen, so the microphone button stays away there.
type Listener = {
  lang: string;
  interimResults: boolean;
  onresult: (e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void;
  onend: () => void;
  start: () => void;
  stop: () => void;
};
const found = window as unknown as Record<string, (new () => Listener) | undefined>;
const Speech = found.SpeechRecognition ?? found.webkitSpeechRecognition;
export const canListen = !!Speech;

export function listen(heard: (text: string) => void, end: (text: string) => void) {
  const ear = new Speech!();
  let text = "";
  ear.lang = "en-IN";
  ear.interimResults = true;
  ear.onresult = (e) => {
    text = Array.from(e.results, (r) => r[0].transcript).join("");
    heard(text);
  };
  ear.onend = () => end(text);
  hush();
  ear.start();
  return () => ear.stop();
}

export const hush = () => window.speechSynthesis?.cancel();
export function say(markdown: string) {
  if (!window.speechSynthesis) return;
  hush();
  const text = markdown.replace(/```[\s\S]*?```/g, "").replace(/!?\[([^\]]*)\]\([^)]*\)/g, "$1").replace(/[*`#>_]/g, "");
  const words = new SpeechSynthesisUtterance(text.slice(0, 600));
  const voices = speechSynthesis.getVoices();
  words.voice = voices.find((v) => v.lang === "en-IN") ?? voices.find((v) => v.lang.startsWith("en")) ?? null;
  speechSynthesis.speak(words);
}
