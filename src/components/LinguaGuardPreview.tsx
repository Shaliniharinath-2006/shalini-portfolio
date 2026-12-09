import { useState } from 'react';
import { Mic, Volume2, ArrowLeftRight } from 'lucide-react';

interface LanguageSample {
  code: string;
  name: string;
  source: string;
  translation: string;
  phonetic: string;
  practiceReply: string;
  progressSteps: { label: string; filled: number };
}

const LANGUAGE_SAMPLES: LanguageSample[] = [
  {
    code: 'FR',
    name: 'French',
    source: 'How do we design systems that help people communicate naturally?',
    translation:
      'Comment concevoir des systèmes qui aident chacun à communiquer naturellement ?',
    phonetic: 'koh-mahn kohn-suh-vwahr day sees-tem kee ed shah-kuhn...',
    practiceReply: 'Très bien ! Essayons une phrase de suivi dans le même contexte.',
    progressSteps: { label: 'Conversational Fluency Practice', filled: 4 },
  },
  {
    code: 'TA',
    name: 'Tamil',
    source: 'Language connects cultures and opens doors to shared knowledge.',
    translation:
      'மொழி பண்பாடுகளை இணைத்து, பகிரப்பட்ட அறிவுக்கு வழிகளைத் திறக்கிறது.',
    phonetic: 'Mozhi panpaadugalai inaiththu, pagirappatta arivukku vazhigalai thirakkirathu.',
    practiceReply: 'மிக அருமை! உச்சரிப்பு பயிற்சியைத் தொடரலாம்.',
    progressSteps: { label: 'Speech & Pronunciation Module', filled: 5 },
  },
  {
    code: 'ES',
    name: 'Spanish',
    source: 'Listening and speaking daily builds confidence in every conversation.',
    translation:
      'Escuchar y hablar cada día genera confianza en cada conversación.',
    phonetic: 'es-koo-char ee ah-blar kah-dah dee-ah heh-neh-rah kohn-fyahn-sah...',
    practiceReply: '¡Excelente pronunciación! ¿Listo para el siguiente diálogo?',
    progressSteps: { label: 'Listening & Dialogue Track', filled: 4 },
  },
  {
    code: 'JA',
    name: 'Japanese',
    source: 'Interactive practice turns translation into lasting understanding.',
    translation: '対話型の練習は、翻訳を確かな理解へと変えていきます。',
    phonetic: 'Taiwagata no renshuu wa, honyaku wo tashika na rikai e to kaete ikimasu.',
    practiceReply: '素晴らしいです！次の会話フレーズに進みましょう。',
    progressSteps: { label: 'Contextual Expression Practice', filled: 3 },
  },
];

const WAVE_BARS = [24, 52, 76, 40, 88, 62, 95, 48, 70, 84, 36, 66, 90, 54, 42, 78, 58, 32];

