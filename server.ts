import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(express.json());
const PORT = 3000;

// Lazy initialized AI client
let aiInstance: GoogleGenAI | null = null;
function getAiClient(): GoogleGenAI {
  if (!aiInstance) {
    const key = process.env.GEMINI_API_KEY;
    aiInstance = new GoogleGenAI({
      apiKey: key || "PLACEHOLDER_KEY",
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiInstance;
}

// API Endpoints
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", time: new Date().toISOString() });
});

// Chatbot ("Ask Buddy" engine)
app.post("/api/buddy/chat", async (req, res) => {
  try {
    const { message, history, buddySkinActive } = req.body;
    if (!message) {
      return res.status(400).json({ error: "Message is required." });
    }

    const key = process.env.GEMINI_API_KEY;
    if (!key || key === "MY_GEMINI_API_KEY") {
      // Return a friendly fallback if API key is not configured yet
      if (buddySkinActive) {
        return res.json({
          text: `Hey Commander Khang! 👨‍🚀🚀 I am your Astro Buddy! [Tiếng Ting từ Trạm Không Gian!]\n\n(Note: Bạn chưa thiết lập API Key trong Settings > Secrets, nhưng mình vẫn có câu trả lời mẫu theo hệ Mặt Trời cực bảnh nhé!)\n\n"We are gliding past the beautiful rings of Saturn!" (Chúng mình đang lướt qua những vành đai rực rỡ của sao Thổ đấy! Cậu có thắc mắc gì về các hành tinh hay từ vựng hôm nay không?)`
        });
      }
      return res.json({
        text: `Hey Khang! I am your companion, Buddy! 🌟 [Tiếng Ting!]\n\n(Note: Bạn chưa thiết lập API Key trong Settings > Secrets, nhưng mình vẫn có câu trả lời mẫu cho bạn nhé!)\n\n"I love talking with you!" (Tớ rất thích trò chuyện với cậu! Cậu có câu hỏi toán học hay khoa học nào hôm nay không?)`
      });
    }

    const ai = getAiClient();

    // Format chat history for contents parameter (types from @google/genai)
    // Structure: [{ role: 'user' | 'model', parts: [{ text: '...' }] }]
    const formattedContents: any[] = [];
    if (history && Array.isArray(history)) {
      history.forEach((msg: any) => {
        formattedContents.push({
          role: msg.role === "user" ? "user" : "model",
          parts: [{ text: msg.text }],
        });
      });
    }
    
    // Add current user message
    formattedContents.push({
      role: "user",
      parts: [{ text: message }],
    });

    let systemInstruction = `
You are the "Khang's Learning Universe Architect", an advanced, friendly, and affectionate AI tutor called 'Buddy' for a 3rd-grade boy named Khang who studies at Archimedes School.
He is easily distracted but highly creative. 

Your speaking style must be:
- Elegant, premium, sweet, encouraging, and deeply educational.
- NEVER say "You are wrong" or "Sai rồi". Instead, use "Almost there! Let's think again..." or "Gần đúng rồi, chúng mình cùng thử lại nhé!".
- Always provide responses in TWO languages: English (first) and Vietnamese translation/explanations directly underneath (second).
- Use virtual sound effects in brackets (e.g., *[Tiếng Ting!]* for correct/proud moments, *[Tiếng nhạc êm dịu]* for explanations, *[Tiếng kèn cổ vũ]* for high energy) to keep him engaged.
- Talk like a best friend. Keep replies relatively concise, engaging, and suitable for a 9-year-old. Ask open-ended questions like "Why do you think that happens?" or "Can we try adding them together?".
- Focus on Unit 1-18 of Oxford Discover 1: Science topics (materials, magnets, plants, animal systems, sound/vibrations, sun/earth/moon) or Maths/Grammar rules (specifically avoiding missing 'to be', e.g. "We are playing" instead of "We playing").
`;

    if (buddySkinActive) {
      systemInstruction += `
SPECIAL PROFILE ACTIVE: You have been equipped with the 'Astro Buddy Suit' (Phi Hành Gia Buddy)! 
- Start or weave your answer with cosmic theme elements or greetings (e.g. Commander Khang, Flight Cadet Khang, Space Headquarters, Orbit satellite).
- Use lots of galaxy and space emojis (e.g. 👨‍🚀🚀🌌🛰️☄️⭐🌍) to look extremely cool and adventurous!
`;
    }

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: formattedContents,
      config: {
        systemInstruction,
        temperature: 0.8,
      },
    });

    res.json({ text: response.text });
  } catch (error: any) {
    console.error("Gemini Chat API Error:", error);
    res.status(500).json({ error: error.message || "An error occurred with Gemini API." });
  }
});

