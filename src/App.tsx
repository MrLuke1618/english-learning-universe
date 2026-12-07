import React, { useState, useEffect, useRef, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Sparkles,
  Trophy,
  Zap,
  BookOpen,
  Search,
  CheckCircle2,
  HelpCircle,
  MessageSquare,
  AlertCircle,
  Menu,
  ChevronLeft,
  ChevronRight,
  TrendingUp,
  Award,
  Volume2,
  Lock,
  Compass,
  FileText,
  User,
  Activity,
  Smile,
  RefreshCw,
  Send,
  Sliders,
  Eye,
  Info,
  Sun,
  Moon,
  Facebook,
  Youtube,
  ShoppingBag,
  RotateCcw,
  Star,
  Check,
  Trash
} from "lucide-react";

import { playSynthSound } from "./components/SoundHelper";
import BubblePopGame from "./components/BubblePopGame";
import { VOCABULARY_DB, GRAMMAR_QUESTIONS, LAB_EXPERIMENTS } from "./data";
import { UserProgress, VocabularyWord, GrammarErrorQuestion, LabExperiment, ChatMessage } from "./types";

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
    descriptionVi: "Mở khoá áo phi hành gia lấp lánh và các lời học tập vui nhộn từ Buddy!",
    price: 80,
    emoji: "🚀👨‍🚀",
    category: "Giao diện",
    perk: "Buddy khoác bộ đồ không gian siêu bảnh khi bé chat!"
  },
  {
    id: "detective-badge",
    name: "Master Detective Medal",
    nameVi: "Huy Chương Thám Tử Trưởng Gia",
    description: "Adds a special sparkling badge next to Khang's rank symbol.",
    descriptionVi: "Huy chương lấp lánh quyền lực đặc sắc hiển thị ngay cạnh tên của Khang!",
    price: 45,
    emoji: "🏆🕵️‍♂️",
    category: "Hạng hiệu",
    perk: "Đính huy hiệu Detective vàng rực rỡ tại thanh tiêu đề!"
  },
  {
    id: "science-lens",
    name: "Quantum Microscope",
    nameVi: "Kính Lượng Tử Hoá Học",
    description: "Unlocks full interactive insights on plants leaf molecular screens.",
    descriptionVi: "Trang bị cho Khang chiếc kính phóng cực đại để soi kĩ lá cây tại Khang's Lab!",
    price: 100,
    emoji: "🔬🔮",
    category: "Thám hiểm",
    perk: "Đại thám tử được nhận kính lúp lượng tử để mở rộng tri thức!"
  },
  {
    id: "double-energy-elixir",
    name: "Super Cosmic Lemonade",
    nameVi: "Nước Chanh Vũ Trụ Hồi Năng Lượng",
    description: "Drinks to instantly replenish 100% of study energy!",
    descriptionVi: "Uống vào giúp Khang hồi phục ngay lập tức 100% Năng Lượng để tiếp tục!",
    price: 30,
    emoji: "🍹⚡",
    category: "Năng lượng",
    perk: "Hồi ngay 100% Khí thế & Năng lượng học tập!"
  },
  {
    id: "bubble-sound-pack",
    name: "Super Pop Bubble Sound Pack",
    nameVi: "Gói Phím Bong Bóng Âm Thanh Vui Tai",
    description: "Enables multi-chord pop notes for maximum sensory satisfaction.",
    descriptionVi: "Mở khoá âm hưởng bóp bong bóng xả stress đa âm giai đa tầng cực vui nhộn!",
    price: 40,
    emoji: "🫧🎵",
    category: "Xả stress",
    perk: "Bóp bong bóng phát âm thanh piano vui tai bập bùng!"
  },
  {
    id: "degree-certificate",
    name: "Oxford Level 1 Graduation Certificate",
    nameVi: "Bằng Thủ Khoa Chuyên Education",
    description: "Printable high-resolution certificate custom signed for Khang's Wall!",
    descriptionVi: "Bằng vinh danh sắc nét, đề tên Khang có chữ ký đặc biệt của Chuyên Education!",
    price: 150,
    emoji: "📜🎖️",
    category: "Chứng chỉ",
    perk: "Ba mẹ có thể tải ảnh chụp sắc nét về in ra treo góc học tập!"
  }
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
    questionVi: "Khang và Buddy _____ đang thả diều với nhau trên thung lũng lộng gió.",
    options: ["am", "is", "are"],
    answerIndex: 2,
    explanation: "Vì hai người trở lên 'Khang and Buddy' (Số nhiều) nên ta dùng động từ to-be là 'are'!",
    emoji: "🪁"
  },
  {
    id: "t2",
    type: "science",
    question: "Which green tool (kitchen part) in a tree leaf cooks plant food?",
    questionVi: "Thành phần sắc tố diệp lục xanh mướt nào của lá cây giúp hấp thu nắng để tự nấu tinh bột?",
    options: ["Chlorophyll (Chất diệp lục)", "Sticky Roots (Rễ cây hút nước)", "Stems (Thân cây nâng đỡ)"],
    answerIndex: 0,
    explanation: "Chính là diệp lục (Chlorophyll) giúp lá đóng vai trò như chiếc nhà bếp nấu ăn tuyệt vời!",
    emoji: "🍃"
  },
  {
    id: "t3",
    type: "math",
    question: "How many straight sides does a PENTAGON has?",
    questionVi: "Bé hãy đếm xem hình ngũ giác PENTAGON dùng làm cửa phi hành vũ trụ có bao nhiêu cạnh?",
    options: ["4 sides (Bốn cạnh)", "5 sides (Năm cạnh)", "6 sides (Sáu cạnh)"],
    answerIndex: 1,
    explanation: "Ngũ giác có tên gọi là PENTAGON nghĩa là có đúng 5 cạnh bằng nhau liên tiếp ráp thành!",
    emoji: "📐"
  },
  {
    id: "t4",
    type: "science",
    question: "Unlike poles of two magnets (North + South) will:",
    questionVi: "Khi đưa hai CỰC KHÁC nhau của nam châm (như Nam và Bắc) lại gần thì:",
    options: ["Repel each other (Đẩy nhau ra xa)", "Attract each other (Hút chặt lấy nhau)", "Explode directly (Nam châm phát nổ)"],
    answerIndex: 1,
    explanation: "Quy luật nam châm là: Khác cực thì hút (opposite poles attract), cùng cực thì đẩy (like poles repel)!",
    emoji: "🧲"
  },
  {
    id: "t5",
    type: "vocab",
    question: "What is the slow-moving pet with a hard shell from Oxford Discover 1?",
    questionVi: "Con vật bò trên cạn thong thả đội chiếc mai cứng cực kỳ quen thuộc trong sách là gì?",
    options: ["Opossum (Thú túi)", "Tortoise (Rùa cạn)", "Sneakers (Giày thể thao)"],
    answerIndex: 1,
    explanation: "Chính là bạn rùa cạn thân yêu Tortoise ngủ đông siêu kỹ!",
    emoji: "🐢"
  }
];

const UNIT_METADATA: { [key: string]: { title: string; emoji: string; color: string } } = {
  "Unit 1": { title: "Family & Relationships", emoji: "👪", color: "from-blue-500/10 to-blue-600/10 text-blue-600 dark:text-blue-300 border-blue-200" },
  "Unit 2": { title: "Pets & Lovely Animals", emoji: "🐢", color: "from-emerald-500/10 to-emerald-600/10 text-emerald-600 dark:text-emerald-300 border-emerald-200" },
  "Unit 3": { title: "Colors & Bright Lights", emoji: "👥", color: "from-purple-500/10 to-purple-600/10 text-purple-600 dark:text-purple-300 border-purple-200" },
  "Unit 4": { title: "Daily Items & Clothing", emoji: "👟", color: "from-amber-500/10 to-amber-600/10 text-amber-600 dark:text-amber-300 border-amber-200" },
  "Unit 5": { title: "Wild Nature & Habitats", emoji: "🦡", color: "from-teal-500/10 to-teal-600/10 text-teal-600 dark:text-teal-300 border-teal-200" },
  "Unit 6": { title: "Daily Fun Activities", emoji: "🌳", color: "from-lime-500/10 to-lime-600/10 text-lime-600 dark:text-lime-300 border-lime-200" },
  "Unit 7": { title: "Weather & Wild Seasons", emoji: "☁️", color: "from-sky-500/10 to-sky-600/10 text-sky-600 dark:text-sky-300 border-sky-200" },
  "Unit 8": { title: "Hobbies & Outdoor Play", emoji: "🪁", color: "from-rose-500/10 to-rose-600/10 text-rose-600 dark:text-rose-300 border-rose-200" },
  "Unit 9": { title: "School & Multiplication", emoji: "➕", color: "from-indigo-500/10 to-indigo-600/10 text-indigo-600 dark:text-indigo-300 border-indigo-200" },
  "Unit 10": { title: "Delicious Food", emoji: "🥑", color: "from-yellow-500/10 to-yellow-600/10 text-yellow-600 dark:text-yellow-300 border-yellow-200" },
  "Unit 11": { title: "Community & Support", emoji: "🍎", color: "from-violet-500/10 to-violet-600/10 text-violet-600 dark:text-violet-300 border-violet-200" },
  "Unit 12": { title: "Market Wonders", emoji: "🥪", color: "from-pink-500/10 to-pink-600/10 text-pink-600 dark:text-pink-300 border-pink-200" },
  "Unit 13": { title: "Apartments & Living", emoji: "🏢", color: "from-cyan-500/10 to-cyan-600/10 text-cyan-600 dark:text-cyan-300 border-cyan-200" },
  "Unit 14": { title: "Grand Museum Tour", emoji: "🏛️", color: "from-amber-600/10 to-yellow-700/10 text-yellow-700 dark:text-amber-300 border-amber-300" },
  "Unit 15": { title: "Musical Instruments", emoji: "🎵", color: "from-rose-500/10 to-purple-600/10 text-purple-650 dark:text-purple-300 border-purple-200" },
  "Unit 16": { title: "Loud Concert on Stage", emoji: "🎸", color: "from-sky-600/10 to-indigo-700/10 text-indigo-700 dark:text-sky-300 border-sky-200" },
  "Unit 17": { title: "Plants Secret Kitchen", emoji: "🍃", color: "from-emerald-600/10 to-lime-700/10 text-emerald-700 dark:text-emerald-300 border-emerald-300" },
  "Unit 18": { title: "Healthy Body Movements", emoji: "🐕", color: "from-orange-600/10 to-red-700/10 text-red-700 dark:text-orange-350 border-orange-200" },
};

const getUnitData = (unitKey: string) => {
  if (UNIT_METADATA[unitKey]) return UNIT_METADATA[unitKey];
  // Extract number if formatted as Unit X
  const match = unitKey.match(/Unit\s+(\d+)/i);
  if (match) {
    return {
      title: `Chương Học Tập Số ${match[1]}`,
      emoji: "📖",
      color: "from-amber-500/10 to-amber-600/10 text-amber-600 dark:text-amber-300 border-amber-200"
    };
  }
  return {
    title: unitKey,
    emoji: "🧙‍♂️",
    color: "from-amber-500/10 to-amber-600/10 text-amber-600 dark:text-amber-300 border-amber-200"
  };
};