export function LinguaGuardPreview({ compact = false }: { compact?: boolean }) {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [speaking, setSpeaking] = useState(false);
  const [listening, setListening] = useState(false);

  const sample = LANGUAGE_SAMPLES[selectedIdx];

  const handlePlaySpeech = () => {
    setSpeaking(true);
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
        const utter = new SpeechSynthesisUtterance(sample.translation);
        utter.onend = () => setSpeaking(false);
        utter.onerror = () => setSpeaking(false);
        window.speechSynthesis.speak(utter);
        return;
      } catch {
        // Fallback timer below
      }
    }
    window.setTimeout(() => setSpeaking(false), 1800);
  };

  const handleToggleMic = () => {
    setListening((prev) => !prev);
  };

  return (
    <div
      className={`w-full rounded-2xl bg-[#F7F4ED] text-[#17213B] border border-[#17213B]/10 ${
        compact ? 'p-5' : 'p-6 sm:p-8'
      }`}
    >
      {/* Top Language Selector Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#17213B]/10 pb-4">
        <div className="flex items-center gap-2 text-xs font-medium text-[#69758A]">
          <span className="text-[#17213B] font-semibold">English</span>
          <ArrowLeftRight className="h-3.5 w-3.5 text-[#315DAD]" />
          <span className="text-[#315DAD] font-semibold">{sample.name}</span>
        </div>

        <div className="flex items-center gap-1 rounded-xl bg-[#F1EBDD] p-1">
          {LANGUAGE_SAMPLES.map((lang, idx) => (
            <button
              key={lang.code}
              type="button"
              onClick={() => {
                setSelectedIdx(idx);
                setSpeaking(false);
                setListening(false);
              }}
              className={`rounded-lg px-2.5 py-1 text-[11px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
                selectedIdx === idx
                  ? 'bg-[#080D25] text-[#F7F4ED]'
                  : 'text-[#69758A] hover:text-[#17213B]'
              }`}
            >
              {lang.name}
            </button>
          ))}
        </div>
      </div>

      {/* Translation Split Panel */}
      <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="rounded-xl bg-white p-4 border border-[#17213B]/8">
          <p className="text-[11px] font-semibold tracking-[0.12em] uppercase text-[#69758A]">
            Source Text
          </p>
          <p className="mt-2 text-sm leading-relaxed text-[#17213B]">{sample.source}</p>
        </div>

        <div className="rounded-xl bg-[#080D25] p-4 text-[#F7F4ED]">
          <div className="flex items-center justify-between gap-2">
            <p className="text-[11px] font-semibold tracking-[0.12em] uppercase text-[#DCEBFA]/70">
              {sample.name} Translation
            </p>
            <button
              type="button"
              onClick={handlePlaySpeech}
              aria-label={`Listen to ${sample.name} pronunciation`}
              className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#DCEBFA] hover:text-white cursor-pointer"
            >
              <Volume2 className="h-3.5 w-3.5" />
              <span>{speaking ? 'Playing' : 'Listen'}</span>
            </button>
          </div>
          <p className="mt-2 font-editorial text-lg sm:text-xl leading-snug text-[#F7F4ED]">
            {sample.translation}
          </p>
          <p className="mt-1.5 text-[11px] italic text-[#DCEBFA]/68 line-clamp-1">
            {sample.phonetic}
          </p>
        </div>
      </div>

      {/* Interactive Speech Waveform & Conversation Practice */}
      <div className="mt-4 rounded-xl bg-[#EEF5FC] p-4 border border-[#315DAD]/15">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handleToggleMic}
              aria-pressed={listening}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                listening
                  ? 'bg-[#315DAD] text-white'
                  : 'bg-white text-[#17213B] border border-[#17213B]/12 hover:bg-[#DCEBFA]'
              }`}
            >
              <Mic className="h-3.5 w-3.5" />
              <span>{listening ? 'Stop Practice' : 'Speak Practice'}</span>
            </button>
            <span className="text-xs text-[#69758A]">
              Speech-to-Text · Text-to-Speech
            </span>
          </div>

          {/* Animated Speech Waveform Bars */}
          <div
            aria-hidden="true"
            className="flex items-center gap-[3px] h-7"
          >
            {WAVE_BARS.map((h, i) => (
              <span
                key={i}
                style={{
                  height: `${Math.max(22, h)}%`,
                  animationDelay: `${i * 0.08}s`,
                  animationPlayState: speaking || listening ? 'running' : 'paused',
                }}
                className="w-[3px] rounded-full bg-[#315DAD] animate-wave-bar"
              />
            ))}
          </div>
        </div>

        <p className="mt-3 text-xs leading-relaxed text-[#17213B]/80">
          <span className="font-semibold text-[#315DAD]">Conversation Coach: </span>
          {sample.practiceReply}
        </p>

        {/* Clean Progress Steps */}
        <div className="mt-3.5 flex items-center justify-between gap-4 border-t border-[#315DAD]/15 pt-3">
          <span className="text-[11px] font-medium text-[#69758A]">
            {sample.progressSteps.label}
          </span>
          <div className="flex items-center gap-1.5" aria-label="Module progress">
            {[1, 2, 3, 4, 5].map((step) => (
              <span
                key={step}
                className={`h-1.5 w-5 rounded-full ${
                  step <= sample.progressSteps.filled
                    ? 'bg-[#315DAD]'
                    : 'bg-[#17213B]/15'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
