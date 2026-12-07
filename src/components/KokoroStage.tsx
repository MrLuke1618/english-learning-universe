import React, { useEffect, useState } from "react";

export type KokoroMood = "idle" | "speaking" | "loading" | "correct" | "wrong";
export type KokoroScene = "orbit" | "grammar" | "vocab" | "listening" | "speaking" | "reading";

interface SubtitleWord {
  text: string;
  globalIdx: number;
}

interface SubtitleState {
  active: boolean;
  pages: [SubtitleWord[], SubtitleWord[]][];
  activeWordIdx: number;
  lang: "en-US" | "vi-VN";
}

type SpeechListener = (state: SubtitleState) => void;
const speechListeners = new Set<SpeechListener>();

let activeSubTimer: ReturnType<typeof setInterval> | null = null;
let activeSubWatchdog: ReturnType<typeof setTimeout> | null = null;

function notifySpeechListeners(state: SubtitleState) {
  speechListeners.forEach((fn) => fn(state));
}

function clearSpeechTimers() {
  if (activeSubTimer) {
    clearInterval(activeSubTimer);
    activeSubTimer = null;
  }
  if (activeSubWatchdog) {
    clearTimeout(activeSubWatchdog);
    activeSubWatchdog = null;
  }
}

export function stopBalancedSpeech() {
  clearSpeechTimers();
  if (typeof window !== "undefined" && "speechSynthesis" in window) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // ignore
    }
  }
  notifySpeechListeners({
    active: false,
    pages: [],
    activeWordIdx: -1,
    lang: "en-US",
  });
}

function buildBalancedPages(allWords: string[]): [SubtitleWord[], SubtitleWord[]][] {
  const pages: SubtitleWord[][] = [];
  const maxCharsPerPage = 112;
  let cur: SubtitleWord[] = [];
  let curChars = 0;

  for (let p = 0; p < allWords.length; p++) {
    const w = allWords[p];
    if (cur.length > 0 && curChars + w.length + 1 > maxCharsPerPage) {
      pages.push(cur);
      cur = [];
      curChars = 0;
    }
    cur.push({ text: w, globalIdx: p });
    curChars += w.length + 1;
  }
  if (cur.length > 0) pages.push(cur);

  return pages.map((pageWords) => {
    if (pageWords.length < 2) return [pageWords, []];
    const totalChars = pageWords.reduce((s, item) => s + item.text.length + 1, 0);
    let bestSplit = Math.ceil(pageWords.length / 2);
    let bestScore = Infinity;
    let leftChars = 0;

    for (let k = 1; k < pageWords.length; k++) {
      leftChars += pageWords[k - 1].text.length + 1;
      const rightChars = totalChars - leftChars;
      let diff = Math.abs(leftChars - rightChars);
      if (/[.!?,;:]$/.test(pageWords[k - 1].text)) diff -= 8;
      if (diff < bestScore) {
        bestScore = diff;
        bestSplit = k;
      }
    }
    return [pageWords.slice(0, bestSplit), pageWords.slice(bestSplit)];
  });
}

/**
 * Speaks text with Web Speech API and drives a balanced 2-line karaoke subtitle bar
 * with deterministic watchdog cleanup (never relies solely on speechSynthesis.onend).
 */
