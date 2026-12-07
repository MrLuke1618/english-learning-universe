import React, { useState, useEffect, useRef, useMemo } from "react";
import {
  Sparkles,
  Zap,
  Search,
  CheckCircle2,
  HelpCircle,
  ChevronLeft,
  ChevronRight,
  Volume2,
  Square,
  Lock,
  Compass,
  Send,
  Sliders,
  Sun,
  Moon,
  Maximize2,
  Minimize2,
  RefreshCw,
  Wrench,
} from "lucide-react";

import { playSynthSound } from "./components/SoundHelper";
import BubblePopGame from "./components/BubblePopGame";
import KokoroStage, {
  KokoroMood,
  KokoroScene,
  speakBalancedText,
  stopBalancedSpeech,
} from "./components/KokoroStage";
import { VOCABULARY_DB, GRAMMAR_QUESTIONS, LAB_EXPERIMENTS } from "./data";
import {
  UserProgress,
  VocabularyWord,
  GrammarErrorQuestion,
  LabExperiment,
  ChatMessage,
} from "./types";

type AppTab =
  | "map"
  | "vocab"
  | "grammar"
  | "lab"
  | "creative"
  | "buddy"
  | "simulation"
  | "shop";

interface ShopItem {
  id: string;
  name: string;
  nameVi: string;
  description: string;
  descriptionVi: string;
  price: number;
  emoji: string;
  category: string;
  perk?: string;
}

const SHOP_ITEMS: ShopItem[] = [
  {
    id: "buddy-skin",
    name: "Astro Buddy Suit",
    nameVi: "Phi Hành Gia Buddy",
    description: "Unlocks astronaut theme and cool cosmic greetings!",
    descriptionVi:
      "Mở khoá áo phi hành gia lấp lánh và các lời học tập vui nhộn từ Buddy!",
    price: 80,
    emoji: "🚀👨‍🚀",
    category: "Avatar",
    perk: "Buddy khoác bộ đồ không gian siêu bảnh khi bé chat!",
  },
  {
    id: "detective-badge",
    name: "Master Detective Medal",
    nameVi: "Huy Chương Thám Tử Trưởng Gia",
    description: "Adds a special sparkling badge next to Khang's rank symbol.",
    descriptionVi:
      "Huy chương lấp lánh quyền lực đặc sắc hiển thị ngay cạnh tên của Khang!",
    price: 45,
    emoji: "🏆🕵️‍♂️",
    category: "Badge",
    perk: "Đính huy hiệu Detective vàng rực rỡ tại thanh tiêu đề!",
  },
  {
    id: "science-lens",
    name: "Quantum Microscope",
    nameVi: "Kính Lượng Tử Hoá Học",
    description:
      "Unlocks full interactive insights on plants leaf molecular screens.",
    descriptionVi:
      "Trang bị cho Khang chiếc kính phóng cực đại để soi kĩ lá cây tại Khang's Lab!",
    price: 100,
    emoji: "🔬🔮",
    category: "Lab",
    perk: "Đại thám tử được nhận kính lúp lượng tử để mở rộng tri thức!",
  },
  {
    id: "double-energy-elixir",
    name: "Super Cosmic Lemonade",
    nameVi: "Nước Chanh Vũ Trụ Hồi Năng Lượng",
    description: "Drinks to instantly replenish 100% of study energy!",
    descriptionVi:
      "Uống vào giúp Khang hồi phục ngay lập tức 100% Năng Lượng để tiếp tục!",
    price: 30,
    emoji: "🍹⚡",
    category: "Energy",
    perk: "Hồi ngay 100% Khí thế & Năng lượng học tập!",
  },
  {
    id: "bubble-sound-pack",
    name: "Super Pop Bubble Sound Pack",
    nameVi: "Gói Phím Bong Bóng Âm Thanh Vui Tai",
    description:
      "Enables multi-chord pop notes for maximum sensory satisfaction.",
    descriptionVi:
      "Mở khoá âm hưởng bóp bong bóng xả stress đa âm giai đa tầng cực vui nhộn!",
    price: 40,
    emoji: "🫧🎵",
    category: "Audio",
    perk: "Bóp bong bóng phát âm thanh piano vui tai bập bùng!",
  },
  {
    id: "degree-certificate",
    name: "Oxford Level 1 Graduation Certificate",
    nameVi: "Bằng Thủ Khoa Chuyên Education",
    description:
      "Printable high-resolution certificate custom signed for Khang's Wall!",
    descriptionVi:
      "Bằng vinh danh sắc nét, đề tên Khang có chữ ký đặc biệt của Chuyên Education!",
    price: 150,
    emoji: "📜🎖️",
    category: "Certificate",
    perk: "Ba mẹ có thể tải ảnh chụp sắc nét về in ra treo góc học tập!",
  },
];

interface TestQuestion {
  id: string;
  type: "grammar" | "math" | "science" | "vocab";
  question: string;
  questionVi: string;
  options: string[];
  answerIndex: number;
  explanation: string;
  emoji: string;
}

const TEST_QUESTIONS: TestQuestion[] = [
  {
    id: "t1",
    type: "grammar",
    question: "Khang and Buddy _____ flying a kite now.",
    questionVi:
      "Khang và Buddy _____ đang thả diều với nhau trên thung lũng lộng gió.",
    options: ["am", "is", "are"],
    answerIndex: 2,
    explanation:
      "Vì hai người trở lên 'Khang and Buddy' (Số nhiều) nên ta dùng động từ to-be là 'are'!",
    emoji: "🪁",
  },
  {
    id: "t2",
    type: "science",
    question:
      "Which green tool (kitchen part) in a tree leaf cooks plant food?",
    questionVi:
      "Thành phần sắc tố diệp lục xanh mướt nào của lá cây giúp hấp thu nắng để tự nấu tinh bột?",
    options: [
      "Chlorophyll (Chất diệp lục)",
      "Sticky Roots (Rễ cây hút nước)",
      "Stems (Thân cây nâng đỡ)",
    ],
    answerIndex: 0,
    explanation:
      "Chính là diệp lục (Chlorophyll) giúp lá đóng vai trò như chiếc nhà bếp nấu ăn tuyệt vời!",
    emoji: "🍃",
  },
  {
    id: "t3",
    type: "math",
    question: "How many straight sides does a PENTAGON has?",
    questionVi:
      "Bé hãy đếm xem hình ngũ giác PENTAGON dùng làm cửa phi hành vũ trụ có bao nhiêu cạnh?",
    options: [
      "4 sides (Bốn cạnh)",
      "5 sides (Năm cạnh)",
      "6 sides (Sáu cạnh)",
    ],
    answerIndex: 1,
    explanation:
      "Ngũ giác có tên gọi là PENTAGON nghĩa là có đúng 5 cạnh bằng nhau liên tiếp ráp thành!",
    emoji: "📐",
  },
  {
    id: "t4",
    type: "science",
    question: "Unlike poles of two magnets (North + South) will:",
    questionVi:
      "Khi đưa hai CỰC KHÁC nhau của nam châm (như Nam và Bắc) lại gần thì:",
    options: [
      "Repel each other (Đẩy nhau ra xa)",
      "Attract each other (Hút chặt lấy nhau)",
      "Explode directly (Nam châm phát nổ)",
    ],
    answerIndex: 1,
    explanation:
      "Quy luật nam châm là: Khác cực thì hút (opposite poles attract), cùng cực thì đẩy (like poles repel)!",
    emoji: "🧲",
  },
  {
    id: "t5",
    type: "vocab",
    question:
      "What is the slow-moving pet with a hard shell from Oxford Discover 1?",
    questionVi:
      "Con vật bò trên cạn thong thả đội chiếc mai cứng cực kỳ quen thuộc trong sách là gì?",
    options: [
      "Opossum (Thú túi)",
      "Tortoise (Rùa cạn)",
      "Sneakers (Giày thể thao)",
    ],
    answerIndex: 1,
    explanation: "Chính là bạn rùa cạn thân yêu Tortoise ngủ đông siêu kỹ!",
    emoji: "🐢",
  },
];

const PLANET_BASE = [
  {
    id: "node-1",
    unit: "Unit 1-2",
    name: "Family & Animals",
    emoji: "👪🐢",
    description: "Cousins and slow moving Tortoises.",
    reqQuest: "g1",
    targetTab: "grammar" as AppTab,
    targetIndex: 0,
  },
  {
    id: "node-2",
    unit: "Unit 3-4",
    name: "Colors & Daily Items",
    emoji: "👥👟",
    description: "Sneakers under the shadow.",
    reqQuest: "g2",
    targetTab: "grammar" as AppTab,
    targetIndex: 1,
  },
  {
    id: "node-3",
    unit: "Unit 5-6",
    name: "Nature & Rainforest",
    emoji: "🦡🌳",
    description: "Opossum in the rainforest canopy.",
    reqQuest: "g3",
    targetTab: "grammar" as AppTab,
    targetIndex: 2,
  },
  {
    id: "node-4",
    unit: "Unit 7-8",
    name: "Weather & Hobbies",
    emoji: "☁️🪁",
    description: "Flying kites on cloudy days.",
    reqQuest: "g4",
    targetTab: "grammar" as AppTab,
    targetIndex: 3,
  },
  {
    id: "node-5",
    unit: "Unit 9-10",
    name: "School Multipliers",
    emoji: "➕🥑",
    description: "Addition with tasty avocados.",
    reqQuest: "g5",
    targetTab: "grammar" as AppTab,
    targetIndex: 4,
  },
  {
    id: "node-6",
    unit: "Unit 11-12",
    name: "Community & Work",
    emoji: "🍎🥪",
    description: "Sandwiches at the fresh market.",
    reqQuest: "lab1",
    targetTab: "lab" as AppTab,
    targetIndex: 0,
  },
  {
    id: "node-7",
    unit: "Unit 13-14",
    name: "Grand Museum Tour",
    emoji: "🏢🏛️",
    description: "Apartment next to the museum.",
    reqQuest: "lab2",
    targetTab: "lab" as AppTab,
    targetIndex: 1,
  },
  {
    id: "node-8",
    unit: "Unit 15-16",
    name: "Concert on Stage",
    emoji: "🎵🎸",
    description: "Loud xylophone on active concert.",
    reqQuest: "lab3",
    targetTab: "lab" as AppTab,
    targetIndex: 2,
  },
  {
    id: "node-9",
    unit: "Unit 17",
    name: "Plants Secret Kitchen",
    emoji: "🍃🌬️",
    description: "Leaves breathing and cooking starch.",
    reqQuest: "lab4",
    targetTab: "lab" as AppTab,
    targetIndex: 3,
  },
  {
    id: "node-10",
    unit: "Unit 18",
    name: "Healthy Movements",
    emoji: "🐕🍎",
    description: "Chasing after high energy goals.",
    reqQuest: "test-pass",
    targetTab: "simulation" as AppTab,
    targetIndex: 0,
  },
];

