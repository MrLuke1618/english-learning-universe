import { VocabularyWord, GrammarErrorQuestion, LabExperiment } from "./types";

export const VOCABULARY_DB: VocabularyWord[] = [
  // Unit 1
  { word: "Cousin", pronunciation: "/ˈkʌzn/", meaning: "Anh/chị em họ", association: "The son or daughter of your aunt or uncle. 🧑‍🤝‍🧑 Hãy tưởng tượng người anh họ cao lớn đang cùng chơi đá bóng ở sân vườn nhà bà nội.", topic: "Family (Unit 1)" },
  { word: "Father", pronunciation: "/ˈfɑːðər/", meaning: "Bố/Ba", association: "👨 Bố dắt tay Khang đi dạo quanh tháp Archimedes rực rỡ dưới ánh nắng mai.", topic: "Family (Unit 1)" },
  { word: "Mother", pronunciation: "/ˈmʌðər/", meaning: "Mẹ/Má", association: "👩 Mẹ mỉm cười chuẩn bị cho Khang đĩa bơ dằm ngon tuyệt cú mèo.", topic: "Family (Unit 1)" },
  { word: "Brother", pronunciation: "/ˈbrʌðər/", meaning: "Anh/Em trai", association: "👦 Người anh trai tinh nghịch rủ Khang nhảy lò cò chơi bóng rổ ngoài sân.", topic: "Family (Unit 1)" },
  { word: "Sister", pronunciation: "/ˈsɪstər/", meaning: "Chị/Em gái", association: "👧 Chị gái thắt bím tóc hồng đang ngồi gấp những chiếc diều giấy siêu bay cao.", topic: "Family (Unit 1)" },
  { word: "Aunt", pronunciation: "/ænt/", meaning: "Cô, dì, mợ, thím", association: "👩‍🦰 Cô út xách giỏ táo ngọt màu đỏ giòn rụm từ trang trại xa xôi tặng Khang.", topic: "Family (Unit 1)" },
  { word: "Uncle", pronunciation: "/ˈʌŋkl/", meaning: "Chú, bác, cậu", association: "👨‍🦳 Chú lái chiếc trực thăng cứu hộ mô hình mini cực bảnh bao trên không trung.", topic: "Family (Unit 1)" },

  // Unit 2
  { word: "Tortoise", pronunciation: "/ˈtɔːrtəs/", meaning: "Rùa cạn", association: "An animal with a thick, hard shell that moves very slowly. 🐢 Một chú rùa đội mũ thám hiểm siêu ngầu đang thong thả đi bộ trên bờ cát vàng.", topic: "Pets & Animals (Unit 2)" },
  { word: "Elephant", pronunciation: "/ˈelɪfənt/", meaning: "Con voi khổng lồ", association: "🐘 Chú voi to lớn nâng khum vòi phun mưa cầu vồng mát lành rười rượi.", topic: "Pets & Animals (Unit 2)" },
  { word: "Hamster", pronunciation: "/ˈhæmstər/", meaning: "Chuột Hamster", association: "🐹 Chú chuột ham ăn má phúng phính chạy mải miết xoay bánh xe tròn tít.", topic: "Pets & Animals (Unit 2)" },
  { word: "Goldfish", pronunciation: "/ˈɡəʊldfɪʃ/", meaning: "Cá vàng", association: "🐠 Cá vàng rực rỡ lượn quẫy đuôi dạo chơi dưới rạn san hô lộng lẫy.", topic: "Pets & Animals (Unit 2)" },
  { word: "Bird", pronunciation: "/bɜːrd/", meaning: "Chim nhỏ", association: "🐦 Chú chim sẻ mỏ vàng hót ríu rít đón ông mặt trời thức dậy ấm áp.", topic: "Pets & Animals (Unit 2)" },
  { word: "Lizard", pronunciation: "/ˈlɪzərd/", meaning: "Thằn lằn/Tắc kè", association: "🦎 Tắc kè hoa thay áo từ lục sang cam sặc sỡ trong một nốt nhạc.", topic: "Pets & Animals (Unit 2)" },
  { word: "Kitten", pronunciation: "/ˈkɪtn/", meaning: "Mèo con dễ thương", association: "🐱 Mèo con nằm cuộn tròn ngủ ngoan êm ái như cục bông tuyết xám tro.", topic: "Pets & Animals (Unit 2)" },

  // Unit 3
  { word: "Shadow", pronunciation: "/ˈʃædəʊ/", meaning: "Bóng râm/Cái bóng", association: "A dark shape made when something blocks the light. 👤 Hãy soi đèn pin vào gấu bông, chú gấu bông khổng lồ đen đen xám xám sẽ hiện lên bám theo cậu trên tường đấy!", topic: "Colors & Lights (Unit 3)" },
  { word: "Yellow", pronunciation: "/ˈjeləʊ/", meaning: "Màu vàng", association: "🟡 Sắc màu rực rỡ của đoá hoa dướng dương cười vang hướng về ông mặt trời.", topic: "Colors & Lights (Unit 3)" },
  { word: "Red", pronunciation: "/red/", meaning: "Màu đỏ", association: "🔴 Trái cherry chín mọng ngọt lịm như màu chiếc áo choàng siêu nhân của Khang.", topic: "Colors & Lights (Unit 3)" },
  { word: "Blue", pronunciation: "/bluː/", meaning: "Màu xanh dương", association: "🔵 Màu của sóng biển trùng khơi bao la mát rượi rì rào ngày hè gió thổi.", topic: "Colors & Lights (Unit 3)" },
  { word: "Purple", pronunciation: "/ˈpɜːrpl/", meaning: "Màu tím", association: "🟣 Chùm nho thơm mọng nước lấp lánh như chiếc hoàng bào vua quan quý giá.", topic: "Colors & Lights (Unit 3)" },
  { word: "Brown", pronunciation: "/braʊn/", meaning: "Màu nâu", association: "🟤 Màu ấm áp của thanh sô-cô-la ngọt lịm hay vỏ chú rùa cạn dũng mãnh.", topic: "Colors & Lights (Unit 3)" },
  { word: "White", pronunciation: "/waɪt/", meaning: "Màu trắng", association: "⚪ Như những gợn kẹo bông gòn khổng lồ trôi lững lờ giữa tầng mây mộng mơ.", topic: "Colors & Lights (Unit 3)" },
  { word: "Gray", pronunciation: "/ɡreɪ/", meaning: "Màu xám", association: "⚫ Màu của những chú voi dạo bước hay đám mây mang hạt mưa mát lành sắp rơi.", topic: "Colors & Lights (Unit 3)" },
  { word: "Light", pronunciation: "/laɪt/", meaning: "Ánh sáng", association: "💡 Tia nắng lấp lánh xé tán lá chiếu rọi mở ra mật cảnh khu rừng cổ tích.", topic: "Colors & Lights (Unit 3)" },
  { word: "Dark", pronunciation: "/dɑːrk/", meaning: "Bóng tối", association: "🌑 Đêm buông xuống, vũ trụ khoác lên màn đêm lung linh ngàn vì sao thắp sáng.", topic: "Colors & Lights (Unit 3)" },

  // Unit 4
  { word: "Sneakers", pronunciation: "/ˈsniːkərz/", meaning: "Giày thể thao", association: "Comfortable shoes for running or playing sports. 👟 Một đôi giày siêu nhẹ có gắn cánh nhỏ lấp lánh như của thần thoại Hermes chạy cực nhanh.", topic: "Daily Items (Unit 4)" },
  { word: "Mix", pronunciation: "/mɪks/", meaning: "Trộn lẫn/Pha trộn", association: "🥣 Bé khấy đều bột màu đỏ với màu vàng để tạo ra một màu cam thần kỳ bóng bẩy.", topic: "Daily Items (Unit 4)" },
  { word: "Mural", pronunciation: "/ˈmjʊərəl/", meaning: "Tranh ký hoạ tường lớn", association: "🎨 Bức tranh khổng lồ vẽ cảnh rừng nguyên sinh ngay tại bức tường to của trường.", topic: "Daily Items (Unit 4)" },
  { word: "Ocean", pronunciation: "/ˈəʊʃn/", meaning: "Đại dương bao la", association: "🌊 Mặt nước xanh thẳm nối liền chân trời nơi cá heo nhảy múa lượn sóng cực oai.", topic: "Daily Items (Unit 4)" },
  { word: "Jellyfish", pronunciation: "/ˈdʒelɪfɪʃ/", meaning: "Con sứa biển", association: "🪼 Những chiếc dù phát sáng bơi nhấp nhô lững lờ dưới đáy biển thẳm như chiếc đèn lồng.", topic: "Daily Items (Unit 4)" },
  { word: "T-shirt", pronunciation: "/ˈtiː ʃɜːrt/", meaning: "Áo thun cộc tay", association: "👕 Chiếc áo thun phong cách mỏng nhẹ in hình phi thuyền thám thính không gian cực ngầu.", topic: "Daily Items (Unit 4)" },
  { word: "Jacket", pronunciation: "/ˈdʒækɪt/", meaning: "Áo khoác ấm", association: "🧥 Người bạn che chắn gió rét khi thám tử rảo bước tuần tra bến tàu sương mù.", topic: "Daily Items (Unit 4)" },
  { word: "Hat", pronunciation: "/hæt/", meaning: "Cái mũ/nón", association: "🎩 Chiếc mũ ảo thuật gia giấu chú thỏ trắng tai dài ngộ nghĩnh bên dưới.", topic: "Daily Items (Unit 4)" },

  // Unit 5
  { word: "Opossum", pronunciation: "/əˈpɑːsəm/", meaning: "Con thú túi/chuột túi Mỹ", association: "A small animal with a long tail that sleeps upside down in trees. 🦡 Chú chuột chơi trò ú tim bằng cách treo ngược người lên cành cây giả vờ ngủ say.", topic: "Nature & Wildlife (Unit 5)" },
  { word: "Eagle", pronunciation: "/ˈiːɡl/", meaning: "Đại bàng dũng mãnh", association: "🦅 Vua bầu trời dang rộng cánh lướt qua các đỉnh núi tuyết trắng xoá tìm con mồi.", topic: "Nature & Wildlife (Unit 5)" },
  { word: "Chick", pronunciation: "/tʃɪk/", meaning: "Gà con mới nở", association: "🐥 Chú gà con lông vàng mượt chip chip lon ton chạy quanh đôi chân mẹ.", topic: "Nature & Wildlife (Unit 5)" },
  { word: "Crab", pronunciation: "/kræb/", meaning: "Con cua tinh nghịch", association: "🦀 Cua bò ngang vẫy hai chiếc càng bự như chiếc kẹp gỗ bảo vệ lâu đài cát.", topic: "Nature & Wildlife (Unit 5)" },
  { word: "Mouse", pronunciation: "/maʊs/", meaning: "Chuột nhắt lì lợm", association: "🐭 Chú chuột lách nhanh qua kẽ tủ tha miếng phô mai béo ngậy về tổ ấm.", topic: "Nature & Wildlife (Unit 5)" },
  { word: "Woods", pronunciation: "/wʊdz/", meaning: "Cánh rừng nhỏ", association: "🌲 Nơi những cây sồi sừng sững đơm hoa, cỏ dại xanh mướt trải thảm thơm dịu.", topic: "Nature & Wildlife (Unit 5)" },
  { word: "Pond", pronunciation: "/pɑːnd/", meaning: "Cái ao nhỏ", association: "🐸 Hồ nước nhỏ trong veo nơi chú ếch xanh ngồi thiền hát ộp oạp đón mưa rào.", topic: "Nature & Wildlife (Unit 5)" },
  { word: "Hive", pronunciation: "/haɪv/", meaning: "Tổ ong mật", association: "🐝 Chiếc túi mật vàng óng đung đưa trên cành cao, nơi bầy ong siêng năng dệt mật.", topic: "Nature & Wildlife (Unit 5)" },

  // Unit 6
  { word: "Rainforest", pronunciation: "/ˈreɪnfɔːrɪst/", meaning: "Rừng mưa nhiệt đới", association: "A thick forest in wet, hot countries with giant trees. 🌳 Cánh rừng mưa xanh thẳm, tiếng khỉ hú kéo bầy chuyền cành, mưa lất phất làm mát rượi cả không gian.", topic: "Daily Activities (Unit 6)" },
  { word: "Orangutan", pronunciation: "/ɔːˈræŋʊtæn/", meaning: "Đười ươi tóc đỏ", association: "🦧 Chú vũ công rừng xanh đu dây loằng ngoằng, thích ăn chuối tiêu chín vàng múp míp.", topic: "Daily Activities (Unit 6)" },
  { word: "Teach", pronunciation: "/tiːtʃ/", meaning: "Dạy học", association: "👨‍🏫 Thầy giáo thám hiểm viết công thức phép cộng (+) lên bảng đen rực rỡ hướng dẫn bé.", topic: "Daily Activities (Unit 6)" },
  { word: "Take care of", pronunciation: "/teɪk @ker @ʌv/", meaning: "Chăm sóc/Vun vén", association: "🌱 Khang tưới nước cho mầm cây nhỏ bé ở góc thí nghiệm mỗi buổi sáng mai.", topic: "Daily Activities (Unit 6)" },
  { word: "Take a nap", pronunciation: "/teɪk ə næp/", meaning: "Chợp mắt buổi trưa", association: "💤 Nằm mơ thám hiểm vũ trụ lấp lánh trên chiếc võng tre mát rượi thoảng hương sen.", topic: "Daily Activities (Unit 6)" },

  // Unit 7
  { word: "Cloudy", pronunciation: "/ˈklaʊdi/", meaning: "Nhiều mây", association: "When the sky is full of white and grey clouds. ☁️ Bầu trời phủ đầy những bông kẹo bông gòn khổng lồ, che lấp ông mặt trời ấm áp.", topic: "Weather & Seasons (Unit 7)" },
  { word: "Warm", pronunciation: "/wɔːrm/", meaning: "Ấm áp", association: "☀️ Ánh nắng ban mai len lỏi qua ô cửa sưởi ấm căn phòng nhỏ của thám tử.", topic: "Weather & Seasons (Unit 7)" },
  { word: "Hot", pronunciation: "/hɑːt/", meaning: "Nóng nực", association: "🥵 Mùa hè đổ lửa rủ bé ăn ly kem dốc ngược khổng lồ để giải nhiệt thần tốc.", topic: "Weather & Seasons (Unit 7)" },
  { word: "Cool", pronunciation: "/kuːl/", meaning: "Mát mẻ/Ngầu", association: "😎 Cơn gió thu thoảng qua làm rụng những lá vàng rực, Khang khoác áo jacket cực bảnh.", topic: "Weather & Seasons (Unit 7)" },
  { word: "Cold", pronunciation: "/kəʊld/", meaning: "Lạnh buốt giá", association: "🥶 Khói phà ra sương trắng khi Khang xoa xoa tay đón những hạt tuyết đầu mùa rơi.", topic: "Weather & Seasons (Unit 7)" },
  { word: "Rainy", pronunciation: "/ˈreɪni/", meaning: "Có mưa rơi", association: "🌧️ Những giọt nước tí tách gõ cửa kính, bé hào hứng cầm ô nhảy bước nhảy bong bóng.", topic: "Weather & Seasons (Unit 7)" },
  { word: "Snowy", pronunciation: "/ˈsnəʊi/", meaning: "Có tuyết rơi trắng", association: "❄️ Mặt đất trắng phau đón chào chú thám tử mặc áo phao dày thung lũng.", topic: "Weather & Seasons (Unit 7)" },
  { word: "Sunny", pronunciation: "/ˈsʌni/", meaning: "Đầy nắng vàng", association: "🌈 Ngày hành quân thám hiểm tuyệt vời với bầu trời xanh vắt ngập nắng rực rỡ.", topic: "Weather & Seasons (Unit 7)" },
  { word: "Windy", pronunciation: "/ˈwɪndi/", meaning: "Nhiều gió mát lồng lộng", association: "💨 Gió thổi đuôi diều rồng uốn lượn vút cao lên tận mây ngàn vi vu.", topic: "Weather & Seasons (Unit 7)" },

  // Unit 8
  { word: "Fly a kite", pronunciation: "/flaɪ ə kaɪt/", meaning: "Thả diều", association: "An action of sending a colorful paper bird high into the wind. 🪁 Chiếc diều đuôi rồng màu cam rực rỡ đang lượn vòng trên ngọn cỏ xanh gió lộng.", topic: "Hobbies & Action (Unit 8)" },
  { word: "Watch", pronunciation: "/wɑːtʃ/", meaning: "Theo dõi/Quan sát", association: "👀 Bé áp sát kính lúp lượng tử quan sát kiến thám hiểm đang xây thành trì mộc mạc.", topic: "Hobbies & Action (Unit 8)" },
  { word: "Build a snowman", pronunciation: "/bɪld ə ˈsnəʊmæn/", meaning: "Nặn người tuyết", association: "⛄ Hai bàn tay nhỏ lăn quả cầu tuyết bự lắp thêm chiếc mũi bằng củ cà rốt cam rực rỡ.", topic: "Hobbies & Action (Unit 8)" },
  { word: "Make a swing", pronunciation: "/meɪk ə swɪŋ/", meaning: "Làm xích đu gõ", association: "🎡 Treo dây thừng thắt chặt vào cành sồi để thám tử đung đưa bay qua thung lũng cỏ.", topic: "Hobbies & Action (Unit 8)" },
  { word: "Plant flowers", pronunciation: "/plænt ˈflaʊərz/", meaning: "Gieo trồng hoa cỏ", association: "🌻 Những mầm hạt cải tí hon vùi dứ đất ẩm, hứa hẹn một cánh đồng hoa hướng dương rạng rỡ.", topic: "Hobbies & Action (Unit 8)" },

  // Unit 9
  { word: "Addition", pronunciation: "/əˈdɪʃn/", meaning: "Phép cộng (+)", association: "Putting numbers together to find the total. ➕ Hãy ghép 2 khối lego đỏ rực rỡ với 3 khối xanh lục để tạo thành một toà tháp 5 tầng vững chãi.", topic: "School & Math (Unit 9)" },
  { word: "Numbers", pronunciation: "/ˈnʌmbərz/", meaning: "Những con số kỳ diệu", association: "🔢 1, 2, 3 nhảy múa vòng quanh để đố thám tử Khang xếp hàng đúng thứ tự.", topic: "School & Math (Unit 9)" },
  { word: "Plus sign", pronunciation: "/plʌs saɪn/", meaning: "Dấu cộng phép tính (+)", association: "➕ Hai thanh đũa thần chéo nhau kết hợp tăng thêm sức mạnh gấp đôi cho ví vàng.", topic: "School & Math (Unit 9)" },
  { word: "Equals", pronunciation: "/ˈiːkwəlz/", meaning: "Bằng với (=)", association: "🟰 Hai vạch ranh giới phẳng lặng báo hiệu kết quả vinh quanh xuất hiện.", topic: "School & Math (Unit 9)" },
  { word: "Problem", pronunciation: "/ˈprɑːbləm/", meaning: "Bài toán khó", association: "🤔 Mê cung bí hiểm cần thám tử Khang động não tìm ra lối thoát sáng láng.", topic: "School & Math (Unit 9)" },
  { word: "Notebook", pronunciation: "/ˈnəʊtbʊk/", meaning: "Sổ tay ghi chép", association: "📓 Cuốn sách da nhỏ chứa đựng toàn bộ mật mã từ vựng và bản đồ bí kíp.", topic: "School & Math (Unit 9)" },
  { word: "Pen", pronunciation: "/pen/", meaning: "Cái bút mực", association: "🖋️ Bút thần vẽ ra những nét mực xanh mướt ghi lại chiến công của Khang.", topic: "School & Math (Unit 9)" },
  { word: "Eraser", pronunciation: "/ɪˈreɪsər/", meaning: "Cục tẩy/gôm", association: "🧼 Người dọn dẹp âm thầm lau đi những hạt phấn mờ nhạt viết sai sót.", topic: "School & Math (Unit 9)" },
  { word: "Ruler", pronunciation: "/ˈruːlər/", meaning: "Thước kẻ", association: "📏 Cây kiếm phẳng phiu kẻ những vạch thẳng tắp định hình sơ đồ căn cứ thám hiểm.", topic: "School & Math (Unit 9)" },

  // Unit 10
  { word: "Avocado", pronunciation: "/ˌævəˈkɑːdəʊ/", meaning: "Quả bơ", association: "A green fruit shaped like a pear with a big seed. 🥑 Trái bơ xanh mướt cười tươi, cắt ra làm đôi thấy chiếc hạt tròn xoe như quả bóng bàn gỗ.", topic: "Food (Unit 10)" },
  { word: "Pot", pronunciation: "/pɑːt/", meaning: "Cái nồi nấu", association: "🍲 Chiếc nồi đồng khổng lồ đang sôi sùng sục chứa món soup thám hiểm thơm lừng.", topic: "Food (Unit 10)" },
  { word: "Stones", pronunciation: "/stəʊnz/", meaning: "Đá cuội kì lạ", association: "🪨 Những viên đá tròn nhẵn dưới đáy suối dường như chứa đựng phép màu kỳ lạ.", topic: "Food (Unit 10)" },
  { word: "Sausages", pronunciation: "/ˈsɔːsɪdʒɪz/", meaning: "Lạp xưởng/Xúc xích", association: "🌭 Những chú xúc xích hồng hào nướng trên bếp than hồng nổ lách tách béo ngậy.", topic: "Food (Unit 10)" },
  { word: "Carrots", pronunciation: "/ˈkærəts/", meaning: "Củ cà rốt", association: "🥕 Đầu cà rốt cam nhọn chọc dưới đất cát, bé nhổ lên thấy chú rùa thèm thuồng gặm nhấm.", topic: "Food (Unit 10)" },
  { word: "Onions", pronunciation: "/ˈʌnjənz/", meaning: "Củ hành tây", association: "🧅 Bóc từng lớp vỏ tím lấp lánh làm thám tử mỉm cười chảy nước mắt vì hăng say.", topic: "Food (Unit 10)" },
  { word: "Soup", pronunciation: "/suːp/", meaning: "Canh/Món súp ngon", association: "🥣 Món canh nóng hổi hầm rau củ sấy khô sưởi ấm dạ dày thám tử đêm đông.", topic: "Food (Unit 10)" },
  { word: "Potatoes", pronunciation: "/pəˈteɪtəʊz/", meaning: "Khoai tây bùi ngậy", association: "🥔 Những củ khoai hoàng kim nướng tro rế thơm bùi thơm phức cắn ngập miệng.", topic: "Food (Unit 10)" },
  { word: "Tomato", pronunciation: "/təˈmeɪtəʊ/", meaning: "Quả cà chua", association: "🍅 Trái bóng đỏ mọng nước treo đung đưa trên giàn làm vườn rực sáng cả góc sân.", topic: "Food (Unit 10)" },
  { word: "Orange", pronunciation: "/ˈɔːrɪndʒ/", meaning: "Quả cam ngọt", association: "🍊 Trái tròn cam vắt ra dòng nước vàng ngọt lịm như giọt nắng rạng rỡ dâng trào.", topic: "Food (Unit 10)" },
  { word: "Mango", pronunciation: "/ˈmæŋɡəʊ/", meaning: "Quả xoài chín vàng", association: "🥭 Quả xoài cát lấp lánh như vàng ròng thơm phức, vị ngọt đậm đà mê ly.", topic: "Food (Unit 10)" },

  // Unit 11
  { word: "Market", pronunciation: "/ˈmɑːrkɪt/", meaning: "Chợ hàng", association: "A busy place where you can buy fresh vegetables, toys, and cards. 🍎 Những gian hàng sặc sỡ, người mua bán tấp nập chào hỏi nhau tươi cười.", topic: "Community (Unit 11)" },
  { word: "Farmer", pronunciation: "/ˈfɑːrmər/", meaning: "Bác nông dân", association: "👨‍🌾 Bác nông dân đội nón lá chăn dắt đàn bò sữa ăn cỏ mơn mởn trên đồi cỏ xanh.", topic: "Community (Unit 11)" },
  { word: "Cow", pronunciation: "/kaʊ/", meaning: "Nàng bò sữa", association: "🐄 Chú bò đeo chuông kêu leng keng nhai cỏ nhồn nhốt cho dòng sữa béo ngậy.", topic: "Community (Unit 11)" },
  { word: "Milk", pronunciation: "/mɪlk/", meaning: "Sữa tươi ngon", association: "🥛 Ly sữa trắng tinh khiết ngọt ngào bồi bổ trí não đại thám tử mỗi ngày.", topic: "Community (Unit 11)" },
  { word: "Buy", pronunciation: "/baɪ/", meaning: "Mua hàng đổi quà", association: "🛒 Khang dùng tiền vàng K-Coins để nhận về những huy hiệu rực rỡ nhất.", topic: "Community (Unit 11)" },
  { word: "Games", pronunciation: "/ɡeɪmz/", meaning: "Trò chơi giải trí", association: "🎮 Thế giới giải trí xếp hình bong bóng hấp dẫn đẩy lùi mỏi mệt mệt nhọc.", topic: "Community (Unit 11)" },
  { word: "Stickers", pronunciation: "/ˈstɪkərz/", meaning: "Nhãn dán hình ngội", association: "🏷️ Những hình dán lấp lánh dán đầy lên trang nhật ký phi thuyền thám thính.", topic: "Community (Unit 11)" },
  { word: "Board game", pronunciation: "/ˈbɔːrd ɡeɪm/", meaning: "Trò chơi bàn cờ", association: "🎲 Cả nhà quây quản đổ xúc xắc cùng Khang phá án khám hiểm cực rôm rả.", topic: "Community (Unit 11)" },
  { word: "Comic book", pronunciation: "/ˈkɑːmɪk bʊk/", meaning: "Truyện tranh", association: "📚 Cuốn truyện thám tử lừng danh Conan mở ra những vụ án hóc búa ly kỳ.", topic: "Community (Unit 11)" },

  // Unit 12
  { word: "Sandwich", pronunciation: "/ˈsænwɪtʃ/", meaning: "Bánh mì kẹp", association: "Two slices of bread with meat, lettuce, and tasty cheese. 🥪 Bánh sandwich ba tầng kẹp phô mai vàng tươi thơm lừng, bên trên cắm một lá cờ thám hiểm.", topic: "Jobs & Daily life (Unit 12)" },
  { word: "Doctor", pronunciation: "/ˈdɑːktər/", meaning: "Bác sĩ", association: "🩺 Bác sĩ đeo tai nghe nhịp tim dịu dàng động viên bé luôn khoẻ mạnh dẻo dai.", topic: "Jobs & Daily life (Unit 12)" },
  { word: "Police officer", pronunciation: "/pəˈliːs ˈɑːfɪsər/", meaning: "Cảnh sát tuần tra", association: "👮 Chú cảnh sát lái xe tuần tra giữ an ninh thung lũng, vẫy chào Khang cực oai.", topic: "Jobs & Daily life (Unit 12)" },
  { word: "Teacher", pronunciation: "/ˈtiːtʃər/", meaning: "Giáo viên", association: "👩&zwj;🏫 Cô giáo mỉm cười điểm mười đỏ chói chói lên bài thám hiểm xuất sắc của Khang.", topic: "Jobs & Daily life (Unit 12)" },
  { word: "Money", pronunciation: "/ˈmʌni/", meaning: "Tiền tệ/Cắc vàng", association: "💵 Những đồng xu vàng K-Coins leng keng tích luỹ được sau mỗi chiến công.", topic: "Jobs & Daily life (Unit 12)" },
  { word: "Clothes", pronunciation: "/kləʊðz/", meaning: "Quần áo sạch sẽ", association: "👔 Bộ đồ thám hiểm phi hành gia bảnh bao Khang diện trong hòm quà Star Shop.", topic: "Jobs & Daily life (Unit 12)" },
  { word: "Water", pronunciation: "/ˈwɔːtər/", meaning: "Nước mát lành", association: "💧 Dòng nước ngọt sủi tăm hồi phục sinh lực và thổi bay mệt mỏi.", topic: "Jobs & Daily life (Unit 12)" },
  { word: "Juice", pronunciation: "/dʒuːs/", meaning: "Nước ép quả ngọt", association: "🍹 Ly nước ép bơ cam rực rỡ ngọt ngào sảng khoái ngày thám hiểm năng động.", topic: "Jobs & Daily life (Unit 12)" },
  { word: "Cookies", pronunciation: "/ˈkʊkiz/", meaning: "Bánh quy ngon ròn", association: "🍪 Những chiếc bánh quy bơ nướng giòn rụm rắc hạt dẻ thơm ngon nức mũi.", topic: "Jobs & Daily life (Unit 12)" },

  // Unit 13
  { word: "Apartment", pronunciation: "/əˈpɑːrtmənt/", meaning: "Căn hộ chung cư", association: "A cozy home inside a tall building with many floors. 🏢 Một ô cửa sổ tầng 15 lấp lánh đèn sáng, nơi cả gia đình quây quần ăn tối vui vẻ.", topic: "Environment (Unit 13)" },
  { word: "Street", pronunciation: "/striːt/", meaning: "Con đường phố xá", association: "🛣️ Đại lộ thênh thang rợp bóng cây xanh sồi dẫn lối bé tắp nập tới ngôi trường.", topic: "Environment (Unit 13)" },
  { word: "Neighborhood", pronunciation: "/ˈneɪbərhʊd/", meaning: "Khu phố hàng xóm", association: "🏡 Nơi các bé cùng chơi lò cò chơi thả diều, các cô dì chào hỏi nhau hiền hậu.", topic: "Environment (Unit 13)" },
  { word: "Town", pronunciation: "/taʊn/", meaning: "Thị trấn nhỏ", association: "🏘️ Khu phố cổ bình yên có tháp đồng hồ cổ kính rung nhạc mỗi trưa hé nắng.", topic: "Environment (Unit 13)" },
  { word: "City", pronunciation: "/ˈsɪti/", meaning: "Thành phố rực rỡ", association: "🏙️ Siêu đô thị hiện đại sầm uất với những phi thuyền lắp kính len lỏi mây ngàn.", topic: "Environment (Unit 13)" },
  { word: "World", pronunciation: "/wɜːrld/", meaning: "Thế giới/Địa cầu", association: "🌍 Quả địa cầu xanh thẳm khổng lồ đang xoay tròn giữa vũ trụ lấp lánh muôn vì sao.", topic: "Environment (Unit 13)" },
  { word: "Noisy", pronunciation: "/ˈnɔɪzi/", meaning: "Ồn ào náo nhiệt", association: "🔊 Tiếng trống kèn hội rồng lân bập bùng nhộn nhịp huyên náo cả khu phố.", topic: "Environment (Unit 13)" },
  { word: "Quiet", pronunciation: "/ˈkwaɪət/", meaning: "Yên tĩnh vắng vẻ", association: "🤫 Tiếng lướt gió khẽ nhẹ của loài rùa cạn dạo bước trên thảm lá thu rơi tĩnh mịch.", topic: "Environment (Unit 13)" },
  { word: "Safe", pronunciation: "/seɪf/", meaning: "An toàn tuyệt hảo", association: "🛡️ Tấm khiên kiên cố ôm ấp Khang vững vàng vượt mọi ải thách thức thám hiểm.", topic: "Environment (Unit 13)" },
  { word: "Boring", pronunciation: "/ˈbɔːrɪŋ/", meaning: "Nhàm chán tẻ nhạt", association: "💤 Ngày mưa rả rích không được ra ngoài chơi thả diều, chỉ nằm chợp mắt nhìn trần.", topic: "Environment (Unit 13)" },

  // Unit 14
  { word: "Museum", pronunciation: "/mjuˈziːəm/", meaning: "Bảo tàng", association: "A grand building full of dinosaur bones and historical items. 🏛️ Bộ xương khủng long bạo chúa T-Rex khổng lồ đứng bảo vệ bức tranh cổ rực rỡ màu sắc.", topic: "Locations (Unit 14)" },
  { word: "Department store", pronunciation: "/dɪˈpɑːrtmənt stɔːr/", meaning: "Trung tâm mua sắm", association: "🏬 Thiên đường rực rỡ đầy gấu bông lấp lánh và hòm kho báu lắp ghép mô hình.", topic: "Locations (Unit 14)" },
  { word: "Restaurant", pronunciation: "/ˈrestrɑːnt/", meaning: "Nhà hàng ấm cúng", association: "🍔 Bàn tiệc thịnh soạn rực rỡ ánh nến có món bánh sandwich phô mai ba tầng béo ngậy.", topic: "Locations (Unit 14)" },
  { word: "Movie theater", pronunciation: "/ˈmuːvi ˈθiːətər/", meaning: "Rạp chiếu phim", association: "🎬 Màn ảnh khổng lồ chiếu cảnh robot phi thuyền du hành hố đen sâu thẳm cực đã mắt.", topic: "Locations (Unit 14)" },
  { word: "Hotel", pronunciation: "/həʊˈtel/", meaning: "Khách sạn sang", association: "🏨 Tòa nhà sang trọng bên bờ đại dương nơi bé Khang xây lâu đài cát ngày hè.", topic: "Locations (Unit 14)" },
  { word: "Library", pronunciation: "/ˈlaɪbreri/", meaning: "Thư viện học thức", association: "📚 Lâu đài sách khổng lồ thơm mùi giấy mới chứa toàn bộ bản đồ thám tử vũ trụ.", topic: "Locations (Unit 14)" },
  { word: "Bakery", pronunciation: "/ˈbeɪkəri/", meaning: "Tiệm bánh ngọt thơm", association: "🍞 Lò nướng rực lửa xông hương thơm lừng của chiếc bánh mì sừng bò hoàng kim.", topic: "Locations (Unit 14)" },
  { word: "Park", pronunciation: "/pɑːrk/", meaning: "Công viên mát mẻ", association: "🌳 Bãi cỏ gió lộng lẫy nơi Khang và Buddy tung bay chiếc diều rồng thám hiểm cực phiêu.", topic: "Locations (Unit 14)" },

  // Unit 15
  { word: "Xylophone", pronunciation: "/ˈzaɪləfəʊn/", meaning: "Đàn mộc cầm (đàn gõ)", association: "A musical instrument with colorful metal keys hit with small mallets. 🎵 Những thanh âm thanh leng keng ngũ sắc phát ra khi bé gõ búa gỗ lên các phím màu đỏ, vàng, cam.", topic: "Music & Feelings (Unit 15)" },
  { word: "Instruments", pronunciation: "/ˈɪnstrʊmənts/", meaning: "Nhạc cụ", association: "🎸 Những người bạn âm thanh phát ra giai điệu diệu kỳ đệm nhạc cho bài hát thăng hoa.", topic: "Music & Feelings (Unit 15)" },
  { word: "Tambourine", pronunciation: "/ˌtæmbəˈriːn/", meaning: "Trống lắc tay", association: "🥁 Bé cầm chiếc trống lắc len keng tạo âm hưởng rộn ràng như bước nhảy sóng đại dương.", topic: "Music & Feelings (Unit 15)" },
  { word: "Cymbals", pronunciation: "/ˈsɪmbəlz/", meaning: "Bộ chũm chọe", association: "💥 Hai dĩa đồng va vào nhau rầm rầm như sấm sét rền vang đêm hội diễu hành oanh liệt.", topic: "Music & Feelings (Unit 15)" },
  { word: "Drum", pronunciation: "/drʌm/", meaning: "Cái trống nhỏ", association: "🥁 Tiếng trống bập bùng gõ tùng tùng thúc giục đoàn thám tử tiến bước gặt hái huân chương.", topic: "Music & Feelings (Unit 15)" },
  { word: "Loud", pronunciation: "/laʊd/", meaning: "Âm thanh cực to", association: "🔊 Tiếng còi tàu vũ trụ khởi động gầm vang xé toạc màn sương thung lũng.", topic: "Music & Feelings (Unit 15)" },
  { word: "Soft", pronunciation: "/sɔːft/", meaning: "Âm mượt tai/nhỏ nhẹ", association: "🎵 Điệu nhạc ru êm tai của hộp nhạc xoay tròn đưa thám tử ngủ say chợp mắt.", topic: "Music & Feelings (Unit 15)" },
  { word: "Lovely", pronunciation: "/ˈlʌvli/", meaning: "Nhẹ nhàng đáng yêu", association: "💖 Nụ cười tươi của mẹ khi khen thưởng Khang đạt danh hiệu thủ khoa xuất sắc.", topic: "Music & Feelings (Unit 15)" },
  { word: "Awful", pronunciation: "/ˈɔːfl/", meaning: "Kinh khủng tồi tệ", association: "🤢 Tiếng rít ghê tai khi bánh xe thám sát bị ma sát mạnh xì lốp trên sỏi đá.", topic: "Music & Feelings (Unit 15)" },

  // Unit 16
  { word: "Concert", pronunciation: "/ˈkɑːnsərt/", meaning: "Buổi biểu diễn ca nhạc", association: "A show where musicians play beautiful songs live on stage. 🎸 Anh đèn đổi màu rực rỡ bùng cháy, tiếng hát hoà reo theo tiếng trống rộn rã tuyệt vời.", topic: "Arts & Performance (Unit 16)" },
  { word: "Dance", pronunciation: "/dæns/", meaning: "Nhảy múa rực rỡ", association: "💃 Điệu nhảy thăng hoa ăn mừng đoạt được kính lượng tử thám thính lấp lánh.", topic: "Arts & Performance (Unit 16)" },
  { word: "Sing", pronunciation: "/sɪŋ/", meaning: "Ca hát vang dội", association: "🎤 Cất tiếng ca véo von trong lớp học Archimedes làm thầy cô rạng rỡ tươi vui.", topic: "Arts & Performance (Unit 16)" },
  { word: "Practice instrument", pronunciation: "/ˈpræktɪs ˈɪnstrʊmənt/", meaning: "Luyện tập nhạc cụ", association: "🎹 Khang say sưa lướt tay trên phím đàn piano bập bùng thanh âm xả stress mát tai.", topic: "Arts & Performance (Unit 16)" },
  { word: "Buy tickets", pronunciation: "/baɪ ˈtɪkɪts/", meaning: "Mua vé vào cửa", association: "🎟️ Chiếc vé thông hành lấp lánh mở ra đấu trường xiếc xiêu phiêu lưu.", topic: "Arts & Performance (Unit 16)" },
  { word: "Parade", pronunciation: "/pəˈreɪd/", meaning: "Cuộc diễu hành hành phố", association: "🎺 Những nhạc công kèn đồng bảnh bao đi đều bước, bóng bong bóng rực bầu trời.", topic: "Arts & Performance (Unit 16)" },
  { word: "Circus", pronunciation: "/ˈsɜːrkəs/", meaning: "Rạp xiếc nhào lộn", association: "🎪 Chú hề đi xe một bánh tung hứng các quả bóng phát sáng cực tinh xảo lý thú.", topic: "Arts & Performance (Unit 16)" },
  { word: "Ballet", pronunciation: "/bælˈeɪ/", meaning: "Múa ba-lê nhẹ bẫng", association: "🩰 Nữ vũ công xoay tít trên một ngón chân mượt mà như cánh chim ngọc bay bổng.", topic: "Arts & Performance (Unit 16)" },

  // Unit 17
  { word: "Breathe", pronunciation: "/briːð/", meaning: "Hít thở dồi dào", association: "Taking air in and out of your body. 🌬️ Bạn nhắm mắt lại, hít một hơi đầy lồng ngực mùi cỏ ba lá mát lành rồi từ từ thở ra thật nhẹ xua đi mệt mỏi.", topic: "Science Concepts (Unit 17)" },
  { word: "Living", pronunciation: "/ˈlɪvɪŋ/", meaning: "Sinh vật sống", association: "🌱 Mầm sồi xanh đâm chồi, chú rùa cạn ngoe nguẩy đầu đều cần hít thở không khí.", topic: "Science Concepts (Unit 17)" },
  { word: "Non-living", pronunciation: "/nɑːn ˈlɪvɪŋ/", meaning: "Vật vô tri vô giác", association: "🧸 Khác với sinh vật, chú gấu bông hay chiếc kính lượng tử lúp không ăn không lớn lên.", topic: "Science Concepts (Unit 17)" },
  { word: "Move", pronunciation: "/muːv/", meaning: "Di chuyển", association: "🏃 Khang đạp xe thăng bằng siêu nhanh vượt qua các khúc cua công viên ngập mây nắng.", topic: "Science Concepts (Unit 17)" },
  { word: "Plant", pronunciation: "/plænt/", meaning: "Cây cỏ thực vật", association: "🌳 Bức tranh thiên nhiên gồm rễ cắm sâu hút nước sương, hấp thụ diệp lục từ mặt trời.", topic: "Science Concepts (Unit 17)" },
  { word: "Air", pronunciation: "/er/", meaning: "Không khí rành mát", association: "💨 Bạn gió mát lồng lộng vô hình nuôi dưỡng sự sống lấp lánh quanh ngôi nhà.", topic: "Science Concepts (Unit 17)" },
  { word: "Rose", pronunciation: "/rəʊz/", meaning: "Đoá hoa hồng", association: "🌹 Đóa hoa nhung đỏ kiêu hãnh nở giữa sương sớm, mang hương thơm ngào ngạt quý phái.", topic: "Science Concepts (Unit 17)" },
  { word: "People", pronunciation: "/ˈpiːpl/", meaning: "Mọi người xã hội", association: "🧑‍🤝‍🧑 Toàn thể thầy cô bạn bè lớp học vui vẻ Archimedes luôn yêu thương tương trợ nhau.", topic: "Science Concepts (Unit 17)" },
  { word: "Bench", pronunciation: "/bentʃ/", meaning: "Ghế băng dài", association: "🪵 Ghế gỗ mộc dưới bóng sồi cổ mát rượi nơi Khang nghỉ chân uống cốc chè xanh sặc sỡ.", topic: "Science Concepts (Unit 17)" },
  { word: "Bush", pronunciation: "/bʊʃ/", meaning: "Bụi cây rậm rạp", association: "🥦 Bụi hoa lài xanh mướt, nơi ẩn nấp lý tưởng của chú tắc kè hoa thám hiểm.", topic: "Science Concepts (Unit 17)" },
  { word: "Statue", pronunciation: "/ˈstætʃuː/", meaning: "Bức tượng mỹ thuật", association: "🗿 Tượng đài anh hùng oai vệ mỉm cười gác cửa bảo tàng cổ kính nghiêm cẩn.", topic: "Science Concepts (Unit 17)" },
  { word: "Fountain", pronunciation: "/ˈfaʊntn/", meaning: "Đài phun nước mát", association: "⛲ Những cột nước bắn cao vút tung bọt trắng xoá lấp lánh ánh mặt trời cầu vồng lung linh.", topic: "Science Concepts (Unit 17)" },

  // Unit 18
  { word: "Chase", pronunciation: "/tʃeɪs/", meaning: "Đuổi theo/Rượt đuổi", association: "Running after someone or something to catch them. 🐕 Một chú chó cứu hộ màu vàng đang đuổi bắt theo quả bóng đỏ lăn tròn cực vui vẻ.", topic: "Movement & Health (Unit 18)" },
  { word: "Run away", pronunciation: "/rʌn əˈweɪ/", meaning: "Chạy trốn thật nhanh", association: "🏃 Chuột nhắt nhanh chân chạy mất hút khi bóng mèo đen bự hiện hình gách tường tủ.", topic: "Movement & Health (Unit 18)" },
  { word: "Catch", pronunciation: "/kætʃ/", meaning: "Bắt lầy quả bóng", association: "⚾ Khang nhanh mắt xòe bao tay chụp gọn quả bóng chày đang bay xé gió vun vút.", topic: "Movement & Health (Unit 18)" },
  { word: "Stop", pronunciation: "/stɑːp/", meaning: "Dừng lại lập tức!", association: "🛑 Đèn giao thông đỏ chói báo hiệu toàn quân dừng chân trước vạch sơn trắng ngóng đợi dạo bước.", topic: "Movement & Health (Unit 18)" },
  { word: "Cross", pronunciation: "/krɔːs/", meaning: "Băng qua đường bệ vệ", association: "🚶 Thám tử nắm tay ba mẹ vững bước băng qua làn đi bộ sơn trắng sầm uất an toàn bệ vệ.", topic: "Movement & Health (Unit 18)" },
  { word: "Bake", pronunciation: "/beɪk/", meaning: "Nướng bánh sấy thơm", association: "🍪 Nướng những chiếc bánh quy sô-cô-la lừng hương béo ngậy phục hồi sinh lực.", topic: "Movement & Health (Unit 18)" },
  { word: "Smell", pronunciation: "/smel/", meaning: "Ngửi/Khấu giác thính", association: "👃 Hít hà hương bơ cam ngào ngạt bay ra từ chiếc lồng bánh nướng ấm áp của mẹ.", topic: "Movement & Health (Unit 18)" },
  { word: "Open", pronunciation: "/ˈəʊpən/", meaning: "Mở ra hòm quà", association: "🔓 Khui chiếc cửa tủ hòm quà Star Shop sặc sỡ nhận lấy trang phục bảnh bao cho Buddy.", topic: "Movement & Health (Unit 18)" },
  { word: "Early", pronunciation: "/ˈɜːrli/", meaning: "Sáng sớm tinh mơ", association: "⏰ Đón chào tia nắng ban mai đầu tiên mở đôi mắt tinh sáng rèn luyện thể lực thám hiểm.", topic: "Movement & Health (Unit 18)" },
  { word: "Healthy food", pronunciation: "/ˈhelθi fuːd/", meaning: "Thức ăn lành mạnh", association: "🥗 Đĩa salad bơ tươi cam chín giàu vitamin giúp Khang dẻo dai sung mãn học tập gặt vàng.", topic: "Movement & Health (Unit 18)" },
  { word: "Junk food", pronunciation: "/dʒʌŋ fuːd/", meaning: "Đồ ăn nhanh mỡ màng", association: "🍟 Khoai tây chiên phủ muối ngậy hay gà xối mỡ tuy ngon nhưng hạn chế ngốn bớt kẻo uể oải.", topic: "Movement & Health (Unit 18)" }
];