export function speakBalancedText(
  text: string,
  lang: "en-US" | "vi-VN" = "en-US",
  rate = 0.92
): boolean {
  clearSpeechTimers();
  // Clean hyphens, em-dashes, and en-dashes per studio dialogue hygiene
  const clean = String(text || "")
    .replace(/[\u2013\u2014-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  if (!clean) {
    stopBalancedSpeech();
    return false;
  }

  const words = clean.split(" ");
  const pages = buildBalancedPages(words);
  const wordOffsets: number[] = [];
  let pos = 0;
  for (let i = 0; i < words.length; i++) {
    wordOffsets.push(pos);
    pos += words[i].length + 1;
  }

  let currentWordIdx = 0;
  notifySpeechListeners({
    active: true,
    pages,
    activeWordIdx: 0,
    lang,
  });

  const stepMs = Math.max(210, Math.round(340 / rate));
  let boundaryFired = false;

  activeSubTimer = setInterval(() => {
    if (boundaryFired) return;
    currentWordIdx = Math.min(words.length - 1, currentWordIdx + 1);
    notifySpeechListeners({
      active: true,
      pages,
      activeWordIdx: currentWordIdx,
      lang,
    });
  }, stepMs);

  const finishSpeech = () => {
    clearSpeechTimers();
    notifySpeechListeners({
      active: false,
      pages: [],
      activeWordIdx: -1,
      lang,
    });
  };

  activeSubWatchdog = setTimeout(finishSpeech, Math.max(3600, words.length * stepMs + 2200));

  if (typeof window !== "undefined" && "speechSynthesis" in window) {
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(clean);
      utter.lang = lang;
      utter.rate = rate;

      const voices = window.speechSynthesis.getVoices ? window.speechSynthesis.getVoices() : [];
      const langPrefix = lang.slice(0, 2).toLowerCase();
      const matchedVoice = voices.find((v) => (v.lang || "").toLowerCase().startsWith(langPrefix));
      if (matchedVoice) utter.voice = matchedVoice;

      utter.onboundary = (ev) => {
        if (typeof ev.charIndex !== "number") return;
        boundaryFired = true;
        let wIdx = 0;
        for (let k = 0; k < wordOffsets.length; k++) {
          if (ev.charIndex >= wordOffsets[k]) wIdx = k;
        }
        notifySpeechListeners({
          active: true,
          pages,
          activeWordIdx: wIdx,
          lang,
        });
      };

      utter.onend = finishSpeech;
      utter.onerror = finishSpeech;
      window.speechSynthesis.speak(utter);
      return true;
    } catch {
      return false;
    }
  }

  return true;
}

/**
 * Renders Kokoro's signature stick-figure hero (full female hair crown & side-locks)
 * or Buddy's explorer stick-figure companion.
 */
export function drawHero(
  x: number,
  y: number,
  accent: string,
  prop?: React.ReactNode,
  gender: "female" | "male" = "female",
  key?: string
) {
  const isFemale = gender === "female";
  return (
    <g key={key} transform={`translate(${x}, ${y})`}>
      <g className="scene-actor">
        {/* Ground shadow */}
        <ellipse cx="0" cy="30" rx="11" ry="3.5" fill="rgba(0,0,0,0.55)" />

        {/* Back hair (female crown & flowing side-locks) */}
        {isFemale && (
          <>
            <circle cx="0" cy="-15.5" r="8.2" fill="#1E1B4B" />
            <path
              d="M-8.5,-16 Q-12.5,-4 -10.5,8 Q-5.5,12 -3,6 L3,6 Q5.5,12 10.5,8 Q12.5,-4 8.5,-16 Z"
              fill="#1E1B4B"
            />
          </>
        )}

        {/* Legs */}
        <line x1="0" y1="10" x2="-6" y2="28" stroke="#E2E8F0" strokeWidth="3" strokeLinecap="round" />
        <line x1="0" y1="10" x2="6" y2="28" stroke="#E2E8F0" strokeWidth="3" strokeLinecap="round" />

        {/* Tunic / Torso */}
        {isFemale ? (
          <polygon points="-4,-5 4,-5 8,12 -8,12" fill={accent} />
        ) : (
          <line x1="0" y1="-6" x2="0" y2="11" stroke={accent} strokeWidth="5" strokeLinecap="round" />
        )}

        {/* Arms */}
        <line x1="0" y1="0" x2="-10" y2="9" stroke="#FDE68A" strokeWidth="2.6" strokeLinecap="round" />
        <line x1="0" y1="0" x2="10" y2="7" stroke="#FDE68A" strokeWidth="2.6" strokeLinecap="round" />

        {/* Head & Eyes */}
        <circle cx="0" cy="-14" r="7" fill="#FDE68A" />
        <circle cx="-2" cy="-14" r="1.1" fill="#0F172A" />
        <circle cx="3" cy="-14" r="1.1" fill="#0F172A" />

        {/* Front hair crown + side-locks + blush */}
        {isFemale ? (
          <>
            <path
              d="M-7.8,-15 Q-7.8,-23 0,-23 Q7.8,-23 7.8,-15 Q3.5,-18.5 0,-15.5 Q-3.5,-18.5 -7.8,-15 Z"
              fill="#1E1B4B"
            />
            <path
              d="M-7,-14 Q-9,-6 -7,1 M7,-14 Q9,-6 7,1"
              stroke="#1E1B4B"
              strokeWidth="2.4"
              fill="none"
              strokeLinecap="round"
            />
            <circle cx="-3" cy="-12" r="1.2" fill="#F472B6" opacity="0.6" />
            <circle cx="4.5" cy="-12" r="1.2" fill="#F472B6" opacity="0.6" />
          </>
        ) : (
          <path d="M-7,-16 A7.5,7.5 0 0,1 7,-16 Z" fill="#1E1B4B" />
        )}

        {prop}
      </g>
    </g>
  );
}

/**
 * Shared state-reactive overlay around Kokoro for idle, speaking, loading, correct, and wrong moods.
 */
export function renderMoodOverlay(mood: KokoroMood, cx: number, cy: number, accent: string) {
  if (mood === "speaking") {
    return (
      <g className="scene-wave">
        <circle cx={cx} cy={cy} r="28" fill="none" stroke={accent} strokeWidth="2" opacity="0.75" />
        <circle
          cx={cx}
          cy={cy}
          r="42"
          fill="none"
          stroke={accent}
          strokeWidth="1.4"
          strokeDasharray="5 4"
          opacity="0.45"
        />
      </g>
    );
  }
  if (mood === "loading") {
    return (
      <g transform={`translate(${cx}, ${cy - 34})`}>
        <g className="scene-spin">
          <circle cx="0" cy="0" r="16" fill="none" stroke="#F472B6" strokeWidth="2" strokeDasharray="4 4" />
        </g>
        <polygon points="0,-10 3,-3 10,0 3,3 0,10 -3,3 -10,0 -3,-3" fill="#FDE047" />
      </g>
    );
  }
  if (mood === "correct") {
    return (
      <g className="scene-float">
        <circle cx={cx} cy={cy - 8} r="38" fill="#34D399" opacity="0.18" />
        <polygon
          points={`${cx - 28},${cy - 34} ${cx - 24},${cy - 26} ${cx - 16},${cy - 24} ${cx - 24},${cy - 20}`}
          fill="#FDE047"
        />
        <polygon
          points={`${cx + 28},${cy - 38} ${cx + 32},${cy - 30} ${cx + 40},${cy - 28} ${cx + 32},${cy - 24}`}
          fill="#FDE047"
        />
      </g>
    );
  }
  if (mood === "wrong") {
    return <circle cx={cx} cy={cy} r="34" fill="#FB7185" opacity="0.18" className="scene-wave" />;
  }
  return null;
}

interface KokoroStageProps {
  scene: KokoroScene;
  mood: KokoroMood;
  badgeText?: string;
  captionText?: string;
  accentColor?: string;
  companionActive?: boolean;
  onStopSpeech?: () => void;
}

export default function KokoroStage({
  scene,
  mood,
  badgeText = "KOKORO · LIVE",
  captionText = "Space Station Orbit",
  accentColor = "#38BDF8",
  companionActive = false,
  onStopSpeech,
}: KokoroStageProps) {
  const [subState, setSubState] = useState<SubtitleState>({
    active: false,
    pages: [],
    activeWordIdx: -1,
    lang: "en-US",
  });

  useEffect(() => {
    const listener: SpeechListener = (next) => setSubState(next);
    speechListeners.add(listener);
    return () => {
      speechListeners.delete(listener);
    };
  }, []);

  const effectiveMood: KokoroMood = subState.active ? "speaking" : mood;

  // Determine active subtitle page
  let activePage: [SubtitleWord[], SubtitleWord[]] | null = null;
  if (subState.active && subState.pages.length > 0) {
    activePage = subState.pages[0];
    for (let p = 0; p < subState.pages.length; p++) {
      const [l1, l2] = subState.pages[p];
      const firstIdx = l1[0]?.globalIdx ?? -1;
      const lastIdx = l2.length > 0 ? l2[l2.length - 1].globalIdx : l1[l1.length - 1]?.globalIdx ?? -1;
      if (subState.activeWordIdx >= firstIdx && subState.activeWordIdx <= lastIdx) {
        activePage = subState.pages[p];
        break;
      }
    }
  }

  // Scene coordinates (viewBox 0 0 320 220)
  const heroX = scene === "speaking" || companionActive ? 104 : 160;
  const heroY = scene === "orbit" ? 136 : 142;

  return (
    <div className="relative w-full h-full rounded-2xl overflow-hidden border-2 border-slate-700/80 bg-[#070B19] shadow-xl flex flex-col justify-between select-none">
      {/* Top Status Pill */}
      <div className="absolute top-2.5 left-3 right-3 z-10 flex items-center justify-between gap-2 pointer-events-none">
        <span
          className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold tracking-wide bg-slate-950/85 border border-white/15 truncate max-w-[65%]"
          style={{ color: accentColor }}
        >
          {badgeText}
        </span>
        <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase bg-slate-950/85 border border-white/15 text-slate-300 flex items-center gap-1.5">
          <span
            className={`w-2 h-2 rounded-full ${
              effectiveMood === "speaking"
                ? "bg-amber-400 animate-ping"
                : effectiveMood === "correct"
                ? "bg-emerald-400"
                : effectiveMood === "wrong"
                ? "bg-rose-400"
                : effectiveMood === "loading"
                ? "bg-pink-400 animate-pulse"
                : "bg-sky-400 animate-pulse"
            }`}
          />
          {effectiveMood}
        </span>
      </div>

      {/* Main Context-Aware SVG Stage */}
      <svg
        viewBox="0 0 320 220"
        preserveAspectRatio="xMidYMid meet"
        className="w-full h-full block"
      >
        <defs>
          <radialGradient id="kokoroBgGlow" cx="50%" cy="42%" r="60%">
            <stop offset="0%" stopColor={accentColor} stopOpacity="0.22" />
            <stop offset="100%" stopColor="#070B19" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Starfield & Ambient Nebula */}
        <rect x="0" y="0" width="320" height="220" fill="url(#kokoroBgGlow)" />
        <circle cx="34" cy="36" r="1.3" fill="#E2E8F0" opacity="0.7" />
        <circle cx="88" cy="24" r="1.1" fill="#FDE047" opacity="0.8" />
        <circle cx="145" cy="34" r="1.4" fill="#38BDF8" opacity="0.6" />
        <circle cx="215" cy="26" r="1.2" fill="#F472B6" opacity="0.75" />
        <circle cx="282" cy="42" r="1.5" fill="#E2E8F0" opacity="0.8" />
        <circle cx="52" cy="84" r="1" fill="#93C5FD" opacity="0.5" />
        <circle cx="272" cy="92" r="1.2" fill="#FDE68A" opacity="0.6" />

        {/* SCENE 1: ORBIT (Space Station + Ringed Planet) */}
        {scene === "orbit" && (
          <g>
            {/* Ringed Planet */}
            <g className="scene-float">
              <circle cx="246" cy="58" r="22" fill="#1E3A8A" stroke="#38BDF8" strokeWidth="1.5" />
              <ellipse
                cx="246"
                cy="58"
                rx="38"
                ry="8"
                fill="none"
                stroke="#FBBF24"
                strokeWidth="2.2"
                transform="rotate(-14 246 58)"
                opacity="0.85"
              />
            </g>
            {/* Space Station Deck */}
            <rect x="40" y="164" width="240" height="12" rx="6" fill="#1E293B" stroke="#38BDF8" strokeWidth="1.5" />
            <rect x="52" y="54" width="46" height="24" rx="5" fill="#0F172A" stroke="#818CF8" strokeWidth="1.3" />
            <line x1="34" y1="66" x2="52" y2="66" stroke="#38BDF8" strokeWidth="2" />
            <line x1="98" y1="66" x2="116" y2="66" stroke="#38BDF8" strokeWidth="2" />
            <rect x="26" y="58" width="12" height="16" rx="2" fill="#38BDF8" opacity="0.55" />
            <rect x="112" y="58" width="12" height="16" rx="2" fill="#38BDF8" opacity="0.55" />
          </g>
        )}

        {/* SCENE 2: GRAMMAR (Star Bridge + Syntax Nodes) */}
        {scene === "grammar" && (
          <g>
            <path
              d="M24,172 Q160,144 296,172"
              fill="none"
              stroke="#FB923C"
              strokeWidth="5"
              strokeLinecap="round"
            />
            <path
              d="M24,178 Q160,150 296,178"
              fill="none"
              stroke="#FBBF24"
              strokeWidth="1.5"
              strokeDasharray="6 4"
            />
            <g className="scene-float">
              <rect x="44" y="52" width="66" height="26" rx="8" fill="#1E293B" stroke="#FB923C" strokeWidth="1.5" />
              <text x="77" y="69" textAnchor="middle" fill="#FDE68A" fontSize="11" fontWeight="700" fontFamily="monospace">
                S + TO-BE
              </text>
              <rect x="210" y="52" width="66" height="26" rx="8" fill="#1E293B" stroke="#34D399" strokeWidth="1.5" />
              <text x="243" y="69" textAnchor="middle" fill="#A7F3D0" fontSize="11" fontWeight="700" fontFamily="monospace">
                V-ING
              </text>
            </g>
          </g>
        )}

        {/* SCENE 3: VOCAB (Crystal Nebula) */}
        {scene === "vocab" && (
          <g>
            <ellipse cx="160" cy="172" rx="110" ry="12" fill="#FBBF24" opacity="0.14" />
            <g className="scene-float">
              <polygon points="62,56 74,40 86,56 74,78" fill="#38BDF8" opacity="0.75" stroke="#BAE6FD" strokeWidth="1.2" />
              <polygon points="244,48 258,30 272,48 258,74" fill="#F472B6" opacity="0.75" stroke="#FBCFE8" strokeWidth="1.2" />
              <polygon points="104,88 112,76 120,88 112,102" fill="#FBBF24" opacity="0.8" />
            </g>
          </g>
        )}

        {/* SCENE 4: LISTENING (Radio Array + Cosmic Waveform) */}
        {scene === "listening" && (
          <g>
            <rect x="46" y="170" width="228" height="8" rx="4" fill="#1E293B" />
            <path d="M58,108 Q42,84 58,60" fill="none" stroke="#818CF8" strokeWidth="2.2" className="scene-wave" />
            <path d="M262,108 Q278,84 262,60" fill="none" stroke="#818CF8" strokeWidth="2.2" className="scene-wave" />
            {[16, 28, 20, 36, 24, 32, 18, 28, 22].map((h, i) => {
              const bh = effectiveMood === "speaking" ? Math.round(h * 1.25) : Math.round(h * 0.8);
              return (
                <rect
                  key={i}
                  x={106 + i * 12}
                  y={96 - bh}
                  width="7"
                  height={bh}
                  rx="3.5"
                  fill="#818CF8"
                  className="scene-wave"
                  style={{ animationDelay: `${i * 0.08}s` }}
                />
              );
            })}
          </g>
        )}

        {/* SCENE 5: SPEAKING (Cosmic Stage + Speech Orb + Buddy) */}
        {scene === "speaking" && (
          <g>
            <ellipse cx="160" cy="172" rx="118" ry="12" fill="#34D399" opacity="0.16" />
            <g className="scene-float">
              <rect x="122" y="38" width="76" height="24" rx="12" fill="#1E293B" stroke="#34D399" strokeWidth="1.5" />
              <circle cx="144" cy="50" r="2.8" fill="#F472B6" />
              <circle cx="160" cy="50" r="2.8" fill="#FBBF24" />
              <circle cx="176" cy="50" r="2.8" fill="#38BDF8" />
            </g>
          </g>
        )}

        {/* SCENE 6: READING (Starlit Library + Holographic Lab Book) */}
        {scene === "reading" && (
          <g>
            <rect x="44" y="168" width="232" height="10" rx="4" fill="#1E293B" stroke="#A78BFA" strokeWidth="1.2" />
            <rect x="52" y="46" width="54" height="44" rx="5" fill="#1E1B4B" stroke="#A78BFA" strokeWidth="1.3" />
            <line x1="62" y1="60" x2="96" y2="60" stroke="#DDD6FE" strokeWidth="2" />
            <line x1="62" y1="70" x2="88" y2="70" stroke="#C4B5FD" strokeWidth="1.8" />
            <g className="scene-float">
              <circle cx="250" cy="64" r="18" fill="#34D399" opacity="0.18" stroke="#34D399" strokeWidth="1.4" />
              <path d="M242,68 Q250,50 258,68 Q250,74 242,68 Z" fill="#34D399" />
            </g>
          </g>
        )}

        {/* Mood Overlay behind Kokoro */}
        {renderMoodOverlay(effectiveMood, heroX, heroY, accentColor)}

        {/* Kokoro Stick-Figure Hero (Female Crown + Side-Locks) */}
        {drawHero(
          heroX,
          heroY,
          accentColor,
          scene === "grammar" ? (
            <g>
              <circle cx="15" cy="-4" r="5" fill="none" stroke="#FBBF24" strokeWidth="1.8" />
              <line x1="18" y1="0" x2="22" y2="6" stroke="#FBBF24" strokeWidth="2" strokeLinecap="round" />
            </g>
          ) : scene === "reading" ? (
            <rect x="6" y="0" width="12" height="9" rx="1.5" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="1" />
          ) : scene === "vocab" ? (
            <polygon points="14,-6 19,2 14,10 9,2" fill="#FDE047" />
          ) : null,
          "female",
          "kokoro-hero"
        )}

        {/* Buddy Companion when in Speaking / Dual-Character mode */}
        {(scene === "speaking" || companionActive) &&
          drawHero(216, heroY, "#F472B6", <circle cx="-13" cy="-8" r="3" fill="#38BDF8" />, "male", "buddy-hero")}
      </svg>

      {/* Balanced 2-Line Karaoke Subtitle Bar (Overlay when speaking) */}
      {subState.active && activePage && (
        <div
          onClick={() => {
            stopBalancedSpeech();
            onStopSpeech?.();
          }}
          className="absolute bottom-8 left-2.5 right-2.5 z-20 bg-slate-950/92 backdrop-blur-md border border-amber-400/80 rounded-xl px-3 py-2 flex flex-col items-center gap-1 shadow-2xl cursor-pointer"
          title="Click to stop voice"
        >
          {activePage.map((lineWords, lineIdx) =>
            lineWords.length > 0 ? (
              <div key={lineIdx} className="flex flex-wrap justify-center items-center gap-1.5 leading-tight">
                {lineWords.map((item) => {
                  const isActive = item.globalIdx === subState.activeWordIdx;
                  return (
                    <span
                      key={item.globalIdx}
                      className={`text-xs sm:text-sm font-bold transition-all ${
                        isActive
                          ? "text-amber-400 scale-110 drop-shadow-[0_0_8px_rgba(251,191,36,0.75)]"
                          : "text-slate-200"
                      }`}
                    >
                      {item.text}
                    </span>
                  );
                })}
              </div>
            ) : null
          )}
        </div>
      )}

      {/* Bottom Stage Caption Bar */}
      <div className="px-3 py-1.5 bg-slate-950/90 border-t border-white/10 flex items-center justify-between text-[11px] font-mono text-slate-300">
        <span className="truncate font-semibold">{captionText}</span>
        <span className="text-amber-400 font-bold shrink-0">KOKORO ENGINE</span>
      </div>
    </div>
  );
}