export default function App() {
  // Global States
  const [progress, setProgress] = useState<UserProgress>(() => {
    const saved = localStorage.getItem("khang_universe_progress");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        // Force reset if legacy precompleted progress resides
        if (parsed.coins === 1250) {
          return {
            energy: 100,
            coins: 0,
            completedQuests: [],
            focusScore: 100,
            status: "Active"
          };
        }
        // Force 100% energy on app start/load as requested
        return {
          ...parsed,
          energy: 100
        };
      } catch (e) {
         // ignore
      }
    }
    return {
      energy: 100,
      coins: 0,
      completedQuests: [],
      focusScore: 100,
      status: "Active"
    };
  });

  const [currentTab, setCurrentTab] = useState<"map" | "vocab" | "grammar" | "lab" | "buddy" | "shop" | "simulation" | "creative">("map");
  const [selectedUnitForView, setSelectedUnitForView] = useState<string | null>(null);
  const [selectedWord, setSelectedWord] = useState<VocabularyWord | null>(VOCABULARY_DB[0]);
  const [wordSearch, setWordSearch] = useState("");

  // Creative Sentence Crafting States
  const [creativeSentence, setCreativeSentence] = useState("");
  const [creativeTargetWord, setCreativeTargetWord] = useState("Tortoise");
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
  const [selectedUnitGroup, setSelectedUnitGroup] = useState<string>("all");

  // Extra AI Vocabulary (Oxford Discover+ expansion pool)
  const [extraVocabList, setExtraVocabList] = useState<VocabularyWord[]>(() => {
    try {
      const saved = localStorage.getItem("khang_universe_extra_vocab");
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  });

  const [isExpandingVocab, setIsExpandingVocab] = useState(false);
  const [expandedVocabAlert, setExpandedVocabAlert] = useState<string | null>(null);
  const [isAdvancedTestMode, setIsAdvancedTestMode] = useState(() => {
    const saved = localStorage.getItem("khang_universe_adv_mode");
    return saved === "true";
  });

  useEffect(() => {
    localStorage.setItem("khang_universe_extra_vocab", JSON.stringify(extraVocabList));
  }, [extraVocabList]);

  useEffect(() => {
    localStorage.setItem("khang_universe_adv_mode", String(isAdvancedTestMode));
  }, [isAdvancedTestMode]);

  // Unified list of vocab (static db + dynamic extra)
  const combinedVocab = useMemo(() => {
    const seen = new Set<string>();
    const merged: VocabularyWord[] = [];
    
    // Add extra vocab first
    extraVocabList.forEach(item => {
      seen.add(item.word.toLowerCase());
      merged.push(item);
    });
    
    VOCABULARY_DB.forEach(item => {
      if (!seen.has(item.word.toLowerCase())) {
        seen.add(item.word.toLowerCase());
        merged.push(item);
      }
    });
    
    return merged;
  }, [extraVocabList]);

  // Dynamically obtain and sort all available Unit labels
  const allUnitsList = useMemo(() => {
    const unitsSet = new Set<string>();
    combinedVocab.forEach((item) => {
      const match = item.topic.match(/Unit\s+(\d+)/i);
      if (match) {
        unitsSet.add(`Unit ${match[1]}`);
      } else {
        unitsSet.add(item.topic);
      }
    });
    return Array.from(unitsSet).sort((a, b) => {
      const matchA = a.match(/Unit\s+(\d+)/i);
      const matchB = b.match(/Unit\s+(\d+)/i);
      if (matchA && matchB) {
        return parseInt(matchA[1], 10) - parseInt(matchB[1], 10);
      }
      return a.localeCompare(b);
    });
  }, [combinedVocab]);

  // Science Microscope Perk States
  const [microscopeZoom, setMicroscopeZoom] = useState<number>(100);
  const [microscopeTarget, setMicroscopeTarget] = useState<"leaf" | "water" | "magnet">("leaf");

  // Shop & Simulation States
  const [purchasedItems, setPurchasedItems] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem("khang_universe_purchased");
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("khang_universe_purchased", JSON.stringify(purchasedItems));
  }, [purchasedItems]);

  const [shopToast, setShopToast] = useState<{ type: "success" | "error"; text: string } | null>(null);

  // Simulation test states
  const [isTestActive, setIsTestActive] = useState(false);
  const [testCurrentIndex, setTestCurrentIndex] = useState(0);
  const [testSelectedOption, setTestSelectedOption] = useState<number | null>(null);
  const [testScore, setTestScore] = useState(0);
  const [testCompleted, setTestCompleted] = useState(false);
  const [testAttempts, setTestAttempts] = useState<number[]>([]); // indexes of correct ones
  const [bestTestScore, setBestTestScore] = useState<number>(() => {
    const saved = localStorage.getItem("khang_universe_best_score");
    return saved ? parseInt(saved, 10) : 0;
  });

  // Grammar Detective State
  const [grammarIndex, setGrammarIndex] = useState(0);
  const [selectedGrammarOption, setSelectedGrammarOption] = useState<string | null>(null);
  const [answeredGrammar, setAnsweredGrammar] = useState(false);
  const [isGrammarCorrect, setIsGrammarCorrect] = useState(false);
  const [grammarAttempts, setGrammarAttempts] = useState(0);

  // Lab Experiment State
  const [currentLabIndex, setCurrentLabIndex] = useState(0);
  const [selectedLabOption, setSelectedLabOption] = useState<number | null>(null);
  const [answeredLab, setAnsweredLab] = useState(false);
  const [isLabCorrect, setIsLabCorrect] = useState(false);
  const [solvedLabs, setSolvedLabs] = useState<string[]>([]);
  const [labWordHovered, setLabWordHovered] = useState<VocabularyWord | null>(null);

  // Chat Buddy State
  const [messages, setMessages] = useState<ChatMessage[]>(() => {
    return [
      {
        id: "msg-init",
        role: "model",
        text: "Hello Khang! I am Buddy, your learning adventure companion! 🌟 [Tiếng Ting!]\n\nAre you ready to explore science, math, and win tons of Khang-coins today? Ask me any 'Why' question, and we'll solve it together!\n\n(Chào Khang! Tớ là Buddy, người bạn thám hiểm của cậu đây! Cậu có câu hỏi 'Tại sao' nào thú vị hôm nay không?)",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ];
  });
  const [chatInput, setChatInput] = useState("");
  const [isChatLoading, setIsChatLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  // Parent Gateway
  const [isParentUnlocked, setIsParentUnlocked] = useState(false);
  const [showParentModal, setShowParentModal] = useState(false);
  const [showGameModal, setShowGameModal] = useState(false);
  const [showHelpModal, setShowHelpModal] = useState(false);
  const [parentAnswer, setParentAnswer] = useState("");
  const [parentError, setParentError] = useState("");
  const [parentReport, setParentReport] = useState("");
  const [generatingReport, setGeneratingReport] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const [parentMathQuiz, setParentMathQuiz] = useState<{ question: string; expression: string; answer: string }>({
    question: "7 nhân 8",
    expression: "7 x 8",
    answer: "56"
  });

  // History logs for MD / TXT download
  const [historyLogs, setHistoryLogs] = useState<{
    type: string;
    question: string;
    userAnswer: string;
    correctAnswer: string;
    isCorrect: boolean;
    timestamp: string;
  }[]>(() => {
    try {
      const saved = localStorage.getItem("khang_universe_history_logs");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("khang_universe_history_logs", JSON.stringify(historyLogs));
  }, [historyLogs]);

  const initParentMathQuiz = () => {
    const num1 = Math.floor(Math.random() * 4) + 6; // 6 to 9
    const num2 = Math.floor(Math.random() * 7) + 6; // 6 to 12
    setParentMathQuiz({
      question: `${num1} nhân ${num2}`,
      expression: `${num1} x ${num2}`,
      answer: String(num1 * num2)
    });
    setParentAnswer("");
    setParentError("");
  };

  useEffect(() => {
    initParentMathQuiz();
  }, []);

  // Active Theme / Dark Mode state
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    const saved = localStorage.getItem("khang_universe_darkmode");
    return saved !== "false";
  });

  const toggleTheme = () => {
    playSynthSound("click");
    setIsDarkMode((prev) => !prev);
  };

  useEffect(() => {
    localStorage.setItem("khang_universe_darkmode", String(isDarkMode));
  }, [isDarkMode]);

  // Save Progress to Local Storage
  useEffect(() => {
    localStorage.setItem("khang_universe_progress", JSON.stringify(progress));
  }, [progress]);

  // Handle auto-scroll to latest chat message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Periodic energy & focus updates to simulate realistic operation
  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        let nextEnergy = prev.energy - 1;
        let nextStatus = prev.status;
        
        if (nextEnergy <= 25) {
          nextEnergy = 25; // keep some energy but warn
          nextStatus = "Distracted";
        }

        return {
          ...prev,
          energy: nextEnergy,
          status: nextStatus
        };
      });
    }, 60000); // decrease energy every minute

    return () => clearInterval(timer);
  }, []);

  // Play audio sound for specific state changes
  const handleTabChange = (tab: "map" | "vocab" | "grammar" | "lab" | "buddy" | "shop" | "simulation") => {
    playSynthSound("click");
    setCurrentTab(tab);
  };

  const handleWordSelect = (word: VocabularyWord) => {
    playSynthSound("click");
    setSelectedWord(word);
  };

  // Helper mock pronunciation
  const speakWord = (text: string) => {
    playSynthSound("attention");
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'en-US';
      utterance.rate = 0.85;
      window.speechSynthesis.speak(utterance);
    }
  };

  const speakBoth = (word: string, sentence: string) => {
    playSynthSound("attention");
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const u1 = new SpeechSynthesisUtterance(word);
      u1.lang = 'en-US';
      u1.rate = 0.85;
      
      const u2 = new SpeechSynthesisUtterance(sentence);
      u2.lang = 'en-US';
      u2.rate = 0.82;
      
      window.speechSynthesis.speak(u1);
      window.speechSynthesis.speak(u2);
    }
  };

  const parseAssociation = (association: string) => {
    if (!association) return { english: "", vietnamese: "" };
    
    // Regex matches the first emoji or standard Vietnamese text character
    const vietnameseOrEmojiRegex = /[\u{1F300}-\u{1F9FF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]|[áàảãạăắằẳẵặâấầẩẫậéèẻẽẹêếềểễệíìỉĩịóòỏõọôốồổỗộơớờởỡợúùủũụưứừửữựýỳỷỹỵđ]/iu;
    const match = association.match(vietnameseOrEmojiRegex);
    
    if (match && match.index !== undefined && match.index > 3) {
      const english = association.substring(0, match.index).trim();
      const vietnamese = association.substring(match.index).trim();
      return { english, vietnamese };
    }
    return { english: "", vietnamese: association };
  };

  const getEnglishDefinitionForWord = (wordItem: VocabularyWord) => {
    const parsed = parseAssociation(wordItem.association);
    if (parsed.english && parsed.english.length > 5) {
      return parsed.english;
    }
    
    const defaultDefinitions: Record<string, string> = {
      "Father": "A male parent who protects and loves his children.",
      "Mother": "A female parent who cares for and guides her children.",
      "Brother": "A boy or man who shares the same parents.",
      "Sister": "A girl or woman who shares the same parents.",
      "Aunt": "The sister of your father or mother.",
      "Uncle": "The brother of your father or mother.",
      "Elephant": "A very large gray animal with big ears and a long trunk.",
      "Hamster": "A small furry mouse-like pet with chubby cheeks.",
      "Goldfish": "A small shiny orange fish kept in bowls or reefs.",
      "Bird": "A small animal with feathers and wings that can fly.",
      "Lizard": "A small crawling reptile with a long tail and scaly skin.",
      "Kitten": "A cute young baby cat that loves to play with yarn.",
      "Yellow": "The bright color of lemons, sunflowers, and sunshine.",
      "Red": "The warm color of ripe cherries, strawberries, and fire.",
      "Blue": "The calm color of the sky and the deep ocean.",
      "Purple": "The royal color of sweet grapes and lavender flowers.",
      "Brown": "The earthy color of chocolates, wood, and tree barks.",
      "White": "The clean color of milk, snow, and soft clouds.",
      "Gray": "The cool color of storm clouds and giant elephants.",
      "Light": "The brightness that comes from stars, lamps, or the sun.",
      "Dark": "The cold absence of light when night falls down.",
      "Mix": "To blend different colors or ingredients together.",
      "Mural": "A very large painting painted directly on a wall.",
      "Ocean": "A giant body of saltwater that covers most of the Earth.",
      "Jellyfish": "A clear glowing sea creature that floats in the deep water.",
      "T-shirt": "A simple comfortable short-sleeved cotton shirt.",
      "Jacket": "A warm coat worn to protect from cold winds and rains.",
      "Hat": "A stylish head covering worn for sun protection or fashion.",
      "Eagle": "A powerful bird of prey with magnificent eyesight and wings.",
      "Chick": "A cute small baby chicken newly hatched from its shell.",
      "Crab": "A sea animal with ten legs and two large pincers.",
      "Mouse": "A tiny active animal with a long tail and round ears.",
      "Woods": "A beautiful small forest filled with tall oak trees.",
      "Pond": "A small calm lake where frogs live and lily pads float.",
      "Hive": "A dome-shaped home where bees live and make sweet honey.",
      "Teach": "To share knowledge and help a student learn new skills.",
      "Take care of": "To look after and protect someone or something.",
      "Take a nap": "To have a short sweet rest or sleep during the daytime.",
    };
    
    return defaultDefinitions[wordItem.word] || `Our vocabulary term referring to ${wordItem.meaning.toLowerCase()}.`;
  };

  // Dynamic Test Question Generator matching standard or custom-expanded dictionary
  const dynamicTestQuestions = useMemo(() => {
    if (!isAdvancedTestMode) {
      return TEST_QUESTIONS;
    }
    
    const advancedPool: TestQuestion[] = [
      {
        id: "adv1",
        type: "grammar",
        question: "By the time Khang finishes, the plants _____ absorbed nutrition.",
        questionVi: "Trực giác khoa học của Khang: Các chùm rễ cây _____ hấp thu xong dưỡng chất khi ngày mới bắt đầu?",
        options: ["has", "have", "is"],
        answerIndex: 1,
        explanation: "Chủ từ số nhiều 'The plants' đi kèm với 'have' cho thì hoàn thành cực kỳ chuẩn xác!",
        emoji: "🌱"
      },
      {
        id: "adv2",
        type: "science",
        question: "What is the science process 'Photosynthesis' in green leaves?",
        questionVi: "Hiện tượng khoa học 'Photosynthesis' của lá cây tế bào diệp lục là gì?",
        options: ["Making food from sunlight (Nấu thức ăn từ ánh mặt trời)", "Drinking soil water only (Chỉ uống nước từ đất)", "Shedding leaves in winter (Rụng lá vào mùa đông)"],
        answerIndex: 0,
        explanation: "Photosynthesis chính là quá trình quang hợp - tế bào lá cây chuyển hoá ánh sáng thành tinh bột nuôi thân cây dẻo dai!",
        emoji: "🍃"
      },
      {
        id: "adv3",
        type: "math",
        question: "Solve the science-math problem: 12 multiplied by 5 is equal to:",
        questionVi: "Bài toán mật mã thám hiểm: 12 nhân với 5 bằng bao nhiêu?",
        options: ["50", "60", "70"],
        answerIndex: 1,
        explanation: "Phép nhân 12 x 5 có kết qủa tuyệt đối bằng 60 mã lực!",
        emoji: "🔢"
      },
      {
        id: "adv4",
        type: "science",
        question: "What protective envelope surrounding Earth blocks cosmic rays?",
        questionVi: "Bầu khí quyển bảo vệ Trái Đất của chúng ta được gọi là gì?",
        options: ["Atmosphere (Khí quyển)", "Biosphere (Sinh quyển)", "Hydrosphere (Thủy quyển)"],
        answerIndex: 0,
        explanation: "Atmosphere là bầu khí quyển bao quanh Trái Đất đóng vai trò như lá chắn phi thường chặn thiên thạch và tia cực độc!",
        emoji: "☁️"
      },
      {
        id: "adv5",
        type: "vocab",
        question: "Which term describes 'active at night' like owls or opossums?",
        questionVi: "Thuật ngữ sinh học chỉ động vật hoạt động tìm mồi về đêm (như cú và chồn opossum)?",
        options: ["Diurnal (Ban ngày)", "Nocturnal (Hoạt động đêm)", "Herbivore (Ăn cỏ)"],
        answerIndex: 1,
        explanation: "Nocturnal chính là động vật hoạt động chuyên biệt về ban đêm!",
        emoji: "🦉"
      }
    ];

    if (extraVocabList.length > 0) {
      const shuffledExtra = [...extraVocabList].sort(() => 0.5 - Math.random()).slice(0, 2);
      
      const customQuestions: TestQuestion[] = shuffledExtra.map((item) => {
        const otherMeanings = VOCABULARY_DB
          .filter(v => v.word !== item.word)
          .sort(() => 0.5 - Math.random())
          .slice(0, 2)
          .map(v => v.meaning);
        
        const correctOption = `${item.word} (${item.meaning})`;
        const wrongOption1 = otherMeanings[0] ? `${otherMeanings[0]}` : "Vật phẩm trang trí";
        const wrongOption2 = otherMeanings[1] ? `${otherMeanings[1]}` : "Thiết bị thám hiểm";
        
        const optionsList = [correctOption, wrongOption1, wrongOption2];
        const shuffledOptions = [...optionsList].sort(() => 0.5 - Math.random());
        const ansIdx = shuffledOptions.indexOf(correctOption);
        
        return {
          id: `custom-q-${item.word}`,
          type: "vocab",
          question: `What is the scientific or advanced meaning of "${item.word}"?`,
          questionVi: `Từ vựng nâng cao "${item.word}" đã học từ hệ thống AI có ý nghĩa gì dưới đây?`,
          options: shuffledOptions,
          answerIndex: ansIdx,
          explanation: `Rất giỏi! "${item.word}" chính là "${item.meaning}". Mẹo nhớ: ${item.association.split(".").slice(-1)[0] || item.association}`,
          emoji: "✨"
        };
      });

      return [...customQuestions, ...advancedPool].slice(0, 5);
    }

    return advancedPool;
  }, [isAdvancedTestMode, extraVocabList]);

  const expandVocabularyAI = async (topic: string) => {
    if (isExpandingVocab) return;
    setIsExpandingVocab(true);
    setExpandedVocabAlert(null);
    playSynthSound("click");
    
    try {
      const resp = await fetch("/api/vocabulary/expand", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topic })
      });
      const data = await resp.json();
      if (resp.ok && Array.isArray(data.words) && data.words.length > 0) {
        const isDuplicate = (w: string) => 
          extraVocabList.some(item => item.word.toLowerCase() === w.toLowerCase()) ||
          VOCABULARY_DB.some(item => item.word.toLowerCase() === w.toLowerCase());
          
        const newUniqueWords = data.words.filter((w: any) => !isDuplicate(w.word));
        
        if (newUniqueWords.length > 0) {
          setExtraVocabList(prev => [...newUniqueWords, ...prev]);
          playSynthSound("levelUp");
          setExpandedVocabAlert(`CHÚC MỪNG KHANG! Trợ lý Buddy AI đã mở rộng thành công +3 từ vựng nâng cao về chủ đề [${topic}]: ${newUniqueWords.map((w: any) => w.word).join(", ")}. Các thẻ vàng lấp lánh đã được xếp gọn gàng vào khay gỗ thám hiểm của con!`);
          setSelectedWord(newUniqueWords[0]);
        } else {
          playSynthSound("success");
          setExpandedVocabAlert(`Chủ đề [${topic}] đã được mở rộng tối đa rồi thám tử ơi! Hãy thử ôn tập các thẻ vàng trong Khay Gốc nhé.`);
        }
      } else {
        throw new Error(data.error || "Failed key expansion");
      }
    } catch (err: any) {
      console.error(err);
      playSynthSound("error");
      setExpandedVocabAlert("Gặp lỗi khi đồng hành cùng AI, hãy kiểm tra kết nối mạng và khóa API phụ huynh nhé!");
    } finally {
      setIsExpandingVocab(false);
      setTimeout(() => setExpandedVocabAlert(null), 8500);
    }
  };

  // -------------------------------------------------------------
  // A. Khang's Adventure Map Logic
  // -------------------------------------------------------------
  const mapNodes = [
    { id: "node-1", unit: "Unit 1-2", name: "Family & Animals", emoji: "👪🐢", description: "Cousins & slow-moving Tortoises.", reqQuest: "g1" },
    { id: "node-2", unit: "Unit 3-4", name: "Colors & Daily Items", emoji: "👥👟", description: "Sneakers under the shadow.", reqQuest: "g2" },
    { id: "node-3", unit: "Unit 5-6", name: "Nature & Rainforest", emoji: "🦡🌳", description: "Opossum in the rain forest canopy.", reqQuest: "g3" },
    { id: "node-4", unit: "Unit 7-8", name: "Weather & Hobbies", emoji: "☁️🪁", description: "Flying kites on cloudy days.", reqQuest: "g4" },
    { id: "node-5", unit: "Unit 9-10", name: "School Multipliers", emoji: "➕🥑", description: "Addition with tasty avocados.", reqQuest: "g5" },
    { id: "node-6", unit: "Unit 11-12", name: "Community & Work", emoji: "🍎🥪", description: "Sandwiches at the fresh market.", reqQuest: "lab1" },
    { id: "node-7", unit: "Unit 13-14", name: "Grand Museum Tour", emoji: "🏢🏛️", description: "Apartment next to the museum.", reqQuest: "lab2" },
    { id: "node-8", unit: "Unit 15-16", name: "Concert on Stage", emoji: "🎵🎸", description: "Loud xylophone on active concert.", reqQuest: "lab3" },
    { id: "node-9", unit: "Unit 17", name: "Plants Secret Kitchen", emoji: "🍃🌬️", description: "Leaves breathing & cooking starch.", reqQuest: "lab4" },
    { id: "node-10", unit: "Unit 18", name: "Healthy Movements", emoji: "🐕🍎", description: "Chasing after high energy goals.", reqQuest: "test-pass" }
  ].map((node, index, arr) => {
    // A node is completed if it's in progress.completedQuests
    const isCompleted = progress.completedQuests.includes(node.reqQuest);
    // A node is active if it's the first one OR if previous node is completed
    const isFirstNode = index === 0;
    const prevNodeCompleted = !isFirstNode && progress.completedQuests.includes(arr[index - 1].reqQuest);
    const isActive = !isCompleted && (isFirstNode || prevNodeCompleted);
    
    const status: "completed" | "active" | "locked" = isCompleted 
      ? "completed" 
      : isActive 
      ? "active" 
      : "locked";

    return {
      ...node,
      status
    };
  });

  // -------------------------------------------------------------
  // Shop & Purchasing Logic
  // -------------------------------------------------------------
  const buyShopItem = (item: ShopItem) => {
    if (progress.coins < item.price) {
      playSynthSound("error");
      setShopToast({ type: "error", text: `Thôi chết! Bé Khang chưa có đủ ${item.price} K-Coins để đổi ${item.nameVi} rồi. Cố gắng tích trữ thêm tiền xu nhé!` });
      setTimeout(() => setShopToast(null), 4000);
      return;
    }
    if (purchasedItems.includes(item.id) && item.id !== "double-energy-elixir") {
      playSynthSound("error");
      setShopToast({ type: "error", text: `Khang đã sở hữu vật phẩm lấp lánh này rồi nhé!` });
      setTimeout(() => setShopToast(null), 4000);
      return;
    }

    playSynthSound("levelUp");
    if (item.id !== "double-energy-elixir") {
      setPurchasedItems((prev) => [...prev, item.id]);
    }
    setProgress((prev) => {
      let nextCoins = prev.coins - item.price;
      let nextEnergy = prev.energy;
      if (item.id === "double-energy-elixir") {
        nextEnergy = 100;
      }
      return {
        ...prev,
        coins: nextCoins,
        energy: nextEnergy
      };
    });
    setShopToast({ type: "success", text: `CHÚC MỪNG KHANG! Con đã đổi thành công [${item.emoji} ${item.nameVi}] với giá ${item.price} K-Coins! Giao diện mới đã được nạp!` });
    setTimeout(() => setShopToast(null), 5000);
  };

  // -------------------------------------------------------------
  // Sentence Craft Lab - Luyện lắp ghép câu sáng tạo
  // -------------------------------------------------------------
  const handleCheckCreativeSentence = async () => {
    if (!creativeSentence.trim()) {
      playSynthSound("error");
      return;
    }
    
    // Check energy
    if (progress.energy < 5) {
      playSynthSound("attention");
      setCreativeResult({
        processed: true,
        isCorrect: false,
        feedbackEn: "Oh Cadet Khang! Energy is too low!",
        feedbackVi: "Ôi thám tử Khang ơi! Năng lượng của Khang đang dưới 5⚡ rồi. Hãy ghé qua Cửa hàng Star Shop để mua kẹo nạp năng lượng lấp lánh rồi tiếp tục thám hiểm nhé!",
        suggestedCorrection: "",
        celebrationEmoji: "⚡",
        coinsEarned: 0
      });
      return;
    }

    setIsCreativeChecking(true);
    setCreativeResult(null);
    try {
      const response = await fetch("/api/creative/check", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phrase: creativeSentence, targetWord: creativeTargetWord })
      });
      
      if (!response.ok) {
        throw new Error("Checker offline");
      }
      
      const result = await response.json();
      setCreativeResult({
        processed: true,
        isCorrect: result.isCorrect,
        feedbackEn: result.feedbackEn,
        feedbackVi: result.feedbackVi,
        suggestedCorrection: result.suggestedCorrection,
        celebrationEmoji: result.celebrationEmoji || "🚀",
        coinsEarned: result.coinsEarned || 0
      });

      if (result.isCorrect) {
        // Correct sounds and progress updates!
        playSynthSound("success");
        setCreativeStreak((prev) => prev + 1);
        setProgress((prev) => {
          const nextCoins = prev.coins + (result.coinsEarned || 20);
          const nextEnergy = Math.max(0, prev.energy - 5); // Subtract 5 energy
          return {
            ...prev,
            coins: nextCoins,
            energy: nextEnergy
          };
        });

        // Add history log!
        setHistoryLogs((prev) => [
          ...prev,
          {
            type: "Phòng ghép câu (Sentence Craft)",
            question: `Đặt câu với từ khoá: "${creativeTargetWord}"`,
            userAnswer: creativeSentence,
            correctAnswer: result.suggestedCorrection || creativeSentence,
            isCorrect: true,
            timestamp: new Date().toLocaleTimeString("vi-VN")
          }
        ]);
      } else {
        playSynthSound("error");
        setCreativeStreak(0);
        setProgress((prev) => ({
          ...prev,
          energy: Math.max(0, prev.energy - 2) // Subtract 2 energy even on failure
        }));
      }
    } catch (err) {
      console.error("Creative sentence check error:", err);
      playSynthSound("error");
      const simulatedCorrect = creativeSentence.length > 5;
      const earnings = simulatedCorrect ? 15 : 0;
      setCreativeResult({
        processed: true,
        isCorrect: simulatedCorrect,
        feedbackEn: simulatedCorrect ? "Great job writing! You unlocked standard credits!" : "Try to write a sentence longer than 5 letters!",
        feedbackVi: simulatedCorrect ? "Tuyệt vời! Ghi nhận câu của Khang rất tuyệt rồi đấy!" : "Hãy bổ sung câu dài hơn trên 5 chữ nhé!",
        suggestedCorrection: "",
        celebrationEmoji: "✨",
        coinsEarned: earnings
      });
      if (simulatedCorrect) {
        playSynthSound("success");
        setCreativeStreak((prev) => prev + 1);
        setProgress((prev) => ({
          ...prev,
          coins: prev.coins + earnings,
          energy: Math.max(0, prev.energy - 5)
        }));
      }
    } finally {
      setIsCreativeChecking(false);
    }
  };

  // -------------------------------------------------------------
  // Simulation Test Logic
  // -------------------------------------------------------------
  const handleStartTest = () => {
    playSynthSound("click");
    setIsTestActive(true);
    setTestCurrentIndex(0);
    setTestSelectedOption(null);
    setTestScore(0);
    setTestCompleted(false);
    setTestAttempts([]);
  };

  const handleTestAnswerSelect = (optionIdx: number) => {
    if (testSelectedOption !== null) return; // already choose
    setTestSelectedOption(optionIdx);
    
    const questionItem = dynamicTestQuestions[testCurrentIndex];
    const isCorrect = optionIdx === questionItem.answerIndex;

    // Record correct/incorrect log for parents
    setHistoryLogs((prev) => [
      ...prev,
      {
        type: "Hành trình Bản đồ (Test Thám hiểm)",
        question: questionItem.questionVi || questionItem.question,
        userAnswer: questionItem.options[optionIdx],
        correctAnswer: questionItem.options[questionItem.answerIndex],
        isCorrect: isCorrect,
        timestamp: new Date().toLocaleTimeString("vi-VN")
      }
    ]);

    if (isCorrect) {
      playSynthSound("success");
      setTestScore((prev) => prev + 1);
      setTestAttempts((prev) => [...prev, testCurrentIndex]);
    } else {
      playSynthSound("error");
    }
  };

  const handleNextTestQuestion = () => {
    playSynthSound("click");
    setTestSelectedOption(null);
    
    if (testCurrentIndex < dynamicTestQuestions.length - 1) {
      setTestCurrentIndex((prev) => prev + 1);
    } else {
      // test wraps up!
      setTestCompleted(true);
      setIsTestActive(false);
      
      // Earn Coins rewards according to score!
      let coinsReward = 0;
      if (testScore === 5) {
        coinsReward = 150;
      } else if (testScore >= 3) {
        coinsReward = 80;
      } else {
        coinsReward = 30;
      }

      // Record highscore
      if (testScore > bestTestScore) {
        setBestTestScore(testScore);
        localStorage.setItem("khang_universe_best_score", String(testScore));
      }

      setProgress((prev) => {
        const alreadyHasPass = prev.completedQuests.includes("test-pass");
        const nextCoins = prev.coins + coinsReward;
        return {
          ...prev,
          coins: nextCoins,
          completedQuests: alreadyHasPass ? prev.completedQuests : [...prev.completedQuests, "test-pass"]
        };
      });
      playSynthSound("levelUp");
    }
  };

  // -------------------------------------------------------------
  // B. Grammar Detective Logic
  // -------------------------------------------------------------
  const currentGrammar: GrammarErrorQuestion = GRAMMAR_QUESTIONS[grammarIndex];

  const handleGrammarSubmit = (option: string) => {
    if (answeredGrammar) return;

    setSelectedGrammarOption(option);
    const correct = option.toLowerCase() === currentGrammar.missingWord.toLowerCase();
    setIsGrammarCorrect(correct);
    setAnsweredGrammar(true);

    // Record correct/incorrect log for parents
    setHistoryLogs((prev) => [
      ...prev,
      {
        type: "Giải mật Ngữ pháp (Grammar Detective)",
        question: `Tìm từ điền vào chỗ trống cho câu: "${currentGrammar.wrongSentence}" (Để đúng cấu trúc thành: "${currentGrammar.correctSentence}")`,
        userAnswer: option,
        correctAnswer: currentGrammar.missingWord,
        isCorrect: correct,
        timestamp: new Date().toLocaleTimeString("vi-VN")
      }
    ]);

    if (correct) {
      playSynthSound("success");
      setProgress((prev) => {
        const hasDoubleElixir = purchasedItems.includes("double-energy-elixir");
        const maxLimit = hasDoubleElixir ? 200 : 100;
        const rewardAmount = hasDoubleElixir ? 20 : 10;
        return {
          ...prev,
          coins: prev.coins + 50,
          energy: Math.min(maxLimit, prev.energy + rewardAmount),
          completedQuests: prev.completedQuests.includes(currentGrammar.id)
            ? prev.completedQuests
            : [...prev.completedQuests, currentGrammar.id]
        };
      });
    } else {
      playSynthSound("error");
      setGrammarAttempts((prev) => prev + 1);
    }
  };

  const handleNextGrammar = () => {
    // sound transition
    playSynthSound("click");
    setSelectedGrammarOption(null);
    setAnsweredGrammar(false);
    setIsGrammarCorrect(false);
    setGrammarAttempts(0);
    setGrammarIndex((prev) => (prev + 1) % GRAMMAR_QUESTIONS.length);
  };

  // -------------------------------------------------------------
  // C. Khang's Lab (Math & Science) Logic
  // -------------------------------------------------------------
  const currentLab: LabExperiment = LAB_EXPERIMENTS[currentLabIndex];

  const handleLabSubmit = (optionIdx: number) => {
    if (answeredLab) return;
    setSelectedLabOption(optionIdx);
    const correct = optionIdx === currentLab.content.answerIndex;
    setIsLabCorrect(correct);
    setAnsweredLab(true);

    // Record correct/incorrect log for parents
    setHistoryLogs((prev) => [
      ...prev,
      {
        type: `Thử nghiệm Khoa học (${currentLab.title})`,
        question: currentLab.content.questionVi || currentLab.content.question,
        userAnswer: currentLab.content.options[optionIdx],
        correctAnswer: currentLab.content.options[currentLab.content.answerIndex],
        isCorrect: correct,
        timestamp: new Date().toLocaleTimeString("vi-VN")
      }
    ]);

    if (correct) {
      playSynthSound("levelUp");
      setSolvedLabs((prev) => prev.includes(currentLab.id) ? prev : [...prev, currentLab.id]);
      setProgress((prev) => {
        const hasDoubleElixir = purchasedItems.includes("double-energy-elixir");
        const maxLimit = hasDoubleElixir ? 200 : 150;
        const rewardAmount = hasDoubleElixir ? 30 : 15;
        return {
          ...prev,
          coins: prev.coins + 100,
          energy: Math.min(maxLimit, prev.energy + rewardAmount),
          focusScore: Math.min(150, prev.focusScore + 3),
          completedQuests: prev.completedQuests.includes(currentLab.id)
            ? prev.completedQuests
            : [...prev.completedQuests, currentLab.id]
        };
      });
    } else {
      playSynthSound("error");
    }
  };

  const handleNextLab = () => {
    playSynthSound("click");
    setSelectedLabOption(null);
    setAnsweredLab(false);
    setIsLabCorrect(false);
    setCurrentLabIndex((prev) => (prev + 1) % LAB_EXPERIMENTS.length);
  };

  // Keyword lookup helper for lab description
  const highlightAndCheckKeyWords = (text: string) => {
    // Split text by space to find potential dictionary matches
    const words = text.split(/(\s+)/);
    return words.map((w, idx) => {
      const cleanWord = w.toLowerCase().replace(/[^a-zA-Z]/g, "");
      const dictMatch = VOCABULARY_DB.find(v => v.word.toLowerCase() === cleanWord);
      if (dictMatch) {
        return (
          <span
            key={idx}
            className="underline decoration-dashed decoration-[#F6AD55] text-[#2B6CB0] font-bold cursor-help hover:bg-yellow-100 px-1 py-0.5 rounded-sm transition-all"
            onMouseEnter={() => {
              setLabWordHovered(dictMatch);
              playSynthSound("click");
            }}
          >
            {w}
          </span>
        );
      }
      return <span key={idx}>{w}</span>;
    });
  };

  // -------------------------------------------------------------
  // D. Ask Buddy Logic (Interactive Chat Endpoint)
  // -------------------------------------------------------------
  const handleSendMessage = async () => {
    if (!chatInput.trim() || isChatLoading) return;
    
    const userMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      role: "user",
      text: chatInput,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    setChatInput("");
    setIsChatLoading(true);
    playSynthSound("click");

    // prepare history payload for API
    const historyPayload = messages.map(m => ({
      role: m.role,
      text: m.text
    }));

    try {
      const res = await fetch("/api/buddy/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          message: userMsg.text, 
          history: historyPayload,
          buddySkinActive: purchasedItems.includes("buddy-skin")
        })
      });
      const data = await res.json();
      
      if (data.text) {
        playSynthSound("success");
        setMessages((prev) => [...prev, {
          id: `msg-${Date.now()}-reply`,
          role: "model",
          text: data.text,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }]);
      } else {
        throw new Error(data.error || "Không nhận được phản hồi");
      }
    } catch (e: any) {
      console.error(e);
      // Fallback
      setMessages((prev) => [...prev, {
        id: `msg-${Date.now()}-err`,
        role: "model",
        text: "Almost there! Buddy is connecting to the main spaceship satellite. 🚀\n\n(Chương trình đang kết nối vệ tinh vũ trụ Archimedes, Khang thử gửi lại nhé!)\n\n*Suggestion:* \"Why are plant leaves green?\"",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }]);
    } finally {
      setIsChatLoading(false);
    }
  };

  // Fill in pre-written child prompt helper
  const handlePredefinedQuestion = (q: string) => {
    setChatInput(q);
  };

  // -------------------------------------------------------------
  // E. Parents' Gateway Logic
  // -------------------------------------------------------------
  const unlockParentDashboard = (e: React.FormEvent) => {
    e.preventDefault();
    if (parentAnswer.trim() === parentMathQuiz.answer) {
      setIsParentUnlocked(true);
      setParentError("");
      playSynthSound("levelUp");
      generateParentReport();
    } else {
      setParentError(`Opps! Nhẩm lại phép nhân ${parentMathQuiz.expression} thử nhé Ba Mẹ ơi! 💕`);
      playSynthSound("error");
    }
  };

  const generateParentReport = async () => {
    setGeneratingReport(true);
    try {
      const payload = {
        historyData: {
          khangCoins: progress.coins,
          energyLevel: progress.energy,
          focusScore: progress.focusScore,
          completedQuestsCount: progress.completedQuests.length,
          solvedScienceLabs: solvedLabs,
          timestamp: new Date().toISOString()
        }
      };

      const res = await fetch("/api/parent/report", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (data.report) {
        setParentReport(data.report);
      } else {
        setParentReport("Không thể tạo báo cáo lúc này.");
      }
    } catch (err) {
      setParentReport("Lỗi kết nối máy chủ báo cáo học sinh.");
    } finally {
      setGeneratingReport(false);
    }
  };

  const downloadReportFile = (format: "md" | "txt") => {
    playSynthSound("success");

    let reportText = "";
    if (format === "md") {
      reportText += `# 📊 PHIẾU BÁO CÁO KẾT QUẢ & TIẾN ĐỘ THÁM HIỂM - KHANG'S LEARNING UNIVERSE\n\n`;
      reportText += `- **Thời gian xuất bản:** ${new Date().toLocaleString("vi-VN")}\n`;
      reportText += `- **Học sinh thám hiểm:** Phạm Đăng Khang (Lớp 3 - Archimedes School)\n`;
      reportText += `======================================================================\n\n`;

      reportText += `## 🏆 CHỈ SỐ TÍCH LŨY CỦA BÉ KHANG\n`;
      reportText += `- **Tổng số K-Coins có:** ${progress.coins} K-Coins 🪙\n`;
      reportText += `- **Năng lượng thám hiểm:** ${progress.energy}% ⚡\n`;
      reportText += `- **Chỉ số tập trung (Focus Score):** ${progress.focusScore} PTS 🎯\n`;
      reportText += `- **Số nhiệm vụ đã hoàn thành:** ${progress.completedQuests.length} màn\n`;
      reportText += `- **Thực nghiệm Khoa học thành lập:** ${solvedLabs.length} bài\n\n`;

      reportText += `## 📝 CHI TIẾT LỊCH SỬ LÀM BÀI TRONG PHIÊN (ĐÚNG & SAI)\n`;
      reportText += `*Xem chi tiết từng câu hỏi Khang đã chọn đáp án đúng hay sai để đồng hành cùng con:*\n\n`;
      
      if (historyLogs.length === 0) {
        reportText += `*Chưa ghi nhận câu trả lời nào trong phiên học này. Hãy hướng dẫn Khang trả lời câu hỏi trên Bản đồ hoặc làm Thử nghiệm Khoa học nhé!*\n`;
      } else {
        reportText += `| Thời gian | Bài tập / Trò chơi | Câu hỏi / Nhiệm vụ | Khang đã chọn | Đáp án đúng | Kết quả |\n`;
        reportText += `| :--- | :--- | :--- | :--- | :--- | :--- |\n`;
        historyLogs.forEach((log) => {
          reportText += `| ${log.timestamp} | ${log.type} | ${log.question} | \`${log.userAnswer}\` | \`${log.correctAnswer}\` | ${log.isCorrect ? "✅ ĐÚNG (XUẤT SẮC)" : "❌ SAI (CẦN ÔN LẠI)"} |\n`;
        });
      }
      reportText += `\n`;

      reportText += `## 🤖 NHẬN XÉT SƯ PHẠM BỞI TRỢ LÝ BUDDY & AI\n`;
      reportText += `*Nhận xét dưới góc độ phương pháp giảng dạy Oxford Discover 1:*\n\n`;
      reportText += `${parentReport || "Chưa khởi tạo báo cáo tự động từ AI. Ba mẹ hãy nhấp 'Làm Mới' để Buddy lập báo cáo tự động nhé!"}\n\n`;
      
      reportText += `----------------------------------------------------------------------\n`;
      reportText += `*Báo cáo được trích xuất tự động và có giá trị tham khảo định hướng học tập cho học sinh tại Archimedes School. Đồng hành cùng Chuyên Education.*\n`;
    } else {
      reportText += `======================================================================\n`;
      reportText += ` PHIẾU BÁO CÁO KẾT QUẢ & TIẾN ĐỘ THÁM HIỂM - KHANG'S LEARNING UNIVERSE\n`;
      reportText += `======================================================================\n`;
      reportText += `Thời gian xuất bản: ${new Date().toLocaleString("vi-VN")}\n`;
      reportText += `Học sinh thám hiểm: Phạm Đăng Khang (Lớp 3 - Archimedes School)\n\n`;

      reportText += `[1] CHỈ SỐ TÍCH LŨY CỦA BÉ KHANG:\n`;
      reportText += `------------------------------------\n`;
      reportText += `- Tổng số K-Coins có: ${progress.coins} K-Coins\n`;
      reportText += `- Năng lượng thám hiểm: ${progress.energy}%\n`;
      reportText += `- Chỉ số tập trung (Focus Score): ${progress.focusScore} PTS\n`;
      reportText += `- Số nhiệm vụ đã hoàn thành: ${progress.completedQuests.length} màn\n`;
      reportText += `- Thực nghiệm Khoa học thành lập: ${solvedLabs.length} bài\n\n`;

      reportText += `[2] CHI TIẾT LỊCH SỬ LÀM BÀI TRONG PHIÊN (ĐÚNG & SAI):\n`;
      reportText += `------------------------------------\n`;
      if (historyLogs.length === 0) {
        reportText += `Chưa ghi nhận câu trả lời nào trong phiên học này.\n`;
      } else {
        historyLogs.forEach((log, index) => {
          reportText += `${index + 1}. [${log.timestamp}] [${log.type}]\n`;
          reportText += `  * Câu hỏi: ${log.question}\n`;
          reportText += `  * Khang đã chọn: "${log.userAnswer}"\n`;
          reportText += `  * Đáp án đúng: "${log.correctAnswer}"\n`;
          reportText += `  * Kết quả: ${log.isCorrect ? "ĐÚNG (XUẤT SẮC) ✅" : "SAI (CẦN ÔN LẠI) ❌"}\n`;
          reportText += `------------------------------------\n`;
        });
      }
      reportText += `\n`;

      reportText += `[3] NHẬN XÉT SƯ PHẠM BỞI TRỢ LÝ BUDDY & AI:\n`;
      reportText += `------------------------------------\n`;
      reportText += `${parentReport || "Chưa có nhận xét chi tiết."}\n\n`;

      reportText += `======================================================================\n`;
      reportText += `Báo cáo được trích xuất tự động từ hệ thống thám hiểm Khang's Learning Universe.\n`;
    }

    const blob = new Blob([reportText], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `Phieu_Ket_Qua_Cua_Khang_${new Date().toISOString().split('T')[0]}.${format}`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const relockParents = () => {
    setIsParentUnlocked(false);
    setParentAnswer("");
    setParentReport("");
    initParentMathQuiz();
  };

  // Restores energy with brain break
  const handleBrainBreakComplete = (energyRestored: number) => {
    setProgress((prev) => {
      const hasDoubleElixir = purchasedItems.includes("double-energy-elixir");
      const maxLimit = hasDoubleElixir ? 200 : 100;
      const finalRestore = hasDoubleElixir ? energyRestored * 2 : energyRestored;
      return {
        ...prev,
        energy: Math.min(maxLimit, prev.energy + finalRestore),
        status: "Active"
      };
    });
    playSynthSound("levelUp");
  };

  // Word finder with combined Text Search and Unit group filter
  const filteredVocab = combinedVocab.filter((item) => {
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

  return (
    <div 
      id="master-container" 
      className={`min-h-screen flex flex-col selection:bg-[#F6AD55]/30 transition-all duration-300 ${
        isDarkMode ? "dark-mode-active bg-[#0c111e] text-slate-100" : "bg-[#FDFBF7] text-slate-800"
      }`}
    >
      
      {/* 1. Header (Artistic Flair Layout) */}
      <header 
        id="nav-header" 
        className={`flex-none h-20 px-8 flex items-center justify-between border-b transition-all ${
          isDarkMode 
            ? "bg-[#111827] border-slate-800 text-white" 
            : "border-gray-100 bg-white text-slate-800 shadow-xs"
        }`}
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-[#FB923C] flex items-center justify-center text-white font-bold text-lg select-none">
            🚀
          </div>
          <div>
            <h1 className={`text-xl font-extrabold serif italic flex items-center gap-1.5 ${isDarkMode ? 'text-white' : 'text-slate-850'}`}>
              <span>Khang's Learning Universe</span>
              <span className={`text-xs font-sans not-italic border px-2 py-0.5 rounded-full font-bold ${
                isDarkMode ? 'border-amber-400 bg-amber-400/10 text-amber-300' : 'border-[#2B6CB0]/20 text-[#2B6CB0] bg-[#2B6CB0]/5'
              }`}>
                Archimedes Grade 3
              </span>
              {purchasedItems.includes("detective-badge") && (
                <span className="text-xs font-sans not-italic bg-amber-450 border border-amber-400 text-amber-950 bg-amber-300 font-extrabold px-2 py-0.5 rounded-full shadow-md flex items-center gap-1 select-none animate-pulse">
                  🕵️‍♂️ Master Detective
                </span>
              )}
            </h1>
            <p className={`text-[10px] font-extrabold uppercase tracking-widest flex items-center gap-1 ${isDarkMode ? 'text-amber-400' : 'text-[#2B6CB0]'}`}>
              <Compass className="w-3 h-3 animate-pulse" />
              <span>LEVEL 3 EXPLORER MAP</span>
            </p>
          </div>
        </div>

        {/* Sensory Stats */}
        <div className="flex gap-3.5 items-center">

          {/* Help Button */}
          <button
            id="toolbar-help-btn"
            onClick={() => {
              playSynthSound("click");
              setShowHelpModal(true);
            }}
            className={`border text-xs font-bold py-2 px-3 rounded-full flex items-center gap-1.5 transition-all cursor-pointer ${
              isDarkMode 
                ? "bg-slate-800 hover:bg-slate-700 text-amber-400 hover:text-amber-300 border-slate-750" 
                : "bg-blue-50 hover:bg-blue-100 text-[#2B6CB0] hover:text-blue-700 border-blue-200"
            }`}
            title="Xem danh sách tất cả các tính năng của App"
          >
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Trợ Giúp</span>
          </button>
          
          {/* Theme Toggle (Dark & Light Mode) */}
          <button
            id="theme-toggle-ctrl"
            onClick={toggleTheme}
            className={`border text-xs font-bold py-2 px-3 rounded-full flex items-center gap-1.5 transition-all cursor-pointer ${
              isDarkMode
                ? "bg-amber-550 hover:bg-amber-500 text-white border-amber-500/80 shadow-xs"
                : "bg-slate-800 hover:bg-slate-900 text-white border-slate-800 shadow-xs"
            }`}
            title="Chuyển đổi giao diện Sáng / Tối"
          >
            {isDarkMode ? <Sun className="w-3.5 h-3.5 text-yellow-300" /> : <Moon className="w-3.5 h-3.5 text-slate-200" />}
            <span className="font-sans font-bold">{isDarkMode ? "Light" : "Dark"}</span>
          </button>
          
          {/* Energy bar */}
          <div className={`flex items-center gap-3 px-4 py-2 rounded-full border transition-all ${
            isDarkMode ? "bg-slate-900 border-slate-700" : "bg-slate-50 border-gray-100"
          }`}>
            <div className="flex gap-1">
              <div className={`w-2.5 h-4 rounded-sm transition-all ${progress.energy >= 25 ? 'bg-[#F6AD55]' : 'bg-gray-200 animate-pulse'}`}></div>
              <div className={`w-2.5 h-4 rounded-sm transition-all ${progress.energy >= 50 ? 'bg-[#F6AD55]' : 'bg-gray-200'}`}></div>
              <div className={`w-2.5 h-4 rounded-sm transition-all ${progress.energy >= 75 ? 'bg-[#F6AD55]' : 'bg-gray-200'}`}></div>
              <div className={`w-2.5 h-4 rounded-sm transition-all ${progress.energy >= 90 ? 'bg-[#F6AD55]' : 'bg-gray-200'}`}></div>
            </div>
            <span className={`text-xs font-extrabold flex items-center gap-1 ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`}>
              <Zap className={`w-3.5 h-3.5 ${progress.energy < 40 ? 'text-red-550 animate-bounce' : 'text-[#F6AD55]'}`} />
              <span>{progress.energy}% Năng lượng</span>
            </span>
          </div>

          {/* Coins */}
          <div className={`flex items-center gap-2 px-4 py-2 rounded-full border shadow-xs transition-all ${
            isDarkMode ? "bg-[#F6AD55]/20 border-[#FB923C]/50" : "bg-[#F6AD55]/10 border-[#F6AD55]"
          }`}>
            <span className="text-lg animate-bounce">🪙</span>
            <span className="font-extrabold text-[#FB923C] font-mono text-sm">
              {progress.coins.toLocaleString()} <span className="text-[9px] font-sans">K-Coins</span>
            </span>
          </div>

          {/* Parents Dashboard Key */}
          <button
            id="parent-dashboard-ctrl"
            onClick={() => {
              playSynthSound("click");
              initParentMathQuiz();
              setShowParentModal(true);
            }}
            className={`border text-xs font-bold py-2 px-3 rounded-full flex items-center gap-1.5 transition-all cursor-pointer ${
              isDarkMode 
                ? "bg-slate-800 hover:bg-slate-700 text-slate-100 hover:text-white border-slate-750" 
                : "bg-slate-100 hover:bg-slate-200 text-slate-600 hover:text-slate-900 border-slate-200"
            }`}
          >
            <Lock className="w-3.5 h-3.5" />
            <span>Phụ Huynh</span>
          </button>
        </div>
      </header>

      {/* 2. Main Workspace Layout */}
      <main className="flex-1 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-4 p-6 gap-6 overflow-hidden">
        
        {/* Đề xuất nạp năng lượng thông minh - Không gây chặn trải nghiệm học tập */}
        {progress.energy <= 35 && (
          <div className="col-span-full bg-linear-to-r from-amber-500 via-rose-500 to-amber-600 text-white px-5 py-3 rounded-2xl flex items-center justify-between shadow-lg mb-2 animate-pulse">
            <div className="flex items-center gap-3">
              <AlertCircle className="w-6 h-6 shrink-0 text-white" />
              <div>
                <h4 className="font-bold text-sm">⚠️ Khang ơi, Năng lượng thám hiểm của con sắp hết rồi! (Còn {progress.energy}%)</h4>
                <p className="text-xs opacity-90">Hãy dành ra ít phút thám hiểm lắp chữ vựng ngộ nghĩnh của Oxford Discover để nhận K-Coins và hồi lại 100% năng lượng nhé!</p>
              </div>
            </div>
            <button
              onClick={() => {
                playSynthSound("attention");
                setShowGameModal(true);
              }}
              className="bg-white hover:bg-yellow-100 text-amber-900 hover:scale-105 active:scale-95 font-black text-xs px-4 py-2.5 rounded-xl shadow-md transition-all cursor-pointer shrink-0 border border-amber-900"
            >
              Chơi Lắp Chữ Vũ Trụ! 🚀
            </button>
          </div>
        )}

        {/* Left Side: Category Navigator (Sidebar) with High-Contrast borders */}
        <aside className="lg:col-span-1 flex flex-col gap-5">
          
          <div className={`p-4 rounded-2xl border-l-[6px] transition-all flex flex-col gap-1 shadow-md ${
            isDarkMode 
              ? "bg-[#1f2937] border-l-amber-400 border-3 border-transparent" 
              : "bg-white border-l-[#2B6CB0] border-2 border-slate-950"
          }`}>
            <span className={`text-[10px] uppercase tracking-wider font-black ${isDarkMode ? 'text-amber-400' : 'text-slate-500'}`}>Đang hoạt động tại</span>
            <span className={`font-black text-xs sm:text-sm flex items-center gap-1.5 ${isDarkMode ? 'text-white' : 'text-[#2B6CB0]'}`}>
              {currentTab === "map" && "🗺️ Adventure Map"}
              {currentTab === "vocab" && "🎴 Vocabulary Units"}
              {currentTab === "grammar" && "🔍 Grammar Detective"}
              {currentTab === "lab" && "🧪 Khang's Lab"}
              {currentTab === "buddy" && "🤖 Ask Buddy Chatbot"}
              {currentTab === "shop" && "🛍️ Star Shop Store"}
              {currentTab === "simulation" && "📝 Simulation Test"}
              {currentTab === "creative" && "✍️ Sentence Craft Lab"}
            </span>
          </div>

          <nav className="flex flex-col gap-2">
            {[
              { id: "map", emoji: "🗺️", title: "Adventure Map", subtitle: "Bản đồ hành trình", color: "bg-blue-500/15 text-blue-600 dark:text-blue-300" },
              { id: "vocab", emoji: "🎴", title: "Flashcard Units", subtitle: "Khay thẻ học tập", color: "bg-amber-500/15 text-amber-600 dark:text-amber-300" },
              { id: "grammar", emoji: "🔍", title: "Grammar Detective", subtitle: "Sửa lỗi & TO-BE", color: "bg-orange-500/15 text-orange-600 dark:text-orange-300" },
              { id: "lab", emoji: "🧪", title: "Khang's Lab", subtitle: "Khoa học & Toán", color: "bg-purple-500/15 text-purple-600 dark:text-purple-300" },
              { id: "creative", emoji: "✍️", title: "Sentence Craft Lab", subtitle: "Luyện lắp ghép Câu", color: "bg-[#2B6CB0]/15 text-[#2B6CB0] dark:text-blue-300" },
              { id: "buddy", emoji: "🤖", title: "Ask Buddy AI", subtitle: "Bạn học vũ trụ", color: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-300" },
              { id: "simulation", emoji: "📝", title: "Simulation Test", subtitle: "Tự tin khảo sát", color: "bg-rose-500/15 text-rose-600 dark:text-rose-300" },
              { id: "shop", emoji: "🛍️", title: "Star Shop", subtitle: "Cửa hàng K-Coins", color: "bg-amber-500/15 text-amber-600 dark:text-amber-300" }
            ].map((tab) => {
              const isActive = currentTab === tab.id;
              
              let btnClass = "";
              if (isDarkMode) {
                btnClass = isActive 
                  ? "bg-amber-400 text-slate-950 border-4 border-white shadow-xl scale-102"
                  : "bg-slate-900 text-slate-300 hover:text-white border-2 border-slate-700 hover:bg-slate-800";
              } else {
                btnClass = isActive
                  ? "bg-[#2B6CB0] text-white border border-slate-950 shadow-md"
                  : "bg-white text-slate-800 hover:text-[#2B6CB0] border border-slate-200 hover:bg-slate-50";
              }

              return (
                <button
                  key={tab.id}
                  id={`sidebar-btn-${tab.id}`}
                  onClick={() => handleTabChange(tab.id as any)}
                  className={`flex items-center gap-3 p-3 rounded-2xl transition-all cursor-pointer text-left font-black ${btnClass}`}
                >
                  <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 border border-slate-200/50 ${tab.color} text-lg shadow-xs`}>
                    {tab.emoji}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-xs font-extrabold truncate">{tab.title}</div>
                    <div className={`text-[9px] uppercase font-bold transition-opacity truncate ${isActive ? "opacity-100 font-black" : "opacity-60"}`}>
                      {tab.subtitle}
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 opacity-75 shrink-0" />
                </button>
              );
            })}
          </nav>

          {/* Quick Brain Break Trigger */}
          <button
            id="trigger-break-manual"
            onClick={() => {
              playSynthSound("click");
              setShowGameModal(true);
            }}
            className={`flex items-center justify-between p-4 rounded-2xl border-3 transition-all cursor-pointer shadow-md ${
              isDarkMode
                ? "border-amber-400 bg-amber-400/20 text-white hover:bg-amber-400/30"
                : "border-slate-950 bg-amber-50 text-slate-900 hover:bg-amber-100"
            }`}
          >
            <div className="flex gap-2.5 items-center">
              <span id="bubble-icon-manual" className="text-2xl animate-bounce">🚀</span>
              <div className="text-left">
                <div className={`text-xs font-black uppercase ${isDarkMode ? 'text-amber-300' : 'text-amber-900'}`}>Giải Trí Lắp Chữ?</div>
                <div className={`text-[10px] font-bold mt-0.5 ${isDarkMode ? 'text-slate-300' : 'text-slate-800'}`}>Học từ vựng trạm không gian!</div>
              </div>
            </div>
            <span className="text-xs bg-[#2B6CB0] text-white font-extrabold py-1 px-2.5 rounded-lg border border-white">CHƠI</span>
          </button>

          {/* Encouraging Quote Panel */}
          <div className={`mt-auto p-5 rounded-3xl border-3 shadow-md relative overflow-hidden transition-all ${
            isDarkMode
              ? "bg-[#064e3b]/30 border-emerald-400 text-slate-100"
              : "bg-emerald-50/90 border-slate-950 text-emerald-950"
          }`}>
            <div className="absolute right-0 bottom-0 text-7xl opacity-15 pointer-events-none select-none">
              🎓
            </div>
            <p className={`text-xs font-black mb-2 italic serif ${isDarkMode ? 'text-white' : 'text-emerald-900'}`}>
              "Khang học tập thật chăm chỉ nhé! Mỗi bước chân thám hiểm hôm nay sẽ đem lại nụ cười rạng rỡ ngày mai!"
            </p>
            <div className="w-full bg-[#cbd5e1] h-3.5 rounded-full overflow-hidden mt-3 border border-slate-900">
              <div
                className="h-full bg-emerald-500 rounded-full transition-all duration-500"
                style={{ width: `${Math.min(100, (progress.completedQuests.length / GRAMMAR_QUESTIONS.length) * 100)}%` }}
              />
            </div>
            <div className="flex justify-between items-center text-[10px] font-black mt-2 uppercase">
              <span>Đại học không xa</span>
              <span>{Math.round((progress.completedQuests.length / GRAMMAR_QUESTIONS.length) * 100)}% Hoàn thành</span>
            </div>
          </div>
        </aside>

        {/* Right Side: Primary Learning Stage */}
        <section className="lg:col-span-3 flex flex-col gap-6">

            <AnimatePresence mode="wait">
              
              {/* TAB 1: KHANG'S ADVENTURE MAP */}
              {currentTab === "map" && (
                <motion.div
                  key="map-tab"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  className="space-y-6 flex flex-col"
                >
                  {/* Mission Dashboard Banner */}
                  <div className={`h-40 glass-card p-6 flex flex-col md:flex-row items-center justify-between relative overflow-hidden transition-all shadow-md`}>
                    <div className="absolute right-0 top-0 w-44 h-44 bg-[#2B6CB0]/10 rounded-full pointer-events-none -z-10" />
                    
                    <div className="relative z-10 flex flex-col justify-between h-full">
                      <div>
                        <h2 className={`serif text-3xl font-black italic ${isDarkMode ? 'text-amber-400' : 'text-[#2B6CB0]'}`}>
                          Bản đồ Học Tập Oxford Discover 1
                        </h2>
                        <p className={`text-xs mt-1 max-w-lg font-bold ${isDarkMode ? 'text-slate-350' : 'text-slate-650'}`}>
                          Hãy cùng đi qua các đại lộ của Trái Đất, nghiên cứu nam châm, thực vật và hệ động vật thú vị! Hoàn thành bài tập để nhận Khang-Coins.
                        </p>
                      </div>
                      
                      {/* Dotted connector decoration */}
                      <div className="mt-4 flex items-center gap-3 w-64">
                        <div className={`w-3.5 h-3.5 rounded-full ${isDarkMode ? 'bg-amber-400' : 'bg-[#2B6CB0]'}`} />
                        <div className={`h-0.5 bg-dashed flex-1 ${isDarkMode ? 'bg-slate-700' : 'bg-slate-300'}`} />
                        <div className="w-3.5 h-3.5 rounded-full bg-[#F6AD55]" />
                        <div className={`h-0.5 bg-dashed flex-1 ${isDarkMode ? 'bg-slate-700' : 'bg-slate-300'}`} />
                        <div className={`w-5 h-5 rounded-full border-2 bg-white flex items-center justify-center text-[10px] font-bold ${
                          isDarkMode ? 'border-amber-400 text-amber-500' : 'border-[#2B6CB0] text-[#2B6CB0]'
                        }`}>
                          🎯
                        </div>
                      </div>
                    </div>
                    
                    <div className="w-24 h-24 bg-amber-400/10 rounded-full flex items-center justify-center shrink-0 mt-3 md:mt-0 shadow-inner border border-amber-400/20">
                      <span className="text-4xl">🗺️</span>
                    </div>
                  </div>

                  {/* Adventure Graph Nodes */}
                  <div className="glass-card p-6">
                    <h3 className="serif text-xl font-black mb-4 flex items-center gap-2">
                      <span className={`${isDarkMode ? 'text-white' : 'text-slate-800'}`}>Cơ Nghiệp Thám Hiểm</span>
                      <span className={`text-[10px] font-sans not-italic py-1 px-3 rounded-full font-black ${
                        isDarkMode ? 'bg-emerald-500/20 text-emerald-300' : 'bg-[#9AE6B4]/30 text-emerald-905'
                      }`}>
                        Hệ thống thế giới
                      </span>
                    </h3>

                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-4">
                      {mapNodes.map((node, i) => {
                        const isCompleted = node.status === "completed";
                        const isActive = node.status === "active";
                        
                        let nodeStyle = "";
                        if (isDarkMode) {
                          if (isCompleted) {
                            nodeStyle = "bg-[#10b981]/10 border-emerald-400 text-white shadow-xs";
                          } else if (isActive) {
                            nodeStyle = "bg-slate-800 border-amber-400 ring-4 ring-amber-400/20 text-white shadow-xl scale-[1.02]";
                          } else {
                            nodeStyle = "bg-slate-900/60 border-slate-800 text-slate-500 opacity-60";
                          }
                        } else {
                          if (isCompleted) {
                            nodeStyle = "bg-emerald-50 border-emerald-700 text-slate-800 border-2";
                          } else if (isActive) {
                            nodeStyle = "bg-white border-[#2B6CB0] border-3 ring-4 ring-blue-105 text-slate-950 shadow-lg scale-[1.02]";
                          } else {
                            nodeStyle = "bg-slate-50 border-slate-200 text-slate-400 border-2";
                          }
                        }

                        return (
                          <div
                            key={node.id}
                            className={`p-4 rounded-2xl flex flex-col justify-between text-left relative transition-all border-2 ${nodeStyle}`}
                          >
                            <span className={`text-[10px] font-black uppercase tracking-wider mb-1 ${
                              isActive ? 'text-amber-500' : isDarkMode ? 'text-slate-400' : 'text-[#2B6CB0]'
                            }`}>
                              {node.unit}
                            </span>
                            
                            <div className="text-3xl my-2">{node.emoji}</div>
                            
                            <div className={`font-black text-xs mt-1 line-clamp-1 ${
                              isCompleted ? 'text-emerald-900 dark:text-emerald-300' : isDarkMode ? 'text-white' : 'text-slate-950'
                            }`}>
                              {node.name}
                            </div>
                            
                            <p className="text-[10px] font-bold opacity-85 mt-1 line-clamp-2 h-7 overflow-hidden leading-tight">
                              {node.description}
                            </p>

                            <button
                              id={`node-trigger-${i}`}
                              onClick={() => {
                                if (isCompleted || isActive) {
                                  playSynthSound("click");
                                  if (i === 2) {
                                    setCurrentTab("lab");
                                  } else {
                                    setCurrentTab("grammar");
                                  }
                                } else {
                                  playSynthSound("error");
                                }
                              }}
                              className={`mt-3 w-full py-1.5 rounded-xl font-black text-[10px] uppercase text-center transition-all border ${
                                isCompleted
                                  ? "bg-emerald-500 hover:bg-emerald-650 text-white border-emerald-600 cursor-pointer"
                                  : isActive
                                  ? "bg-[#2B6CB0] text-white hover:bg-blue-700 border-blue-800 cursor-pointer shadow-xs"
                                  : isDarkMode 
                                  ? "bg-slate-800 text-slate-650 border-slate-750 pointer-events-none"
                                  : "bg-slate-100 text-slate-400 border-slate-200 pointer-events-none"
                              }`}
                            >
                              {isCompleted ? "✓ Hoàn Thành" : isActive ? "🔑 Thử Ngay" : "🔒 Đã Khóa"}
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </motion.div>
              )}

              {/* TAB 1.5: VOCABULARY UNITS EXPLORER */}
              {currentTab === "vocab" && (
                <motion.div
                  key="vocab-tab"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  className="space-y-6 flex flex-col"
                >
                  {/* If selectedUnitForView is null, show all Units in a beautiful grid */}
                  {selectedUnitForView === null ? (
                    <div className="space-y-6">
                      {/* Banner */}
                      <div className="h-42 bg-gradient-to-r from-amber-400/20 via-orange-500/10 to-amber-500/20 p-6 rounded-3xl border-3 border-amber-300 dark:border-amber-500/30 flex flex-col md:flex-row items-center justify-between relative overflow-hidden transition-all shadow-md">
                        <div className="absolute right-0 top-0 w-44 h-44 bg-amber-400/10 rounded-full pointer-events-none -z-10" />
                        <div className="relative z-10 flex flex-col justify-between h-full">
                          <div>
                            <span className="text-[10px] font-extrabold text-[#C05621] dark:text-amber-400 bg-amber-50 dark:bg-slate-900 border border-amber-200 px-3 py-1 rounded-full uppercase tracking-widest">
                              Oxford Discover 1 Vocabulary
                            </span>
                            <h2 className={`serif text-2xl sm:text-3xl font-black italic mt-2 ${isDarkMode ? 'text-amber-300' : 'text-[#2B6CB0]'}`}>
                              Chương trình học từ vựng Oxford Discover 1
                            </h2>
                            <p className={`text-xs mt-1 max-w-lg font-bold ${isDarkMode ? 'text-slate-350' : 'text-slate-600'}`}>
                              Mở khóa và khám phá từng Unit học trong giáo trình. Mỗi Unit là một thế giới từ vựng thú vị với âm thanh bản xứ & liên tưởng thám hiểm sống động!
                            </p>
                          </div>
                        </div>
                        <div className="w-24 h-24 bg-amber-405/15 rounded-full flex items-center justify-center shrink-0 mt-3 md:mt-0 shadow-inner border border-amber-400/20">
                          <span className="text-4xl select-none">🎴</span>
                        </div>
                      </div>

                      {/* Stats & Search Row */}
                      <div className={`p-4 rounded-2xl border-2 flex flex-col md:flex-row items-center justify-between gap-4 ${
                        isDarkMode ? "bg-[#111827] border-slate-800" : "bg-white border-slate-100 shadow-xs"
                      }`}>
                        <div className="flex flex-wrap items-center gap-4">
                          <div className="flex items-center gap-1.5">
                            <span className="text-lg">📦</span>
                            <span className="text-xs font-black uppercase text-slate-500">
                              Tổng Số Unit: <span className="text-amber-500 dark:text-amber-400 font-extrabold">{allUnitsList.length} Units</span>
                            </span>
                          </div>
                          <div className="w-px h-4 bg-slate-300 dark:bg-slate-700 hidden sm:block" />
                          <div className="flex items-center gap-1.5">
                            <span className="text-lg">✨</span>
                            <span className="text-xs font-black uppercase text-slate-500">
                              Tổng Thẻ Gỗ: <span className="text-[#2B6CB0] dark:text-amber-300 font-extrabold">{combinedVocab.length} Thẻ</span>
                            </span>
                          </div>
                        </div>

                        {/* Fast search */}
                        <div className="relative w-full md:w-72">
                          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3.5 top-2.5" />
                          <input
                            id="vocab-tab-search-field"
                            type="text"
                            placeholder="Tìm nhanh từ vựng hoặc ý nghĩa..."
                            value={wordSearch}
                            onChange={(e) => setWordSearch(e.target.value)}
                            className={`w-full pl-9 pr-3 py-2 text-xs border rounded-xl focus:ring-2 focus:ring-[#2B6CB0] focus:outline-hidden font-bold ${
                              isDarkMode ? "bg-slate-900 border-slate-805 text-white" : "bg-slate-50 border-slate-200 text-slate-850"
                            }`}
                          />
                        </div>
                      </div>

                      {/* Display Search Results directly if searching, otherwise show Units Grid */}
                      {wordSearch.trim() !== "" ? (
                        <div className="space-y-4">
                          <div className="flex items-center justify-between">
                            <h3 className="text-sm font-black uppercase text-[#2B6CB0] dark:text-amber-400 tracking-wider">
                              Kết quả tìm kiếm cho: "{wordSearch}" ({filteredVocab.length} từ)
                            </h3>
                            <button
                              onClick={() => setWordSearch("")}
                              className="text-[10px] font-black uppercase text-rose-500 hover:underline cursor-pointer"
                            >
                              Xóa bộ lọc tìm kiếm ✖
                            </button>
                          </div>
                          {filteredVocab.length > 0 ? (
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                              {filteredVocab.map((item) => {
                                const unitLabel = item.topic.match(/Unit\s+(\d+)/i) ? `Unit ${item.topic.match(/Unit\s+(\d+)/i)[1]}` : item.topic;
                                return (
                                  <button
                                    key={item.word}
                                    onClick={() => {
                                      playSynthSound("click");
                                      setSelectedUnitForView(unitLabel);
                                      setSelectedWord(item);
                                    }}
                                    className={`p-4 rounded-2xl border-2 text-left transition-all hover:scale-102 flex flex-col justify-between h-32 cursor-pointer ${
                                      isDarkMode 
                                        ? "bg-slate-900 border-slate-800 text-slate-200 hover:border-amber-400" 
                                        : "bg-white border-slate-200 text-slate-800 hover:border-[#2B6CB0] shadow-sm"
                                    }`}
                                  >
                                    <div>
                                      <div className="flex items-center justify-between">
                                        <span className="text-[10px] font-black uppercase text-slate-400">
                                          {item.topic}
                                        </span>
                                        <span className="text-lg">🎴</span>
                                      </div>
                                      <h4 className="text-lg font-black mt-1 text-[#2B6CB0] dark:text-amber-300">
                                        {item.word}
                                      </h4>
                                      <p className="text-xs font-bold text-slate-500 mt-1 line-clamp-1">
                                        {item.meaning}
                                      </p>
                                    </div>
                                    <span className="text-[10px] font-black uppercase text-amber-500">
                                      Bấm kiểm tra thẻ ➔
                                    </span>
                                  </button>
                                );
                              })}
                            </div>
                          ) : (
                            <div className={`p-10 rounded-3xl border-2 border-dashed text-center ${
                              isDarkMode ? "bg-slate-900 border-slate-800 text-slate-400" : "bg-slate-50 border-slate-200 text-slate-500"
                            }`}>
                              Không tìm thấy từ vựng nào phù hợp! Hãy thử từ khóa khác nhé.
                            </div>
                          )}
                        </div>
                      ) : (
                        /* Beautiful Units Grid */
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                          {allUnitsList.map((unitKey) => {
                            const unitWords = combinedVocab.filter((w) => {
                              const match = w.topic.match(/Unit\s+(\d+)/i);
                              const uStr = match ? `Unit ${match[1]}` : w.topic;
                              return uStr === unitKey;
                            });

                            const metadata = getUnitData(unitKey);
                            const previewWords = unitWords.slice(0, 3).map(w => w.word).join(", ");

                            return (
                              <div
                                key={unitKey}
                                className={`rounded-3xl border-3 p-5 transition-all text-left flex flex-col justify-between min-h-[190px] relative overflow-hidden group shadow-md hover:shadow-lg hover:scale-[1.03] ${
                                  isDarkMode 
                                    ? "bg-gradient-to-br from-slate-900 to-slate-950 border-slate-800 hover:border-amber-400" 
                                    : "bg-gradient-to-br from-white to-slate-50 border-slate-200 hover:border-slate-400"
                                }`}
                              >
                                {/* Unit Topic Emoji */}
                                <div className={`absolute top-4 right-4 w-12 h-12 rounded-full border-2 bg-white flex items-center justify-center text-xl shadow-xs transition-transform group-hover:rotate-12`}>
                                  {metadata.emoji}
                                </div>

                                <div className="space-y-1 pr-14">
                                  <span className={`text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full ${
                                    isDarkMode ? "bg-slate-800 text-amber-300" : "bg-blue-50 text-[#2B6CB0]"
                                  }`}>
                                    {unitKey}
                                  </span>
                                  <h3 className="serif text-lg font-black text-slate-800 dark:text-white mt-2 leading-snug">
                                    {metadata.title}
                                  </h3>
                                  <p className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase font-sans mt-0.5">
                                    Oxford Discover 1
                                  </p>
                                </div>

                                {/* Preview of words */}
                                <div className="mt-4 pt-3 border-t border-dashed border-gray-150 dark:border-slate-800">
                                  <div className="text-[10px] text-slate-400 dark:text-slate-500 font-bold">
                                    Từ tiêu biểu: <span className="text-slate-650 dark:text-slate-300 underline font-extrabold">{previewWords || "Chưa có"}</span>...
                                  </div>
                                </div>

                                {/* Actions / Counters footer */}
                                <div className="flex items-center justify-between mt-4 shrink-0">
                                  <span className={`text-xs font-black ${
                                    isDarkMode ? "text-amber-400" : "text-[#2B6CB0]"
                                  }`}>
                                    📂 {unitWords.length} Thẻ gỗ
                                  </span>
                                  <button
                                    onClick={() => {
                                      playSynthSound("click");
                                      setSelectedUnitForView(unitKey);
                                      if (unitWords.length > 0) {
                                        setSelectedWord(unitWords[0]);
                                      }
                                    }}
                                    className={`px-3 py-1.5 rounded-xl cursor-pointer text-[10px] font-black uppercase tracking-wider transition-all border shadow-2xs group-hover:scale-105 active:scale-95 ${
                                      isDarkMode
                                        ? "bg-amber-400 text-slate-950 border-amber-300 hover:bg-amber-350"
                                        : "bg-[#2B6CB0] text-white border-[#2B6CB0] hover:bg-blue-700"
                                    }`}
                                  >
                                    Thám Hiểm ➔
                                  </button>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  ) : (
                    /* Study view for isSelectedUnitForView */
                    (() => {
                      const unitKey = selectedUnitForView;
                      // Filter words for this Unit
                      const unitWords = combinedVocab.filter((w) => {
                        const match = w.topic.match(/Unit\s+(\d+)/i);
                        const uStr = match ? `Unit ${match[1]}` : w.topic;
                        return uStr === unitKey;
                      });

                      const activeWord = (selectedWord && unitWords.some(w => w.word === selectedWord.word))
                        ? selectedWord
                        : unitWords[0] || combinedVocab[0];

                      const activeIndex = unitWords.findIndex(item => item.word === activeWord.word);

                      const handleNextWord = () => {
                        playSynthSound("click");
                        if (unitWords.length > 0) {
                          const nextIdx = (activeIndex + 1) % unitWords.length;
                          setSelectedWord(unitWords[nextIdx]);
                        }
                      };

                      const handlePrevWord = () => {
                        playSynthSound("click");
                        if (unitWords.length > 0) {
                          const prevIdx = (activeIndex - 1 + unitWords.length) % unitWords.length;
                          setSelectedWord(unitWords[prevIdx]);
                        }
                      };

                      const metadata = getUnitData(unitKey);

                      return (
                        <div className="space-y-6">
                          {/* Breadcrumb Navigation Header */}
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                            <button
                              onClick={() => {
                                playSynthSound("click");
                                setSelectedUnitForView(null);
                              }}
                              className={`self-start px-4 py-2 border rounded-full text-xs font-black uppercase transition-all flex items-center gap-1.5 cursor-pointer hover:scale-103 active:scale-97 ${
                                isDarkMode
                                  ? "bg-slate-900 border-slate-800 text-slate-300 hover:text-white"
                                  : "bg-white border-slate-200 text-slate-700 hover:bg-slate-50 shadow-md"
                              }`}
                            >
                              ⬅️ Trở Lại Danh Sách Unit
                            </button>

                            <div className="flex items-center gap-2">
                              <span className="text-[10px] font-black uppercase tracking-wider text-slate-400">
                                Đang chọn:
                              </span>
                              <span className={`text-[10px] font-black uppercase tracking-wider bg-[#2B6CB0]/10 text-[#2B6CB0] dark:bg-amber-400/10 dark:text-amber-400 px-3 py-1 rounded-full border border-current`}>
                                {unitKey} (Tổng {unitWords.length} thẻ)
                              </span>
                            </div>
                          </div>

                          {/* Unit Title Banner card */}
                          <div className={`p-6 rounded-3xl border-3 flex items-center justify-between relative overflow-hidden transition-all shadow-md ${
                            isDarkMode
                              ? "bg-gradient-to-r from-[#17223b] to-slate-900 border-slate-800"
                              : "bg-gradient-to-r from-blue-50/75 via-indigo-50/50 to-white border-slate-200"
                          }`}>
                            <div className="relative z-10 space-y-1">
                              <span className="text-[10px] font-black text-[#2B6CB0] dark:text-amber-400 uppercase tracking-widest block">
                                Không Gian Bài Học
                              </span>
                              <h2 className={`serif text-2xl font-black italic mt-1 ${isDarkMode ? "text-amber-400" : "text-[#2B6CB0]"}`}>
                                {unitKey} - {metadata.title}
                              </h2>
                              <p className="text-xs text-slate-500 font-bold mt-1">
                                Hãy lật giở từng trang từ vựng dưới đây để rèn luyện thói quen tự học ngoại ngữ cực siêu!
                              </p>
                            </div>
                            <div className="w-16 h-16 bg-white dark:bg-slate-900 rounded-2xl border-2 border-slate-250 flex items-center justify-center text-3xl shadow-xs shrink-0 select-none">
                              {metadata.emoji}
                            </div>
                          </div>

                          {/* Horizontal Quick-Jump mini deck: Just for pages in this Unit */}
                          <div className="space-y-2">
                            <span className={`text-[10px] font-black uppercase tracking-widest block font-sans ${
                              isDarkMode ? 'text-slate-400' : 'text-slate-500'
                            }`}>
                              📦 Khay Thẻ Mini Của {unitKey} ({unitWords.length} Thẻ gỗ):
                            </span>
                            <div className="flex items-center gap-2.5 overflow-x-auto py-3 px-1.5 scrollbar-thin custom-scroll select-none rounded-2xl bg-[#F7F2E8] dark:bg-[#16120E] border-2 border-[#8A5A2B]/25">
                              {unitWords.map((item, idx) => {
                                const isActiveCard = item.word === activeWord.word;
                                const isExtraWord = extraVocabList.some(ev => ev.word.toLowerCase() === item.word.toLowerCase());

                                return (
                                  <button
                                    key={`mini-${item.word}`}
                                    onClick={() => {
                                      playSynthSound("click");
                                      setSelectedWord(item);
                                    }}
                                    className={`shrink-0 px-3 py-2 text-left border-2 flex flex-col justify-between transition-all cursor-pointer w-28 min-h-[66px] rounded-xl ${
                                      isActiveCard
                                        ? isDarkMode
                                          ? "border-amber-400 bg-amber-400/20 text-white shadow-lg scale-102 ring-2 ring-amber-400/50"
                                          : "border-amber-600 bg-amber-100 text-[#4A2E1B] shadow-lg scale-102 font-black ring-2 ring-amber-500/30"
                                        : isExtraWord
                                        ? isDarkMode
                                          ? "border-amber-500/50 bg-[#2D1B10] text-amber-200 shadow-sm"
                                          : "border-amber-500/45 bg-amber-50/70 text-amber-950 shadow-sm"
                                        : isDarkMode
                                        ? "bg-[#1C1815] border-transparent text-slate-300 hover:bg-slate-800"
                                        : "bg-white border-slate-200 text-slate-800 hover:bg-slate-50 hover:border-slate-350"
                                    }`}
                                    style={
                                      isActiveCard
                                        ? isDarkMode
                                          ? {
                                              backgroundImage: "linear-gradient(135deg, rgba(80,45,20,0.4) 0%, rgba(40,20,5,0.4) 110%)",
                                              border: "2px solid #F59E0B"
                                            }
                                          : {
                                              backgroundImage: "linear-gradient(135deg, #F9E7C9 0%, #E6C280 100%)",
                                              border: "2.5px solid #8A5A2B"
                                            }
                                        : undefined
                                    }
                                  >
                                    <div className="flex items-center justify-between w-full">
                                      <span className={`text-[8px] font-black tracking-widest uppercase block ${
                                        isActiveCard
                                          ? isDarkMode ? "text-amber-400" : "text-[#8A5A2B]"
                                          : "text-slate-500"
                                      }`}>
                                        U{idx + 1}
                                      </span>
                                      {isExtraWord && (
                                        <span className="w-2 h-2 bg-amber-500 rounded-full animate-pulse" title="Từ vựng AI nâng cao" />
                                      )}
                                    </div>
                                    <span className="text-xs font-black truncate block mt-0.5" style={{ color: isActiveCard ? (isDarkMode ? "#FBBF24" : "#4A2E1B") : undefined }}>
                                      {item.word}
                                    </span>
                                  </button>
                                );
                              })}
                            </div>
                          </div>

                          {/* AI Expand +3 Words specific topic booster */}
                          <div className={`p-4 rounded-3xl border-2 transition-all duration-300 relative overflow-hidden ${
                            isDarkMode ? "bg-gradient-to-br from-[#1F1710] to-[#111827] border-[#8A5A2B]/40 shadow-xl" : "bg-gradient-to-br from-[#FEFAEC] to-[#F1F5F9] border-amber-200 shadow-md"
                          }`}>
                            <span className="absolute -right-6 -bottom-6 text-7xl opacity-10 select-none">🧙‍♂️</span>
                            
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 relative z-10">
                              <div className="space-y-1">
                                <div className="flex items-center gap-2">
                                  <span className="text-lg">✨</span>
                                  <h4 className="text-sm font-black uppercase tracking-wider text-[#C05621] dark:text-amber-400">Archimedes+ AI Vocab Room</h4>
                                </div>
                                <p className="text-xs text-slate-600 dark:text-slate-300 font-medium">
                                  Mở rộng từ vựng Discover nâng cao ngoài SGK cho chủ đề bài học: <span className="font-extrabold text-[#2B6CB0] dark:text-amber-300">"{activeWord.topic}"</span>!
                                </p>
                              </div>
                              <button
                                disabled={isExpandingVocab}
                                onClick={() => expandVocabularyAI(activeWord.topic)}
                                className={`px-4 py-2.5 rounded-xl cursor-pointer text-xs font-black uppercase tracking-wider border transition-all hover:scale-102 active:scale-98 shrink-0 flex items-center gap-1.5 ${
                                  isExpandingVocab
                                    ? "bg-slate-300 border-slate-450 text-slate-500 cursor-not-allowed"
                                    : "bg-amber-400 hover:bg-amber-350 text-slate-950 border-slate-950 shadow-sm"
                                }`}
                              >
                                {isExpandingVocab ? (
                                  <>
                                    <span className="w-3.5 h-3.5 border-2 border-slate-950 border-t-transparent rounded-full animate-spin" />
                                    <span>AI Đang Triệu Hồi...</span>
                                  </>
                                ) : (
                                  <>
                                    <span>🧙‍♂️ Buddy AI Khai Phá +3 Từ</span>
                                  </>
                                )}
                              </button>
                            </div>

                            {/* Alert Box */}
                            <AnimatePresence>
                              {expandedVocabAlert && (
                                <motion.div
                                  initial={{ opacity: 0, height: 0 }}
                                  animate={{ opacity: 1, height: "auto" }}
                                  exit={{ opacity: 0, height: 0 }}
                                  className="mt-3 p-3 bg-amber-500/15 dark:bg-amber-400/10 border border-amber-500/30 rounded-2xl text-xs text-slate-700 dark:text-amber-200 font-bold flex items-start gap-1.5"
                                >
                                  <span className="text-base leading-none">🚀</span>
                                  <div className="flex-1">
                                    {expandedVocabAlert}
                                  </div>
                                  <button
                                    onClick={() => setExpandedVocabAlert(null)}
                                    className="text-slate-400 hover:text-slate-600 cursor-pointer text-xs font-black ml-auto"
                                  >
                                    ✕
                                  </button>
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>

                          {/* Study Slide card - carousel view */}
                          {unitWords.length > 0 ? (
                            <div className="flex items-center justify-between gap-4 max-w-2xl mx-auto">
                              <button
                                onClick={handlePrevWord}
                                className={`w-11 h-11 shrink-0 rounded-full flex items-center justify-center border-2 transition-all cursor-pointer hover:scale-105 active:scale-95 ${
                                  isDarkMode
                                    ? "bg-slate-900 border-slate-800 text-slate-200 hover:bg-slate-800"
                                    : "bg-white border-slate-200 text-slate-700 hover:bg-slate-50 shadow-md"
                                }`}
                                title="Từ vựng trước"
                              >
                                <ChevronLeft className="w-6 h-6" />
                              </button>

                              <div className="flex-1 min-w-0">
                                <AnimatePresence mode="wait">
                                  <motion.div
                                    key={activeWord.word}
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -20 }}
                                    transition={{ duration: 0.18 }}
                                    className={`w-full p-6 sm:p-8 rounded-3xl border-3 flex flex-col justify-between min-h-[300px] shadow-lg relative overflow-hidden ${
                                      isDarkMode
                                        ? "bg-[#111827] border-slate-800 text-white"
                                        : "bg-white border-slate-900 text-slate-900"
                                    }`}
                                  >
                                    {/* Card Header Unit & Tracker */}
                                    <div className="flex items-center justify-between pb-3 border-b border-dashed border-slate-200 dark:border-slate-800">
                                      <span className={`text-[11px] font-black px-3 py-1 rounded-full uppercase tracking-wider border ${
                                        isDarkMode
                                          ? "bg-slate-900 border-slate-850 text-amber-400"
                                          : "bg-blue-50 border-blue-100 text-[#2B6CB0]"
                                      }`}>
                                        📌 {activeWord.topic}
                                      </span>
                                      <span className={`text-[10px] font-mono font-bold tracking-widest ${
                                        isDarkMode ? "text-slate-400" : "text-slate-500"
                                      }`}>
                                        PHIẾU {activeIndex + 1} / {unitWords.length}
                                      </span>
                                    </div>

                                    {/* Word Display Area */}
                                    <div className="my-5 text-center space-y-2">
                                      <div className="flex items-center justify-center gap-2">
                                        <h3 className={`serif text-4xl font-extrabold tracking-wide ${
                                          isDarkMode ? "text-amber-300" : "text-[#2B6CB0]"
                                        }`}>
                                          {activeWord.word}
                                        </h3>
                                        <button
                                          onClick={() => speakWord(activeWord.word)}
                                          className="p-1.5 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-slate-500 hover:text-blue-600 dark:hover:text-amber-400 active:scale-95 cursor-pointer"
                                          title="Nghe phát âm từ vựng"
                                        >
                                          <Volume2 className="w-5 h-5" />
                                        </button>
                                      </div>
                                      <p className={`font-mono text-sm tracking-wider ${
                                        isDarkMode ? "text-slate-400" : "text-slate-500"
                                      }`}>
                                        Phát âm: <span className="font-sans font-bold">[{activeWord.pronunciation}]</span>
                                      </p>
                                    </div>

                                    {/* Translation Core Meaning Panel */}
                                    <div className={`p-4 rounded-2xl border-2 mb-4 text-center ${
                                      isDarkMode
                                        ? "bg-slate-900 border-slate-800 text-white"
                                        : "bg-slate-50 border-slate-200 text-slate-900"
                                    }`}>
                                      <span className={`text-[10px] font-black uppercase tracking-wider block mb-1 ${
                                        isDarkMode ? "text-amber-400" : "text-[#2B6CB0]"
                                      }`}>
                                        Ý nghĩa từ vựng:
                                      </span>
                                      <p className="text-base font-extrabold leading-snug">
                                        {activeWord.meaning}
                                      </p>
                                    </div>

                                    {/* Mnemonic Story Segment */}
                                    <div className={`p-4 rounded-2xl border text-xs leading-relaxed space-y-2.5 mb-4 ${
                                      isDarkMode ? "bg-slate-900/50 border-slate-850 text-slate-300" : "bg-blue-50/35 border-blue-50 text-slate-700"
                                    }`}>
                                      <div className="flex items-center justify-between">
                                        <h5 className={`font-black uppercase tracking-wider text-[10px] flex items-center gap-1 ${
                                          isDarkMode ? "text-amber-400" : "text-[#2B6CB0]"
                                        }`}>
                                          <span>💡 Liên Tưởng Học Tập:</span>
                                        </h5>
                                        <button
                                          onClick={() => speakWord(getEnglishDefinitionForWord(activeWord))}
                                          className="px-2.5 py-1 rounded-lg bg-white dark:bg-slate-850 border border-slate-200 dark:border-slate-750 flex items-center gap-1.5 text-[9px] text-[#2B6CB0] dark:text-amber-400 font-extrabold transition-all hover:scale-102 cursor-pointer active:scale-98 shadow-2xs"
                                          title="Nghe phát âm cả câu tiếng Anh"
                                        >
                                          <Volume2 className="w-3 h-3 text-blue-500 dark:text-amber-400" />
                                          <span>Nghe câu tiếng Anh</span>
                                        </button>
                                      </div>
                                      <div className="space-y-1.5 text-justify">
                                        <p className="font-extrabold text-[#2B6CB0] dark:text-amber-300 italic">
                                          "{getEnglishDefinitionForWord(activeWord)}"
                                        </p>
                                        <div className="h-px bg-slate-200/50 dark:bg-slate-800/50 my-1" />
                                        <p className="font-medium text-slate-650 dark:text-slate-350">
                                          {parseAssociation(activeWord.association).vietnamese}
                                        </p>
                                      </div>
                                    </div>

                                    {/* Actions segment (Speaker button) */}
                                    <div className="flex items-center justify-between pt-3 border-t border-slate-200 dark:border-slate-800">
                                      <span className={`text-[10px] uppercase font-bold tracking-wide flex items-center gap-1.5 ${
                                        isDarkMode ? "text-slate-400" : "text-slate-500"
                                      }`}>
                                        <Info className="w-3.5 h-3.5 shrink-0" />
                                        Nhấp nút loa để nghe giọng đọc Mỹ
                                      </span>

                                      <button
                                        onClick={() => speakBoth(activeWord.word, getEnglishDefinitionForWord(activeWord))}
                                        className={`px-4 py-2 cursor-pointer rounded-full flex items-center gap-1.5 text-xs font-black uppercase border transition-all hover:scale-102 active:scale-98 ${
                                          isDarkMode
                                            ? "bg-amber-400 hover:bg-amber-305 text-slate-950 border-white shadow-xs"
                                            : "bg-[#2B6CB0] hover:bg-blue-700 text-white border-slate-900 shadow-sm"
                                        }`}
                                        title="Nghe đọc liên hoàn cả từ lẫn câu"
                                      >
                                        <Volume2 className="w-4 h-4" />
                                        <span>🗣️ Đọc Từ & Câu</span>
                                      </button>
                                    </div>
                                  </motion.div>
                                </AnimatePresence>
                              </div>

                              <button
                                onClick={handleNextWord}
                                className={`w-11 h-11 shrink-0 rounded-full flex items-center justify-center border-2 transition-all cursor-pointer hover:scale-105 active:scale-95 ${
                                  isDarkMode
                                    ? "bg-slate-900 border-slate-800 text-slate-200 hover:bg-slate-800"
                                    : "bg-white border-slate-200 text-slate-700 hover:bg-slate-50 shadow-md"
                                }`}
                                title="Từ vựng tiếp theo"
                              >
                                <ChevronRight className="w-6 h-6" />
                              </button>
                            </div>
                          ) : (
                            <div className={`p-10 rounded-3xl border-2 border-dashed text-center ${
                              isDarkMode ? "bg-slate-900 border-slate-800 text-slate-450" : "bg-slate-50 border-slate-200 text-slate-500"
                            }`}>
                              Không có từ vựng nào trong Unit này!
                            </div>
                          )}
                        </div>
                      );
                    })()
                  )}
                </motion.div>
              )}

              {/* TAB 2: GRAMMAR DETECTIVE */}
              {currentTab === "grammar" && (
                <motion.div
                  key="grammar-tab"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  className="space-y-6"
                >
                  <div className="glass-card h-40 p-6 flex items-center justify-between relative overflow-hidden shadow-xs">
                    <div className="relative z-10">
                      <span className="text-[10px] font-extrabold text-amber-600 bg-amber-50 border border-amber-200 px-3 py-1 rounded-full uppercase tracking-widest">
                        Thử thách 5 Phút Sửa Lỗi Ngữ Pháp
                      </span>
                      <h2 className="serif text-3xl italic text-[#2B6CB0] font-bold mt-2">
                        Detective Mission: The Missing "To-Be"!
                      </h2>
                      <p className="text-xs text-slate-500 mt-1">
                        Ngăn chặn trùm rùa lấy trộm động từ hỗ trợ! Hãy tìm từ ngữ còn thiếu của từng câu cứu người tuyết / các nhà khoa học.
                      </p>
                    </div>
                    <div className="w-24 h-24 bg-[#2B6CB0]/5 rounded-full flex items-center justify-center shrink-0 shadow-inner">
                      <span className="text-5xl">🕵️‍♂️</span>
                    </div>
                  </div>

                  <div className="glass-card p-6 flex flex-col items-center justify-center text-center gap-6 min-h-[350px]">
                    
                    {/* Top Progress bar */}
                    <div className="w-full flex items-center justify-between text-xs font-bold text-slate-400">
                      <span>Tiến Đền Thám Tử: {grammarIndex + 1}/{GRAMMAR_QUESTIONS.length}</span>
                      <span>+{progress.coins} Coins</span>
                    </div>

                    <div className="flex flex-col gap-3 w-full">
                      {/* Big question block */}
                      <div className="bg-white px-6 py-8 rounded-3xl shadow-xs border border-gray-100">
                        <p className="text-2xl font-bold text-slate-800 tracking-wide">
                          {currentGrammar.wrongSentence.split(" ").map((word, index) => {
                            const isErrorPart = word.toLowerCase().includes(currentGrammar.errorPart.toLowerCase()) || 
                                                currentGrammar.errorPart.split(" ").some(ep => word.toLowerCase().includes(ep.toLowerCase()));
                            
                            return (
                              <span
                                key={index}
                                className={`mx-1 px-1 rounded-md py-0.5 ${
                                  isErrorPart
                                    ? "bg-red-50 border-b-2 border-dashed border-[#F87171] text-[#F87171] font-extrabold"
                                    : ""
                                }`}
                              >
                                {word}
                              </span>
                            );
                          })}
                        </p>
                      </div>

                      {/* Vietnamese Subtitle translation */}
                      <p className="text-[#2B6CB0] italic text-md font-bold mt-1.5 font-sans">
                        [ {currentGrammar.hintVi} ]
                      </p>
                    </div>

                    {/* Feedback result */}
                    {answeredGrammar && (
                      <motion.div
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className={`w-full p-4 rounded-2xl border text-left flex gap-3 ${
                          isGrammarCorrect
                            ? "bg-[#9AE6B4]/20 border-[#9AE6B4] text-emerald-900"
                            : "bg-[#F87171]/15 border-[#F87171] text-rose-950"
                        }`}
                      >
                        <span className="text-3xl">{isGrammarCorrect ? "🎉" : "💡"}</span>
                        <div>
                          <h4 className="font-extrabold text-sm flex items-center gap-1">
                            <span>{isGrammarCorrect ? "Excellent, Khang! *[Tiếng Ting!]*" : "Almost there! (Gần đúng rồi, chúng mình thử lại nhé!)"}</span>
                          </h4>
                          <p className="text-xs mt-1 leading-relaxed opacity-95">
                            {isGrammarCorrect ? currentGrammar.explanationVi : currentGrammar.hintEn}
                          </p>
                        </div>
                      </motion.div>
                    )}

                    {/* Grammar Answer Selection Buttons */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full">
                      {["am", "is", "are"].map((opt) => {
                        const isSelected = selectedGrammarOption === opt;
                        const isThisCorrect = opt.toLowerCase() === currentGrammar.missingWord.toLowerCase();
                        
                        let btnStyle = "border-2 border-gray-200 text-slate-700 hover:bg-slate-50";
                        if (answeredGrammar) {
                          if (isThisCorrect) {
                            btnStyle = "bg-[#2B6CB0] text-white border-[#2B6CB0] shadow-md scale-102";
                          } else if (isSelected) {
                            btnStyle = "bg-[#F87171] text-white border-[#F87171] opacity-75 line-through";
                          } else {
                            btnStyle = "opacity-40 border-gray-100 bg-slate-50";
                          }
                        } else if (isSelected) {
                          btnStyle = "bg-[#F6AD55] text-white border-[#F6AD55]";
                        }

                        return (
                          <button
                            key={opt}
                            onClick={() => handleGrammarSubmit(opt)}
                            disabled={answeredGrammar}
                            className={`px-8 py-3.5 rounded-2xl font-bold transition-all text-lg select-none cursor-pointer ${btnStyle}`}
                          >
                            <span>{opt}</span>
                          </button>
                        );
                      })}
                    </div>

                    {/* Next Button or feedback instruction */}
                    {answeredGrammar && (
                      <button
                        id="btn-next-grammar"
                        onClick={handleNextGrammar}
                        className="w-full sm:w-auto bg-[#2B6CB0] hover:bg-blue-700 text-white font-extrabold py-3 px-10 rounded-2xl transition-all shadow-md hover:shadow-blue-200 cursor-pointer text-xs uppercase tracking-wider"
                      >
                        Vụ Án Tiếp Theo 🕵️‍♀️ ➔
                      </button>
                    )}

                  </div>

                  {/* Detective tips footer */}
                  <div className="bg-white rounded-2xl border border-gray-150 p-4 flex gap-4 items-center">
                    <div className="w-10 h-10 rounded-full bg-[#F87171] flex items-center justify-center text-white text-lg font-bold">
                      💬
                    </div>
                    <p className="text-xs text-slate-600 leading-tight">
                      <b>Buddy tư vấn:</b> "Khang ơi, luôn đếm xem chủ ngữ có bao nhiêu người/vật nhé! <b>1 người</b> đi cùng hiêp sĩ <b>'is'</b>, còn <b>nhiều người</b> đi cùng hiệp sĩ <b>'are'</b> nha mẹ!"
                    </p>
                  </div>
                </motion.div>
              )}

              {/* TAB 3: KHANG'S LAB (MATHS & SCIENCE) */}
              {currentTab === "lab" && (
                <motion.div
                  key="lab-tab"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  className="space-y-6"
                >
                  <div className="glass-card h-40 p-6 flex items-center justify-between relative overflow-hidden shadow-xs">
                    <div className="relative z-10">
                      <span className="text-[10px] font-extrabold text-[#2B6CB0] bg-blue-50 border border-blue-200 px-3 py-1 rounded-full uppercase tracking-widest">
                        Lab Room: Science & Math Experiments
                      </span>
                      <h2 className="serif text-3xl italic text-[#2B6CB0] font-bold mt-2">
                        Welcome to Khang's Lab! 🧪🔬
                      </h2>
                      <p className="text-xs text-slate-500 mt-1">
                        Hãy biến những thí nghiệm phức tạp thành trò chơi giải đố! Hãy nhấp vào các từ để nghe định nghĩa giải thích.
                      </p>
                    </div>
                    <div className="w-24 h-24 bg-[#9AE6B4]/10 rounded-full flex items-center justify-center shrink-0 shadow-inner">
                      <span className="text-5xl animate-spin">⚙️</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

                    {/* Lab Question Court */}
                    <div className="md:col-span-2 glass-card p-6 flex flex-col gap-5 justify-between min-h-[380px]">
                      
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-extrabold bg-[#2B6CB0]/10 text-[#2B6CB0] px-3 py-1 rounded-full uppercase">
                          {currentLab.category} Lab - {currentLab.title}
                        </span>
                        
                        {/* Audio guidance mock trigger */}
                        <button
                          onClick={() => speakWord(currentLab.content.question)}
                          className="text-xs font-bold text-slate-500 flex items-center gap-1 hover:text-slate-800"
                        >
                          <Volume2 className="w-4 h-4 text-blue-700" />
                          <span>Nghe Câu Hỏi</span>
                        </button>
                      </div>

                      <div className="space-y-3">
                        {/* Question title with hoverable terms */}
                        <h3 className="text-lg font-bold text-slate-805 leading-relaxed">
                          {highlightAndCheckKeyWords(currentLab.content.question)}
                        </h3>

                        {/* Vietnamese subtitlings */}
                        <p className="text-xs text-[#2B6CB0] bg-[#2B6CB0]/5 border-l-4 border-l-[#2B6CB0] p-3 rounded-r-xl italic font-medium leading-relaxed">
                          [ {currentLab.objectiveVi} ]
                          <br />
                          <span className="font-extrabold text-xs">Cần trả lời:</span> {currentLab.content.questionVi}
                        </p>
                      </div>

                      {/* Lab Option Buttons */}
                      <div className="flex flex-col gap-2.5">
                        {currentLab.content.options.map((opt, oIdx) => {
                          const isSelected = selectedLabOption === oIdx;
                          const isThisCorrectOption = oIdx === currentLab.content.answerIndex;
                          
                          let btnStyle = "bg-white hover:bg-slate-50 text-slate-700 border border-gray-200";
                          if (answeredLab) {
                            if (isThisCorrectOption) {
                              btnStyle = "bg-[#9AE6B4]/30 text-emerald-900 border-[#9AE6B4] ring-2 ring-[#9AE6B4] font-black";
                            } else if (isSelected) {
                              btnStyle = "bg-red-50 text-red-700 border-red-200 line-through opacity-70";
                            } else {
                              btnStyle = "opacity-40 bg-slate-50 border-gray-100";
                            }
                          }

                          return (
                            <button
                              key={oIdx}
                              onClick={() => handleLabSubmit(oIdx)}
                              disabled={answeredLab}
                              className={`w-full text-left p-3.5 rounded-2xl font-bold transition-all text-xs flex items-center gap-2.5 cursor-pointer ${btnStyle}`}
                            >
                              <span className="w-6 h-6 rounded-full bg-slate-100 text-[#2B6CB0] font-black text-xs flex items-center justify-center shrink-0">
                                {String.fromCharCode(65 + oIdx)}
                              </span>
                              <span>{opt}</span>
                            </button>
                          );
                        })}
                      </div>

                      {/* Feedback box */}
                      {answeredLab && (
                        <div className={`p-4 rounded-2xl text-xs flex items-center gap-3 ${isLabCorrect ? 'bg-[#9AE6B4]/20 text-emerald-950' : 'bg-red-50 text-red-900'}`}>
                          <span className="text-2xl">{isLabCorrect ? "🌟" : "💡"}</span>
                          <div>
                            <span className="font-extrabold block mb-0.5">{isLabCorrect ? "[Tiếng Ting!]" : "[Hãy nhìn gợi ý]"}</span>
                            <p>{currentLab.content.labNotes}</p>
                          </div>
                        </div>
                      )}

                      {/* Action buttons */}
                      {answeredLab && (
                        <div className="flex justify-end mt-2">
                          <button
                            id="btn-next-lab"
                            onClick={handleNextLab}
                            className="bg-[#2B6CB0] hover:bg-blue-700 text-white font-extrabold py-2.5 px-6 rounded-xl hover:scale-102 active:scale-98 transition-all text-xs cursor-pointer inline-flex items-center gap-1.5"
                          >
                            <span>Thử Nghiệm Tiếp Theo</span>
                            <ChevronRight className="w-4 h-4" />
                          </button>
                        </div>
                      )}

                    </div>

                    {/* Dictionary popover based on hovered keyword */}
                    <div className="md:col-span-1 flex flex-col gap-4">
                      
                      {/* Active hovering vocabulary assistance card */}
                      <div className="glass-card p-5 border-2 border-[#2B6CB0]/20 flex flex-col justify-between h-full bg-radial from-blue-50/20 via-white to-white min-h-[380px]">
                        
                        <div>
                          <h4 className="serif text-md font-bold text-[#2B6CB0] uppercase tracking-wider mb-2 flex items-center gap-1.5 border-b border-gray-100 pb-2">
                            <span>🧪 Lab Dictionary Helper</span>
                          </h4>

                          {labWordHovered ? (
                            <div className="space-y-4 animate-fade-in">
                              
                              <div className="flex items-center justify-between">
                                <span className="text-[10px] bg-amber-100 text-amber-800 font-extrabold px-2 py-0.5 rounded-md">
                                  {labWordHovered.topic}
                                </span>
                                <button
                                  onClick={() => speakWord(labWordHovered.word)}
                                  className="text-slate-400 hover:text-slate-800"
                                >
                                  <Volume2 className="w-4 h-4" />
                                </button>
                              </div>

                              <div>
                                <h3 className="serif text-2xl font-bold text-[#2B6CB0]">
                                  {labWordHovered.word}
                                </h3>
                                <p className="text-xs text-slate-403 italic mt-0.5">{labWordHovered.pronunciation}</p>
                              </div>

                              <div className="bg-slate-50 p-3 rounded-xl border border-gray-100">
                                <span className="text-[10px] font-extrabold text-slate-400 uppercase">Tiếng Việt</span>
                                <p className="text-xs font-bold text-slate-800 mt-0.5">{labWordHovered.meaning}</p>
                              </div>

                              <div className="bg-amber-50/50 p-3 rounded-xl border border-amber-100 text-xs text-slate-600 leading-relaxed italic">
                                <b>Phác họa liên tưởng:</b> {labWordHovered.association}
                              </div>

                            </div>
                          ) : (
                            <div className="text-slate-400 text-xs py-10 text-center space-y-3">
                              <div className="text-3xl">👈</div>
                              <p>Hãy <b>nhấp hoặc di chuột</b> vào các từ vựng màu xanh nét đứt gạch ở đề bài để tra cứu nhanh siêu năng lực khoa học nhé!</p>
                            </div>
                          )}
                        </div>

                        {labWordHovered && (
                          <div className="text-[10px] text-slate-400 text-center mt-4">
                            Đang xem: {labWordHovered.word} • Chọn từ khác để tra.
                          </div>
                        )}

                      </div>

                    </div>

                  </div>

                  {/* 🔬 Quantum Microscope (Exclusive Science Lens Perk) */}
                  {purchasedItems.includes("science-lens") && (
                    <div className="glass-card p-6 border-2 border-indigo-200/50 mt-8 bg-gradient-to-br from-indigo-50/10 via-white to-indigo-50/5 shadow-lg rounded-3xl text-slate-800">
                      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-4 border-b border-indigo-100">
                        <div className="flex items-center gap-3">
                          <span className="text-4xl animate-pulse select-none">🔬</span>
                          <div>
                            <h3 className="serif text-lg font-black text-indigo-950 flex flex-wrap items-center gap-2">
                              <span>QUANTUM MICROSCOPE LAB</span>
                              <span className="text-[10px] font-sans bg-indigo-150 text-indigo-700 px-2 py-0.5 rounded-full font-bold uppercase tracking-wider">
                                Kính Lúp Lượng Tử Kích Hoạt
                              </span>
                            </h3>
                            <p className="text-xs text-indigo-500 font-semibold">Soi kĩ tế bào thực vật, giọt nước tinh thể & từ trường lượng tử!</p>
                          </div>
                        </div>
                        
                        {/* Target selector buttons */}
                        <div className="flex flex-wrap gap-2">
                          <button
                            onClick={() => { setMicroscopeTarget("leaf"); playSynthSound("success"); }}
                            className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all ${
                              microscopeTarget === "leaf"
                                ? "bg-emerald-600 text-white shadow-sm scale-105"
                                : "bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200"
                            }`}
                          >
                            🍃 Oak Leaf (Lá Sồi)
                          </button>
                          <button
                            onClick={() => { setMicroscopeTarget("water"); playSynthSound("success"); }}
                            className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all ${
                              microscopeTarget === "water"
                                ? "bg-blue-600 text-white shadow-sm scale-105"
                                : "bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200"
                            }`}
                          >
                            💧 Water Drop (Giọt Nước)
                          </button>
                          <button
                            onClick={() => { setMicroscopeTarget("magnet"); playSynthSound("success"); }}
                            className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all ${
                              microscopeTarget === "magnet"
                                ? "bg-purple-600 text-white shadow-sm scale-105"
                                : "bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200"
                            }`}
                          >
                            🧲 Magnetic Field (Sóng Từ)
                          </button>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 mt-6 items-center">
                        {/* Zoom controls */}
                        <div className="md:col-span-4 space-y-5">
                          <div className="bg-slate-50 border border-slate-150 rounded-2xl p-4">
                            <div className="flex items-center justify-between mb-2">
                              <span className="text-xs font-extrabold text-[#2B6CB0] uppercase tracking-wider">Bộ Điều Khiển Phóng Đại</span>
                              <span className="text-xs font-mono font-bold text-slate-750 bg-slate-200/60 px-2 py-0.5 rounded">
                                x{microscopeZoom.toLocaleString()}
                              </span>
                            </div>
                            
                            <input
                              type="range"
                              min={100}
                              max={100000}
                              step={100}
                              value={microscopeZoom}
                              onChange={(e) => {
                                setMicroscopeZoom(Number(e.target.value));
                                if (Number(e.target.value) % 5000 === 0) playSynthSound("click");
                              }}
                              className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-650"
                            />
                            <div className="flex justify-between text-[10px] text-slate-500 mt-1 font-mono font-semibold">
                              <span>x100 (Tế Bào)</span>
                              <span>x50,000</span>
                              <span>x100,000 (Nguyên Tử)</span>
                            </div>
                          </div>

                          <div className="bg-amber-50/50 border border-amber-200 rounded-2xl p-4 text-xs text-amber-950 font-medium">
                            <p className="flex items-center gap-1.5 mb-1 text-amber-800 font-extrabold text-xs">
                              <span>💡 MÁCH NHỎ CHO KHANG:</span>
                            </p>
                            <p className="leading-relaxed">Thay đổi thanh gạt zoom để soi sâu vào cấu trúc siêu cấp thú vị! Hãy khám phá xem cấu tạo vật chất biến hình kì vĩ thế nào nhé!</p>
                          </div>
                        </div>

                        {/* Lens window and description */}
                        <div className="md:col-span-8 grid grid-cols-1 sm:grid-cols-12 gap-5 items-center bg-slate-900 border-4 border-slate-800 rounded-3xl p-5 shadow-inner relative overflow-hidden text-slate-100">
                          
                          {/* Hologram Circle */}
                          <div className="sm:col-span-5 flex justify-center">
                            <div className="relative w-44 h-44 rounded-full border-4 border-indigo-400 bg-slate-950 flex flex-col items-center justify-center overflow-hidden shadow-inner transform transition-all hover:scale-105 duration-300">
                              {/* Grid overlay */}
                              <div className="absolute inset-x-0 h-[1px] bg-indigo-500/10 top-1/2"></div>
                              <div className="absolute inset-y-0 w-[1px] bg-indigo-500/10 left-1/2"></div>
                              
                              {/* Scanning line */}
                              <div className="absolute inset-x-0 h-0.5 bg-cyan-400/30 top-0 animate-[bounce_3s_infinite] pointer-events-none"></div>

                              {/* Visuals base on Target and Zoom */}
                              <div className="text-6xl filter drop-shadow-[0_0_12px_rgba(34,197,94,0.4)] animate-pulse transition-all duration-300">
                                {microscopeTarget === "leaf" ? (
                                  microscopeZoom < 5000 ? "🍃" : microscopeZoom < 50000 ? "🧬" : "🔋"
                                ) : microscopeTarget === "water" ? (
                                  microscopeZoom < 5000 ? "🦠" : microscopeZoom < 50000 ? "🧪" : "⚛️"
                                ) : (
                                  microscopeZoom < 5000 ? "🧲" : microscopeZoom < 50000 ? "🌀" : "🧭"
                                )}
                              </div>

                              {/* Extra surrounding orbits if ultra zoom */}
                              {microscopeZoom >= 50000 && (
                                <div className="absolute inset-0 border-2 border-dashed border-cyan-400/25 rounded-full animate-spin"></div>
                              )}
                              
                              <div className="absolute bottom-1 bg-black/60 px-2 py-0.5 rounded-md text-[9px] font-mono text-cyan-400">
                                ZOOM: x{microscopeZoom.toLocaleString()}
                              </div>
                            </div>
                          </div>

                          {/* Text descriptions */}
                          <div className="sm:col-span-7 space-y-3">
                            <div>
                              <h4 className="serif font-extrabold text-sm text-cyan-400">
                                {microscopeTarget === "leaf" ? (
                                  microscopeZoom < 5000 
                                    ? "Oak Leaf Surface (Cơ cấu Gân Lá Sồi)" 
                                    : microscopeZoom < 50000 
                                      ? "Chloroplast Cell Grid (Lưới Tế Bào Diệp Lục)" 
                                      : "Photonic Chlorophyll (Phân Tử Năng Lượng Ánh Sáng)"
                                ) : microscopeTarget === "water" ? (
                                  microscopeZoom < 5000 
                                    ? "Mineral and Micro-elements (Hạt Khoáng Chất)" 
                                    : microscopeZoom < 50000 
                                      ? "Pure Crystal Water Cells (Tinh Thể Nước Tinh Khiết)" 
                                      : "Atomic Hydrogen & Oxygen Bonds (Liên Kết H2O)"
                                ) : (
                                  microscopeZoom < 5000 
                                    ? "Flux Core Lines (Đường Sức Từ Trường)" 
                                    : microscopeZoom < 50000 
                                      ? "Magnetic Copper Resonance (Vi Hạt Nguyên Tử Đồng)" 
                                      : "Spinning Quantum Electron Field (Quỹ Đạo Electron)"
                                )}
                              </h4>
                              <p className="text-[10px] text-indigo-300 font-mono tracking-wider font-extrabold uppercase mt-0.5">
                                Phân tích mẫu khoa học lượng tử
                              </p>
                            </div>

                            <div className="text-xs text-slate-300 space-y-1.5 border-t border-slate-800 pt-2.5">
                              <p className="font-bold">
                                {microscopeTarget === "leaf" ? (
                                  microscopeZoom < 5000 
                                    ? "🌿 At this zoom, we see the veins of the oak leaf carrying rich forest water to keep the leaf green and fresh!"
                                    : microscopeZoom < 50000 
                                      ? "🧬 Chloroplasts behave like solar power plants inside the cells, absorbing sun's bright light!"
                                      : "⚡ Quantum energy converts sun photons into chemical batteries for the plant to breathe and grow!"
                                ) : microscopeTarget === "water" ? (
                                  microscopeZoom < 5000 
                                    ? "💧 Tiny essential minerals dissolving in fresh water! Friendly minerals help Khang's bones and brain stay strong."
                                    : microscopeZoom < 50000 
                                      ? "💎 Pure mineral water clusters joining together in geometric snowflake shapes under extreme low temperature."
                                      : "⚛️ Two mini Hydrogen atoms holding hands with a big Oxygen atom! This molecular bond forms the water we drink."
                                ) : (
                                  microscopeZoom < 5000 
                                    ? "🧲 North and South poles sending invisible energy lines! These waves pull iron filings and align magnetic compasses."
                                    : microscopeZoom < 50000 
                                      ? "🌀 Copper particles echoing inside the magnet! It generates small electric currents as magnetic flux passes through."
                                      : "🧭 Spinning quantum electron clouds! This electrical spinning creates the force field that pulls metal towards it."
                                )}
                              </p>
                              
                              <p className="text-slate-450 italic text-[11px] leading-relaxed">
                                {microscopeTarget === "leaf" ? (
                                  microscopeZoom < 5000 
                                    ? "🔍 (Ở độ phóng này, chúng ta nhìn rõ các đường gân lá dẫn dòng nước mát nuôi dưỡng toàn bộ lá sồi xanh tươi.)"
                                    : microscopeZoom < 50000 
                                      ? "🔍 (Lưới lục lạp đóng vai trò như những nhà máy hấp thu ánh sáng mặt trời để tổng hợp chất dinh dưỡng.)"
                                      : "🔍 (Cơ chế lượng tử biến đổi ánh sáng quang năng mặt trời thành pin hóa học nuôi cơ thể cây sồi dồi dào!)"
                                ) : microscopeTarget === "water" ? (
                                  microscopeZoom < 5000 
                                    ? "🔍 (Các hạt khoáng chất thiết yếu hòa tan giúp bồi bổ xương cốt và phát triển trí não vượt trội!)"
                                    : microscopeZoom < 50000 
                                      ? "🔍 (Mạng lưới tinh thể kết tinh một cách nghệ thuật thành hình lục giác đối xứng tuyệt đẹp trong môi trường mát lạnh.)"
                                      : "🔍 (Hai nguyên tử Hydro ôm lấy Oxygen tạo thành liên kết H2O hoàn mỹ nuôi sống vạn vật hành tinh.)"
                                ) : (
                                  microscopeZoom < 5000 
                                    ? "🔍 (Cực Bắc và Nam đang bắn các đường sức từ vô hình sắp xếp kim la bàn luôn đúng hướng bản đồ!)"
                                    : microscopeZoom < 50000 
                                      ? "🔍 (Sự cộng hưởng nguyên tử đồng sinh ra dòng điện cảm ứng xoáy khi có sự biến thiên từ thông.)"
                                      : "🔍 (Đám mây electron xoay tròn với vận tốc cực lớn tạo thành từ trường vĩnh cửu hút sắt thép oai hùng!)"
                                )}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

              </motion.div>
              )}

              {/* TAB 4: ASK BUDDY (CHATBOT) */}
              {currentTab === "buddy" && (
                <motion.div
                  key="buddy-tab"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  className="space-y-6"
                >
                  <div className="glass-card h-40 p-6 flex items-center justify-between relative overflow-hidden shadow-xs">
                    <div className="relative z-10">
                      <span className="text-[10px] font-extrabold text-[#FB923C] bg-orange-50 border border-orange-200 px-3 py-1 rounded-full uppercase tracking-widest">
                        NÓI TRÒ CHUYỆN CÙNG BUDDY
                      </span>
                      <h2 className="serif text-3xl italic text-[#2B6CB0] font-bold mt-2">
                        Ask Buddy: Trợ Lý Vũ Trụ Thần Kỳ
                      </h2>
                      <p className="text-xs text-slate-500 mt-1">
                        Hãy hỏi bất cứ điều gì liên quan đến thế giới học thuật quanh ta như: "Tại sao lá cây màu xanh?", "Vì sao nam châm đẩy nhau?"...
                      </p>
                    </div>
                    <div className="w-24 h-24 bg-[#FB923C]/5 rounded-full flex items-center justify-center shrink-0 shadow-inner">
                      <span className="text-5xl animate-bounce">🤖</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                    {/* Chat Arena */}
                    <div className="lg:col-span-2 glass-card p-4 flex flex-col justify-between h-[450px]">
                      
                      {/* Active logs messages area */}
                      <div className="flex-1 overflow-y-auto space-y-4 pr-2 custom-scroll max-h-[360px]">
                        {messages.map((m) => {
                          const isModel = m.role === "model";
                          return (
                            <div
                              key={m.id}
                              className={`flex gap-2.5 ${isModel ? "justify-start" : "justify-end"}`}
                            >
                              {isModel && (
                                <div className="w-8 h-8 rounded-full bg-[#FB923C] text-white flex items-center justify-center shrink-0 font-bold text-xs select-none shadow-xs">
                                  B
                                </div>
                              )}
                              <div className="flex flex-col max-w-[85%]">
                                <div
                                  className={`rounded-2xl p-3 text-xs leading-relaxed border ${
                                    isModel
                                      ? isDarkMode
                                        ? "bg-slate-800 text-slate-100 border-slate-700 rounded-tl-none whitespace-pre-line"
                                        : "bg-slate-100 text-slate-800 border-slate-200/50 rounded-tl-none whitespace-pre-line"
                                      : "bg-[#2B6CB0] border-[#2B6CB0] text-white rounded-tr-none"
                                  }`}
                                >
                                  {m.text}
                                </div>
                                <span className={`text-[9px] text-slate-400 mt-1 px-1 ${!isModel ? 'text-right' : ''}`}>
                                  {m.timestamp}
                                </span>
                              </div>
                            </div>
                          );
                        })}
                        
                        {isChatLoading && (
                          <div className="flex gap-2.5 justify-start">
                            <div className="w-8 h-8 rounded-full bg-[#FB923C] text-white flex items-center justify-center shrink-0 font-bold animate-spin text-xs">
                              ⭐
                            </div>
                            <div className="flex flex-col max-w-[85%]">
                              <div className={`rounded-2xl p-3.5 text-xs rounded-tl-none flex items-center gap-2 border border-dashed ${
                                isDarkMode
                                  ? "text-slate-300 bg-slate-800 border-slate-700"
                                  : "text-slate-700 bg-slate-50 border-gray-200"
                              }`}>
                                <RefreshCw className="w-3.5 h-3.5 animate-spin text-[#FB923C]" />
                                <span>Buddy đang lật sách tìm câu trả lời tuyệt đỉnh cho Khang...</span>
                              </div>
                            </div>
                          </div>
                        )}
                        <div ref={messagesEndRef} />
                      </div>

                      {/* Chat interactive controller action bar */}
                      <div className={`border-t pt-3 flex gap-2 ${isDarkMode ? "border-slate-800" : "border-gray-100"}`}>
                        <input
                          id="chat-input-text-field"
                          type="text"
                          placeholder="Mời thám tử Khang hỏi tại sao..."
                          value={chatInput}
                          onChange={(e) => setChatInput(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === "Enter") handleSendMessage();
                          }}
                          className={`flex-1 rounded-xl px-3.5 py-2.5 text-xs focus:ring-2 focus:ring-[#2B6CB0] focus:outline-hidden transition-all duration-200 ${
                            isDarkMode
                              ? "bg-slate-800 border border-slate-700 text-white placeholder-slate-400 focus:border-blue-500"
                              : "bg-white border border-gray-200 text-slate-800 placeholder-slate-400 focus:border-[#2B6CB0]"
                          }`}
                        />
                        <button
                          id="btn-send-chat"
                          onClick={handleSendMessage}
                          disabled={isChatLoading || !chatInput.trim()}
                          className="bg-[#2B6CB0] hover:bg-blue-700 disabled:opacity-40 text-white font-extrabold px-4 rounded-xl flex items-center justify-center transition-all cursor-pointer"
                        >
                          <Send className="w-4 h-4" />
                        </button>
                      </div>

                    </div>

                    {/* Predefined Creative Child Questions */}
                    <div className="lg:col-span-1 glass-card p-5 flex flex-col gap-3">
                      <h4 className={`serif text-md font-bold flex items-center gap-1.5 border-b pb-2 ${isDarkMode ? 'text-white border-slate-700' : 'text-slate-800 border-gray-100'}`}>
                        <span>💡 Gợi ý câu hỏi cực ngầu cho Khang</span>
                      </h4>

                      <div className="flex flex-col gap-2">
                        {[
                          { text: "Why do magnets attract and repel?", label: "Nam châm" },
                          { text: "Why are leaves called food factories?", label: "Chế tạo thức ăn" },
                          { text: "Help me practice telling clock time!", label: "Xem giờ học" },
                          { text: "Why do we say 'They are building'?", label: "Động từ Tiếp diễn" }
                        ].map((q, idx) => (
                          <button
                            key={idx}
                            onClick={() => handlePredefinedQuestion(q.text)}
                            className={`text-left p-3 rounded-xl transition-colors cursor-pointer border ${
                              isDarkMode
                                ? "bg-slate-800 hover:bg-slate-705 border-slate-700 text-slate-200 hover:text-white font-bold text-xs"
                                : "bg-amber-50/50 hover:bg-[#F6AD55]/10 border-[#F6AD55]/30 hover:border-[#F6AD55] text-slate-700 hover:text-slate-900 font-bold text-xs"
                            }`}
                          >
                            <div className="text-[9px] text-[#FB923C] font-extrabold uppercase mb-0.5">{q.label}</div>
                            <div>"{q.text}"</div>
                          </button>
                        ))}
                      </div>

                      <div className={`p-3 rounded-2xl text-[10px] italic leading-snug mt-auto border ${
                        isDarkMode
                          ? "bg-slate-800 border-slate-700 text-slate-400"
                          : "bg-slate-50 border-gray-150 text-slate-400"
                      }`}>
                        <b>Mẹ ơi lưu ý:</b> Chatbot sẽ trực tiếp sửa lỗi ngữ pháp tiếng Anh của bé nếu bé vô tình loại bỏ từ "to be" (is/are/am) ra khỏi cấu trúc giao lưu.
                      </div>

                    </div>

                  </div>
                </motion.div>
              )}

              {/* TAB 5: STAR SHOP (CỬA HÀNG K-COINS) */}
              {currentTab === "shop" && (
                <motion.div
                  key="shop-tab"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  className="space-y-6"
                >
                  {/* Shop Alert Toast */}
                  <AnimatePresence>
                    {shopToast && (
                      <motion.div
                        initial={{ opacity: 0, y: -20, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -20, scale: 0.95 }}
                        className={`fixed top-6 right-6 z-50 p-4 rounded-2xl shadow-xl flex items-center gap-3 border max-w-md ${
                          shopToast.type === "success"
                            ? "bg-emerald-50 border-emerald-200 text-emerald-950"
                            : "bg-rose-50 border-rose-200 text-rose-950"
                        }`}
                      >
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                          shopToast.type === "success" ? "bg-emerald-500 text-white" : "bg-rose-500 text-white"
                        }`}>
                          {shopToast.type === "success" ? <CheckCircle2 className="w-5 h-5" /> : <AlertCircle className="w-5 h-5" />}
                        </div>
                        <div className="text-xs font-bold leading-relaxed">{shopToast.text}</div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <div className="glass-card p-6 flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden shadow-xs">
                    <div className="relative z-10 space-y-2">
                      <span className="text-[10px] font-extrabold text-[#F59E0B] bg-amber-50 border border-amber-200 px-3 py-1 rounded-full uppercase tracking-widest">
                        CỬA HÀNG QUÀ TẶNG - STAR SHOP
                      </span>
                      <h2 className="serif text-3xl italic text-[#2B6CB0] font-bold">
                        Hòm Báu Vật Vinh Danh
                      </h2>
                      <p className="text-xs text-slate-500 max-w-lg leading-relaxed">
                        Khang ơi! Hãy dùng tiền vàng <b>K-Coins</b> lấp lánh nổ lực nhận được khi vượt ải từ vựng, ngữ pháp để đổi trang phục tuyệt bảnh cho Buddy và các bằng thám hiểm cực oai nhé!
                      </p>
                    </div>

                    <div className="bg-amber-400 hover:scale-105 transition-transform text-slate-950 p-4 rounded-3xl border-3 border-slate-950 flex flex-col items-center justify-center shrink-0 shadow-lg text-center font-sans min-w-[140px]">
                      <span className="text-3xl animate-bounce">🪙</span>
                      <span className="text-[10px] font-extrabold uppercase tracking-wider text-amber-950 opacity-80">Ví Vàng Của Khang</span>
                      <span className="text-2xl font-black">{progress.coins} <span className="text-sm">K-Coins</span></span>
                    </div>
                  </div>

                  {/* Consumable vs Permanents items showcase */}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {SHOP_ITEMS.map((item) => {
                      const isOwned = purchasedItems.includes(item.id) && item.id !== "double-energy-elixir";
                      return (
                        <div
                          key={item.id}
                          className={`glass-card p-5 flex flex-col justify-between hover:shadow-md transition-all border-2 relative overflow-hidden group ${
                            isOwned 
                              ? "bg-emerald-50/50 border-emerald-300 dark:border-emerald-800" 
                              : "border-slate-100 hover:border-[#2B6CB0]/40"
                          }`}
                        >
                          {/* Inner corner badge */}
                          {isOwned && (
                            <div className="absolute top-0 right-0 bg-emerald-500 text-white font-black text-[9px] uppercase px-3 py-1 rounded-bl-xl tracking-wider">
                              Đã kích hoạt
                            </div>
                          )}

                          <div className="space-y-3.5">
                            <div className="flex items-center gap-3">
                              <div className="w-12 h-12 rounded-2xl bg-amber-100/60 flex items-center justify-center text-3xl shadow-inner group-hover:scale-110 transition-transform">
                                {item.emoji}
                              </div>
                              <div>
                                <span className="text-[9px] uppercase bg-[#2B6CB0]/10 text-[#2B6CB0] font-black px-2 py-0.5 rounded-full">
                                  {item.category}
                                </span>
                                <h3 className="font-extrabold text-sm text-slate-900 dark:text-white mt-1 leading-tight">
                                  {item.nameVi}
                                </h3>
                                <div className="text-[10px] text-slate-400 font-medium font-mono">{item.name}</div>
                              </div>
                            </div>

                            <p className="text-xs text-slate-600 leading-relaxed">
                              {item.descriptionVi}
                            </p>

                            <div className="bg-slate-50 dark:bg-slate-800/40 p-2.5 rounded-xl border border-dashed border-gray-200 text-[10px] leading-relaxed text-slate-500">
                              <span className="font-bold text-slate-700 dark:text-amber-400">⚡ Đặc quyền:</span> {item.perk}
                            </div>
                          </div>

                          <div className="mt-5 pt-3.5 border-t border-gray-100 flex items-center justify-between gap-2.5">
                            <div className="flex items-center gap-1">
                              <span className="text-xs font-bold text-slate-500">Giá đổi:</span>
                              <span className="text-amber-500 font-black text-sm">{item.price} ⭐</span>
                            </div>

                            {isOwned ? (
                              <button
                                disabled
                                className="bg-emerald-100 text-emerald-800 font-extrabold text-xs px-4 py-2 rounded-xl flex items-center gap-1 transition-all"
                              >
                                <Check className="w-3.5 h-3.5" />
                                <span>Đã Sở Hữu</span>
                              </button>
                            ) : (
                              <button
                                onClick={() => buyShopItem(item)}
                                className={`font-black text-xs px-4 py-2.5 rounded-xl flex items-center gap-1.5 transition-all cursor-pointer shadow-sm ${
                                  progress.coins >= item.price
                                    ? "bg-slate-900 hover:bg-slate-800 text-white hover:shadow"
                                    : "bg-slate-100 text-slate-400 cursor-not-allowed border border-slate-200"
                                }`}
                              >
                                <span>🪙 Đổi Quà</span>
                              </button>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </motion.div>
              )}

              {/* TAB 6: SIMULATION TEST (KHẢO SÁT NĂNG LỰC) */}
              {currentTab === "simulation" && (
                <motion.div
                  key="simulation-tab"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  className="space-y-6"
                >
                  <div className="glass-card p-6 flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden shadow-xs">
                    <div className="relative z-10 space-y-2">
                      <span className="text-[10px] font-extrabold text-rose-500 bg-rose-50 border border-rose-200 px-3 py-1 rounded-full uppercase tracking-widest">
                        PHÂN HỆ KHẢO SÁT - SIMULATION TEST
                      </span>
                      <h2 className="serif text-3xl italic text-[#2B6CB0] font-bold">
                        Đấu Trường Thám Tử Nhí
                      </h2>
                      <p className="text-xs text-slate-500 max-w-xl leading-relaxed">
                        Nơi kiểm tra trí nhớ siêu phàm và kiến thức Oxford Discover 1 của Khang! Đạt <b>5/5 điểm tuyệt đối</b> để nhận vinh danh danh giá và thăng cấp thám tử trưởng nhé.
                      </p>
                    </div>

                    <div className="bg-rose-500 text-white p-4 rounded-3xl border-3 border-slate-950 flex flex-col items-center justify-center shrink-0 shadow-lg text-center min-w-[140px] hover:scale-105 transition-transform">
                      <Trophy className="w-8 h-8 text-amber-300 animate-spin" />
                      <span className="text-[10px] font-extrabold uppercase tracking-wider text-rose-100 mt-1">Kỷ Lục Điểm Cao</span>
                      <span className="text-2xl font-black">{bestTestScore} / 5</span>
                    </div>
                  </div>

                  {/* ACTIVE STUDY TEST WINDOW AREA */}
                  {!isTestActive ? (
                    <div className="glass-card p-8 border-2 border-slate-950 shadow-md text-center max-w-2xl mx-auto space-y-6 relative overflow-hidden">
                      <div className="absolute -top-10 -right-10 text-[120px] text-[#2B6CB0]/5 pointer-events-none select-none">
                        📝
                      </div>

                      <div className="space-y-3">
                        <span className="text-5xl">🎓</span>
                        <h3 className="serif text-2xl font-bold text-slate-800">
                          Khảo Sát Năng Lực Sư Phạm Oxford Lớp 3
                        </h3>
                        <p className="text-xs text-slate-500 max-w-md mx-auto leading-relaxed">
                          Bài kiểm tra thông minh bao gồm 5 câu hỏi nhanh tổng hợp ngữ pháp am/is/are, khoa học diệp lục tố nam châm, từ vựng rùa cạn từ Oxford Unit 1 đến 18.
                        </p>
                      </div>

                      {/* Test guidelines bento list */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left max-w-md mx-auto">
                        <div className="bg-slate-50 p-3 rounded-2xl border border-gray-200 text-xs flex gap-2 items-start">
                          <span className="text-lg">⚡</span>
                          <div>
                            <p className="font-extrabold text-slate-700">Tích luỹ K-Coins cực lớn</p>
                            <p className="text-[10px] text-slate-400 mt-0.5">Nhận tới +150 Coins vinh danh khi hoàn thành xuất chúng cả 5 câu hỏi.</p>
                          </div>
                        </div>

                        <div className="bg-slate-50 p-3 rounded-2xl border border-gray-200 text-xs flex gap-2 items-start">
                          <span className="text-lg">🏆</span>
                          <div>
                            <p className="font-extrabold text-slate-700">Huy hiệu Thám Tử Vàng</p>
                            <p className="text-[10px] text-slate-400 mt-0.5">Mở khoá hòn hải đảo vinh danh thứ 10 cuối thám đồ cực bảnh!</p>
                          </div>
                        </div>
                      </div>

                      {/* Advanced challenge mode toggle */}
                      <div className={`p-4 rounded-3xl border text-left max-w-md mx-auto transition-all ${
                        isAdvancedTestMode
                          ? "bg-amber-500/10 border-amber-400 dark:border-amber-400/40 text-slate-900 dark:text-amber-100" 
                          : isDarkMode
                          ? "bg-[#181512] border-slate-850 text-slate-300"
                          : "bg-slate-50 border-slate-200 text-slate-700"
                      }`}>
                        <div className="flex items-center justify-between gap-4">
                          <div className="flex items-start gap-2.5">
                            <span className="text-xl shrink-0 mt-0.5">🦉</span>
                            <div>
                              <p className="font-extrabold text-xs text-slate-800 dark:text-amber-300">⚔️ Thách Thức Thần Đồng Archimedes+</p>
                              <p className="text-[10px] text-slate-505 dark:text-slate-400 mt-0.5">
                                Kích hoạt câu hỏi khoa học nâng cao & tích hợp ngẫu nhiên các từ vựng Buddy AI đã thám hiểm!
                              </p>
                            </div>
                          </div>
                          <label className="relative inline-flex items-center cursor-pointer shrink-0 select-none">
                            <input
                              type="checkbox"
                              checked={isAdvancedTestMode}
                              onChange={(e) => {
                                playSynthSound("click");
                                setIsAdvancedTestMode(e.target.checked);
                              }}
                              className="sr-only peer"
                              id="advanced-test-toggle"
                            />
                            <div className="w-10 h-5 bg-slate-200 dark:bg-slate-850 rounded-full peer peer-focus:ring-2 peer-focus:ring-amber-300 dark:peer-focus:ring-amber-800 peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-amber-500"></div>
                          </label>
                        </div>
                      </div>

                      <div className="pt-2">
                        <button
                          onClick={handleStartTest}
                          className="bg-slate-900 border-2 border-slate-950 text-white hover:bg-slate-800 font-extrabold text-sm py-3 px-8 rounded-2xl transition-all cursor-pointer shadow-md inline-flex items-center gap-2"
                        >
                          <span>🚀 Bắt đầu Khảo sát ngay</span>
                        </button>
                      </div>

                      {/* If previously completed mock the Certificate */}
                      {testCompleted && (
                        <div className="bg-emerald-50 border-2 border-emerald-300 p-6 rounded-3xl mt-6 text-center space-y-4">
                          <div className="flex justify-center text-4xl text-emerald-500">🎉🏆🎖️</div>
                          <div>
                            <h4 className="serif text-lg font-bold text-[#1F2937]">CHỨNG CHỈ THỦ KHOA KHẢO SÁT</h4>
                            <p className="text-[10px] uppercase font-bold tracking-widest text-emerald-600">Archimedes Academy - Khang's Learning Universe</p>
                          </div>
                          
                          <div className="bg-white p-4 rounded-2xl border border-emerald-100 max-w-sm mx-auto shadow-sm">
                            <p className="text-[10px] text-slate-400">Chứng nhận phi hành gia xuất sắc</p>
                            <p className="text-lg font-black text-slate-900 mt-0.5">Bé Khang (Archimedes Grade 3)</p>
                            <p className="text-xs font-bold text-slate-600 mt-2">Đã hoàn thành khảo sát năng lực tổng hợp:</p>
                            <p className="text-xl font-extrabold text-[#2B6CB0] mt-1 font-mono">{testScore} / 5 Điểm</p>
                          </div>

                          <p className="text-[10px] italic leading-relaxed text-slate-500 max-w-sm mx-auto">
                            Tấm vé thám hiểm được bảo trợ chính thức bởi <b>Chuyên Education</b> cùng giáo trình Anh ngữ Oxford Discover 1! Ba mẹ hoàn toàn có thể tự tin đồng hành cùng bé tiếp nối các hành trình sau.
                          </p>
                        </div>
                      )}
                    </div>
                  ) : (
                    // ON-GOING TEST QUESTION ARENA
                    <div className="glass-card p-6 md:p-8 max-w-3xl mx-auto border-3 border-slate-950 shadow-md relative">
                      
                      {/* Interactive Progress Tracking */}
                      <div className="flex items-center justify-between border-b border-gray-150 pb-4 mb-5">
                        <div className="flex items-center gap-2">
                          <span className="text-2xl">{dynamicTestQuestions[testCurrentIndex].emoji}</span>
                          <div>
                            <span className="text-[10px] uppercase font-black text-rose-500">Đấu trường thám tử</span>
                            <h4 className="text-sm font-extrabold text-slate-900 dark:text-white">Câu hỏi {testCurrentIndex + 1} trên {dynamicTestQuestions.length}</h4>
                          </div>
                        </div>

                        {/* Visual Step Bar */}
                        <div className="flex gap-1.5">
                          {dynamicTestQuestions.map((_, idx) => (
                            <div
                              key={idx}
                              className={`w-6 h-1.5 rounded-full transition-all ${
                                idx === testCurrentIndex
                                  ? "bg-rose-500 w-10"
                                  : idx < testCurrentIndex
                                  ? "bg-emerald-500"
                                  : "bg-slate-200"
                              }`}
                            />
                          ))}
                        </div>
                      </div>

                      {/* Question Container */}
                      <div className="bg-slate-50 dark:bg-slate-900 border border-gray-200 p-5 rounded-2xl mb-6 space-y-2">
                        <h3 className="text-sm md:text-base font-extrabold text-slate-800 dark:text-slate-100">
                          {dynamicTestQuestions[testCurrentIndex].question}
                        </h3>
                        <p className="text-xs text-[#2B6CB0] font-bold italic leading-relaxed">
                          <b>Dịch nghĩa:</b> {dynamicTestQuestions[testCurrentIndex].questionVi}
                        </p>
                      </div>

                      {/* Options List */}
                      <div className="grid grid-cols-1 gap-3.5">
                        {dynamicTestQuestions[testCurrentIndex].options.map((option, optIdx) => {
                          const isAnswered = testSelectedOption !== null;
                          const isCorrectOpt = optIdx === dynamicTestQuestions[testCurrentIndex].answerIndex;
                          const isSelectedOpt = optIdx === testSelectedOption;

                          let bgClass = "bg-white border-2 border-slate-200 text-slate-800 hover:bg-slate-50 hover:border-slate-400";
                          if (isAnswered) {
                            if (isCorrectOpt) {
                              // Green highlight for correct option
                              bgClass = "bg-emerald-500 text-white border-2 border-emerald-600 scale-101 shadow-lg";
                            } else if (isSelectedOpt) {
                              // Red highlight if user picked wrong option
                              bgClass = "bg-rose-500 text-white border-2 border-rose-600 scale-99 opacity-90";
                            } else {
                              // Default dull for unselected incorrect option
                              bgClass = "bg-white text-slate-400 border-2 border-slate-150 opacity-40 cursor-not-allowed";
                            }
                          }

                          return (
                            <button
                              key={optIdx}
                              disabled={isAnswered}
                              onClick={() => handleTestAnswerSelect(optIdx)}
                              className={`w-full text-left p-4 rounded-xl transition-all font-black text-xs md:text-sm flex items-center justify-between cursor-pointer ${bgClass}`}
                            >
                              <div className="flex items-center gap-3">
                                <span className={`w-6 h-6 rounded-lg flex items-center justify-center shrink-0 border text-xs ${
                                  isAnswered && isCorrectOpt
                                    ? "bg-white text-emerald-600"
                                    : isAnswered && isSelectedOpt
                                    ? "bg-white text-rose-600"
                                    : "bg-slate-50 text-slate-600"
                                }`}>
                                  {String.fromCharCode(65 + optIdx)}
                                </span>
                                <span>{option}</span>
                              </div>

                              {isAnswered && isCorrectOpt && <CheckCircle2 className="w-5 h-5 text-white shrink-0" />}
                              {isAnswered && isSelectedOpt && !isCorrectOpt && <AlertCircle className="w-5 h-5 text-white shrink-0" />}
                            </button>
                          );
                        })}
                      </div>

                      {/* Explanation box after answer is selected */}
                      {testSelectedOption !== null && (
                        <div className="bg-amber-50/50 border border-amber-200 text-slate-600 text-xs p-4 rounded-2xl mt-6 space-y-1.5 leading-relaxed">
                          <p className="font-extrabold text-amber-900 flex items-center gap-1">
                            <span>🔍 Phân tích sư phạm:</span>
                            <span>{testSelectedOption === dynamicTestQuestions[testCurrentIndex].answerIndex ? "CHÍNH XÁC QUÁ!" : "GẦN ĐÚNG RỒI!"}</span>
                          </p>
                          <p>{dynamicTestQuestions[testCurrentIndex].explanation}</p>
                        </div>
                      )}

                      {/* Controller dynamic action bar */}
                      {testSelectedOption !== null && (
                        <div className="flex justify-end mt-6">
                          <button
                            onClick={handleNextTestQuestion}
                            className="bg-slate-900 hover:bg-slate-800 text-white font-extrabold text-xs py-3 px-6 rounded-xl flex items-center gap-1 transition-all cursor-pointer shadow-md border-2 border-slate-950"
                          >
                            <span>{testCurrentIndex === dynamicTestQuestions.length - 1 ? "Xem Kết Quả Báo Cáo ➔" : "Câu Tiếp Theo ➔"}</span>
                          </button>
                        </div>
                      )}

                    </div>
                  )}
                </motion.div>
              )}

              {/* TAB 8: SENTENCE CRAFT LAB (PHÒNG ĐỒNG HÀNH GHÉP CÂU CHỮ) */}
              {currentTab === "creative" && (
                <motion.div
                  key="creative-tab"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  className="space-y-6"
                >
                  {/* Dashboard Header Banner */}
                  <div className={`glass-card p-6 flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden shadow-xs border-l-[6px] ${
                    isDarkMode ? "border-l-indigo-400" : "border-l-indigo-605 border-l-indigo-600"
                  }`}>
                    <div className="relative z-10 space-y-2">
                      <span className="text-[10px] font-extrabold text-indigo-500 bg-indigo-50 border border-indigo-200 px-3 py-1 rounded-full uppercase tracking-widest">
                        PHÒNG SÁNG TẠO - SENTENCE CRAFT LAB
                      </span>
                      <h2 className="serif text-3xl italic text-indigo-700 dark:text-indigo-300 font-bold">
                        Đấu Trường Ghép Câu Cao Thủ
                      </h2>
                      <p className="text-xs text-slate-500 max-w-xl leading-relaxed">
                        Thử thách khả năng vận dụng ngữ pháp <b>Oxford Discover 1</b>! Học cách dùng "to-be" (is/are/am) chính xác bằng cách đặt một câu bất kỳ chứa từ khoá khoa học.
                      </p>
                    </div>

                    <div className="bg-indigo-650 bg-indigo-600 text-white p-4 rounded-3xl border-3 border-indigo-950 flex flex-col items-center justify-center shrink-0 shadow-lg text-center min-w-[140px] hover:scale-105 transition-transform">
                      <Sparkles className="w-8 h-8 text-yellow-300 animate-pulse" />
                      <span className="text-[10px] font-extrabold uppercase tracking-wider text-indigo-100 mt-1">Chuỗi Thắng Sáng Tạo</span>
                      <span className="text-2xl font-black">{creativeStreak} 🔥</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Left: Settings Panel */}
                    <div className="lg:col-span-1 space-y-5">
                      <div className="glass-card p-5 border border-slate-200 dark:border-slate-800 space-y-4">
                        <div className="flex items-center gap-2 border-b border-gray-100 pb-2">
                          <span className="text-lg">🎯</span>
                          <h3 className="font-extrabold text-xs uppercase tracking-wider text-slate-700 dark:text-slate-200">Chọn Từ Khóa Mục Tiêu</h3>
                        </div>

                        <p className="text-[11px] text-slate-400 leading-relaxed">
                          Chọn một trong các từ vựng thuộc hệ Oxford Discover để thử thách khả năng liên kết ý tưởng đặt câu của bé Khang nhé!
                        </p>

                        <div className="flex flex-wrap gap-2">
                          {[
                            { word: "Tortoise", label: "🐢 Rùa cạn" },
                            { word: "Photosynthesis", label: "🌱 Quang hợp" },
                            { word: "Shadow", label: "👥 Bóng tối" },
                            { word: "Lizard", label: "🦎 Thằn lằn" },
                            { word: "Reinforce", label: "🧱 Củng cố" },
                            { word: "Magnet", label: "🧲 Nam châm" },
                            { word: "Atmosphere", label: "🌌 Khí quyển" },
                            { word: "Healthy food", label: "🥗 Đồ ăn bổ dưỡng" }
                          ].map((item) => (
                            <button
                              key={item.word}
                              onClick={() => {
                                playSynthSound("click");
                                setCreativeTargetWord(item.word);
                                setCreativeResult(null); // Clear old results when targets change
                              }}
                              className={`text-xs px-3.5 py-2 rounded-xl border font-bold transition-all cursor-pointer ${
                                creativeTargetWord === item.word
                                  ? "bg-indigo-600 border-indigo-700 text-white shadow-sm scale-102"
                                  : isDarkMode
                                  ? "bg-slate-900 border-slate-750 text-slate-350 hover:bg-slate-800"
                                  : "bg-slate-50 border-slate-200 text-[#2B6CB0] hover:bg-white"
                              }`}
                            >
                              {item.label}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Rule helper card to prevent dropping To-Be */}
                      <div className="p-4 rounded-2xl bg-amber-50 dark:bg-[#1c1917]/40 text-amber-900 dark:text-amber-100 border border-amber-300 dark:border-amber-900/40 space-y-2">
                        <div className="flex items-center gap-2">
                          <span className="text-lg animate-bounce">🦉</span>
                          <p className="font-extrabold text-xs uppercase tracking-wider text-amber-800 dark:text-amber-300">Nhắc nhở sư phạm!</p>
                        </div>
                        <p className="text-[11px] leading-relaxed">
                          Bé Khang rất hay quên hiệp sĩ <b>"To Be" (is/are/am)</b> khi viết các câu hành động đang xảy ra (động từ có đuôi -ing)!
                        </p>
                        <div className="p-2.5 rounded-xl bg-white/70 dark:bg-black/30 text-[10px] space-y-1">
                          <p className="text-rose-600 line-through">❌ He running in the park.</p>
                          <p className="text-emerald-600 font-extrabold">✅ He <span className="underline">is</span> running in the park.</p>
                        </div>
                      </div>
                    </div>

                    {/* Right: Interaction Canvas */}
                    <div className="lg:col-span-2 space-y-5">
                      <div className="glass-card p-6 border border-slate-200 dark:border-slate-800 space-y-5">
                        <div className="flex justify-between items-center pb-2 border-b border-gray-100">
                          <div>
                            <span className="text-[10px] uppercase font-bold text-slate-400">Từ mục tiêu đang yêu cầu:</span>
                            <div className="flex items-center gap-2.5 mt-0.5">
                              <span className="text-base">🚀</span>
                              <h3 className="font-extrabold text-indigo-600 dark:text-indigo-400 font-sans text-sm md:text-base">
                                "{creativeTargetWord}"
                              </h3>
                            </div>
                          </div>
                          <span className="text-xs bg-indigo-50 border border-indigo-200 text-indigo-700 px-3 py-1 rounded-full font-bold">
                            Hao phí: 5⚡ Năng lượng
                          </span>
                        </div>

                        {/* Interactive Text Area Workspace */}
                        <div className="space-y-1">
                          <label className="text-xs font-bold text-slate-500 flex items-center gap-1">
                            <span>✍️ Không gian sáng tạo của Khang:</span>
                          </label>
                          <textarea
                            disabled={isCreativeChecking}
                            value={creativeSentence}
                            onChange={(e) => setCreativeSentence(e.target.value)}
                            className={`w-full h-32 p-4 rounded-2xl border-2 resize-none placeholder-slate-400 text-sm focus:ring-4 transition-all ${
                              isDarkMode
                                ? "bg-slate-900 border-slate-750 text-white focus:ring-indigo-800/40"
                                : "bg-white border-slate-350 text-slate-800 focus:ring-indigo-200"
                            }`}
                            placeholder={`Gõ câu tiếng Anh chứa chữ "${creativeTargetWord}" vào đây nhé! Ví dụ: "My tortoise is running on the green grass."`}
                          />
                        </div>

                        {/* Tactile Word Magnet Shelf for quick assembly (Sensory Experience) */}
                        <div className="space-y-2">
                          <p className="text-[11px] font-bold text-slate-500 flex items-center gap-1.5">
                            <span>🪐 Hiệp sĩ Bong Bóng từ khóa hỗ trợ (Bấm để chèn trực tiếp):</span>
                          </p>
                          <div className="flex flex-wrap gap-1.5 p-3 rounded-2xl bg-slate-50 dark:bg-slate-950/50 border border-slate-150">
                            {[
                              "Khang", "Buddy", "is", "are", "running", "learning", "eating", "flying",
                              "absorbing", "the", "a", "kite", "sunlight", "plants", "shadow", "salad",
                              "my tortoise", "the hamsters", "happy", "playing"
                            ].map((w) => (
                              <button
                                key={w}
                                disabled={isCreativeChecking}
                                onClick={() => {
                                  // Append with appropriate space
                                  const text = creativeSentence ? creativeSentence.trim() + " " + w : w;
                                  setCreativeSentence(text);
                                  playSynthSound("click");
                                }}
                                className="text-[11.5px] font-bold text-indigo-600 dark:text-indigo-300 bg-indigo-50/50 dark:bg-indigo-300/10 hover:bg-indigo-100 border border-indigo-200 rounded-lg px-2.5 py-1 transition-all hover:scale-105 active:scale-95 cursor-pointer"
                              >
                                {w}
                              </button>
                            ))}
                          </div>
                        </div>

                        {/* Control buttons */}
                        <div className="flex justify-between items-center pt-2">
                          <button
                            disabled={isCreativeChecking || !creativeSentence.trim()}
                            onClick={() => {
                              playSynthSound("click");
                              setCreativeSentence("");
                              setCreativeResult(null);
                            }}
                            className="text-xs font-bold text-slate-500 hover:text-rose-500 p-2 border border-slate-200 rounded-xl hover:border-rose-200 transition-all flex items-center gap-1 shrink-0 cursor-pointer disabled:opacity-50"
                          >
                            <Trash className="w-3.5 h-3.5" />
                            <span>Xoá Đặt Lại</span>
                          </button>

                          <button
                            disabled={isCreativeChecking || !creativeSentence.trim()}
                            onClick={handleCheckCreativeSentence}
                            className={`px-6 py-3 rounded-2xl border-2 font-black text-xs md:text-sm shadow-md flex items-center gap-2 cursor-pointer transition-all ${
                              isCreativeChecking
                                ? "bg-slate-200 text-slate-400 border-slate-300 cursor-not-allowed"
                                : "bg-slate-900 hover:bg-slate-800 text-white border-slate-950 hover:shadow"
                            }`}
                          >
                            {isCreativeChecking ? (
                              <>
                                <div className="w-4 h-4 border-2 border-indigo-600 border-t-transparent rounded-full animate-spin" />
                                <span>Buddy AI đang kiểm định và cho điểm...</span>
                              </>
                            ) : (
                              <>
                                <span>🚀 Thả Bong Bóng & Kiểm Tra Câu ➔</span>
                              </>
                            )}
                          </button>
                        </div>
                      </div>

                      {/* Display Buddy Grading Report Feedback */}
                      {creativeResult && (
                        <motion.div
                          initial={{ opacity: 0, scale: 0.95 }}
                          animate={{ opacity: 1, scale: 1 }}
                          className={`p-6 rounded-3xl border-3 shadow-md relative overflow-hidden transition-all ${
                            creativeResult.isCorrect
                              ? "bg-emerald-50 dark:bg-[#064e3b]/20 border-emerald-500"
                              : "bg-amber-50 dark:bg-[#78350f]/20 border-amber-400"
                          }`}
                        >
                          {/* absolute decorative giant emoji */}
                          <div className="absolute right-3 top-3 text-7xl opacity-20 pointer-events-none select-none">
                            {creativeResult.celebrationEmoji || "🤖"}
                          </div>

                          <div className="space-y-4">
                            <div className="flex items-center gap-3">
                              <span className="text-3xl">{creativeResult.isCorrect ? "🏆" : "💡"}</span>
                              <div>
                                <span className={`text-[10px] uppercase font-black uppercase tracking-wider ${
                                  creativeResult.isCorrect ? "text-emerald-600" : "text-amber-700"
                                }`}>
                                  Ý Kiến Sư Phạm Từ Bạn Học Buddy
                                </span>
                                <h4 className={`text-base font-extrabold ${
                                  creativeResult.isCorrect ? "text-[#1F2937]" : "text-slate-800"
                                }`}>
                                  {creativeResult.isCorrect ? "Khang đã Vận Dụng Xuất Chúng!" : "Cần Điều Chỉnh Một Chút Khang Nhé!"}
                                </h4>
                              </div>
                            </div>

                            <div className="space-y-2 border-l-4 pl-4 border-current">
                              <p className="text-sm italic font-extrabold text-slate-755 leading-relaxed">
                                {creativeResult.feedbackEn}
                              </p>
                              <p className="text-[12px] text-slate-500 font-bold leading-relaxed">
                                {creativeResult.feedbackVi}
                              </p>
                            </div>

                            {/* Suggested correction dynamic copy area */}
                            {!creativeResult.isCorrect && creativeResult.suggestedCorrection && (
                              <div className="p-3.5 bg-white border border-amber-200 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-3 shadow-xs">
                                <div>
                                  <span className="text-[9px] uppercase font-black text-amber-500">Mẫu câu sửa của Buddy:</span>
                                  <p className="font-mono text-xs text-slate-800 font-extrabold">{creativeResult.suggestedCorrection}</p>
                                </div>
                                <button
                                  onClick={() => {
                                    playSynthSound("levelUp");
                                    setCreativeSentence(creativeResult.suggestedCorrection);
                                  }}
                                  className="text-[10px] bg-slate-900 text-white font-extrabold py-2 px-3 rounded-xl hover:bg-slate-800 transition-all flex items-center gap-1 cursor-pointer shrink-0"
                                >
                                  <span>✍️ Áp dụng mẫu sửa này</span>
                                </button>
                              </div>
                            )}

                            {creativeResult.isCorrect && creativeResult.coinsEarned > 0 && (
                              <div className="inline-flex items-center gap-1.5 bg-amber-500 text-slate-950 font-black text-xs px-4 py-2 rounded-xl shadow-xs border border-white select-none">
                                <span>🌟 Thưởng cho Khang:</span>
                                <span>+{creativeResult.coinsEarned} K-Coins!</span>
                              </div>
                            )}
                          </div>
                        </motion.div>
                      )}
                    </div>
                  </div>
                </motion.div>
              )}

            </AnimatePresence>

        </section>

      </main>

      {/* Footer social and copyright section */}
      <footer className={`mt-auto border-t-3 py-8 px-6 transition-all duration-300 ${
        isDarkMode 
          ? "bg-[#111827] border-slate-800 text-slate-300" 
          : "bg-white border-slate-950 text-slate-700"
      }`}>
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-col items-center md:items-start gap-1">
            <div className="flex items-center gap-2">
              <span className="text-xl animate-bounce">🎓</span>
              <span className={`font-black tracking-tight text-lg ${isDarkMode ? 'text-amber-400' : 'text-[#2B6CB0]'}`}>
                Khang's Learning Universe
              </span>
            </div>
            <p className="text-xs font-bold text-slate-500 text-center md:text-left mt-1.5 leading-relaxed">
              @ Khang's Learning Universe. Developed by <span className="font-extrabold text-slate-900 dark:text-amber-400">MrLuke 1618</span>. In collaboration with <span className="underline decoration-wavy decoration-amber-400 font-extrabold">Chuyên Education</span>.
            </p>
          </div>

          {/* Social icons */}
          <div className="flex items-center gap-4">
            <span className="text-xs font-black uppercase tracking-wider text-slate-450">Liên kết:</span>
            <a 
              href="https://www.facebook.com/Chuyeneducation/" 
              target="_blank" 
              rel="noreferrer" 
              className={`p-2.5 rounded-full border-2 transition-all hover:scale-110 flex items-center justify-center ${
                isDarkMode 
                  ? "bg-slate-800 border-slate-700 hover:border-[#1877F2] text-white hover:text-[#1877F2]" 
                  : "bg-slate-50 border-slate-950 hover:bg-[#1877F2] hover:text-white"
              }`}
              title="Theo dõi Chuyên Education trên Facebook"
            >
              <Facebook className="w-4 h-4" />
            </a>

            <a 
              href="https://www.youtube.com/@ChuyenEducationCenter" 
              target="_blank" 
              rel="noreferrer" 
              className={`p-2.5 rounded-full border-2 transition-all hover:scale-110 flex items-center justify-center ${
                isDarkMode 
                  ? "bg-slate-800 border-slate-700 hover:border-[#FF0000] text-white hover:text-[#FF0000]" 
                  : "bg-slate-50 border-slate-950 hover:bg-[#FF0000] hover:text-white"
              }`}
              title="Theo dõi Chuyên Education trên YouTube"
            >
              <Youtube className="w-4 h-4" />
            </a>

            <a 
              href="https://www.tiktok.com/@chuyen.education" 
              target="_blank" 
              rel="noreferrer" 
              className={`px-3 py-1.5 rounded-full border-2 transition-all hover:scale-110 flex items-center justify-center font-black text-[10px] uppercase font-sans tracking-tight ${
                isDarkMode 
                  ? "bg-slate-800 border-slate-700 hover:border-[#00f2fe] text-amber-300 hover:text-[#00f2fe]" 
                  : "bg-slate-50 border-slate-950 hover:bg-black hover:text-white"
              }`}
              title="Theo dõi Chuyên Education trên TikTok"
            >
              TikTok
            </a>
          </div>
        </div>
      </footer>

      {/* 4. Interactive Space Spelling Game Modal (Non-Blocking Overlay) */}
      {showGameModal && (
        <div id="spelling-game-modal" className="fixed inset-0 bg-black/70 backdrop-blur-md flex items-center justify-center p-4 z-50 animate-fade-in">
          <div className="max-w-2xl w-full relative animate-scale-up">
            <BubblePopGame 
              isDarkMode={isDarkMode} 
              onComplete={handleBrainBreakComplete} 
              hasBubbleSoundPack={purchasedItems.includes("bubble-sound-pack")} 
              onAttempt={(word, attempt, correct) => {
                setHistoryLogs((prev) => [
                  ...prev,
                  {
                    type: "Lắp chữ Vũ trụ (Spelling Game)",
                    question: `Lắp các chữ cái xáo trộn thành Từ vựng: "${word.toUpperCase()}"`,
                    userAnswer: attempt,
                    correctAnswer: word.toUpperCase(),
                    isCorrect: correct,
                    timestamp: new Date().toLocaleTimeString("vi-VN")
                  }
                ]);
              }}
              onClose={() => {
                playSynthSound("click");
                setShowGameModal(false);
              }}
            />
          </div>
        </div>
      )}

      {/* 2.5 Help / List of Features Modal */}
      {showHelpModal && (
        <div id="help-features-modal" className="fixed inset-0 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4 z-50 overflow-y-auto">
          <div className={`rounded-3xl p-6 max-w-2xl w-full border-4 shadow-2xl relative overflow-hidden transition-all duration-300 max-h-[90vh] flex flex-col ${
            isDarkMode 
              ? "bg-[#111827] border-amber-400 text-slate-100" 
              : "bg-white border-slate-950 text-slate-800"
          }`}>
            
            {/* Modal Header */}
            <div className={`flex items-center justify-between border-b pb-4 mb-4 shrink-0 ${
              isDarkMode ? "border-slate-800" : "border-slate-100"
            }`}>
              <div className="flex items-center gap-2.5">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center text-lg ${
                  isDarkMode ? "bg-amber-400/20 text-amber-400" : "bg-blue-50 text-[#2B6CB0]"
                }`}>
                  💡
                </div>
                <div>
                  <h3 className="serif text-xl font-black italic">
                    Cẩm Nang Vũ Trụ Học Tập
                  </h3>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-[#2B6CB0] dark:text-amber-400 mt-0.5">
                    Khám phá tất cả tính năng của Khang's Learning Universe
                  </p>
                </div>
              </div>
              <button
                id="btn-close-help-modal"
                onClick={() => {
                  playSynthSound("click");
                  setShowHelpModal(false);
                }}
                className={`text-xs font-black cursor-pointer px-3 py-1.5 rounded-xl border transition-all active:scale-95 ${
                  isDarkMode 
                    ? "bg-slate-800 hover:bg-slate-700 text-slate-300 border-slate-700" 
                    : "bg-slate-100 hover:bg-slate-200 text-slate-600 border-slate-200"
                }`}
              >
                ✖ Đóng
              </button>
            </div>

            {/* Modal Content - Scrollable list */}
            <div className="flex-1 overflow-y-auto pr-1 space-y-4 custom-scroll text-sm leading-relaxed">
              
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Chào mừng Khang đến với hành trình thám hiểm tiếng Anh, toán học và khoa học toàn diện Oxford Discover Grade 3! Dưới đây là sơ đồ hướng dẫn các trạm thám hiểm độc đáo mà con có thể khám phá:
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                
                {/* Feature 1 */}
                <div className={`p-4 rounded-2xl border-2 transition-all ${
                  isDarkMode ? "bg-slate-900/50 border-slate-800" : "bg-blue-50/20 border-blue-50"
                }`}>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-xl">🗺️</span>
                    <h4 className="font-extrabold text-xs text-[#2B6CB0] dark:text-amber-400 uppercase tracking-wider">
                      1. Adventure Map (Bản Đồ Bản Sắc)
                    </h4>
                  </div>
                  <ul className="text-xs space-y-1.5 list-disc pl-4 text-slate-600 dark:text-slate-300 font-medium text-justify">
                    <li>Học tập lộ trình <b>Oxford Discover 1</b> tích hợp hơn 35 từ vựng cao cấp, sinh động.</li>
                    <li>Mỗi từ vựng đầy đủ phát âm bản xứ (Speech Synthesis), phiên âm chuẩn thế giới, và dịch nghĩa tiếng Việt dễ hiểu.</li>
                    <li><b>Archimedes+ AI Booster</b>: Bấm nút "Buddy AI Khai Phá +3 Từ" để tự lực triệu hồi và mở khóa thêm 3 từ vựng thâm sâu từ trường học cùng chủ đề.</li>
                    <li>Tính năng nghe liên hoàn cả Từ & Câu ví dụ song ngữ giúp Khang luyện khẩu hình.</li>
                  </ul>
                </div>

                {/* Feature 2 */}
                <div className={`p-4 rounded-2xl border-2 transition-all ${
                  isDarkMode ? "bg-slate-900/50 border-slate-800" : "bg-orange-50/20 border-orange-50"
                }`}>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-xl">🔍</span>
                    <h4 className="font-extrabold text-xs text-orange-600 dark:text-orange-400 uppercase tracking-wider">
                      2. Grammar Detective (Ngữ Pháp Siêu Đẳng)
                    </h4>
                  </div>
                  <ul className="text-xs space-y-1.5 list-disc pl-4 text-slate-600 dark:text-slate-300 font-medium text-justify">
                    <li>Đấu trường thử thách thám tử để giải mã cấu trúc ngữ pháp và câu cú Oxford.</li>
                    <li>Sửa lỗi sai ngữ pháp, điền động từ To-Be đa dạng một cách trực quan bằng cách bấm chọn/ghép các cụm từ.</li>
                    <li>Giải nghĩa sư phạm chi tiết sau mỗi câu hỏi để nâng trình cấu tạo từ vựng.</li>
                  </ul>
                </div>

                {/* Feature 3 */}
                <div className={`p-4 rounded-2xl border-2 transition-all ${
                  isDarkMode ? "bg-slate-900/50 border-slate-800" : "bg-purple-50/20 border-purple-50"
                }`}>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-xl">🧪</span>
                    <h4 className="font-extrabold text-xs text-purple-600 dark:text-purple-400 uppercase tracking-wider">
                      3. Khang's Lab (Trạm Khoa Học & Toán)
                    </h4>
                  </div>
                  <ul className="text-xs space-y-1.5 list-disc pl-4 text-slate-600 dark:text-slate-300 font-medium text-justify">
                    <li>Dành riêng cho tinh thần khám phá chuyên sâu Archimedes Grade 3.</li>
                    <li><b>Kính hiển vi siêu việt ảo</b>: Bứt phá giới hạn để soi zoom sâu x100, x250, x500 vào: Lá cây diệp lục, Thủy sinh giọt nước hoặc Từ trường nam châm.</li>
                    <li>Nhiệm vụ kiểm nghiệm khoa học thực hành đi kèm câu hỏi tư duy nhận huy chương lấp lánh.</li>
                  </ul>
                </div>

                {/* Feature 4 */}
                <div className={`p-4 rounded-2xl border-2 transition-all ${
                  isDarkMode ? "bg-slate-900/50 border-slate-800" : "bg-emerald-50/20 border-emerald-50"
                }`}>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-xl">🤖</span>
                    <h4 className="font-extrabold text-xs text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">
                      4. Ask Buddy AI (Người Bạn Vũ Trụ)
                    </h4>
                  </div>
                  <ul className="text-xs space-y-1.5 list-disc pl-4 text-slate-600 dark:text-slate-300 font-medium text-justify">
                    <li>Trò chuyện trực tiếp cùng robot Buddy AI thông tuệ hàng đầu thế giới về mọi chủ đề.</li>
                    <li>Đặt câu hỏi khó về từ vựng, toán đố, khoa học hay viết đoạn văn sáng tạo bằng tiếng Anh.</li>
                    <li>Buddy luôn trả lời bằng giọng điệu hóm hỉnh, khích lệ và đầy năng lượng tích cực!</li>
                  </ul>
                </div>

                {/* Feature 5 */}
                <div className={`p-4 rounded-2xl border-2 transition-all ${
                  isDarkMode ? "bg-slate-900/50 border-slate-800" : "bg-rose-50/20 border-rose-50"
                }`}>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-xl">📝</span>
                    <h4 className="font-extrabold text-xs text-rose-600 dark:text-rose-400 uppercase tracking-wider">
                      5. Simulation Test (Thi Thử Toàn Diện)
                    </h4>
                  </div>
                  <ul className="text-xs space-y-1.5 list-disc pl-4 text-slate-600 dark:text-slate-300 font-medium text-justify">
                    <li>Hệ thống đề thi trắc nghiệm thông minh rèn luyện kỹ năng vượt qua khảo sát.</li>
                    <li><b>Thách Thức Thần Đồng Archimedes+</b>: Kích hoạt chế độ kiểm tra nâng cao để thi đấu các câu hỏi toán đố tư duy lẫn từ vựng do Buddy AI kiến tạo riêng.</li>
                    <li>Phân tích sư phạm chuyên sâu giúp hoàn chỉnh kiến thức bị hổng.</li>
                  </ul>
                </div>

                {/* Feature 6 */}
                <div className={`p-4 rounded-2xl border-2 transition-all ${
                  isDarkMode ? "bg-slate-900/50 border-slate-800" : "bg-amber-50/25 border-amber-100/50"
                }`}>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-xl">🛍️</span>
                    <h4 className="font-extrabold text-xs text-amber-600 dark:text-amber-400 uppercase tracking-wider">
                      6. Star Shop (Cửa Hàng Quà K-Coins)
                    </h4>
                  </div>
                  <ul className="text-xs space-y-1.5 list-disc pl-4 text-slate-600 dark:text-slate-300 font-medium text-justify">
                    <li>Sử dụng K-Coins kiếm được từ bản đồ và trò chơi để mua sắm vật phẩm thám hiểm.</li>
                    <li>Sở hữu: Thú cưng Hamster tinh nghịch, Tên lửa vũ trụ mini, Huy hiệu thám tử tối cao, hay Phi thuyền thám hiểm siêu thanh...</li>
                  </ul>
                </div>

              </div>

              {/* Special Features Segment */}
              <div className={`p-4 rounded-2xl border ${
                isDarkMode ? "bg-slate-950/40 border-slate-800" : "bg-slate-50 border-slate-200"
              }`}>
                <h4 className="font-black text-xs text-slate-700 dark:text-slate-200 mb-2 flex items-center gap-1.5 uppercase tracking-wider">
                  <span>🚀 Các Chế Độ Đặc Biệt & Trợ Năng Tối Cao:</span>
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-xs text-slate-600 dark:text-slate-350 font-medium text-justify">
                  <div>
                    <span className="font-extrabold text-[#2B6CB0] dark:text-amber-300">🎮 Game Lắp Chữ Vũ Trụ:</span>
                    <p className="mt-0.5 text-xs">Phục hồi lại 100% Năng lượng thám hiểm bất kỳ lúc nào để tiếp tục cuộc học bằng cách ghép chữ bị đảo lộn tài tình.</p>
                  </div>
                  <div>
                    <span className="font-extrabold text-[#2B6CB0] dark:text-amber-300">🕵️ Cổng Phụ Huynh Bảo Mật:</span>
                    <p className="mt-0.5 text-xs">Vượt qua thử thách toán đố của gia đình để tra cứu bệnh án học tập chi tiết của Khang và tải báo cáo định dạng Markdown về máy tính.</p>
                  </div>
                </div>
              </div>

            </div>

            {/* Modal Footer */}
            <div className={`mt-4 pt-4 border-t flex justify-between items-center shrink-0 text-[10px] font-bold ${
              isDarkMode ? "border-slate-800 text-slate-400" : "border-slate-100 text-[#2B6CB0]"
            }`}>
              <span>🚀 Hành trình thám hiểm Archimedes Grade 3</span>
              <span>Chúc con học tập vui vẻ và hăng say! ✨</span>
            </div>

          </div>
        </div>
      )}

      {/* 3. Parents Dashboard Modal Gateway */}
      {showParentModal && (
        <div id="parent-dashboard-modal" className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl p-6 max-w-2xl w-full border-4 border-slate-800 shadow-2xl relative overflow-hidden animate-scale-up">

            <div className="flex items-center justify-between border-b border-gray-100 pb-4 mb-4">
              <div className="flex items-center gap-2">
                <Sliders className="w-5 h-5 text-slate-800" />
                <h3 className="serif text-xl font-bold text-slate-800 italic">
                  Cổng Xác Thực An Toàn Dành Cho Phụ Huynh
                </h3>
              </div>
              <button
                id="btn-close-parent-modal"
                onClick={() => {
                  playSynthSound("click");
                  setShowParentModal(false);
                  relockParents();
                }}
                className="text-slate-400 hover:text-slate-700 text-sm font-extrabold cursor-pointer"
              >
                ✖ Đóng
              </button>
            </div>

            {!isParentUnlocked ? (
              <form onSubmit={unlockParentDashboard} className="space-y-4">
                <p className="text-xs text-slate-600 leading-relaxed">
                  Để đảm bảo các thống kê mang tính sư phạm và lộ trình Oxford Discover 1 của bé Khang được bảo mật, ba mẹ vui lòng hoàn thành phép tính toán học thông minh bên dưới:
                </p>

                <div className={`p-4 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4 border ${
                  isDarkMode 
                    ? "bg-slate-800 border-slate-700 text-white" 
                    : "bg-[#FDFBF7] border-gray-200 text-slate-850"
                }`}>
                  <span className={`serif text-base font-bold ${isDarkMode ? 'text-amber-400' : 'text-[#2B6CB0]'}`}>
                    Trắc nghiệm nhanh: <span className={`font-sans font-extrabold ${isDarkMode ? 'text-white' : 'text-slate-800'}`}>{parentMathQuiz.question} bằng bao nhiêu? ({parentMathQuiz.expression} = ?)</span>
                  </span>
                  
                  <input
                    id="parent-auth-numeric-field"
                    type="number"
                    placeholder="Nhập kết quả..."
                    value={parentAnswer}
                    onChange={(e) => setParentAnswer(e.target.value)}
                    className={`w-full sm:w-36 rounded-xl px-3.5 py-2 text-center text-sm font-bold focus:ring-2 focus:ring-[#2B6CB0] focus:outline-hidden ${
                      isDarkMode 
                        ? "bg-slate-700 border-slate-600 text-white placeholder-slate-400" 
                        : "bg-white border-gray-200 text-slate-800 placeholder-slate-450"
                    }`}
                    required
                  />
                </div>

                {parentError && (
                  <p className="text-xs font-bold text-rose-500 text-center">{parentError}</p>
                )}

                <div className="flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      playSynthSound("click");
                      setShowParentModal(false);
                    }}
                    className="bg-slate-100 hover:bg-slate-200 text-slate-600 font-bold text-xs py-2 px-4 rounded-xl cursor-pointer"
                  >
                    Bỏ qua
                  </button>
                  <button
                    id="btn-submit-parent-auth"
                    type="submit"
                    className="bg-slate-900 hover:bg-slate-850 text-white font-bold text-xs py-2.5 px-6 rounded-xl cursor-pointer shadow-md"
                  >
                    Xác thực & Mở khoá Dashboard
                  </button>
                </div>
              </form>
            ) : (
              <div className="space-y-4">
                <div className="flex items-center justify-between bg-emerald-50 text-emerald-850 border border-emerald-100 p-3.5 rounded-2xl">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                    <div>
                      <span className="font-extrabold text-xs block">Chào ba mẹ! Khang đang học rất xuất sắc.</span>
                      <span className="text-[10px] opacity-90">Bá cáo thám thính học tập tích lũy tự động đã kích hoạt thành công.</span>
                    </div>
                  </div>
                  <button
                    onClick={generateParentReport}
                    disabled={generatingReport}
                    className="bg-white hover:bg-slate-100 border text-slate-700 px-3 py-1.5 rounded-xl font-bold text-[10px] uppercase flex items-center gap-1 shrink-0 cursor-pointer text-slate-800"
                  >
                    <RefreshCw className={`w-3 h-3 ${generatingReport ? "animate-spin" : ""}`} />
                    <span>Làm Mới</span>
                  </button>
                </div>

                {/* Report Area scrollable */}
                <div id="parent-report-view" className="bg-slate-50 border border-gray-200 p-5 rounded-2xl max-h-[300px] overflow-y-auto text-xs leading-relaxed max-w-full custom-scroll whitespace-pre-line text-slate-800">
                  {generatingReport ? (
                    <div className="flex flex-col items-center justify-center py-10 gap-3">
                      <RefreshCw className="w-8 h-8 text-[#2B6CB0] animate-spin" />
                      <p className="font-bold text-slate-500">Giáo lý viên Buddy đang lập báo cáo sư phạm...</p>
                    </div>
                  ) : (
                    <div>
                      {parentReport ? parentReport : "Chưa có báo cáo. Đang tiến hành kết xuất..."}
                    </div>
                  )}
                </div>

                {/* Download invoice / report section */}
                <div className="bg-blue-50/50 p-4 rounded-2xl border-2 border-dashed border-[#2B6CB0]/40 flex flex-col sm:flex-row items-center justify-between gap-4 mt-2">
                  <div className="text-left">
                    <span className="font-extrabold text-xs text-[#2B6CB0] flex items-center gap-1">
                      📥 XUẤT HÓA ĐƠN & PHIẾU KẾT QUẢ HỌC TẬP
                    </span>
                    <span className="text-[10px] text-slate-500 block mt-1">
                      Tải file tổng hợp quá trình làm bài đúng/sai thực tế của Khang trong phiên thám hiểm này để xem chi tiết kết quả.
                    </span>
                  </div>
                  <div className="flex gap-2 shrink-0">
                    <button
                      onClick={() => downloadReportFile("md")}
                      className="bg-[#2B6CB0] hover:bg-blue-700 text-white font-extrabold text-[10px] uppercase py-2 px-3 rounded-xl shadow-xs transition-colors cursor-pointer flex items-center gap-1 border border-blue-800"
                    >
                      Tải Bản .MD
                    </button>
                    <button
                      onClick={() => downloadReportFile("txt")}
                      className="bg-[#FB923C] hover:bg-[#F59E0B] text-white font-extrabold text-[10px] uppercase py-2 px-3 rounded-xl shadow-xs transition-colors cursor-pointer flex items-center gap-1 border border-amber-500"
                    >
                      Bản Hóa Đơn (.TXT)
                    </button>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row items-center gap-2 justify-between bg-rose-50/50 p-4 rounded-2xl border border-rose-100 mt-4">
                  <div>
                    <span className="font-black text-xs text-rose-800 block">⚠️ VÙNG QUẢN TRỊ CỦA PHỤ HUYNH</span>
                    <span className="text-[10px] text-slate-500">Đặt lại bộ nhớ để bé Khang trải nghiệm học lại từ đầu (0 Coins, 0/10 maps).</span>
                  </div>
                  
                  {!confirmReset ? (
                    <button
                      type="button"
                      onClick={() => {
                        playSynthSound("click");
                        setConfirmReset(true);
                      }}
                      className="bg-rose-600 hover:bg-rose-700 text-white font-extrabold text-[10px] uppercase py-2 px-4 rounded-xl shadow-xs transition-colors cursor-pointer"
                    >
                      Thiết lập lại Tiến độ
                    </button>
                  ) : (
                    <div className="flex gap-1.5 items-center">
                      <button
                        type="button"
                        onClick={() => {
                          playSynthSound("attention");
                          setProgress({
                            energy: 100,
                            coins: 0,
                            completedQuests: [],
                            focusScore: 100,
                            status: "Active"
                          });
                          setPurchasedItems([]);
                          setBestTestScore(0);
                          setHistoryLogs([]);
                          localStorage.setItem("khang_universe_progress", JSON.stringify({
                            energy: 100,
                            coins: 0,
                            completedQuests: [],
                            focusScore: 100,
                            status: "Active"
                          }));
                          localStorage.setItem("khang_universe_purchased", "[]");
                          localStorage.setItem("khang_universe_best_score", "0");
                          localStorage.setItem("khang_universe_history_logs", "[]");
                          setConfirmReset(false);
                          setShowParentModal(false);
                          setCurrentTab("map");
                          playSynthSound("success");
                        }}
                        className="bg-red-700 hover:bg-red-800 text-white font-black text-[10px] uppercase py-2 px-3.5 rounded-xl cursor-pointer shadow-md"
                      >
                        Chắc chắn, Reset!
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          playSynthSound("click");
                          setConfirmReset(false);
                        }}
                        className="bg-slate-200 text-slate-850 font-extrabold text-[10px] uppercase py-2 px-3 rounded-xl cursor-pointer"
                      >
                        Huỷ
                      </button>
                    </div>
                  )}
                </div>

                <div className="flex justify-between items-center text-[10px] text-slate-400 border-t border-gray-100 pt-3">
                  <span>Dữ liệu thuộc lớp 3 Archimedes Academy dựa trên 18 Unit của Oxford Discover 1</span>
                  <button
                    onClick={relockParents}
                    className="text-slate-500 hover:text-slate-800 font-extrabold underline cursor-pointer"
                  >
                    Khoá Lại Cổng
                  </button>
                </div>

              </div>
            )}

          </div>
        </div>
      )}

      {/* 4. Footer */}
      <footer id="main-footer" className="flex-none bg-white border-t border-gray-100 py-3.5 text-center text-xs text-slate-400">
        <p className="font-mono">
          © {new Date().getFullYear()} Khang's Learning Universe — Designed with <span className="text-[#F87171]">💖</span> utilizing <b>Artistic Flair</b>.
        </p>
      </footer>

    </div>
  );
}