export const GRAMMAR_QUESTIONS: GrammarErrorQuestion[] = [
  {
    id: "g1",
    wrongSentence: "Khang running in the playground.",
    correctSentence: "Khang is running in the playground.",
    errorPart: "running",
    correctionSnippet: "is running",
    missingWord: "is",
    hintEn: "Think about the action happening right now. Khang is singular (one person). We need a helping verb (to be) before the action!",
    hintVi: "Ôi không, thám tử Khang ơi! Động từ dạng '-ing' (running) không thể đứng một mình khi diễn tả hành động đang xảy ra đâu. Chúng mình thiếu một hiệp sĩ 'to be' đấy!",
    explanationEn: "Present Continuous requires 'subject + is/am/are + V-ing'. Since Khang is one person, we must add 'is' before 'running'!",
    explanationVi: "Để làm đúng thì Hiện tại Tiếp diễn, chúng mình bắt buộc phải có 'to be' (is/am/are) đi trước động từ dạng -ing. Khang là một người (số ít) nên ta thêm 'is' trước 'running' nhé!"
  },
  {
    id: "g2",
    wrongSentence: "They building a big snowman.",
    correctSentence: "They are building a big snowman.",
    errorPart: "building",
    correctionSnippet: "are building",
    missingWord: "are",
    hintEn: "They is plural (more than one person). Which buddy of 'to be' should walk with 'They'?",
    hintVi: "Chủ ngữ 'They' (Họ) là số nhiều, đông vui lắm! Ngôi sao 'to be' nào phù hợp nhất để đi cùng họ để xây người tuyết đây bé ơi?",
    explanationEn: "For plural subjects like 'They', the helping verb 'are' is used in the Present Continuous structure.",
    explanationVi: "Chủ ngữ 'They' chỉ số nhiều (họ) nên chúng mình cần dùng động từ 'to be' là 'are' để tạo thành 'are building' mới chính xác nha!"
  },
  {
    id: "g3",
    wrongSentence: "The cute kitten taking a nap.",
    correctSentence: "The cute kitten is taking a nap.",
    errorPart: "taking",
    correctionSnippet: "is taking",
    missingWord: "is",
    hintEn: "Look at the kitten. It is only one kitten. Bring in the correct 'to be' verb!",
    hintVi: "Chú mèo con ngủ ngoan cực kì dễ thương. Đếm xem có mấy chú mèo nhỉ? Có đúng một chú thôi đúng không? Giúp mèo con tìm hiệp sĩ nhé!",
    explanationEn: "Single animals or things take the 'is' verb before the main '-ing' action.",
    explanationVi: "Ở đây 'the cute kitten' chỉ một chú mèo con đáng yêu (số ít), vì thế con phải dùng 'is taking' chứ không được ghi trống không là 'taking' nha Khang!"
  },
  {
    id: "g4",
    wrongSentence: "She studying science in the lab.",
    correctSentence: "She is studying science in the lab.",
    errorPart: "studying",
    correctionSnippet: "is studying",
    missingWord: "is",
    hintEn: "She is currently examining a magnet. Don't omit the vital 'to be' helper for She!",
    hintVi: "Cô ấy dường như đang quan sát các cực nam châm kìa! Hãy nhớ nạp năng lượng 'is' trước từ 'studying' nhé!",
    explanationEn: "The subject 'She' is singular and corresponds directly to 'is' + studying.",
    explanationVi: "Với ngôi thứ ba số ít như 'She' (Cô ấy), chúng mình phải kết hợp với 'is' thành 'is studying' để mô tả hoạt động khoa học đang diễn ra nha thám tử!"
  },
  {
    id: "g5",
    wrongSentence: "We learning about plants food factories.",
    correctSentence: "We are learning about plants food factories.",
    errorPart: "learning",
    correctionSnippet: "are learning",
    missingWord: "are",
    hintEn: "We encompasses Khang and Buddy, which is plural. Add the appropriate helping verb!",
    hintVi: "Chúng mình (We) cùng tìm hiểu xem Lá cây làm thức ăn như thế nào kìa! 'We' đi với bạn 'to be' nào ta?",
    explanationEn: "We is plural, so we pair it cleanly with 'are learning' to declare active continuous learning.",
    explanationVi: "Học nhóm có 'chúng mình' (We), khi dùng thì Tiếp diễn 'We' luôn cần kết giao với 'are'. Câu đúng là 'We are learning'!"
  }
];