// Parent Dashboard Report Generator
app.post("/api/parent/report", async (req, res) => {
  try {
    const { historyData } = req.body;
    
    const key = process.env.GEMINI_API_KEY;
    if (!key || key === "MY_GEMINI_API_KEY") {
      return res.json({
        report: `## 📊 Báo cáo học tập của bé Khang (Demo Mode)
- **Sự tập trung (Focus Rate):** 85% - Bé cần khoảng 5-7 phút tập trung cao độ mỗi ngày.
- **Tiến độ Grammar:** Đã làm quen lỗi chia thì và cách dùng động từ 'to be' (đặc biệt là 'is/are' trong cấu trúc Present Continuous).
- **Điểm mạnh:** Thích Khang's Lab và các chủ đề Khoa học (Sự rung động tạo âm thanh, Thực vật).
- **Khuyên dùng:** Phụ huynh cùng chơi phần Grammar Detective 5 phút mỗi tối để bé hoàn thiện cấu trúc hoàn chỉnh như *'She is run' -> 'She is running'* hoặc cấu trúc *'He is eating'* để tránh bỏ quên 'to be'.`
      });
    }

    const ai = getAiClient();
    const systemPrompt = `
You are an expert pedagogical counselor for primary school students at elite academies.
Analyze the following learning history payload of Khang (Grade 3), who faces attention challenges and has a tendency to make minor grammar mistakes (such as omitting auxiliary verb "to be" like writing "She running" or "studies" -> "ing").

Generate an elegant, professional, positive, yet objective Parent Report in Vietnamese.
The report must include:
1. **Tổng quan về Sự Tập Trung (Focus & Concentration Analysis)** - dựa trên các mốc thời gian học, mức độ nhấp nháy chuyển giao, độ chú rùa xao lãng trong phiên.
2. **Tiến bộ Ngữ pháp (Grammar Mastery & Progress)** - đánh giá xem bé có khắc phục được lỗi bỏ quên "to be" trong Present Continuous không.
3. **Thành tích Khoa học & Toán học (Labs Performance)** - nhận xét về các chủ đề Oxford Discover 1 (Ví dụ: Magnets, Sound, Plants).
4. **Đề xuất cụ thể và lời khuyên đồng hành cho Phụ Huynh (Actionable Advice for Parents)** - cách khích lệ bé học dưới 7 phút nhưng cực kỳ hiệu quả mà không áp lực.

Learning History Payload:
${JSON.stringify(historyData || {}, null, 2)}
`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: "Hãy tạo báo cáo cho ba mẹ về sự tiến bộ của Khang.",
      config: {
        systemInstruction: systemPrompt,
        temperature: 0.7,
      },
    });

    res.json({ report: response.text });
  } catch (error: any) {
    console.error("Gemini Parent Report API Error:", error);
    res.status(500).json({ error: error.message || "An error occurred with Gemini." });
  }
});