export default function App() {
  // Global Progress State
  const [progress, setProgress] = useState<UserProgress>(() => {
    const saved = localStorage.getItem("khang_universe_progress");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed.coins === 1250) {
          return {
            energy: 100,
            coins: 0,
            completedQuests: [],
            focusScore: 100,
            status: "Active",
          };
        }
        return { ...parsed, energy: 100 };
      } catch {
        // ignore
      }
    }
    return {
      energy: 100,
      coins: 0,
      completedQuests: [],
      focusScore: 100,
      status: "Active",
    };
  });

  // 2027 HUD Controls
  const [currentTab, setCurrentTab] = useState<AppTab>("map");
  const [lang, setLang] = useState<"en" | "vi">(() =>
    localStorage.getItem("khang_universe_lang") === "vi" ? "vi" : "en"
  );
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    const saved = localStorage.getItem("khang_universe_darkmode");
    return saved !== "false";
  });
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [kokoroMood, setKokoroMood] = useState<KokoroMood>("idle");
  const [hoverGuide, setHoverGuide] = useState<string>(
    "Hover or focus any planet tab, card, or button to preview what it does before clicking."
  );

  // Carousel Indices
  const [mapIndex, setMapIndex] = useState(0);
  const [vocabIndex, setVocabIndex] = useState(0);
  const [creativeWordIdx, setCreativeWordIdx] = useState(1);

  // Vocab State
  const [wordSearch, setWordSearch] = useState("");
  const [selectedUnitGroup, setSelectedUnitGroup] = useState<string>("all");
  const [extraVocabList, setExtraVocabList] = useState<VocabularyWord[]>(() => {
    try {
      const saved = localStorage.getItem("khang_universe_extra_vocab");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [isExpandingVocab, setIsExpandingVocab] = useState(false);
  const [expandedVocabAlert, setExpandedVocabAlert] = useState<string | null>(null);

  // Creative Sentence Craft State
  const [creativeSentence, setCreativeSentence] = useState("");
  const [isCreativeChecking, setIsCreativeChecking] = useState(false);
  const [creativeResult, setCreativeResult] = useState<{
    processed: boolean;
    isCorrect: boolean;
    feedbackEn: string;
    feedbackVi: string;
    suggestedCorrection: string;
    celebrationEmoji: string;
    coinsEarned: number;
  } | null>(null);
  const [creativeStreak, setCreativeStreak] = useState(0);

  // Shop & Simulation States
  const [shopIndex, setShopIndex] = useState(0);
  const [purchasedItems, setPurchasedItems] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem("khang_universe_purchased");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [shopToast, setShopToast] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const [isAdvancedTestMode, setIsAdvancedTestMode] = useState(
    () => localStorage.getItem("khang_universe_adv_mode") === "true"
  );
  const [isTestActive, setIsTestActive] = useState(false);
  const [testCurrentIndex, setTestCurrentIndex] = useState(0);
  const [testSelectedOption, setTestSelectedOption] = useState<number | null>(null);
  const [testScore, setTestScore] = useState(0);
  const [testCompleted, setTestCompleted] = useState(false);
  const [bestTestScore, setBestTestScore] = useState<number>(() => {
    const saved = localStorage.getItem("khang_universe_best_score");
    return saved ? parseInt(saved, 10) : 0;
  });

  // Grammar Detective State
  const [grammarIndex, setGrammarIndex] = useState(0);
  const [selectedGrammarOption, setSelectedGrammarOption] = useState<string | null>(null);
  const [answeredGrammar, setAnsweredGrammar] = useState(false);
  const [isGrammarCorrect, setIsGrammarCorrect] = useState(false);

  // Lab Experiment State
  const [currentLabIndex, setCurrentLabIndex] = useState(0);
  const [selectedLabOption, setSelectedLabOption] = useState<number | null>(null);
  const [answeredLab, setAnsweredLab] = useState(false);
  const [isLabCorrect, setIsLabCorrect] = useState(false);
  const [solvedLabs, setSolvedLabs] = useState<string[]>([]);
  const [labWordHovered, setLabWordHovered] = useState<VocabularyWord | null>(null);

  // Chat Buddy State
  const [messages, setMessages] = useState<ChatMessage[]>(() => [
    {
      id: "msg-init",
      role: "model",
      text: "Hello Khang! I am Buddy, your learning adventure companion! 🌟 Are you ready to explore science, math, and win tons of K-Coins today?",
      timestamp: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    },
  ]);
  const [chatInput, setChatInput] = useState("");
  const [isChatLoading, setIsChatLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  // Modals & Dev Sandbox
  const [isParentUnlocked, setIsParentUnlocked] = useState(false);
  const [showParentModal, setShowParentModal] = useState(false);
  const [showGameModal, setShowGameModal] = useState(false);
  const [showHelpModal, setShowHelpModal] = useState(false);
  const [showDevSandbox, setShowDevSandbox] = useState(false);
  const [parentAnswer, setParentAnswer] = useState("");
  const [parentError, setParentError] = useState("");
  const [parentReport, setParentReport] = useState("");
  const [generatingReport, setGeneratingReport] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const [parentMathQuiz, setParentMathQuiz] = useState({
    question: "7 nhân 8",
    expression: "7 x 8",
    answer: "56",
  });

  const [historyLogs, setHistoryLogs] = useState<
    {
      type: string;
      question: string;
      userAnswer: string;
      correctAnswer: string;
      isCorrect: boolean;
      timestamp: string;
    }[]
  >(() => {
    try {
      const saved = localStorage.getItem("khang_universe_history_logs");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Persistence Effects
  useEffect(() => {
    localStorage.setItem("khang_universe_progress", JSON.stringify(progress));
  }, [progress]);
  useEffect(() => {
    localStorage.setItem("khang_universe_extra_vocab", JSON.stringify(extraVocabList));
  }, [extraVocabList]);
  useEffect(() => {
    localStorage.setItem("khang_universe_adv_mode", String(isAdvancedTestMode));
  }, [isAdvancedTestMode]);
  useEffect(() => {
    localStorage.setItem("khang_universe_purchased", JSON.stringify(purchasedItems));
  }, [purchasedItems]);
  useEffect(() => {
    localStorage.setItem("khang_universe_darkmode", String(isDarkMode));
  }, [isDarkMode]);
  useEffect(() => {
    localStorage.setItem("khang_universe_lang", lang);
  }, [lang]);
  useEffect(() => {
    localStorage.setItem("khang_universe_history_logs", JSON.stringify(historyLogs));
  }, [historyLogs]);

  // Auto-scroll live chat message log
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Portfolio [F10] Exit Listener + [P] Dev Sandbox Listener + Fullscreen Sync
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isTyping =
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable);

      if (e.key === "F10") {
        e.preventDefault();
        stopBalancedSpeech();
        window.parent?.postMessage({ type: "PORTFOLIO_EXIT_GAME" }, "*");
      } else if (!isTyping && (e.key === "p" || e.key === "P")) {
        e.preventDefault();
        setShowDevSandbox((prev) => !prev);
      }
    };
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("fullscreenchange", onFsChange);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("fullscreenchange", onFsChange);
    };
  }, []);

  // Periodic energy drain
  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        let nextEnergy = prev.energy - 1;
        let nextStatus = prev.status;
        if (nextEnergy <= 25) {
          nextEnergy = 25;
          nextStatus = "Distracted";
        }
        return { ...prev, energy: nextEnergy, status: nextStatus };
      });
    }, 60000);
    return () => clearInterval(timer);
  }, []);

  // Unified Vocabulary List
  const combinedVocab = useMemo(() => {
    const seen = new Set<string>();
    const merged: VocabularyWord[] = [];
    extraVocabList.forEach((item) => {
      seen.add(item.word.toLowerCase());
      merged.push(item);
    });
    VOCABULARY_DB.forEach((item) => {
      if (!seen.has(item.word.toLowerCase())) {
        seen.add(item.word.toLowerCase());
        merged.push(item);
      }
    });
    return merged;
  }, [extraVocabList]);

  const filteredVocab = useMemo(() => {
    return combinedVocab.filter((item) => {
      const matchesSearch =
        item.word.toLowerCase().includes(wordSearch.toLowerCase()) ||
        item.meaning.toLowerCase().includes(wordSearch.toLowerCase()) ||
        item.topic.toLowerCase().includes(wordSearch.toLowerCase());
      if (selectedUnitGroup === "all") return matchesSearch;
      const match = item.topic.match(/Unit\s+(\d+)/i);
      if (!match) return matchesSearch;
      const unitNum = parseInt(match[1], 10);
      if (selectedUnitGroup === "1-6") return matchesSearch && unitNum >= 1 && unitNum <= 6;
      if (selectedUnitGroup === "7-12") return matchesSearch && unitNum >= 7 && unitNum <= 12;
      if (selectedUnitGroup === "13-18") return matchesSearch && unitNum >= 13 && unitNum <= 18;
      return matchesSearch;
    });
  }, [combinedVocab, wordSearch, selectedUnitGroup]);

  useEffect(() => {
    if (vocabIndex >= filteredVocab.length) {
      setVocabIndex(0);
    }
  }, [filteredVocab.length, vocabIndex]);

  const currentVocab: VocabularyWord | null =
    filteredVocab[vocabIndex] || filteredVocab[0] || null;
  const creativeTargetWord =
    VOCABULARY_DB[creativeWordIdx % VOCABULARY_DB.length]?.word || "Tortoise";

  // Map Nodes with Status
  const mapNodes = useMemo(() => {
    return PLANET_BASE.map((node, index, arr) => {
      const isCompleted = progress.completedQuests.includes(node.reqQuest);
      const isFirstNode = index === 0;
      const prevNodeCompleted =
        !isFirstNode && progress.completedQuests.includes(arr[index - 1].reqQuest);
      const isActive = !isCompleted && (isFirstNode || prevNodeCompleted);
      const status: "completed" | "active" | "locked" = isCompleted
        ? "completed"
        : isActive
        ? "active"
        : "locked";
      return { ...node, status };
    });
  }, [progress.completedQuests]);

  const currentPlanet = mapNodes[mapIndex % mapNodes.length];

  // Dynamic Test Questions
  const dynamicTestQuestions = useMemo(() => {
    if (!isAdvancedTestMode) return TEST_QUESTIONS;
    const advancedPool: TestQuestion[] = [
      {
        id: "adv1",
        type: "grammar",
        question: "By the time Khang finishes, the plants _____ absorbed nutrition.",
        questionVi: "Các chùm rễ cây _____ hấp thu xong dưỡng chất khi ngày mới bắt đầu?",
        options: ["has", "have", "is"],
        answerIndex: 1,
        explanation: "Chủ từ số nhiều 'The plants' đi kèm với 'have' cho thì hoàn thành!",
        emoji: "🌱",
      },
      {
        id: "adv2",
        type: "science",
        question: "What is the science process 'Photosynthesis' in green leaves?",
        questionVi: "Hiện tượng khoa học 'Photosynthesis' của lá cây là gì?",
        options: [
          "Making food from sunlight (Quang hợp)",
          "Drinking soil water only",
          "Shedding leaves in winter",
        ],
        answerIndex: 0,
        explanation: "Photosynthesis là quá trình quang hợp tạo tinh bột từ ánh sáng!",
        emoji: "🍃",
      },
      {
        id: "adv3",
        type: "math",
        question: "Solve: 12 multiplied by 5 is equal to:",
        questionVi: "Bài toán mật mã: 12 nhân với 5 bằng bao nhiêu?",
        options: ["50", "60", "70"],
        answerIndex: 1,
        explanation: "Phép nhân 12 x 5 bằng 60!",
        emoji: "🔢",
      },
      {
        id: "adv4",
        type: "science",
        question: "What protective envelope surrounding Earth blocks cosmic rays?",
        questionVi: "Bầu khí quyển bảo vệ Trái Đất của chúng ta được gọi là gì?",
        options: ["Atmosphere (Khí quyển)", "Biosphere", "Hydrosphere"],
        answerIndex: 0,
        explanation: "Atmosphere là bầu khí quyển bao quanh Trái Đất!",
        emoji: "☁️",
      },
      {
        id: "adv5",
        type: "vocab",
        question: "Which term describes 'active at night' like owls or opossums?",
        questionVi: "Thuật ngữ sinh học chỉ động vật hoạt động về đêm?",
        options: ["Diurnal", "Nocturnal (Hoạt động đêm)", "Herbivore"],
        answerIndex: 1,
        explanation: "Nocturnal là động vật hoạt động chuyên biệt về ban đêm!",
        emoji: "🦉",
      },
    ];
    return advancedPool;
  }, [isAdvancedTestMode]);

  // Mood Helper with automatic reset
  const triggerMood = (nextMood: KokoroMood, durationMs = 2200) => {
    setKokoroMood(nextMood);
    if (nextMood === "correct" || nextMood === "wrong") {
      setTimeout(() => setKokoroMood("idle"), durationMs);
    }
  };

  // Context-Aware Kokoro Stage Props
  const stageConfig = useMemo((): {
    scene: KokoroScene;
    badge: string;
    caption: string;
    accent: string;
    companion: boolean;
  } => {
    switch (currentTab) {
      case "map":
        return {
          scene: "orbit",
          badge: `${currentPlanet.unit} · ${currentPlanet.emoji}`,
          caption: `${currentPlanet.name} (${currentPlanet.status.toUpperCase()})`,
          accent: "#38BDF8",
          companion: false,
        };
      case "vocab":
        return {
          scene: "vocab",
          badge: currentVocab ? `${currentVocab.topic}` : "CRYSTAL NEBULA",
          caption: currentVocab
            ? `${currentVocab.word} ${currentVocab.pronunciation}`
            : "Vocabulary Nebula",
          accent: "#FBBF24",
          companion: false,
        };
      case "grammar":
        return {
          scene: "grammar",
          badge: `GRAMMAR #${grammarIndex + 1}`,
          caption: "Star Bridge Syntax Repair",
          accent: "#FB923C",
          companion: false,
        };
      case "lab":
        return {
          scene: "reading",
          badge: `${LAB_EXPERIMENTS[currentLabIndex].category.toUpperCase()} LAB`,
          caption: LAB_EXPERIMENTS[currentLabIndex].title,
          accent: "#A78BFA",
          companion: false,
        };
      case "creative":
        return {
          scene: "speaking",
          badge: `CRAFT: ${creativeTargetWord.toUpperCase()}`,
          caption: "Cosmic Sentence Stage",
          accent: "#34D399",
          companion: true,
        };
      case "buddy":
        return {
          scene: "speaking",
          badge: "BUDDY AI · LIVE",
          caption: "Cosmic Conversation Orbit",
          accent: "#34D399",
          companion: true,
        };
      case "simulation":
        return {
          scene: "listening",
          badge: isTestActive ? `TEST Q${testCurrentIndex + 1}/5` : "RADIO ARRAY",
          caption: isAdvancedTestMode ? "Advanced Explorer Exam" : "Standard Explorer Exam",
          accent: "#818CF8",
          companion: false,
        };
      case "shop":
        return {
          scene: "vocab",
          badge: "STAR SHOP",
          caption: SHOP_ITEMS[shopIndex].name,
          accent: "#F472B6",
          companion: false,
        };
    }
  }, [
    currentTab,
    currentPlanet,
    currentVocab,
    grammarIndex,
    currentLabIndex,
    creativeTargetWord,
    isTestActive,
    testCurrentIndex,
    isAdvancedTestMode,
    shopIndex,
  ]);

  // Listen to current focused item
  const handleStageListen = () => {
    playSynthSound("attention");
    const targetLang = lang === "vi" ? "vi-VN" : "en-US";
    if (currentTab === "map") {
      speakBalancedText(`${currentPlanet.name}. ${currentPlanet.description}`, "en-US");
    } else if (currentTab === "vocab" && currentVocab) {
      if (lang === "vi") {
        speakBalancedText(`${currentVocab.word}. ${currentVocab.meaning}`, "vi-VN");
      } else {
        speakBalancedText(
          `${currentVocab.word}. ${getEnglishDefinitionForWord(currentVocab)}`,
          "en-US"
        );
      }
    } else if (currentTab === "grammar") {
      const q = GRAMMAR_QUESTIONS[grammarIndex];
      speakBalancedText(
        answeredGrammar && isGrammarCorrect ? q.correctSentence : q.wrongSentence,
        "en-US"
      );
    } else if (currentTab === "lab") {
      const lab = LAB_EXPERIMENTS[currentLabIndex];
      speakBalancedText(
        lang === "vi" ? lab.content.questionVi : lab.content.question,
        targetLang
      );
    } else if (currentTab === "creative") {
      speakBalancedText(
        creativeSentence.trim()
          ? creativeSentence
          : `Write a creative sentence using the word ${creativeTargetWord}.`,
        "en-US"
      );
    } else if (currentTab === "buddy") {
      const latestModel = [...messages].reverse().find((m) => m.role === "model");
      if (latestModel) speakBalancedText(latestModel.text, "en-US");
    } else if (currentTab === "simulation") {
      const q = dynamicTestQuestions[testCurrentIndex];
      speakBalancedText(
        isTestActive
          ? lang === "vi"
            ? q.questionVi
            : q.question
          : "Welcome to the Simulation Test. Press Start Mission to begin.",
        isTestActive ? targetLang : "en-US"
      );
    } else if (currentTab === "shop") {
      const item = SHOP_ITEMS[shopIndex];
      speakBalancedText(
        lang === "vi" ? `${item.nameVi}. ${item.descriptionVi}` : `${item.name}. ${item.description}`,
        targetLang
      );
    }
  };

  // Helper: Parse Association
  const parseAssociation = (association: string) => {
    if (!association) return { english: "", vietnamese: "" };
    const vietnameseOrEmojiRegex =
      /[\u{1F300}-\u{1F9FF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]|[áàảãạăắằẳẵặâấầẩẫậéèẻẽẹêếềểễệíìỉĩịóòỏõọôốồổỗộơớờởỡợúùủũụưứừửữựýỳỷỹỵđ]/iu;
    const match = association.match(vietnameseOrEmojiRegex);
    if (match && match.index !== undefined && match.index > 3) {
      return {
        english: association.substring(0, match.index).trim(),
        vietnamese: association.substring(match.index).trim(),
      };
    }
    return { english: "", vietnamese: association };
  };

  const getEnglishDefinitionForWord = (wordItem: VocabularyWord) => {
    const parsed = parseAssociation(wordItem.association);
    if (parsed.english && parsed.english.length > 5) return parsed.english;
    return `Vocabulary term meaning ${wordItem.meaning}.`;
  };

  // Expand Vocab AI
  const expandVocabularyAI = async (topic: string) => {
    if (isExpandingVocab) return;
    setIsExpandingVocab(true);
    setKokoroMood("loading");
    setExpandedVocabAlert(null);
    playSynthSound("click");
    try {
      const resp = await fetch("/api/vocabulary/expand", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topic }),
      });
      const data = await resp.json();
      if (resp.ok && Array.isArray(data.words) && data.words.length > 0) {
        const isDuplicate = (w: string) =>
          extraVocabList.some((item) => item.word.toLowerCase() === w.toLowerCase()) ||
          VOCABULARY_DB.some((item) => item.word.toLowerCase() === w.toLowerCase());
        const newUnique = data.words.filter((w: VocabularyWord) => !isDuplicate(w.word));
        if (newUnique.length > 0) {
          setExtraVocabList((prev) => [...newUnique, ...prev]);
          setVocabIndex(0);
          playSynthSound("levelUp");
          triggerMood("correct");
          setExpandedVocabAlert(
            `Unlocked +${newUnique.length} AI words: ${newUnique
              .map((w: VocabularyWord) => w.word)
              .join(", ")}`
          );
        } else {
          playSynthSound("success");
          setKokoroMood("idle");
          setExpandedVocabAlert("This topic already has all bonus AI words!");
        }
      } else {
        throw new Error(data.error || "Expansion failed");
      }
    } catch {
      playSynthSound("error");
      triggerMood("wrong");
      setExpandedVocabAlert("AI expansion offline. Explore the built-in 18-Unit deck!");
    } finally {
      setIsExpandingVocab(false);
      setTimeout(() => setExpandedVocabAlert(null), 6000);
    }
  };

  // Grammar Detective Handlers
  const currentGrammar: GrammarErrorQuestion = GRAMMAR_QUESTIONS[grammarIndex];
  const handleGrammarSubmit = (option: string) => {
    if (answeredGrammar) return;
    setSelectedGrammarOption(option);
    const correct = option.toLowerCase() === currentGrammar.missingWord.toLowerCase();
    setIsGrammarCorrect(correct);
    setAnsweredGrammar(true);

    setHistoryLogs((prev) => [
      ...prev,
      {
        type: "Grammar Detective",
        question: currentGrammar.wrongSentence,
        userAnswer: option,
        correctAnswer: currentGrammar.missingWord,
        isCorrect: correct,
        timestamp: new Date().toLocaleTimeString("vi-VN"),
      },
    ]);

    if (correct) {
      playSynthSound("success");
      triggerMood("correct");
      speakBalancedText(currentGrammar.correctSentence, "en-US");
      setProgress((prev) => {
        const hasDouble = purchasedItems.includes("double-energy-elixir");
        const maxLimit = hasDouble ? 200 : 100;
        return {
          ...prev,
          coins: prev.coins + 50,
          energy: Math.min(maxLimit, prev.energy + (hasDouble ? 20 : 10)),
          completedQuests: prev.completedQuests.includes(currentGrammar.id)
            ? prev.completedQuests
            : [...prev.completedQuests, currentGrammar.id],
        };
      });
    } else {
      playSynthSound("error");
      triggerMood("wrong");
    }
  };

  const goGrammar = (delta: number) => {
    playSynthSound("click");
    setSelectedGrammarOption(null);
    setAnsweredGrammar(false);
    setIsGrammarCorrect(false);
    setGrammarIndex(
      (prev) => (prev + delta + GRAMMAR_QUESTIONS.length) % GRAMMAR_QUESTIONS.length
    );
  };

  // Lab Handlers
  const currentLab: LabExperiment = LAB_EXPERIMENTS[currentLabIndex];
  const handleLabSubmit = (optionIdx: number) => {
    if (answeredLab) return;
    setSelectedLabOption(optionIdx);
    const correct = optionIdx === currentLab.content.answerIndex;
    setIsLabCorrect(correct);
    setAnsweredLab(true);

    setHistoryLogs((prev) => [
      ...prev,
      {
        type: `Lab (${currentLab.title})`,
        question: currentLab.content.question,
        userAnswer: currentLab.content.options[optionIdx],
        correctAnswer: currentLab.content.options[currentLab.content.answerIndex],
        isCorrect: correct,
        timestamp: new Date().toLocaleTimeString("vi-VN"),
      },
    ]);

    if (correct) {
      playSynthSound("levelUp");
      triggerMood("correct");
      setSolvedLabs((prev) =>
        prev.includes(currentLab.id) ? prev : [...prev, currentLab.id]
      );
      setProgress((prev) => {
        const hasDouble = purchasedItems.includes("double-energy-elixir");
        const maxLimit = hasDouble ? 200 : 150;
        return {
          ...prev,
          coins: prev.coins + 100,
          energy: Math.min(maxLimit, prev.energy + (hasDouble ? 30 : 15)),
          focusScore: Math.min(150, prev.focusScore + 3),
          completedQuests: prev.completedQuests.includes(currentLab.id)
            ? prev.completedQuests
            : [...prev.completedQuests, currentLab.id],
        };
      });
    } else {
      playSynthSound("error");
      triggerMood("wrong");
    }
  };

  const goLab = (delta: number) => {
    playSynthSound("click");
    setSelectedLabOption(null);
    setAnsweredLab(false);
    setIsLabCorrect(false);
    setCurrentLabIndex(
      (prev) => (prev + delta + LAB_EXPERIMENTS.length) % LAB_EXPERIMENTS.length
    );
  };

  // Creative Sentence Craft Handler
  const handleCheckCreativeSentence = async () => {
    if (!creativeSentence.trim() || isCreativeChecking) return;
    if (progress.energy < 5) {
      playSynthSound("attention");
      triggerMood("wrong");
      setCreativeResult({
        processed: true,
        isCorrect: false,
        feedbackEn: "Energy is too low! Use Bubble Break or Star Shop to recharge.",
        feedbackVi: "Năng lượng dưới 5⚡ rồi! Hãy chơi Lắp Chữ để hồi năng lượng nhé.",
        suggestedCorrection: "",
        celebrationEmoji: "⚡",
        coinsEarned: 0,
      });
      return;
    }
    setIsCreativeChecking(true);
    setKokoroMood("loading");
    setCreativeResult(null);
    try {
      const response = await fetch("/api/creative/check", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          phrase: creativeSentence,
          targetWord: creativeTargetWord,
        }),
      });
      if (!response.ok) throw new Error("Checker offline");
      const result = await response.json();
      setCreativeResult({
        processed: true,
        isCorrect: result.isCorrect,
        feedbackEn: result.feedbackEn,
        feedbackVi: result.feedbackVi,
        suggestedCorrection: result.suggestedCorrection,
        celebrationEmoji: result.celebrationEmoji || "🚀",
        coinsEarned: result.coinsEarned || 0,
      });
      if (result.isCorrect) {
        playSynthSound("success");
        triggerMood("correct");
        setCreativeStreak((prev) => prev + 1);
        setProgress((prev) => ({
          ...prev,
          coins: prev.coins + (result.coinsEarned || 20),
          energy: Math.max(0, prev.energy - 5),
        }));
      } else {
        playSynthSound("error");
        triggerMood("wrong");
        setCreativeStreak(0);
        setProgress((prev) => ({
          ...prev,
          energy: Math.max(0, prev.energy - 2),
        }));
      }
    } catch {
      const simulatedCorrect =
        creativeSentence.trim().length > 5 &&
        creativeSentence.toLowerCase().includes(creativeTargetWord.toLowerCase());
      const earnings = simulatedCorrect ? 15 : 0;
      setCreativeResult({
        processed: true,
        isCorrect: simulatedCorrect,
        feedbackEn: simulatedCorrect
          ? `Great sentence using "${creativeTargetWord}"!`
          : `Include "${creativeTargetWord}" in a complete sentence (>5 chars).`,
        feedbackVi: simulatedCorrect
          ? `Tuyệt vời! Con đã đặt câu đúng với từ "${creativeTargetWord}"!`
          : `Hãy viết câu dài hơn 5 chữ và có chứa từ "${creativeTargetWord}" nhé!`,
        suggestedCorrection: simulatedCorrect
          ? creativeSentence
          : `I like the ${creativeTargetWord.toLowerCase()} in our class.`,
        celebrationEmoji: simulatedCorrect ? "✨" : "💡",
        coinsEarned: earnings,
      });
      if (simulatedCorrect) {
        playSynthSound("success");
        triggerMood("correct");
        setCreativeStreak((prev) => prev + 1);
        setProgress((prev) => ({
          ...prev,
          coins: prev.coins + earnings,
          energy: Math.max(0, prev.energy - 5),
        }));
      } else {
        playSynthSound("error");
        triggerMood("wrong");
      }
    } finally {
      setIsCreativeChecking(false);
    }
  };

  // Buddy AI Chat Handler
  const handleSendMessage = async () => {
    if (!chatInput.trim() || isChatLoading) return;
    const userMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      role: "user",
      text: chatInput,
      timestamp: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };
    setMessages((prev) => [...prev, userMsg]);
    setChatInput("");
    setIsChatLoading(true);
    setKokoroMood("loading");
    playSynthSound("click");
    try {
      const res = await fetch("/api/buddy/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: userMsg.text,
          history: messages.map((m) => ({ role: m.role, text: m.text })),
          buddySkinActive: purchasedItems.includes("buddy-skin"),
        }),
      });
      const data = await res.json();
      if (data.text) {
        playSynthSound("success");
        setKokoroMood("idle");
        setMessages((prev) => [
          ...prev,
          {
            id: `msg-${Date.now()}-reply`,
            role: "model",
            text: data.text,
            timestamp: new Date().toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit",
            }),
          },
        ]);
      } else {
        throw new Error("No reply");
      }
    } catch {
      setKokoroMood("idle");
      setMessages((prev) => [
        ...prev,
        {
          id: `msg-${Date.now()}-err`,
          role: "model",
          text: "Buddy satellite is reconnecting! Try asking: Why do plant leaves need sunlight?",
          timestamp: new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          }),
        },
      ]);
    } finally {
      setIsChatLoading(false);
    }
  };

  // Simulation Test Handlers
  const handleStartTest = () => {
    playSynthSound("click");
    setIsTestActive(true);
    setTestCurrentIndex(0);
    setTestSelectedOption(null);
    setTestScore(0);
    setTestCompleted(false);
    setKokoroMood("idle");
  };

  const handleTestAnswerSelect = (optionIdx: number) => {
    if (testSelectedOption !== null) return;
    setTestSelectedOption(optionIdx);
    const q = dynamicTestQuestions[testCurrentIndex];
    const isCorrect = optionIdx === q.answerIndex;
    setHistoryLogs((prev) => [
      ...prev,
      {
        type: "Simulation Test",
        question: q.question,
        userAnswer: q.options[optionIdx],
        correctAnswer: q.options[q.answerIndex],
        isCorrect,
        timestamp: new Date().toLocaleTimeString("vi-VN"),
      },
    ]);
    if (isCorrect) {
      playSynthSound("success");
      triggerMood("correct");
      setTestScore((prev) => prev + 1);
    } else {
      playSynthSound("error");
      triggerMood("wrong");
    }
  };

  const handleNextTestQuestion = () => {
    playSynthSound("click");
    setTestSelectedOption(null);
    if (testCurrentIndex < dynamicTestQuestions.length - 1) {
      setTestCurrentIndex((prev) => prev + 1);
    } else {
      setTestCompleted(true);
      setIsTestActive(false);
      const reward = testScore >= 5 ? 150 : testScore >= 3 ? 80 : 30;
      if (testScore > bestTestScore) {
        setBestTestScore(testScore);
        localStorage.setItem("khang_universe_best_score", String(testScore));
      }
      setProgress((prev) => ({
        ...prev,
        coins: prev.coins + reward,
        completedQuests: prev.completedQuests.includes("test-pass")
          ? prev.completedQuests
          : [...prev.completedQuests, "test-pass"],
      }));
      playSynthSound("levelUp");
      triggerMood("correct");
    }
  };

  // Shop Handler
  const buyShopItem = (item: ShopItem) => {
    if (progress.coins < item.price) {
      playSynthSound("error");
      triggerMood("wrong");
      setShopToast({
        type: "error",
        text: `Need ${item.price} K-Coins for ${item.name}!`,
      });
      setTimeout(() => setShopToast(null), 3500);
      return;
    }
    if (purchasedItems.includes(item.id) && item.id !== "double-energy-elixir") {
      playSynthSound("error");
      setShopToast({ type: "error", text: `Already owned: ${item.name}` });
      setTimeout(() => setShopToast(null), 3000);
      return;
    }
    playSynthSound("levelUp");
    triggerMood("correct");
    if (item.id !== "double-energy-elixir") {
      setPurchasedItems((prev) => [...prev, item.id]);
    }
    setProgress((prev) => ({
      ...prev,
      coins: prev.coins - item.price,
      energy: item.id === "double-energy-elixir" ? 100 : prev.energy,
    }));
    setShopToast({ type: "success", text: `Unlocked ${item.emoji} ${item.name}!` });
    setTimeout(() => setShopToast(null), 4000);
  };

  // Parent Gateway Helpers
  const initParentMathQuiz = () => {
    const n1 = Math.floor(Math.random() * 4) + 6;
    const n2 = Math.floor(Math.random() * 7) + 6;
    setParentMathQuiz({
      question: `${n1} nhân ${n2}`,
      expression: `${n1} x ${n2}`,
      answer: String(n1 * n2),
    });
    setParentAnswer("");
    setParentError("");
  };

  const unlockParentDashboard = (e: React.FormEvent) => {
    e.preventDefault();
    if (parentAnswer.trim() === parentMathQuiz.answer) {
      setIsParentUnlocked(true);
      setParentError("");
      playSynthSound("levelUp");
      generateParentReport();
    } else {
      setParentError(`Check ${parentMathQuiz.expression} again!`);
      playSynthSound("error");
    }
  };

  const generateParentReport = async () => {
    setGeneratingReport(true);
    try {
      const res = await fetch("/api/parent/report", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          historyData: {
            khangCoins: progress.coins,
            energyLevel: progress.energy,
            focusScore: progress.focusScore,
            completedQuestsCount: progress.completedQuests.length,
            solvedScienceLabs: solvedLabs,
            timestamp: new Date().toISOString(),
          },
        }),
      });
      const data = await res.json();
      setParentReport(data.report || "Report generated.");
    } catch {
      setParentReport(
        `Session Summary: ${progress.coins} K-Coins earned, ${progress.completedQuests.length} quests cleared, ${historyLogs.length} logged attempts.`
      );
    } finally {
      setGeneratingReport(false);
    }
  };

  const downloadReportFile = (format: "md" | "txt") => {
    playSynthSound("success");
    const lines = [
      `# KHANG'S LEARNING UNIVERSE REPORT (${new Date().toLocaleString()})`,
      `- K-Coins / XP: ${progress.coins}`,
      `- Energy: ${progress.energy}%`,
      `- Quests Cleared: ${progress.completedQuests.length}`,
      `- Logged Attempts: ${historyLogs.length}`,
      "",
      ...historyLogs.map(
        (l) => `[${l.timestamp}] ${l.type}: ${l.userAnswer} (${l.isCorrect ? "CORRECT" : "WRONG"})`
      ),
    ];
    const blob = new Blob([lines.join("\n")], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `Khang_Report_${new Date().toISOString().split("T")[0]}.${format}`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const toggleFullscreen = () => {
    playSynthSound("click");
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  };

  // Hover Guide helper
  const guideProps = (text: string) => ({
    onMouseEnter: () => setHoverGuide(text),
    onFocus: () => setHoverGuide(text),
  });

  const TABS: { id: AppTab; label: string; emoji: string; guide: string }[] = [
    {
      id: "map",
      label: lang === "vi" ? "Bản đồ" : "Orbit Map",
      emoji: "🪐",
      guide: "Browse all 10 space planets across Units 1 to 18 and launch the active mission.",
    },
    {
      id: "vocab",
      label: lang === "vi" ? "Từ vựng" : "Vocab",
      emoji: "🎴",
      guide: "Flip through Oxford Discover flashcards one by one, listen to pronunciation, or expand with AI.",
    },
    {
      id: "grammar",
      label: lang === "vi" ? "Ngữ pháp" : "Grammar",
      emoji: "🔍",
      guide: "Spot missing helping verbs and repair sentences on the Star Bridge for +50 XP.",
    },
    {
      id: "lab",
      label: lang === "vi" ? "Thí nghiệm" : "Lab",
      emoji: "🧪",
      guide: "Solve Science and Math lab challenges in the Starlit Library for +100 XP.",
    },
    {
      id: "creative",
      label: lang === "vi" ? "Đặt câu" : "Craft",
      emoji: "✍️",
      guide: "Write an original English sentence using the target word and get instant AI Coach feedback.",
    },
    {
      id: "buddy",
      label: "Buddy AI",
      emoji: "🤖",
      guide: "Chat directly with Buddy AI on the cosmic stage and hear spoken explanations.",
    },
    {
      id: "simulation",
      label: lang === "vi" ? "Kiểm tra" : "Exam",
      emoji: "📝",
      guide: "Take a 5-question mission exam in Standard or Advanced mode to earn bonus K-Coins.",
    },
    {
      id: "shop",
      label: lang === "vi" ? "Cửa hàng" : "Shop",
      emoji: "🛍️",
      guide: "Spend earned K-Coins on cosmic suits, badges, microscope perks, and certificates.",
    },
  ];

  const cardSurface = isDarkMode
    ? "bg-[#111A2E]/95 border-slate-700/90 text-slate-100"
    : "bg-white border-slate-300 text-slate-900 shadow-sm";

  return (
    <div
      id="master-container"
      className={`h-screen w-screen overflow-hidden flex flex-col select-none transition-colors duration-200 ${
        isDarkMode
          ? "dark-mode-active bg-[#070B16] text-slate-100"
          : "bg-[#FAF6F0] text-slate-900"
      }`}
    >
      {/* 1. TOP COMPACT HUD BAR */}
      <header
        className={`flex-none h-14 px-3 sm:px-4 flex items-center justify-between gap-2 border-b ${
          isDarkMode
            ? "bg-[#0D1425] border-slate-800"
            : "bg-white border-slate-200 shadow-xs"
        }`}
      >
        {/* Brand Badge */}
        <div
          className="flex items-center gap-2 shrink-0 cursor-default"
          {...guideProps("Khang's Learning Universe: Oxford Discover 1 & STEM Explorer HUD.")}
        >
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center text-base shadow">
            🚀
          </div>
          <div className="hidden xl:block leading-tight">
            <div className="text-sm font-black tracking-tight flex items-center gap-1.5">
              <span>Khang's Universe</span>
              {purchasedItems.includes("detective-badge") && (
                <span className="text-[11px] px-1.5 py-0.5 rounded-full bg-amber-400 text-slate-950 font-black">
                  🕵️‍♂️
                </span>
              )}
            </div>
            <div className="text-[11px] font-bold text-sky-400 uppercase tracking-wider">
              Kokoro 2027 HUD
            </div>
          </div>
        </div>

        {/* Planet / Mode Tabs */}
        <nav className="flex items-center gap-1 overflow-hidden">
          {TABS.map((tab) => {
            const active = currentTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => {
                  playSynthSound("click");
                  setCurrentTab(tab.id);
                }}
                {...guideProps(tab.guide)}
                className={`px-2.5 py-1.5 rounded-xl text-xs font-extrabold flex items-center gap-1.5 transition-all cursor-pointer shrink-0 border ${
                  active
                    ? isDarkMode
                      ? "bg-amber-400 text-slate-950 border-white shadow-md"
                      : "bg-[#2B6CB0] text-white border-slate-900 shadow-sm"
                    : isDarkMode
                    ? "bg-slate-900/90 text-slate-300 border-slate-700 hover:bg-slate-800 hover:text-white"
                    : "bg-slate-100 text-slate-700 border-slate-200 hover:bg-slate-200"
                }`}
              >
                <span>{tab.emoji}</span>
                <span className="hidden md:inline">{tab.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Right HUD Controls: XP, Energy, EN/VI, Theme, Fullscreen, Help, Parent */}
        <div className="flex items-center gap-1.5 shrink-0">
          <div
            {...guideProps("Your current XP / K-Coins earned from quests and quizzes, plus Energy level.")}
            className={`px-2.5 py-1 rounded-xl border text-xs font-mono font-black flex items-center gap-2 ${
              isDarkMode
                ? "bg-amber-500/15 border-amber-400/50 text-amber-300"
                : "bg-amber-50 border-amber-400 text-amber-800"
            }`}
          >
            <span>🪙 {progress.coins} XP</span>
            <span className="text-sky-400">⚡{progress.energy}%</span>
          </div>

          <button
            onClick={() => {
              playSynthSound("click");
              setLang((l) => (l === "en" ? "vi" : "en"));
            }}
            {...guideProps("Switch interface labels and Kokoro voice-over language between English and Vietnamese.")}
            className={`px-2.5 py-1.5 rounded-xl text-xs font-black border cursor-pointer transition-all ${
              isDarkMode
                ? "bg-slate-800 border-slate-600 text-sky-300 hover:bg-slate-700"
                : "bg-sky-50 border-sky-300 text-sky-800 hover:bg-sky-100"
            }`}
          >
            {lang === "en" ? "EN" : "VI"}
          </button>

          <button
            onClick={() => {
              playSynthSound("click");
              setIsDarkMode((d) => !d);
            }}
            {...guideProps("Toggle between Starry Cosmic Dark Mode and Daylight Ivory Mode.")}
            className={`p-1.5 rounded-xl border cursor-pointer ${
              isDarkMode
                ? "bg-slate-800 border-slate-600 text-amber-300 hover:bg-slate-700"
                : "bg-slate-100 border-slate-300 text-slate-800 hover:bg-slate-200"
            }`}
            aria-label="Toggle Theme"
          >
            {isDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <button
            onClick={toggleFullscreen}
            {...guideProps("Enter or exit Fullscreen mode for distraction-free 16:9 learning.")}
            className={`p-1.5 rounded-xl border cursor-pointer ${
              isDarkMode
                ? "bg-slate-800 border-slate-600 text-slate-200 hover:bg-slate-700"
                : "bg-slate-100 border-slate-300 text-slate-800 hover:bg-slate-200"
            }`}
            aria-label="Toggle Fullscreen"
          >
            {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>

          <button
            onClick={() => {
              playSynthSound("click");
              setShowHelpModal(true);
            }}
            {...guideProps("Open the quick guide showing how to earn XP, recharge energy, and use [P] Dev Room.")}
            className={`p-1.5 rounded-xl border cursor-pointer ${
              isDarkMode
                ? "bg-slate-800 border-slate-600 text-emerald-300 hover:bg-slate-700"
                : "bg-emerald-50 border-emerald-300 text-emerald-700 hover:bg-emerald-100"
            }`}
            aria-label="Help Guide"
          >
            <HelpCircle className="w-4 h-4" />
          </button>

          <button
            onClick={() => {
              playSynthSound("click");
              initParentMathQuiz();
              setShowParentModal(true);
            }}
            {...guideProps("Open the Parent Gateway to inspect AI progress reports and download session logs.")}
            className={`p-1.5 rounded-xl border cursor-pointer ${
              isDarkMode
                ? "bg-slate-800 border-slate-600 text-slate-200 hover:bg-slate-700"
                : "bg-slate-100 border-slate-300 text-slate-700 hover:bg-slate-200"
            }`}
            aria-label="Parent Dashboard"
          >
            <Lock className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* 2. MAIN 40% LEFT / 60% RIGHT STAGE */}
      <main className="flex-1 min-h-0 w-full grid grid-cols-1 md:grid-cols-[40fr_60fr] gap-3 p-3 overflow-hidden">
        {/* LEFT 40%: Kokoro Context-Aware Stage + Docked Listen Bar */}
        <section className="min-h-0 flex flex-col gap-2.5 overflow-hidden">
          <div className="flex-1 min-h-0">
            <KokoroStage
              scene={stageConfig.scene}
              mood={kokoroMood}
              badgeText={stageConfig.badge}
              captionText={stageConfig.caption}
              accentColor={stageConfig.accent}
              companionActive={stageConfig.companion}
              onStopSpeech={() => setKokoroMood("idle")}
            />
          </div>

          {/* Docked Listen + Brain Break Bar */}
          <div
            className={`flex-none p-2.5 rounded-2xl border flex items-center justify-between gap-2 ${cardSurface}`}
          >
            <div className="flex items-center gap-2">
              <button
                onClick={handleStageListen}
                {...guideProps("Have Kokoro read the active planet, flashcard, question, or AI reply aloud with karaoke subtitles.")}
                className="px-3.5 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs sm:text-sm flex items-center gap-1.5 shadow cursor-pointer transition-transform active:scale-95"
              >
                <Volume2 className="w-4 h-4" />
                <span>{lang === "vi" ? "Nghe Kokoro" : "🔊 Listen"}</span>
              </button>

              <button
                onClick={() => {
                  stopBalancedSpeech();
                  setKokoroMood("idle");
                }}
                {...guideProps("Stop Kokoro's current voice playback and clear the karaoke subtitle bar.")}
                className={`px-2.5 py-2 rounded-xl border text-xs font-bold flex items-center gap-1 cursor-pointer ${
                  isDarkMode
                    ? "bg-slate-800 border-slate-600 text-slate-200 hover:bg-slate-700"
                    : "bg-slate-100 border-slate-300 text-slate-700 hover:bg-slate-200"
                }`}
              >
                <Square className="w-3.5 h-3.5" />
                <span>{lang === "vi" ? "Dừng" : "Stop"}</span>
              </button>
            </div>

            <button
              onClick={() => {
                playSynthSound("click");
                setShowGameModal(true);
              }}
              {...guideProps("Launch the Cosmic Word Builder mini-game to restore study energy and earn bonus K-Coins.")}
              className="px-3 py-2 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-black text-xs flex items-center gap-1.5 shadow cursor-pointer"
            >
              <span>🫧</span>
              <span>{lang === "vi" ? "Nạp Năng Lượng" : "Bubble Break"}</span>
            </button>
          </div>
        </section>

        {/* RIGHT 60%: Bento Box + Carousel (1 Focused Card at a Time + AI/Coach Output) */}
        <section className="min-h-0 flex flex-col gap-2.5 overflow-hidden">
          {/* TAB 1: ORBIT MAP */}
          {currentTab === "map" && (
            <div className="h-full flex flex-col gap-2.5 overflow-hidden">
              {/* Carousel Header */}
              <div className={`flex-none px-3.5 py-2 rounded-2xl border flex items-center justify-between ${cardSurface}`}>
                <div className="flex items-center gap-2">
                  <Compass className="w-4 h-4 text-sky-400" />
                  <span className="text-sm font-black">
                    {lang === "vi" ? "Bản Đồ Hành Tinh" : "Universe Orbit Carousel"}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => {
                      playSynthSound("click");
                      setMapIndex((i) => (i - 1 + mapNodes.length) % mapNodes.length);
                    }}
                    {...guideProps("Preview the previous planet stop on the Oxford Discover 1 orbit.")}
                    className="px-2.5 py-1 rounded-lg bg-slate-800 text-white hover:bg-slate-700 text-xs font-bold flex items-center gap-1 cursor-pointer"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" /> Prev
                  </button>
                  <span className="text-xs font-mono font-bold px-2">
                    {mapIndex + 1} / {mapNodes.length}
                  </span>
                  <button
                    onClick={() => {
                      playSynthSound("click");
                      setMapIndex((i) => (i + 1) % mapNodes.length);
                    }}
                    {...guideProps("Preview the next planet stop on the Oxford Discover 1 orbit.")}
                    className="px-2.5 py-1 rounded-lg bg-slate-800 text-white hover:bg-slate-700 text-xs font-bold flex items-center gap-1 cursor-pointer"
                  >
                    Next <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Focused Planet Bento Card */}
              <div className={`flex-1 min-h-0 p-4 rounded-2xl border flex flex-col justify-between ${cardSurface}`}>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-14 h-14 rounded-2xl bg-sky-500/15 border border-sky-400/40 flex items-center justify-center text-3xl shrink-0">
                      {currentPlanet.emoji}
                    </div>
                    <div>
                      <div className="text-xs font-mono font-bold uppercase text-sky-400">
                        {currentPlanet.unit}
                      </div>
                      <h2 className="text-lg sm:text-xl font-black">{currentPlanet.name}</h2>
                    </div>
                  </div>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-black uppercase ${
                      currentPlanet.status === "completed"
                        ? "bg-emerald-500/20 text-emerald-400 border border-emerald-400/40"
                        : currentPlanet.status === "active"
                        ? "bg-amber-400 text-slate-950"
                        : "bg-slate-700/60 text-slate-300"
                    }`}
                  >
                    {currentPlanet.status}
                  </span>
                </div>

                <p className="text-sm sm:text-base font-medium opacity-90">
                  {currentPlanet.description}
                </p>

                <div className="flex items-center justify-between gap-3 pt-2 border-t border-slate-700/40">
                  <div className="text-xs font-mono opacity-80">
                    Quest Key: <span className="text-amber-400 font-bold">{currentPlanet.reqQuest}</span>
                  </div>
                  <button
                    onClick={() => {
                      playSynthSound("attention");
                      if (currentPlanet.targetTab === "grammar") {
                        setGrammarIndex(currentPlanet.targetIndex);
                        setAnsweredGrammar(false);
                        setSelectedGrammarOption(null);
                      } else if (currentPlanet.targetTab === "lab") {
                        setCurrentLabIndex(currentPlanet.targetIndex);
                        setAnsweredLab(false);
                        setSelectedLabOption(null);
                      }
                      setCurrentTab(currentPlanet.targetTab);
                    }}
                    {...guideProps("Jump directly into this planet's interactive Grammar, Lab, or Exam mission.")}
                    className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-sm shadow cursor-pointer"
                  >
                    {lang === "vi" ? "Khởi Hành Nhiệm Vụ →" : "Launch Planet Mission →"}
                  </button>
                </div>
              </div>

              {/* Bottom Bento: Orbit Progress Strip */}
              <div className={`flex-none p-3 rounded-2xl border flex items-center justify-between gap-3 ${cardSurface}`}>
                <div className="flex items-center gap-1.5 flex-wrap">
                  {mapNodes.map((n, idx) => (
                    <button
                      key={n.id}
                      onClick={() => {
                        playSynthSound("click");
                        setMapIndex(idx);
                      }}
                      {...guideProps(`Jump preview to ${n.unit}: ${n.name}.`)}
                      className={`w-7 h-7 rounded-lg text-xs font-black border cursor-pointer transition-all ${
                        idx === mapIndex
                          ? "bg-amber-400 text-slate-950 border-white scale-110"
                          : n.status === "completed"
                          ? "bg-emerald-500/25 text-emerald-300 border-emerald-400/50"
                          : "bg-slate-800/70 text-slate-300 border-slate-700"
                      }`}
                    >
                      {idx + 1}
                    </button>
                  ))}
                </div>
                <div className="text-xs font-mono font-bold text-emerald-400 shrink-0">
                  {progress.completedQuests.length} / {mapNodes.length} Cleared
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: VOCABULARY FLASHCARDS */}
          {currentTab === "vocab" && (
            <div className="h-full flex flex-col gap-2.5 overflow-hidden">
              {/* Filter + Search + AI Expand Bar */}
              <div className={`flex-none p-2.5 rounded-2xl border flex flex-wrap items-center justify-between gap-2 ${cardSurface}`}>
                <div className="flex items-center gap-1">
                  {["all", "1-6", "7-12", "13-18"].map((grp) => (
                    <button
                      key={grp}
                      onClick={() => {
                        playSynthSound("click");
                        setSelectedUnitGroup(grp);
                        setVocabIndex(0);
                      }}
                      {...guideProps(`Filter vocabulary flashcards to ${grp === "all" ? "all 18 units" : `Units ${grp}`}.`)}
                      className={`px-2.5 py-1 rounded-lg text-xs font-black cursor-pointer ${
                        selectedUnitGroup === grp
                          ? "bg-amber-400 text-slate-950"
                          : "bg-slate-800/70 text-slate-300 hover:bg-slate-700"
                      }`}
                    >
                      {grp === "all" ? "All" : `U${grp}`}
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-1.5 flex-1 min-w-[140px] max-w-[220px]">
                  <Search className="w-3.5 h-3.5 opacity-60 shrink-0" />
                  <input
                    type="text"
                    value={wordSearch}
                    onChange={(e) => {
                      setWordSearch(e.target.value);
                      setVocabIndex(0);
                    }}
                    placeholder="Search word..."
                    {...guideProps("Type an English word, Vietnamese meaning, or unit name to filter flashcards.")}
                    className="w-full px-2 py-1 rounded-lg border border-slate-600 text-xs font-semibold bg-transparent focus:outline-none focus:border-amber-400"
                  />
                </div>

                <button
                  onClick={() => expandVocabularyAI(currentVocab?.topic || "Space & Science")}
                  disabled={isExpandingVocab}
                  {...guideProps("Ask Buddy AI to generate 3 bonus Oxford Discover words for this topic.")}
                  className="px-2.5 py-1 rounded-lg bg-purple-500 hover:bg-purple-400 text-white text-xs font-black flex items-center gap-1 cursor-pointer disabled:opacity-50"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{isExpandingVocab ? "Loading..." : "+3 AI Words"}</span>
                </button>
              </div>

              {expandedVocabAlert && (
                <div className="flex-none px-3 py-1.5 rounded-xl bg-amber-400/20 border border-amber-400 text-xs font-bold text-amber-300">
                  {expandedVocabAlert}
                </div>
              )}

              {/* Focused Flashcard Bento */}
              {currentVocab ? (
                <div className={`flex-1 min-h-0 p-4 rounded-2xl border flex flex-col justify-between ${cardSurface}`}>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-mono font-bold text-amber-400">
                      {currentVocab.topic}
                    </span>
                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => setVocabIndex((i) => (i - 1 + filteredVocab.length) % filteredVocab.length)}
                        {...guideProps("Show the previous vocabulary flashcard.")}
                        className="px-2 py-1 rounded-lg bg-slate-800 text-white hover:bg-slate-700 text-xs font-bold cursor-pointer"
                      >
                        <ChevronLeft className="w-3.5 h-3.5" />
                      </button>
                      <span className="text-xs font-mono font-bold">
                        {vocabIndex + 1} / {filteredVocab.length}
                      </span>
                      <button
                        onClick={() => setVocabIndex((i) => (i + 1) % filteredVocab.length)}
                        {...guideProps("Show the next vocabulary flashcard.")}
                        className="px-2 py-1 rounded-lg bg-slate-800 text-white hover:bg-slate-700 text-xs font-bold cursor-pointer"
                      >
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  <div className="flex items-baseline justify-between gap-3 flex-wrap">
                    <div>
                      <h2 className="text-2xl sm:text-3xl font-black tracking-tight">
                        {currentVocab.word}
                      </h2>
                      <div className="text-sm font-mono text-sky-400 mt-0.5">
                        {currentVocab.pronunciation} · <span className="text-emerald-400 font-sans font-bold">{currentVocab.meaning}</span>
                      </div>
                    </div>
                    <button
                      onClick={() => {
                        playSynthSound("attention");
                        speakBalancedText(
                          `${currentVocab.word}. ${getEnglishDefinitionForWord(currentVocab)}`,
                          "en-US"
                        );
                      }}
                      {...guideProps("Listen to the English word and its definition with Kokoro karaoke subtitles.")}
                      className="px-3 py-1.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs cursor-pointer flex items-center gap-1"
                    >
                      <Volume2 className="w-3.5 h-3.5" /> Speak
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <div className="p-3 rounded-xl bg-slate-900/50 border border-slate-700/70">
                      <div className="text-[11px] font-mono font-bold text-sky-400 uppercase mb-1">
                        English Definition
                      </div>
                      <p className="text-xs sm:text-sm leading-snug">
                        {getEnglishDefinitionForWord(currentVocab)}
                      </p>
                    </div>
                    <div className="p-3 rounded-xl bg-slate-900/50 border border-slate-700/70">
                      <div className="text-[11px] font-mono font-bold text-amber-400 uppercase mb-1">
                        Memory Story
                      </div>
                      <p className="text-xs sm:text-sm leading-snug">
                        {parseAssociation(currentVocab.association).vietnamese}
                      </p>
                    </div>
                  </div>
                </div>
              ) : (
                <div className={`flex-1 p-6 rounded-2xl border flex items-center justify-center ${cardSurface}`}>
                  No vocabulary matches "{wordSearch}".
                </div>
              )}
            </div>
          )}

          {/* TAB 3: GRAMMAR DETECTIVE */}
          {currentTab === "grammar" && (
            <div className="h-full flex flex-col gap-2.5 overflow-hidden">
              <div className={`flex-none px-3.5 py-2 rounded-2xl border flex items-center justify-between ${cardSurface}`}>
                <span className="text-sm font-black">🔍 Grammar Detective</span>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => goGrammar(-1)}
                    {...guideProps("Go to the previous grammar repair case.")}
                    className="px-2.5 py-1 rounded-lg bg-slate-800 text-white hover:bg-slate-700 text-xs font-bold cursor-pointer"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" />
                  </button>
                  <span className="text-xs font-mono font-bold">
                    {grammarIndex + 1} / {GRAMMAR_QUESTIONS.length}
                  </span>
                  <button
                    onClick={() => goGrammar(1)}
                    {...guideProps("Go to the next grammar repair case.")}
                    className="px-2.5 py-1 rounded-lg bg-slate-800 text-white hover:bg-slate-700 text-xs font-bold cursor-pointer"
                  >
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className={`flex-1 min-h-0 p-4 rounded-2xl border flex flex-col justify-between gap-3 ${cardSurface}`}>
                <div>
                  <div className="text-xs font-mono font-bold text-orange-400 uppercase mb-1">
                    Repair the missing TO-BE verb
                  </div>
                  <div className="text-lg sm:text-xl font-black p-3 rounded-xl bg-slate-900/60 border border-slate-700">
                    {answeredGrammar && isGrammarCorrect
                      ? currentGrammar.correctSentence
                      : currentGrammar.wrongSentence}
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2.5">
                  {["am", "is", "are"].map((opt) => {
                    const isPicked = selectedGrammarOption === opt;
                    const isRight = opt === currentGrammar.missingWord;
                    return (
                      <button
                        key={opt}
                        onClick={() => handleGrammarSubmit(opt)}
                        disabled={answeredGrammar}
                        {...guideProps(`Test "${opt}" as the missing helping verb in this sentence.`)}
                        className={`py-3 rounded-xl font-black text-base border-2 cursor-pointer transition-all ${
                          answeredGrammar
                            ? isRight
                              ? "bg-emerald-500 text-slate-950 border-emerald-300"
                              : isPicked
                              ? "bg-rose-500 text-white border-rose-300"
                              : "bg-slate-800/50 text-slate-400 border-slate-700"
                            : "bg-slate-800 hover:bg-amber-400 hover:text-slate-950 text-white border-slate-600"
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>

                <div className="p-3 rounded-xl bg-slate-900/50 border border-slate-700/70 flex items-center justify-between gap-3">
                  <p className="text-xs sm:text-sm leading-snug">
                    {answeredGrammar
                      ? lang === "vi"
                        ? currentGrammar.explanationVi
                        : currentGrammar.explanationEn
                      : lang === "vi"
                      ? currentGrammar.hintVi
                      : currentGrammar.hintEn}
                  </p>
                  {answeredGrammar && (
                    <button
                      onClick={() => goGrammar(1)}
                      {...guideProps("Advance to the next grammar detective challenge.")}
                      className="px-3 py-1.5 rounded-xl bg-amber-400 text-slate-950 font-black text-xs shrink-0 cursor-pointer"
                    >
                      Next →
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: KHANG'S LAB */}
          {currentTab === "lab" && (
            <div className="h-full flex flex-col gap-2.5 overflow-hidden">
              <div className={`flex-none px-3.5 py-2 rounded-2xl border flex items-center justify-between ${cardSurface}`}>
                <span className="text-sm font-black">
                  🧪 {currentLab.title} ({currentLab.category})
                </span>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => goLab(-1)}
                    {...guideProps("View the previous Science or Math lab experiment.")}
                    className="px-2.5 py-1 rounded-lg bg-slate-800 text-white hover:bg-slate-700 text-xs font-bold cursor-pointer"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" />
                  </button>
                  <span className="text-xs font-mono font-bold">
                    {currentLabIndex + 1} / {LAB_EXPERIMENTS.length}
                  </span>
                  <button
                    onClick={() => goLab(1)}
                    {...guideProps("View the next Science or Math lab experiment.")}
                    className="px-2.5 py-1 rounded-lg bg-slate-800 text-white hover:bg-slate-700 text-xs font-bold cursor-pointer"
                  >
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className={`flex-1 min-h-0 p-4 rounded-2xl border flex flex-col justify-between gap-2.5 ${cardSurface}`}>
                <div className="flex items-start justify-between gap-2">
                  <p className="text-sm sm:text-base font-bold leading-snug">
                    {lang === "vi" ? currentLab.content.questionVi : currentLab.content.question}
                  </p>
                  <span className="text-2xl shrink-0">{currentLab.content.visualAidEmoji}</span>
                </div>

                <div className="flex flex-col gap-2">
                  {currentLab.content.options.map((opt, idx) => {
                    const isPicked = selectedLabOption === idx;
                    const isRight = idx === currentLab.content.answerIndex;
                    return (
                      <button
                        key={idx}
                        onClick={() => handleLabSubmit(idx)}
                        disabled={answeredLab}
                        {...guideProps(`Submit option ${idx + 1} as your lab hypothesis.`)}
                        className={`px-3.5 py-2.5 rounded-xl text-left text-xs sm:text-sm font-bold border cursor-pointer transition-all ${
                          answeredLab
                            ? isRight
                              ? "bg-emerald-500 text-slate-950 border-emerald-300"
                              : isPicked
                              ? "bg-rose-500 text-white border-rose-300"
                              : "bg-slate-800/50 text-slate-400 border-slate-700"
                            : "bg-slate-800 hover:bg-purple-500 text-white border-slate-600"
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>

                <div className="p-3 rounded-xl bg-slate-900/50 border border-slate-700/70 flex items-center justify-between gap-2">
                  <p className="text-xs leading-snug">
                    {answeredLab
                      ? currentLab.content.labNotes
                      : labWordHovered
                      ? `${labWordHovered.word}: ${labWordHovered.meaning}`
                      : lang === "vi"
                      ? currentLab.objectiveVi
                      : currentLab.objectiveEn}
                  </p>
                  {answeredLab && (
                    <button
                      onClick={() => goLab(1)}
                      {...guideProps("Move to the next lab experiment.")}
                      className="px-3 py-1.5 rounded-xl bg-purple-500 text-white font-black text-xs shrink-0 cursor-pointer"
                    >
                      Next →
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* TAB 5: CREATIVE SENTENCE CRAFT */}
          {currentTab === "creative" && (
            <div className="h-full flex flex-col gap-2.5 overflow-hidden">
              <div className={`flex-none px-3.5 py-2 rounded-2xl border flex items-center justify-between ${cardSurface}`}>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-black">✍️ Target Word:</span>
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 font-mono font-black text-sm">
                    {creativeTargetWord}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono text-amber-400 font-bold">
                    🔥 Streak: {creativeStreak}
                  </span>
                  <button
                    onClick={() => {
                      playSynthSound("click");
                      setCreativeWordIdx((i) => (i + 1) % VOCABULARY_DB.length);
                      setCreativeResult(null);
                    }}
                    {...guideProps("Cycle to a different Oxford Discover vocabulary word for sentence crafting.")}
                    className="px-2.5 py-1 rounded-lg bg-slate-800 text-white hover:bg-slate-700 text-xs font-bold cursor-pointer"
                  >
                    New Word ↻
                  </button>
                </div>
              </div>

              <div className={`flex-1 min-h-0 p-4 rounded-2xl border flex flex-col justify-between gap-3 ${cardSurface}`}>
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-mono font-bold text-emerald-400 uppercase">
                    Write a sentence using "{creativeTargetWord}"
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={creativeSentence}
                      onChange={(e) => setCreativeSentence(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && handleCheckCreativeSentence()}
                      placeholder={`e.g. The ${creativeTargetWord.toLowerCase()} is...`}
                      {...guideProps("Type an original English sentence containing the target word and press Check.")}
                      className="flex-1 px-3.5 py-2.5 rounded-xl border border-slate-600 bg-slate-900/60 text-sm font-semibold focus:outline-none focus:border-emerald-400"
                    />
                    <button
                      onClick={handleCheckCreativeSentence}
                      disabled={isCreativeChecking}
                      {...guideProps("Submit your sentence to Buddy AI Coach for grammar feedback and XP.")}
                      className="px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs sm:text-sm cursor-pointer shrink-0"
                    >
                      {isCreativeChecking ? "Checking..." : "Check AI ✨"}
                    </button>
                  </div>
                </div>

                {/* AI Coach Output Bento */}
                <div className="flex-1 min-h-0 p-3.5 rounded-xl bg-slate-900/50 border border-slate-700/70 flex flex-col justify-center gap-1.5">
                  {creativeResult ? (
                    <>
                      <div className="flex items-center justify-between">
                        <span
                          className={`text-sm font-black ${
                            creativeResult.isCorrect ? "text-emerald-400" : "text-amber-400"
                          }`}
                        >
                          {creativeResult.celebrationEmoji}{" "}
                          {lang === "vi" ? creativeResult.feedbackVi : creativeResult.feedbackEn}
                        </span>
                        {creativeResult.coinsEarned > 0 && (
                          <span className="text-xs font-mono font-black text-amber-400">
                            +{creativeResult.coinsEarned} XP
                          </span>
                        )}
                      </div>
                      {creativeResult.suggestedCorrection && (
                        <div className="text-xs text-sky-300 font-mono">
                          Suggested: {creativeResult.suggestedCorrection}
                        </div>
                      )}
                    </>
                  ) : (
                    <p className="text-xs sm:text-sm opacity-75">
                      Buddy AI Coach is ready to grade your sentence and award K-Coins!
                    </p>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* TAB 6: ASK BUDDY AI */}
          {currentTab === "buddy" && (
            <div className="h-full flex flex-col gap-2.5 overflow-hidden">
              <div className={`flex-1 min-h-0 p-3 rounded-2xl border flex flex-col gap-2 overflow-hidden ${cardSurface}`}>
                <div className="flex-none flex items-center justify-between border-b border-slate-700/40 pb-2">
                  <span className="text-sm font-black">🤖 Buddy AI Cosmic Coach</span>
                  <div className="flex items-center gap-1.5">
                    {["Why are leaves green?", "How do magnets work?"].map((q) => (
                      <button
                        key={q}
                        onClick={() => setChatInput(q)}
                        {...guideProps(`Fill the chat box with the sample question: "${q}"`)}
                        className="hidden sm:inline-block px-2 py-1 rounded-lg bg-slate-800 text-sky-300 text-[11px] font-bold hover:bg-slate-700 cursor-pointer"
                      >
                        {q}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Live chat log (hidden scrollbar permitted by constitution) */}
                <div className="flex-1 min-h-0 overflow-y-auto no-scrollbar flex flex-col gap-2 pr-1">
                  {messages.map((m) => (
                    <div
                      key={m.id}
                      className={`p-2.5 rounded-xl text-xs sm:text-sm max-w-[88%] ${
                        m.role === "user"
                          ? "self-end bg-amber-400 text-slate-950 font-bold"
                          : "self-start bg-slate-800/90 text-slate-100 border border-slate-700"
                      }`}
                    >
                      <p className="whitespace-pre-line leading-snug">{m.text}</p>
                    </div>
                  ))}
                  <div ref={messagesEndRef} />
                </div>

                <div className="flex-none flex items-center gap-2 pt-1">
                  <input
                    type="text"
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
                    placeholder="Ask Buddy anything..."
                    {...guideProps("Ask Buddy AI a science, math, or English question.")}
                    className="flex-1 px-3 py-2 rounded-xl border border-slate-600 bg-slate-900/60 text-xs sm:text-sm focus:outline-none focus:border-emerald-400"
                  />
                  <button
                    onClick={handleSendMessage}
                    disabled={isChatLoading}
                    {...guideProps("Send your question to Buddy AI.")}
                    className="px-3.5 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs flex items-center gap-1 cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>{isChatLoading ? "..." : "Send"}</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* TAB 7: SIMULATION EXAM */}
          {currentTab === "simulation" && (
            <div className="h-full flex flex-col gap-2.5 overflow-hidden">
              <div className={`flex-none px-3.5 py-2 rounded-2xl border flex items-center justify-between ${cardSurface}`}>
                <span className="text-sm font-black">📝 Explorer Simulation Exam</span>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono text-amber-400 font-bold">
                    Best: {bestTestScore}/5
                  </span>
                  <button
                    onClick={() => {
                      playSynthSound("click");
                      setIsAdvancedTestMode((v) => !v);
                    }}
                    {...guideProps("Toggle between Standard Oxford Discover 1 questions and Advanced Explorer questions.")}
                    className={`px-2.5 py-1 rounded-lg text-xs font-black cursor-pointer ${
                      isAdvancedTestMode
                        ? "bg-purple-500 text-white"
                        : "bg-slate-800 text-slate-300"
                    }`}
                  >
                    {isAdvancedTestMode ? "Advanced" : "Standard"}
                  </button>
                </div>
              </div>

              <div className={`flex-1 min-h-0 p-4 rounded-2xl border flex flex-col justify-between ${cardSurface}`}>
                {!isTestActive && !testCompleted && (
                  <div className="h-full flex flex-col items-center justify-center text-center gap-3">
                    <div className="text-4xl">🚀</div>
                    <h2 className="text-xl font-black">5-Question Space Mission Exam</h2>
                    <p className="text-sm opacity-80 max-w-md">
                      Score 5/5 to win +150 XP and clear the final orbit node!
                    </p>
                    <button
                      onClick={handleStartTest}
                      {...guideProps("Begin the 5-question mission exam now.")}
                      className="px-6 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-sm shadow cursor-pointer"
                    >
                      Start Mission →
                    </button>
                  </div>
                )}

                {isTestActive && (
                  <>
                    <div className="flex items-center justify-between text-xs font-mono font-bold text-indigo-400">
                      <span>
                        QUESTION {testCurrentIndex + 1} / {dynamicTestQuestions.length}
                      </span>
                      <span>SCORE: {testScore}</span>
                    </div>
                    <p className="text-base sm:text-lg font-black leading-snug">
                      {dynamicTestQuestions[testCurrentIndex].emoji}{" "}
                      {lang === "vi"
                        ? dynamicTestQuestions[testCurrentIndex].questionVi
                        : dynamicTestQuestions[testCurrentIndex].question}
                    </p>
                    <div className="flex flex-col gap-2">
                      {dynamicTestQuestions[testCurrentIndex].options.map((opt, idx) => {
                        const picked = testSelectedOption === idx;
                        const right = idx === dynamicTestQuestions[testCurrentIndex].answerIndex;
                        return (
                          <button
                            key={idx}
                            onClick={() => handleTestAnswerSelect(idx)}
                            disabled={testSelectedOption !== null}
                            {...guideProps(`Select option ${idx + 1} as your exam answer.`)}
                            className={`px-3.5 py-2.5 rounded-xl text-left text-xs sm:text-sm font-bold border cursor-pointer ${
                              testSelectedOption !== null
                                ? right
                                  ? "bg-emerald-500 text-slate-950 border-emerald-300"
                                  : picked
                                  ? "bg-rose-500 text-white border-rose-300"
                                  : "bg-slate-800/50 text-slate-400 border-slate-700"
                                : "bg-slate-800 hover:bg-indigo-500 text-white border-slate-600"
                            }`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                    {testSelectedOption !== null && (
                      <div className="flex items-center justify-between gap-2 pt-1">
                        <span className="text-xs opacity-90 truncate">
                          {dynamicTestQuestions[testCurrentIndex].explanation}
                        </span>
                        <button
                          onClick={handleNextTestQuestion}
                          {...guideProps("Continue to the next exam question or finish the mission.")}
                          className="px-4 py-1.5 rounded-xl bg-amber-400 text-slate-950 font-black text-xs shrink-0 cursor-pointer"
                        >
                          {testCurrentIndex < dynamicTestQuestions.length - 1 ? "Next →" : "Finish"}
                        </button>
                      </div>
                    )}
                  </>
                )}

                {testCompleted && (
                  <div className="h-full flex flex-col items-center justify-center text-center gap-3">
                    <div className="text-4xl">🏆</div>
                    <h2 className="text-xl font-black">
                      Mission Complete: {testScore} / {dynamicTestQuestions.length}
                    </h2>
                    <p className="text-sm text-emerald-400 font-bold">
                      Earned +{testScore >= 5 ? 150 : testScore >= 3 ? 80 : 30} XP!
                    </p>
                    <button
                      onClick={handleStartTest}
                      {...guideProps("Retake the 5-question mission exam to beat your high score.")}
                      className="px-5 py-2 rounded-xl bg-sky-500 text-slate-950 font-black text-sm cursor-pointer"
                    >
                      Retry Mission ↻
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 8: STAR SHOP */}
          {currentTab === "shop" && (
            <div className="h-full flex flex-col gap-2.5 overflow-hidden">
              <div className={`flex-none px-3.5 py-2 rounded-2xl border flex items-center justify-between ${cardSurface}`}>
                <span className="text-sm font-black">🛍️ Star Shop Carousel</span>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => {
                      playSynthSound("click");
                      setShopIndex((i) => (i - 1 + SHOP_ITEMS.length) % SHOP_ITEMS.length);
                    }}
                    {...guideProps("Browse the previous Star Shop reward.")}
                    className="px-2.5 py-1 rounded-lg bg-slate-800 text-white hover:bg-slate-700 text-xs font-bold cursor-pointer"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" />
                  </button>
                  <span className="text-xs font-mono font-bold">
                    {shopIndex + 1} / {SHOP_ITEMS.length}
                  </span>
                  <button
                    onClick={() => {
                      playSynthSound("click");
                      setShopIndex((i) => (i + 1) % SHOP_ITEMS.length);
                    }}
                    {...guideProps("Browse the next Star Shop reward.")}
                    className="px-2.5 py-1 rounded-lg bg-slate-800 text-white hover:bg-slate-700 text-xs font-bold cursor-pointer"
                  >
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {shopToast && (
                <div
                  className={`flex-none px-3 py-1.5 rounded-xl text-xs font-black ${
                    shopToast.type === "success"
                      ? "bg-emerald-500/20 text-emerald-300 border border-emerald-400"
                      : "bg-rose-500/20 text-rose-300 border border-rose-400"
                  }`}
                >
                  {shopToast.text}
                </div>
              )}

              {(() => {
                const item = SHOP_ITEMS[shopIndex];
                const owned =
                  purchasedItems.includes(item.id) && item.id !== "double-energy-elixir";
                return (
                  <div className={`flex-1 min-h-0 p-4 rounded-2xl border flex flex-col justify-between ${cardSurface}`}>
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className="w-14 h-14 rounded-2xl bg-pink-500/15 border border-pink-400/40 flex items-center justify-center text-3xl">
                          {item.emoji}
                        </div>
                        <div>
                          <div className="text-xs font-mono font-bold text-pink-400 uppercase">
                            {item.category}
                          </div>
                          <h2 className="text-lg sm:text-xl font-black">
                            {lang === "vi" ? item.nameVi : item.name}
                          </h2>
                        </div>
                      </div>
                      <span className="px-3 py-1 rounded-full bg-amber-400 text-slate-950 font-mono font-black text-sm">
                        🪙 {item.price}
                      </span>
                    </div>

                    <p className="text-sm sm:text-base opacity-90">
                      {lang === "vi" ? item.descriptionVi : item.description}
                    </p>

                    <div className="flex items-center justify-between gap-3 pt-2 border-t border-slate-700/40">
                      <span className="text-xs text-emerald-400 font-bold truncate">
                        {item.perk}
                      </span>
                      <button
                        onClick={() => buyShopItem(item)}
                        disabled={owned}
                        {...guideProps(`Exchange ${item.price} K-Coins to unlock ${item.name}.`)}
                        className={`px-4 py-2 rounded-xl font-black text-sm shrink-0 cursor-pointer ${
                          owned
                            ? "bg-emerald-500/25 text-emerald-300 border border-emerald-400/40 cursor-default"
                            : "bg-amber-400 hover:bg-amber-300 text-slate-950 shadow"
                        }`}
                      >
                        {owned ? "Equipped ✓" : `Unlock (${item.price} XP)`}
                      </button>
                    </div>
                  </div>
                );
              })()}
            </div>
          )}
        </section>
      </main>

      {/* 3. BOTTOM BAR: DEDICATED BELOW-MENU ON-HOVER GUIDE ZONE (>=14px) + WATERMARK */}
      <footer
        className={`flex-none px-4 py-2 border-t flex items-center justify-between gap-4 ${
          isDarkMode
            ? "bg-[#0B1120] border-slate-800 text-slate-200"
            : "bg-white border-slate-200 text-slate-800"
        }`}
      >
        <div className="flex items-center gap-2 min-w-0 flex-1">
          <span className="px-2 py-0.5 rounded-md bg-amber-400/20 text-amber-400 font-mono text-xs font-black shrink-0">
            GUIDE
          </span>
          <p className="text-sm sm:text-base font-semibold truncate">{hoverGuide}</p>
        </div>
        <div className="text-xs font-mono opacity-75 shrink-0">
          @2026 Developed by MrLuke1618.
        </div>
      </footer>

      {/* MODALS: BubblePop, Help, Parent, [P] Dev Sandbox */}
      {showGameModal && (
        <div className="fixed inset-0 bg-black/75 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="max-w-2xl w-full rounded-3xl overflow-hidden border-2 border-amber-400 bg-[#0D1425]">
            <BubblePopGame
              isDarkMode={isDarkMode}
              hasBubbleSoundPack={purchasedItems.includes("bubble-sound-pack")}
              onComplete={(restored) => {
                setProgress((prev) => ({
                  ...prev,
                  energy: Math.min(100, prev.energy + restored),
                  coins: prev.coins + 25,
                }));
                playSynthSound("levelUp");
              }}
              onClose={() => setShowGameModal(false)}
            />
          </div>
        </div>
      )}

      {showHelpModal && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className={`max-w-lg w-full rounded-3xl p-5 border-2 ${cardSurface}`}>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-lg font-black">🚀 Explorer Quick Guide</h3>
              <button
                onClick={() => setShowHelpModal(false)}
                className="px-2.5 py-1 rounded-lg bg-slate-800 text-white text-xs font-bold cursor-pointer"
              >
                Close
              </button>
            </div>
            <ul className="space-y-2 text-sm">
              <li>• <b>Orbit Map & Carousel:</b> Browse all 10 planets (Units 1–18) one by one.</li>
              <li>• <b>Kokoro Stage:</b> Watch Kokoro react live and click <b>🔊 Listen</b> for 2-line karaoke subtitles.</li>
              <li>• <b>Earn XP & K-Coins:</b> Solve Grammar (+50), Science/Math Labs (+100), and Exams (+150).</li>
              <li>• <b>Hotkeys:</b> Press <b>[P]</b> for Dev Sandbox · Press <b>[F10]</b> to return to Portfolio.</li>
            </ul>
          </div>
        </div>
      )}

      {showParentModal && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className={`max-w-xl w-full rounded-3xl p-5 border-2 ${cardSurface}`}>
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Sliders className="w-4 h-4 text-sky-400" />
                <h3 className="text-base font-black">Parent Gateway</h3>
              </div>
              <button
                onClick={() => {
                  setShowParentModal(false);
                  setIsParentUnlocked(false);
                }}
                className="px-2.5 py-1 rounded-lg bg-slate-800 text-white text-xs font-bold cursor-pointer"
              >
                Close
              </button>
            </div>

            {!isParentUnlocked ? (
              <form onSubmit={unlockParentDashboard} className="space-y-3">
                <p className="text-sm">
                  Solve to unlock: <b>{parentMathQuiz.expression} = ?</b>
                </p>
                <div className="flex gap-2">
                  <input
                    type="number"
                    value={parentAnswer}
                    onChange={(e) => setParentAnswer(e.target.value)}
                    placeholder="Answer..."
                    className="flex-1 px-3 py-2 rounded-xl border border-slate-600 bg-slate-900/60 text-sm"
                    required
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-xl bg-amber-400 text-slate-950 font-black text-xs cursor-pointer"
                  >
                    Unlock
                  </button>
                </div>
                {parentError && <p className="text-xs text-rose-400 font-bold">{parentError}</p>}
              </form>
            ) : (
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs bg-emerald-500/15 border border-emerald-400/40 p-2.5 rounded-xl">
                  <span className="flex items-center gap-1.5 font-bold text-emerald-400">
                    <CheckCircle2 className="w-4 h-4" />
                    {progress.coins} XP · {progress.completedQuests.length} Quests · {historyLogs.length} Logs
                  </span>
                  <button
                    onClick={generateParentReport}
                    className="px-2 py-1 rounded-lg bg-slate-800 text-white font-bold flex items-center gap-1 cursor-pointer"
                  >
                    <RefreshCw className={`w-3 h-3 ${generatingReport ? "animate-spin" : ""}`} />
                    Refresh
                  </button>
                </div>

                <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-700 text-xs max-h-36 overflow-y-auto no-scrollbar whitespace-pre-line">
                  {parentReport || "Generating summary..."}
                </div>

                <div className="flex items-center justify-between gap-2">
                  <div className="flex gap-2">
                    <button
                      onClick={() => downloadReportFile("md")}
                      className="px-3 py-1.5 rounded-xl bg-sky-500 text-slate-950 font-black text-xs cursor-pointer"
                    >
                      Export .MD
                    </button>
                    <button
                      onClick={() => downloadReportFile("txt")}
                      className="px-3 py-1.5 rounded-xl bg-amber-400 text-slate-950 font-black text-xs cursor-pointer"
                    >
                      Export .TXT
                    </button>
                  </div>
                  {!confirmReset ? (
                    <button
                      onClick={() => setConfirmReset(true)}
                      className="px-3 py-1.5 rounded-xl bg-rose-600 text-white font-black text-xs cursor-pointer"
                    >
                      Reset Progress
                    </button>
                  ) : (
                    <button
                      onClick={() => {
                        setProgress({
                          energy: 100,
                          coins: 0,
                          completedQuests: [],
                          focusScore: 100,
                          status: "Active",
                        });
                        setPurchasedItems([]);
                        setBestTestScore(0);
                        setHistoryLogs([]);
                        setConfirmReset(false);
                        setShowParentModal(false);
                      }}
                      className="px-3 py-1.5 rounded-xl bg-red-700 text-white font-black text-xs cursor-pointer"
                    >
                      Confirm Reset
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* [P] DEV-00 SANDBOX */}
      {showDevSandbox && (
        <div className="fixed inset-0 bg-black/75 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className={`max-w-md w-full rounded-3xl p-5 border-2 border-amber-400 ${cardSurface}`}>
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2 font-mono font-black text-amber-400">
                <Wrench className="w-4 h-4" />
                <span>DEV-00 QA SANDBOX [P]</span>
              </div>
              <button
                onClick={() => setShowDevSandbox(false)}
                className="px-2.5 py-1 rounded-lg bg-slate-800 text-white text-xs font-bold cursor-pointer"
              >
                Close
              </button>
            </div>
            <div className="grid grid-cols-2 gap-2 text-xs font-bold">
              <button
                onClick={() => {
                  setProgress((p) => ({ ...p, coins: p.coins + 100, energy: 100 }));
                  playSynthSound("levelUp");
                }}
                className="p-2.5 rounded-xl bg-emerald-500 text-slate-950 cursor-pointer"
              >
                +100 XP & Full Energy
              </button>
              <button
                onClick={() => speakBalancedText("Kokoro sandbox voice test with balanced two line subtitles.", "en-US")}
                className="p-2.5 rounded-xl bg-sky-500 text-slate-950 cursor-pointer"
              >
                Test Karaoke Voice
              </button>
              {(["idle", "speaking", "loading", "correct", "wrong"] as KokoroMood[]).map((m) => (
                <button
                  key={m}
                  onClick={() => setKokoroMood(m)}
                  className="p-2 rounded-xl bg-slate-800 text-white border border-slate-600 cursor-pointer uppercase"
                >
                  Mood: {m}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