export const LAB_EXPERIMENTS: LabExperiment[] = [
  {
    id: "lab1",
    category: "Science",
    title: "The Magic of Magnets 🧲",
    objectiveEn: "Explore how magnets pull and push depending on their poles.",
    objectiveVi: "Rèn luyện đôi mắt phát giác xem khi nào nam châm sẽ hút nhau (attract) hay đẩy ra xa (repel).",
    content: {
      question: "If we bring the NORTH pole of a magnet close to the NORTH pole of another magnet, what will they do?",
      questionVi: "Nếu chúng mình đưa 2 CỰC BẮC (N) của nam châm lại gần nhau, hiện tượng kỳ diệu gì sẽ xảy ra?",
      options: [
        "They attract (Chúng hút nhau rất mạnh)",
        "They repel (Chúng đẩy nhau ra xa)",
        "Nothing happens (Không có hiện tượng gì xảy ra)"
      ],
      answerIndex: 1,
      visualAidEmoji: "🧲💨⚡",
      labNotes: "Opposite poles attract (+/- or N/S), whereas like poles repel (N/N or S/S)! Cùng cực thì đẩy nhau, khác cực thì hút chặt lấy nhau đó Khang ơi!"
    }
  },
  {
    id: "lab2",
    category: "Science",
    title: "Leaf: The Tree's Food Factory 🍃",
    objectiveEn: "Learn how leaves act as kitchens to feed the whole plant.",
    objectiveVi: "Khám phá xem những chiếc lá nhỏ bé thực chất chính là 'Nhà máy chế biến thức ăn' tuyệt đỉnh.",
    content: {
      question: "What green pigment inside the leaf absorbs Sunlight to make delicious sugary food for the plant?",
      questionVi: "Lá cây có chất tố màu xanh lục gì giúp nó hấp thụ ánh sáng Mặt trời để tự tạo thức ăn?",
      options: [
        "Roots (Rễ cây hút nước)",
        "Stems (Thân cây nâng đỡ)",
        "Chlorophyll (Chất diệp lục xanh mướt)"
      ],
      answerIndex: 2,
      visualAidEmoji: "🍃☀️🌿",
      labNotes: "Leaves contain Chlorophyll (diệp lục). It captures sunlight to combine with water and air to cook food. It's like cooking in a natural green kitchen!"
    }
  },
  {
    id: "lab3",
    category: "Math",
    title: "Telling School Time ⏰",
    objectiveEn: "Practice reading the classroom clock with different quarters.",
    objectiveVi: "Thử thách tính giờ sinh hoạt cực đỉnh xem những thuật ngữ thời gian chỉ bao nhiêu phút.",
    content: {
      question: "The teacher says: 'Math lab starts at QUARTER PAST NINE.' What digital time are we looking for?",
      questionVi: "Cô giáo mỉm cười thông báo: 'Giờ thám hiểm Toán học sẽ bắt đầu lúc QUARTER PAST NINE'. Đó là mấy giờ trên đồng hồ điện tử?",
      options: [
        "09:15 (9 giờ 15 phút)",
        "09:30 (Chín rưỡi)",
        "09:45 (10 giờ thiếu 15)"
      ],
      answerIndex: 0,
      visualAidEmoji: "⏰✏️🏫",
      labNotes: "QUARTER means 15 minutes! 'Quarter past nine' is 15 minutes after 9 o'clock (9:15). 'Quarter to nine' would be 8:45!"
    }
  },
  {
    id: "lab4",
    category: "Math",
    title: "Crazy Shape Counters 📐",
    objectiveEn: "Identify architectural shapes by counting their sides.",
    objectiveVi: "Bắt mạch nhận dạng siêu hình học bằng cách đếm số cạnh của một Pentagram hoặc đa giác.",
    content: {
      question: "An architect is drawing a PENTAGON to build a spaceship window. How many straight sides does a pentagon have?",
      questionVi: "Để xây dựng ô cửa sổ của tàu vũ trụ thám hiểm, kiến trúc sư vẽ hình PENTAGON. Hình ngũ giác này có bao nhiêu cạnh?",
      options: [
        "4 sides (4 cạnh song hành)",
        "5 sides (5 cạnh liên tiếp cấu thành)",
        "6 sides (6 cạnh vững vàng)"
      ],
      answerIndex: 1,
      visualAidEmoji: "⬠🚀⭐",
      labNotes: "Penta- means 5! So a PENTAGON has 5 sides and 5 angles. Tri- is 3 (triangle), Quad- is 4 (quadrilateral), Hex- is 6 (hexagon)!"
    }
  }
];