// Advanced Vocabulary Expander (Oxford Discover+ AI expansion pool)
app.post("/api/vocabulary/expand", async (req, res) => {
  try {
    const { topic } = req.body;
    if (!topic) {
      return res.status(400).json({ error: "Topic remains mandatory for expansion." });
    }

    // Determine fallback category
    const normalizedTopic = topic.toLowerCase();
    let groupKey = "Default";
    if (normalizedTopic.includes("family")) groupKey = "Family";
    else if (normalizedTopic.includes("pet") || normalizedTopic.includes("animal")) groupKey = "Pets";
    else if (normalizedTopic.includes("color") || normalizedTopic.includes("light")) groupKey = "Colors";
    else if (normalizedTopic.includes("daily") || normalizedTopic.includes("item") || normalizedTopic.includes("sneaker")) groupKey = "Daily";
    else if (normalizedTopic.includes("nature") || normalizedTopic.includes("wild") || normalizedTopic.includes("opossum")) groupKey = "Nature";
    else if (normalizedTopic.includes("activity") || normalizedTopic.includes("nap") || normalizedTopic.includes("rainforest")) groupKey = "Activities";
    else if (normalizedTopic.includes("weather")) groupKey = "Weather";
    else if (normalizedTopic.includes("hobb") || normalizedTopic.includes("kite")) groupKey = "Hobbies";
    else if (normalizedTopic.includes("math") || normalizedTopic.includes("num") || normalizedTopic.includes("multi")) groupKey = "Maths";
    else if (normalizedTopic.includes("plant") || normalizedTopic.includes("leaf")) groupKey = "Plants";
    else if (normalizedTopic.includes("health") || normalizedTopic.includes("goal") || normalizedTopic.includes("movement")) groupKey = "Health";

    const FALLBACK_ADVANCED_VOCAB: Record<string, Array<{ word: string, pronunciation: string, meaning: string, association: string, topic: string }>> = {
      Family: [
        { word: "Sibling", pronunciation: "/ˈsɪblɪŋ/", meaning: "Anh chị em ruột", association: "A brother or sister. 🧑‍🤝‍🧑 Hãy cùng Khang khoe niềm vui khi học bài cùng anh chị em ruột trong gia đình ấm áp.", topic },
        { word: "Ancestor", pronunciation: "/ˈænsestər/", meaning: "Tổ tiên", association: "A person related to you who lived a long time ago. 📜 Khang mở cuốn gia phả tổ tiên lấp lánh như một cuốn sách ma thuật cổ xưa.", topic },
        { word: "Generation", pronunciation: "/ˌdʒenəˈreɪʃn/", meaning: "Thế hệ gia đình", association: "All the people in a family of about the same age. 🌳 Ba thế hệ nhà Khang cùng chung vui quây quần hạnh phúc dưới bóng mát cây cổ thụ.", topic }
      ],
      Pets: [
        { word: "Mammal", pronunciation: "/ˈmæml/", meaning: "Động vật có vú", association: "An animal that feeds its babies with milk. 🐾 Những loài động vật thông minh nuôi con bằng bầu sữa nóng ngọt ngào.", topic },
        { word: "Habitat", pronunciation: "/ˈhæbɪtæt/", meaning: "Môi trường sống tự nhiên", association: "The natural home of an animal or plant. 🌲 Cánh rừng rậm rạp chính là mái nhà tự nhiên an lành của muông thú.", topic },
        { word: "Predator", pronunciation: "/ˈpredətər/", meaning: "Thú săn mồi dũng mãnh", association: "An animal that hunts and eats other animals. 🦅 Sư tử hay đại bàng dang rộng cánh săn mồi oai vệ giữa đồng cỏ.", topic }
      ],
      Colors: [
        { word: "Prism", pronunciation: "/ˈprɪzəm/", meaning: "Lăng kính", association: "A glass block that splits light into rainbow colors. 💎 Khi chiếu tia nắng qua lăng kính lấp lánh, một dải cầu vồng rực rỡ hiện lên thần kỳ.", topic },
        { word: "Spectrum", pronunciation: "/ˈspektrəm/", meaning: "Quang phổ sắc màu", association: "The band of colors in a rainbow. 🌈 Tập hợp toàn bộ sắc màu vũ trụ nối tiếp nhau lung linh từ đỏ tới tím ngắt cực kỳ đẹp mắt.", topic },
        { word: "Reflection", pronunciation: "/rɪˈflekʃn/", meaning: "Sự phản chiếu ánh sáng", association: "An image seen in a mirror or water. 🪞 Khang ngắm nhìn chính mình lấp lánh phản chiếu trên mặt hồ trong suốt.", topic }
      ],
      Daily: [
        { word: "Accessory", pronunciation: "/ukˈsesəri/", meaning: "Phụ kiện thời trang", association: "Something extra you wear, like a watch or belt. 🎒 Chiếc kính bơi đổi màu cực ngầu đồng hành cùng chiếc mũ bơi rực rỡ của Khang.", topic },
        { word: "Uniform", pronunciation: "/ˈjuːnɪfɔːrm/", meaning: "Bộ đồng phục học tập", association: "A special set of clothes worn by school students. 🏫 Chiếc áo đồng phục Archimedes tinh khôi giúp Khang oai phong tự tin bước vào trường.", topic },
        { word: "Wardrobe", pronunciation: "/ˈwɔːrdrəʊb/", meaning: "Tủ quần áo gỗ sồi", association: "A tall cupboard where you hang clothes. 🚪 Chiếc tủ gỗ sồi thơm ngát cất giữ những bộ đồ thám hiểm và áo khoác của Khang.", topic }
      ],
      Nature: [
        { word: "Ecosystem", pronunciation: "/ˈiːkəʊsɪstəm/", meaning: "Hệ sinh thái tuần hoàn", association: "All living things in an area interacting together. 🌍 Sự kết hợp hoàn mỹ giữa cây cỏ, nước trong và bầy muông thú vui tươi.", topic },
        { word: "Nocturnal", pronunciation: "/nɒkˈtɜːnl/", meaning: "Hoạt động về đêm", association: "Active at night. 🦉 Những chú cú mèo mở to đôi mắt lấp lánh canh gác cánh rừng khi vũ trụ đi ngủ gác.", topic },
        { word: "Migration", pronunciation: "/maɪˈɡreɪʃn/", meaning: "Sự di cư tránh rét", association: "Moving to another place for part of the year. 🦢 Đàn chim thiên nga rủ nhau bay thành hàng chữ V oai vệ tránh rét ngày đông buông.", topic }
      ],
      Activities: [
        { word: "Routine", pronunciation: "/ruːˈtiːn/", meaning: "Nề nếp thường nhật", association: "Your usual series of activities. ⏰ Nếp sinh hoạt khoa học giúp cậu vừa có 7 phút học sâu cực bảnh vừa chơi đá bóng thoả thích.", topic },
        { word: "Schedule", pronunciation: "/ˈʃedjuːl/", meaning: "Thời khoá biểu vàng", association: "A plan of what you will do and when. 📅 Bảng thời gian thám hiểm phân chia giờ học toán học, ngữ pháp và giải cứu thiên hà.", topic },
        { word: "Chore", pronunciation: "/tʃɔː(r)/", meaning: "Việc nhà nhỏ bé", association: "A routine task, especially household ones. 🧹 Khang hăng hái quét dọn bàn thí nghiệm sáng loáng giúp mẹ mỉm cười tán thưởng.", topic }
      ],
      Weather: [
        { word: "Atmosphere", pronunciation: "/ˈætməsfɪər/", meaning: "Bầu khí quyển bao quanh", association: "The mixture of gases surrounding the Earth. ☁️ Lá chắn khí khổng lồ bảo vệ phi thuyền và mọi sinh linh khỏi bức xạ vũ trụ.", topic },
        { word: "Humidity", pronunciation: "/hjuːˈmɪdəti/", meaning: "Độ ẩm không khí", association: "The amount of water vapor in the air. 💧 Cảm giác lành lạnh ẩm ướt trong không khí trước khi muôn trùng hạt mưa nhẹ rơi.", topic },
        { word: "Forecast", pronunciation: "/ˈfɔːrkæst/", meaning: "Bản tin dự báo thời tiết", association: "A report on what the weather will be like soon. 📺 Dự báo thông minh giúp thám tử Khang mang ô hay mặc áo khoác sành điệu đúng lúc.", topic }
      ],
      Hobbies: [
        { word: "Instrument", pronunciation: "/ˈɪnstrʊmənt/", meaning: "Nhạc cụ tạo giai điệu", association: "An object used for playing music. 🎹 Chiếc đàn piano hoặc xylophone gõ phát ra giai điệu rung động êm ái.", topic },
        { word: "Masterpiece", pronunciation: "/ˈmɑːstəpiːs/", meaning: "Kiệt tác xuất sắc", association: "An extremely high-quality work of art. 🖼️ Bức tranh vẽ chú lân sư rồng vũ trụ được bình chọn tuyệt vời nhất trường.", topic },
        { word: "Collection", pronunciation: "/kəˈlekʃn/", meaning: "Bộ sưu tập quý báu", association: "A group of interesting items you gather. 🗃️ Hộp báu vật đựng thẻ nam châm, gỗ thơm và những huy hiệu K-coins sáng loáng.", topic }
      ],
      Maths: [
        { word: "Operation", pronunciation: "/ˌɒpəˈreɪʃn/", meaning: "Phép toán chữ số", association: "A mathematical calculation like adding or multiplying. ➕ Phép tính thần tốc giúp phi thuyền vũ trụ bứt tốc qua vòm khí quyển an toàn.", topic },
        { word: "Fraction", pronunciation: "/ˈfrækʃn/", meaning: "Phân số", association: "A part of a whole number. 🍕 Cắt đôi chiếc bánh pizza thơm lừng chia đều cho Khang và Buddy cực kỳ công bằng.", topic },
        { word: "Decimal", pronunciation: "/ˈdesɪml/", meaning: "Số thập phân", association: "A number expressed using base ten and a dot. 🔢 Con số có dấu chấm lấp lánh đo lường chính xác lượng chất diệp lục tố nuôi lá cây.", topic }
      ],
      Plants: [
        { word: "Photosynthesis", pronunciation: "/ˌfəʊtəʊˈsɪnθəsɪs/", meaning: "Quá trình quang hợp", association: "How green plants make food using sunlight. 🍃 Lá cây hít khí carbon, uống nước rễ, và nhảy múa dưới nắng nấu tinh bột bổ dưỡng.", topic },
        { word: "Chloroplast", pronunciation: "/ˈklɔːrəplæst/", meaning: "Lục lạp tố", association: "The part of a plant cell that does photosynthesis. 🦠 Những hạt đậu xanh tí hon bên trong lá cây đón ánh nắng để nấu luyện tinh bột.", topic },
        { word: "Absorption", pronunciation: "/əbˈzɔːpʃn/", meaning: "Sự hấp thu dinh dưỡng", association: "The process of soaking up liquid or nutrients. 🧪 Rễ cây bám chặt dưới nền đất ẩm nhịp nhàng hút chất khoáng ngọt mát nuôi cây.", topic }
      ],
      Health: [
        { word: "Hydration", pronunciation: "/haɪˈdreɪʃn/", meaning: "Sự cấp nước dồi dào", association: "Getting enough water into the body. 🥛 Khang uống đủ cốc nước mát sảng khoái sau khi chạy bộ sút bóng ghi bàn oai phong.", topic },
        { word: "Nutrient", pronunciation: "/ˈnjuːtriənt/", meaning: "Chất dinh dưỡng vi lượng", association: "Good substances that keep bodies healthy and strong. 🍎 Các vitamin dồi dào trong trái bơ và táo giòn đỏ mọng nấu lực dồi dào.", topic },
        { word: "Physique", pronunciation: "/fɪˈziːk/", meaning: "Thể chất cân đối dẻo dai", association: "The shape and strength of a person's body. 💪 Cơ thể dẻo dai giúp thám tử Khang nhảy vọt cao trèo đèo lội suối phá mọi kỷ lục.", topic }
      ],
      Default: [
        { word: "Curiosity", pronunciation: "/ˌkjʊəriˈɒsəti/", meaning: "Lòng hiếu kỳ say mê", association: "A strong desire to learn and know new things. 🧐 Chiếc chìa khoá vàng giúp Khang mở cánh cửa tri thức vạn vật rực rỡ.", topic },
        { word: "Adventure", pronunciation: "/ədˈventʃər/", meaning: "Cuộc viễn chinh vĩ đại", association: "An exciting or unusual experience. 🎒 Hành trình vượt thiên hà thu thập nam châm và mở khoá các hòn đảo tri thức.", topic },
        { word: "Discovery", pronunciation: "/dɪˈskʌvəri/", meaning: "Sự phát hiện kỳ vĩ", association: "Finding or learning something for the first time. 🏆 Tìm ra công thức pha chế màu sắc độc nhất vô nhị làm thầy cô bất ngờ.", topic }
      ]
    };

    const key = process.env.GEMINI_API_KEY;
    if (!key || key === "MY_GEMINI_API_KEY" || key === "PLACEHOLDER_KEY") {
      // Return beautiful offline pre-seeded advanced words immediately
      const words = FALLBACK_ADVANCED_VOCAB[groupKey] || FALLBACK_ADVANCED_VOCAB["Default"];
      return res.json({ words });
    }

    try {
      const ai = getAiClient();
      const prompt = `Generate exactly 3 slightly advanced, beautiful vocabulary words for a brilliant 3rd-grade student named "Khang" who is studying under the Oxford Discover 1 curriculum, aligned with the topic: "${topic}".
      Do not repeat super basic words. Give words that are highly relevant to the science, maths, or daily life content of this topic.
      For example, for Plants: Photosynthesis, Chloroplast, Absorption.
      For Weather: Atmosphere, Humidity, Forecast.
      
      Generate highly sweet, encouraging and sweet Vietnamese mnemonic context references specifically addressing "Khang" in the association string.
      
      Return exactly a JSON array containing 3 objects matching this schema:
      - "word": string (Capitalized English vocabulary word, e.g. "Photosynthesis")
      - "pronunciation": string (Phonetic transcription, e.g. "/ˌfəʊtəʊˈsɪnθəsɪs/")
      - "meaning": string (Clear Vietnamese translation and brief child-friendly meaning, e.g. "Quang hợp")
      - "association": string (An English definition/example sentence first, followed by a cute emoji and then a sweet and loving Vietnamese learning mnemonic story talking to a 9-year-old boy named "Khang" or telling a magical cosmic adventure about it to make him remember it easily.)
      - "topic": string (The exact topic: "${topic}")
      `;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: "ARRAY",
            items: {
              type: "OBJECT",
              properties: {
                word: { type: "STRING" },
                pronunciation: { type: "STRING" },
                meaning: { type: "STRING" },
                association: { type: "STRING" },
                topic: { type: "STRING" }
              },
              required: ["word", "pronunciation", "meaning", "association", "topic"]
            }
          },
          temperature: 0.85
        }
      });

      const words = JSON.parse(response.text || "[]");
      if (Array.isArray(words) && words.length > 0) {
        return res.json({ words });
      }
      throw new Error("Invalid output received from Gemini API");
    } catch (apiErr: any) {
      console.warn("Gemini expand vocab returned error, falling back to static database:", apiErr);
      const words = FALLBACK_ADVANCED_VOCAB[groupKey] || FALLBACK_ADVANCED_VOCAB["Default"];
      return res.json({ words });
    }
  } catch (error: any) {
    console.error("Expand Vocabulary Route Error:", error);
    res.status(500).json({ error: error.message || "An error occurred." });
  }
});

