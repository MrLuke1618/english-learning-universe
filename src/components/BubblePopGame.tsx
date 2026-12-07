import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { playSynthSound } from "./SoundHelper";
import { Sparkles, Trophy, Zap, RefreshCw, Check, Star, Brain, Lightbulb, HelpCircle, X, RotateCcw } from "lucide-react";
import { VOCABULARY_DB } from "../data";

interface WordGameProps {
  onComplete: (energyRestored: number) => void;
  onClose?: () => void;
  isDarkMode?: boolean;
  onAttempt?: (word: string, attempt: string, isCorrect: boolean) => void;
  hasBubbleSoundPack?: boolean;
}

interface LetterBubble {
  id: string;
  char: string;
  isClicked: boolean;
  colorIndex: number;
}

const playBubblePopPianoSound = (colorIndex: number) => {
  try {
    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioContextClass) return;
    const ctx = new AudioContextClass();
    
    // Pentatonic scale corresponding to C4, D4, E4, G4, A4, C5...
    const scale = [261.63, 293.66, 329.63, 392.00, 440.00, 523.25];
    const freq = scale[colorIndex % scale.length];
    
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.type = "triangle"; // sweet warm wave
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    
    // perfect fifth overlay
    const subOsc = ctx.createOscillator();
    subOsc.connect(gain);
    subOsc.type = "sine";
    subOsc.frequency.setValueAtTime(freq * 1.5, ctx.currentTime);
    
    gain.gain.setValueAtTime(0.08, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.45);
    
    osc.start();
    subOsc.start();
    osc.stop(ctx.currentTime + 0.45);
    subOsc.stop(ctx.currentTime + 0.45);
  } catch (e) {
    console.error("Piano pop audio failed:", e);
  }
};