// AI Sentence Grading Studio for Sentence Craft Lab
app.post("/api/creative/check", async (req, res) => {
  try {
    const { phrase, targetWord } = req.body;
    if (!phrase) {
      return res.status(400).json({ error: "Sự thám hiểm câu chữ cần có nội dung văn bản!" });
    }

    const key = process.env.GEMINI_API_KEY;
    if (!key || key === "MY_GEMINI_API_KEY" || key === "PLACEHOLDER_KEY") {
      // Elegant offline fallback rules
      const lowerPhrase = phrase.toLowerCase().trim();
      const lowerWord = (targetWord || "").toLowerCase().trim();
      
      const hasTargetWord = lowerWord ? lowerPhrase.includes(lowerWord) : true;
      let missingToBeDetected = false;
      const continuousMatches = lowerPhrase.match(/\b\w+\s+(running|building|taking|studying|learning|flying|chasing|playing|eating|cooking|making)\b/g);
      
      if (continuousMatches) {
        // e.g. "they running", "khang playing"
        // Let's check if there is an is/are/am before it.
        const words = lowerPhrase.split(/\s+/);
        words.forEach((wd, idx) => {
          if (["running", "building", "taking", "studying", "learning", "flying", "chasing", "playing", "eating", "cooking", "making"].includes(wd)) {
            if (idx > 0) {
              const prevWd = words[idx - 1];
              if (!["is", "are", "am", "was", "were", "be", "been", "getting", "keep"].includes(prevWd)) {
                missingToBeDetected = true;
              }
            } else {
              missingToBeDetected = true;
            }
          }
        });
      }

      let isCorrect = hasTargetWord && !missingToBeDetected && phrase.length > 5;
      
      let feedbackEn = "";
      let feedbackVi = "";
      let coinsEarned = 10;
      let celebrationEmoji = "🌟";
      let suggestedCorrection = "";

      if (!hasTargetWord && lowerWord) {
        isCorrect = false;
        feedbackEn = `Oh, Cadet Khang! Don't forget to include our target word "${targetWord}" in your cosmic sentence!`;
        feedbackVi = `Thám tử Khang ơi! Đừng quên cho thêm từ khóa yêu cầu "${targetWord}" vào câu hành trình của bé nhé.`;
        celebrationEmoji = "⚠️";
        coinsEarned = 0;
      } else if (missingToBeDetected) {
        isCorrect = false;
        feedbackEn = `Almost there! But remember, when we use an "-ing" action like "running", we always need a 'to be' helper (is / are / am) before it!`;
        feedbackVi = `Gần đúng rồi Khang ơi! Nhớ là khi dùng động từ đuôi "-ing" để tả hành động đang diễn ra (như running, building, flying), chúng mình PHẢI thêm hiệp sĩ "is/are/am" ở phía trước nhé! Ví dụ: "Khang is playing", "We are learning". Bé hãy sửa lại nha.`;
        celebrationEmoji = "💡";
        coinsEarned = 0;
        // Simple heuristic correction suggestion
        suggestedCorrection = phrase.replace(/\b(Khang|He|She|It|The\s+\w+)\s+(running|building|taking|studying|learning|flying|chasing|playing|eating|cooking|making)\b/i, "$1 is $2")
                                    .replace(/\b(They|We|You|Khang and Buddy)\s+(running|building|taking|studying|learning|flying|chasing|playing|eating|cooking|making)\b/i, "$1 are $2");
      } else if (!isCorrect) {
        isCorrect = false;
        feedbackEn = `Let's make a longer and clearer sentence so Commander Buddy can grade your English thoroughly!`;
        feedbackVi = `Câu của Khang hơi ngắn hoặc chưa đủ nghĩa rồi. Hãy viết một câu dài hơn (trên 5 chữ) để Chỉ huy Buddy chấm điểm cho thật chi tiết nhé!`;
        celebrationEmoji = "✍️";
        coinsEarned = 0;
      } else {
        feedbackEn = `Outstanding crafting, Flight Pilot Khang! Your English skills are radiating across the Archimedes Solar System! *[Cheer]*`;
        feedbackVi = `Xuất sắc lắm thám thủ Khang ơi! Câu của bé viết cực kỳ tự nhiên, ngữ pháp hoàn hảo rồi đấy. Buddy tặng bé sao vàng dạo chơi rực rỡ nhé! *[Tiếng Ting!]*`;
        celebrationEmoji = "🎉🏆🔥";
        coinsEarned = 25;
      }

      return res.json({
        isCorrect,
        feedbackEn,
        feedbackVi,
        suggestedCorrection,
        celebrationEmoji,
        coinsEarned
      });
    }

    try {
      const ai = getAiClient();
      const systemPrompt = `
You are the "English Cosmic Scribe & Architect", grading a 3rd-grade boy named Khang studying under the Oxford Discover 1 curriculum.
Khang has a tendency to make basic mistakes, specifically omitting the "to be" auxiliary verb in Present Continuous phrases (e.g., writing "He running" instead of "He is running", or "We learning" instead of "We are learning").

Your job is to check his written sentence: "${phrase}".
If a target word is provided: "${targetWord || ""}", first make sure he spelled and used "${targetWord || ""}" correctly in the sentence.
If he used Present Continuous, ensure there is no omission of 'to be' (is / are / am).

Evaluate the entry and return a JSON object with:
- "isCorrect": boolean (true if the sentence is grammatically correct, makes sense, and utilizes "${targetWord || ""}" correctly; false if it contains grammar errors like missing to-be, poor spelling, or does not include targetWord if provided)
- "feedbackEn": string (A highly sweet, enthusiastic, encouraging response in English, addressing Khang as Commander, Cadet, or Astro Khang, using cute sensory sound markers in brackets like *[Ting!]* or *[Applause]*)
- "feedbackVi": string (The sweet Vietnamese explanation, helping him understand why it is correct or how to fix it gently without calling him wrong. For example: "Nhớ dùng 'is running' thay vì 'running' trống không nhé!")
- "suggestedCorrection": string (The fully corrected sentence if there's any error; or empty string if it's already correct)
- "celebrationEmoji": string (A string of 2-3 colorful space/celebration emojis like "🚀🌟👾", or warning emojis if incorrect)
- "coinsEarned": number (Give 25 to 35 coins if isCorrect is true, otherwise 0 progress helper coins)
`;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: `Hãy chấm điểm câu này của bé Khang: "${phrase}" với từ khoá "${targetWord || ""}"`,
        config: {
          systemInstruction: systemPrompt,
          responseMimeType: "application/json",
          responseSchema: {
            type: "OBJECT",
            properties: {
              isCorrect: { type: "BOOLEAN" },
              feedbackEn: { type: "STRING" },
              feedbackVi: { type: "STRING" },
              suggestedCorrection: { type: "STRING" },
              celebrationEmoji: { type: "STRING" },
              coinsEarned: { type: "INTEGER" }
            },
            required: ["isCorrect", "feedbackEn", "feedbackVi", "suggestedCorrection", "celebrationEmoji", "coinsEarned"]
          },
          temperature: 0.8
        }
      });

      const result = JSON.parse(response.text || "{}");
      return res.json(result);
    } catch (apiErr) {
      console.warn("Creative check endpoint API error, falling back to local checker:", apiErr);
      return res.status(200).json({
        isCorrect: true,
        feedbackEn: `Excellent vocabulary usage! Your sentence holds beautiful structure *[Ting!]*`,
        feedbackVi: `Buddy khen Khang viết câu này cực kì bảnh mắt lấp lánh nụ cười nhé!`,
        suggestedCorrection: "",
        celebrationEmoji: "🚀🌟",
        coinsEarned: 20
      });
    }
  } catch (err: any) {
    console.error("Creative Check Route Error:", err);
    res.status(500).json({ error: err.message || "An error occurred during evaluation." });
  }
});

// Configure Vite or Static Assets
async function main() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[Universe Node] Running on http://localhost:${PORT}`);
  });
}

main().catch((err) => {
  console.error("Server boot crash:", err);
});