export default function BubblePopGame({ onComplete, onClose, isDarkMode, onAttempt, hasBubbleSoundPack }: WordGameProps) {
  // Pool of single-words to spell
  const wordsPool = VOCABULARY_DB.filter(
    (item) => !item.word.includes(" ") && item.word.length >= 4 && item.word.length <= 10
  );

  const [level, setLevel] = useState(0); // 0 to 3 (4 questions total)
  const [currentWordItem, setCurrentWordItem] = useState<(typeof VOCABULARY_DB)[0] | null>(null);
  const [scrambledLetters, setScrambledLetters] = useState<LetterBubble[]>([]);
  const [spelledWord, setSpelledWord] = useState<string[]>([]);
  const [isWrong, setIsWrong] = useState(false);
  const [gameFinished, setGameFinished] = useState(false);
  const [totalQuestions] = useState(4);
  const [score, setScore] = useState(0);

  // Initialize a new word question
  const initWordQuestion = (levelIdx: number) => {
    setIsWrong(false);
    setSpelledWord([]);

    // Get level word
    const randomWordItem = wordsPool[Math.floor(Math.random() * wordsPool.length)];
    setCurrentWordItem(randomWordItem);

    if (randomWordItem) {
      const cleanWord = randomWordItem.word.toUpperCase();
      const chars = cleanWord.split("");
      
      // Map to bubbles, scrambling them
      const bubbles = chars.map((char, index) => ({
        id: `${char}-${index}-${Math.random()}`,
        char: char,
        isClicked: false,
        colorIndex: index % 5 // beautiful aesthetic coloring
      }));

      // Shuffle letters
      const shuffled = [...bubbles].sort(() => Math.random() - 0.5);
      setScrambledLetters(shuffled);
    }
  };

  useEffect(() => {
    initWordQuestion(0);
  }, []);

  const handleLetterClick = (bubble: LetterBubble) => {
    if (bubble.isClicked || isWrong || gameFinished) return;

    if (hasBubbleSoundPack) {
      playBubblePopPianoSound(bubble.colorIndex);
    } else {
      playSynthSound("click");
    }

    // Add letter to spelled word
    const updatedSpelled = [...spelledWord, bubble.char];
    setSpelledWord(updatedSpelled);

    // Set clicked state
    setScrambledLetters((prev) =>
      prev.map((b) => (b.id === bubble.id ? { ...b, isClicked: true } : b))
    );

    const targetWord = currentWordItem?.word.toUpperCase() || "";

    // If spelledWord length matches target length, check if spelling is correct
    if (updatedSpelled.length === targetWord.length) {
      const isCorrect = updatedSpelled.join("") === targetWord;
      if (onAttempt && currentWordItem) {
        onAttempt(currentWordItem.word, updatedSpelled.join(""), isCorrect);
      }

      if (isCorrect) {
        playSynthSound("success");
        setScore((prev) => prev + 25);
        
        // Move to next word or finish
        setTimeout(() => {
          if (level + 1 < totalQuestions) {
            setLevel((prev) => prev + 1);
            initWordQuestion(level + 1);
          } else {
            setGameFinished(true);
            playSynthSound("levelUp");
          }
        }, 800);
      } else {
        // Incorrect word build
        playSynthSound("error");
        setIsWrong(true);
        // Flash red, then automatically reset spelled word so Khang can try again
        setTimeout(() => {
          handleReset();
        }, 1200);
      }
    }
  };

  // Reset the spelling for current word
  const handleReset = () => {
    setIsWrong(false);
    setSpelledWord([]);
    setScrambledLetters((prev) => prev.map((b) => ({ ...b, isClicked: false })));
  };

  const handleFinishGame = () => {
    playSynthSound("levelUp");
    onComplete(100); // 100% full recharge
    if (onClose) onClose();
  };

  return (
    <div className={`p-6 rounded-3xl overflow-hidden flex flex-col justify-between shadow-2xl relative transition-all duration-300 border-3 ${
      isDarkMode 
        ? "bg-[#111827] border-amber-400 text-white" 
        : "bg-white border-slate-900 text-slate-800"
    }`}>
      {/* Background radial effects - hidden to keep background clean and legible */}
      <div className="absolute inset-0 -z-10 opacity-5 pointer-events-none bg-slate-500/10" />

      {/* Header */}
      <div className={`w-full flex items-center justify-between border-b pb-3 mb-4 ${
        isDarkMode ? 'border-slate-800' : 'border-slate-150'
      }`}>
        <div className="flex items-center gap-2">
          <Brain className={`w-5 h-5 animate-pulse ${isDarkMode ? 'text-amber-400' : 'text-[#2B6CB0]'}`} />
          <span className="font-extrabold tracking-wider text-xs md:text-sm font-sans uppercase">
            Hành Tinh Lắp Chữ: Vũ Trụ Từ Vựng 🚀
          </span>
        </div>
        <div className="flex gap-2 items-center">
          <div className="bg-amber-400 text-slate-900 px-3 py-1 rounded-full font-black text-[10px] uppercase flex items-center gap-1 shadow-xs">
            <Zap className="w-3 h-3 fill-current" />
            <span>Nạp +100% HP</span>
          </div>
          {onClose && (
            <button
              onClick={() => {
                playSynthSound("click");
                onClose();
              }}
              title="Đóng game"
              className={`p-1.5 rounded-full transition-colors cursor-pointer ${
                isDarkMode 
                  ? 'bg-slate-850 hover:bg-slate-800 text-slate-300 hover:text-white' 
                  : 'bg-slate-100 hover:bg-slate-200 text-slate-600 hover:text-slate-900'
              }`}
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {gameFinished ? (
        /* Winner Splash Panel */
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex-1 flex flex-col items-center justify-center text-center p-6 space-y-4 my-4"
        >
          <div className="relative">
            <Trophy className="w-16 h-16 text-amber-500 animate-bounce mb-2" />
            <Sparkles className="w-10 h-10 text-yellow-500 absolute -top-3 -right-3 animate-pulse" />
          </div>
          <h3 className={`serif text-2xl font-extrabold ${isDarkMode ? 'text-amber-400' : 'text-[#2B6CB0]'}`}>
            KHÁNH ƠI, CON LẮP CHỮ QUÁ SIÊU! 🎉
          </h3>
          <p className={`text-xs max-w-sm leading-relaxed ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`}>
            Khang đã lắp chính xác tuyệt đối cả <b>{totalQuestions} từ vựng Oxford Discover 1</b> và giải cứu vũ trụ xuất sắc!
          </p>
          <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-2xl p-3 text-emerald-600 dark:text-emerald-450 text-[11px] font-black uppercase tracking-wider flex items-center gap-1.5 animate-pulse">
            ❤️ Đã nạp đầy 100% Năng lượng thám hiểm để vượt khó khăn!
          </div>

          <button
            onClick={handleFinishGame}
            id="btn-finish-spelling-game"
            className="w-full bg-[#10B981] hover:bg-emerald-600 text-white border-2 border-slate-900 px-6 py-3 rounded-2xl font-black flex items-center justify-center gap-2 shadow-md hover:translate-y-[-2px] active:translate-y-[1px] transition-all cursor-pointer text-xs uppercase"
          >
            <Check className="w-4 h-4 text-white" />
            <span>Nạp Đầy Pin & Tiếp Tục Thám Hiểm! 🚀</span>
          </button>
        </motion.div>
      ) : (
        /* Play Area */
        <div className="w-full flex-1 flex flex-col justify-between space-y-4">
          {/* Level Progress */}
          <div className={`flex justify-between items-center text-[11px] tracking-wider font-extrabold uppercase px-1 ${
            isDarkMode ? 'text-slate-300' : 'text-slate-600'
          }`}>
            <span>Tiến độ: <b className="text-emerald-500 font-extrabold">{level + 1} / {totalQuestions}</b> Từ Vựng</span>
            <span>K-Coins tích trữ: <b className="text-[#2B6CB0] dark:text-amber-400 font-extrabold">+{score}</b></span>
          </div>

          {currentWordItem && (
            <div className="space-y-4 flex-1 flex flex-col justify-center">
              {/* Meaning Clue Area - High contrast container */}
              <div className={`text-center space-y-1.5 p-4 rounded-2xl border-2 ${
                isDarkMode 
                  ? "bg-slate-850 border-slate-800 text-slate-100" 
                  : "bg-slate-50 border-slate-200 text-slate-800"
              } max-w-lg mx-auto w-full`}>
                <span className={`text-[10px] uppercase font-bold tracking-widest block ${
                  isDarkMode ? 'text-amber-400' : 'text-[#2B6CB0]'
                }`}>
                  Ý NGHĨA CUỘC THÁM HIỂM:
                </span>
                <h4 className={`serif text-xl font-extrabold uppercase ${
                  isDarkMode ? 'text-white' : 'text-slate-900'
                }`}>
                  {currentWordItem.meaning}
                </h4>
                <p className={`text-[11px] font-medium ${
                  isDarkMode ? 'text-slate-400' : 'text-slate-600'
                }`}>
                  Phiên âm: <span className="font-mono font-bold font-sans">[{currentWordItem.pronunciation}]</span> • Chủ đề: {currentWordItem.topic}
                </p>
              </div>

              {/* Spelled Word Output Slots */}
              <div className="flex justify-center flex-wrap gap-2 py-3">
                {currentWordItem.word.split("").map((letter, idx) => {
                  const letterSpelled = spelledWord[idx];
                  return (
                    <motion.div
                      key={`slot-${idx}`}
                      initial={{ scale: 0.9, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className={`w-9 h-9 sm:w-11 sm:h-11 rounded-xl border-2.5 flex items-center justify-center font-black text-base sm:text-lg transition-all duration-200 ${
                        isWrong
                          ? "bg-rose-50 border-rose-500 text-rose-600 animate-shake"
                          : letterSpelled
                          ? isDarkMode 
                            ? "bg-amber-400/10 border-amber-400 text-amber-300 font-sans shadow-inner scale-102"
                            : "bg-[#2B6CB0]/10 border-[#2B6CB0] text-[#2B6CB0] font-sans shadow-inner scale-102"
                          : isDarkMode 
                            ? "bg-slate-900 border-dashed border-slate-700 text-transparent"
                            : "bg-slate-50 border-dashed border-slate-300 text-transparent"
                      }`}
                    >
                      {letterSpelled || ""}
                    </motion.div>
                  );
                })}
              </div>

              {/* Scrambled Letter Bubble Buttons - Cohesive disciplined styling */}
              <div className="flex justify-center flex-wrap gap-2.5 max-w-xl mx-auto py-2">
                {scrambledLetters.map((letterBubble) => {
                  const isUsed = letterBubble.isClicked;
                  const activeColorClass = isDarkMode
                    ? "bg-amber-500 hover:bg-amber-600 text-slate-950 border-b-4 border-amber-700 font-sans cursor-pointer active:translate-y-[2px]"
                    : "bg-[#2B6CB0] hover:bg-blue-700 text-white border-b-4 border-blue-900 font-sans cursor-pointer active:translate-y-[2px]";
                    
                  return (
                    <button
                      key={letterBubble.id}
                      disabled={isUsed || isWrong}
                      onClick={() => handleLetterClick(letterBubble)}
                      className={`relative w-11 h-11 sm:w-13 sm:h-13 rounded-full text-base font-black shadow-md transition-all duration-150 select-none ${
                        isUsed
                          ? isDarkMode
                            ? "bg-slate-800 border-2 border-slate-700 text-slate-600 pointer-events-none scale-90 shadow-none"
                            : "bg-slate-100 border-2 border-slate-200 text-slate-300 pointer-events-none scale-90 shadow-none"
                          : activeColorClass
                      }`}
                    >
                      <span className="absolute inset-x-0 top-1/2 -translate-y-1/2 text-center pointer-events-none">
                        {letterBubble.char}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Word Clue Helper Context Box */}
              <div className="text-center">
                <button
                  onClick={handleReset}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-[10px] font-black uppercase tracking-wider transition-colors cursor-pointer ${
                    isDarkMode 
                      ? 'border-slate-700 hover:bg-slate-800 text-slate-300' 
                      : 'border-slate-300 hover:bg-slate-100 text-slate-500'
                  }`}
                >
                  <RotateCcw className="w-3 h-3" />
                  Xếp lại từ này
                </button>
              </div>
            </div>
          )}

          {/* Quick interactive rule summary note at the bottom */}
          <div className={`p-3 text-center rounded-xl border border-dashed max-w-md mx-auto leading-relaxed ${
            isDarkMode ? 'bg-slate-900/50 border-slate-800' : 'bg-slate-50 border-slate-200'
          }`}>
            <span className={`text-[10px] font-bold block ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`}>
              💡 QUY LUẬT: Nhấp vào các bong bóng chữ theo đúng thứ tự để lắp thành từ vựng tương ứng với ý nghĩa gợi ý!
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
