// 20 Bài tập định hướng Chương 3 (Đánh số Chương 4 trong sách BT): 4.4 -> 4.46
// ĐẦY ĐỦ HÌNH VẼ SVG CHO TẤT CẢ 20 BÀI + CHỨNG MINH CHẶT CHẼ CHUẨN MỰC ĐỂ CHÉP NỘP BÀI
window.PH = window.PH || {};

window.PH.EXERCISES_PART2 = [
  {
    id: "4.4",
    chapter: 3,
    pattern: "Dạng 7: Biot–Savart & Tổng hợp H⃗ của dây thẳng",
    slideId: "S3-2",
    statement: "Hình 4–9 biểu diễn tiết diện của 3 dòng điện thẳng song song dài vô hạn. Cường độ lần lượt: I₁ = I₂ = I; I₃ = 2I (I₁, I₂ đi VÀO ⊗; I₃ đi RA ⊙). Biết AB = BC = 5 cm. Tìm trên đoạn AC điểm có cường độ từ trường tổng hợp bằng không.",
    svg: SVG(`<line x1="25" y1="54" x2="235" y2="54" stroke="#64748b" stroke-width="1.5"/><circle cx="45" cy="54" r="10" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/><text x="45" y="58" text-anchor="middle" font-weight="800" fill="#1d4ed8">×</text><text x="45" y="84" text-anchor="middle" font-weight="700">I₁(A)</text><circle cx="130" cy="54" r="10" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/><text x="130" y="58" text-anchor="middle" font-weight="800" fill="#1d4ed8">×</text><text x="130" y="84" text-anchor="middle" font-weight="700">I₂(B)</text><circle cx="215" cy="54" r="10" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/><text x="215" y="58" text-anchor="middle" font-weight="800" fill="#dc2626">•</text><text x="215" y="84" text-anchor="middle" font-weight="700">I₃(C)</text><circle cx="98" cy="54" r="3.5" fill="#059669"/><text x="86" y="46" font-weight="800" fill="#059669">M</text><line x1="98" y1="54" x2="98" y2="20" stroke="#059669" stroke-width="2" marker-end="url(#e44G)"/><text x="104" y="26" font-size="10" fill="#059669" font-weight="700">H⃗₂</text><line x1="98" y1="54" x2="98" y2="86" stroke="#dc2626" stroke-width="2" marker-end="url(#e44R)"/><text x="104" y="83" font-size="10" fill="#dc2626" font-weight="700">H⃗₁,H⃗₃</text><defs><marker id="e44G" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#059669"/></marker><marker id="e44R" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#dc2626"/></marker></defs>`, 260, 102, "Hình 4–9: Phân tích véctơ H⃗₁, H⃗₂, H⃗₃ trên đoạn AB"),
    hint: "Dùng quy tắc bàn tay phải kiểm tra hướng H⃗₁, H⃗₂, H⃗₃ trên từng đoạn AB và BC: trên BC cả 3 cùng hướng xuống nên không thể bằng 0!",
    steps: [
      "Theo quy tắc nắm bàn tay phải: dòng I₁(⊗) và I₂(⊗) sinh ra đường cảm ứng từ chiều kim đồng hồ; dòng I₃(⊙) sinh ra đường sức ngược chiều kim đồng hồ.",
      "Xét trên đoạn BC: bên phải A và B véctơ H⃗₁, H⃗₂ đều hướng thẳng đứng xuống dưới; bên trái C(⊙) véctơ H⃗₃ cũng hướng thẳng đứng xuống dưới ⇒ Cả 3 véctơ cùng chiều, không tồn tại điểm triệt tiêu trên BC.",
      "Xét điểm M trên đoạn AB cách A đoạn x (0 < x < 5 cm): H⃗₁ và H⃗₃ hướng xuống dưới, còn H⃗₂ hướng lên trên.",
      "Điều kiện cân bằng tổng hợp H⃗_M = H⃗₁ + H⃗₂ + H⃗₃ = 0⃗ ⇔ H₁ + H₃ = H₂.",
      "Áp dụng công thức dây thẳng dài vô hạn H = I / (2πr): I / (2πx) + 2I / [2π(10 − x)] = I / [2π(5 − x)].",
      "Chia hai vế cho I/(2π): 1/x + 2/(10 − x) = 1/(5 − x) ⇒ (10 + x)/(x(10 − x)) = 1/(5 − x) ⇒ (10 + x)(5 − x) = x(10 − x) ⇒ 50 − 5x − x² = 10x − x² ⇒ 15x = 50 ⇒ x = 10/3 ≈ 3,33 cm."
    ],
    trap: "Quên biện luận loại đoạn BC ngay từ bước đầu!",
    answer: "Trên đoạn AB, cách A đoạn x = 10/3 ≈ 3,33 cm"
  },
  {
    id: "4.5",
    chapter: 3,
    pattern: "Dạng 7: Biot–Savart & Tổng hợp H⃗ của dây thẳng",
    slideId: "S3-2",
    statement: "Hai dòng điện thẳng dài vô hạn đặt thẳng góc nhau trong cùng mặt phẳng (Hình 4–10). Xác định véctơ cường độ từ trường tổng hợp tại M₁ và M₂, biết I₁ = 2 A, I₂ = 3 A; AM₁ = AM₂ = 1 cm; BM₁ = CM₂ = 2 cm.",
    svg: SVG(`<line x1="115" y1="15" x2="115" y2="124" stroke="#dc2626" stroke-width="2.5" marker-end="url(#e45R)"/><text x="122" y="25" font-weight="700" fill="#dc2626">I₁</text><line x1="215" y1="100" x2="25" y2="100" stroke="#2563eb" stroke-width="2.5" marker-end="url(#e45B)"/><text x="184" y="92" font-weight="700" fill="#2563eb">← I₂</text><circle cx="70" cy="40" r="3.5" fill="#0f172a"/><text x="38" y="38" font-weight="700">M₂(⊙)</text><circle cx="160" cy="40" r="3.5" fill="#0f172a"/><text x="168" y="38" font-weight="700">M₁(⊗)</text><line x1="70" y1="40" x2="160" y2="40" stroke="#94a3b8" stroke-dasharray="3,2"/><line x1="70" y1="40" x2="70" y2="100" stroke="#94a3b8" stroke-dasharray="3,2"/><line x1="160" y1="40" x2="160" y2="100" stroke="#94a3b8" stroke-dasharray="3,2"/><text x="108" y="116" font-size="11">O</text><text x="120" y="54" font-size="10.5">A</text><text x="64" y="116" font-size="10.5">C</text><text x="155" y="116" font-size="10.5">B</text><defs><marker id="e45R" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#dc2626"/></marker><marker id="e45B" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#2563eb"/></marker></defs>`, 240, 132, "Hình 4–10: Hai dây thẳng vuông góc tại O"),
    hint: "Tính H₁ và H₂ từ khoảng cách 1 cm và 2 cm, sau đó dùng quy tắc bàn tay phải xác định phương vuông góc mặt phẳng (⊗ vào / ⊙ ra).",
    steps: [
      "Theo nguyên lý chồng chất từ trường, tại mỗi điểm: H⃗ = H⃗₁ + H⃗₂.",
      "Độ lớn thành phần do từng dây gây ra tại khoảng cách r₁ = 1 cm = 0,01 m và r₂ = 2 cm = 0,02 m:",
      "• H₁ = I₁ / (2πr₁) = 2 / (2 · 3,14 · 0,01) ≈ 31,85 A/m.",
      "• H₂ = I₂ / (2πr₂) = 3 / (2 · 3,14 · 0,02) ≈ 23,89 A/m.",
      "Áp dụng quy tắc nắm bàn tay phải (dòng I₁ hướng lên Oy, dòng I₂ hướng sang trái):",
      "• Tại điểm M₁ (nằm bên phải I₁ và phía trên I₂): cả H⃗₁ và H⃗₂ đều hướng vuông góc với mặt phẳng hình vẽ, chiều đi VÀO (⊗) ⇒ H(M₁) = H₁ + H₂ = 31,85 + 23,89 ≈ 55,7 A/m (đi vào ⊗).",
      "• Tại điểm M₂ (nằm bên trái I₁ và phía trên I₂): H⃗₁ hướng RA ngoài (⊙), còn H⃗₂ hướng VÀO trong (⊗) ⇒ H(M₂) = |H₁ − H₂| = 31,85 − 23,89 ≈ 8,0 A/m (hướng RA ngoài ⊙ theo chiều H⃗₁)."
    ],
    trap: "Xác định nhầm chiều đường sức của I₂ (I₂ hướng sang trái nên phía trên dây là đi VÀO)!",
    answer: "H(M₁) ≈ 55,7 A/m (⊗ vào); H(M₂) ≈ 8,0 A/m (⊙ ra)"
  },
  {
    id: "4.9",
    chapter: 3,
    pattern: "Dạng 7: Biot–Savart đoạn dây thẳng hữu hạn",
    slideId: "S3-2",
    statement: "Một dây dẫn được uốn thành một hình thang cân, có dòng điện cường độ I = 6,28 A chạy qua (Hình 4–11). Tỉ số chiều dài hai đáy bằng 2. Tìm cảm ứng từ tại điểm A — giao điểm đường kéo dài của 2 cạnh bên. Cho đáy bé l = 20 cm, khoảng cách từ A tới đáy bé b = 5 cm.",
    svg: SVG(`<polygon points="35,20 120,45 120,85 35,110" fill="none" stroke="#1e40af" stroke-width="2.5"/><line x1="120" y1="45" x2="205" y2="65" stroke="#94a3b8" stroke-dasharray="4,2"/><line x1="120" y1="85" x2="205" y2="65" stroke="#94a3b8" stroke-dasharray="4,2"/><line x1="35" y1="65" x2="205" y2="65" stroke="#cbd5e1" stroke-dasharray="2,2"/><circle cx="205" cy="65" r="4" fill="#dc2626"/><text x="212" y="69" font-weight="700" fill="#dc2626">A</text><text x="125" y="43" font-size="10.5">B</text><text x="125" y="95" font-size="10.5">C</text><text x="22" y="23" font-size="10.5">E</text><text x="22" y="114" font-size="10.5">D</text><text x="110" y="70" font-size="10.5" font-weight="700">l</text><text x="160" y="60" font-size="10.5">b</text><text x="72" y="60" font-size="10.5">b</text>`, 240, 125, "Hình 4–11: Hai cạnh bên EB, CD kéo dài đi qua đúng điểm A"),
    hint: "Hai cạnh bên kéo dài đi qua đúng A nên không gây từ trường tại A. Hai đáy ngược chiều dòng điện quanh A và cách A lần lượt b và 2b.",
    steps: [
      "Áp dụng nguyên lý chồng chất: B⃗_A = B⃗_EB + B⃗_BC + B⃗_CD + B⃗_DE.",
      "Do đường kéo dài của hai cạnh bên EB và CD đi qua đúng điểm A nên sin θ = 0 ⇒ B_EB = B_CD = 0.",
      "Hai đáy BC (dài l) và DE (dài 2l) song song nhau; theo định lý Thales trong tam giác ADE có BC = DE/2 ⇒ khoảng cách từ A tới đáy bé BC là b = 0,05 m, tới đáy lớn DE là 2b = 0,10 m.",
      "Góc nhìn mỗi nửa đáy từ A là α thỏa mãn: sin α = (l/2) / √((l/2)² + b²) = 0,1 / √(0,1² + 0,05²) = 2/√5 ≈ 0,8944.",
      "Độ lớn do từng đáy gây ra tại A: B_BC = [μ₀I / (4πb)] · 2 sin α = (10⁻⁷ · 6,28 / 0,05) · (4/√5) ≈ 2,247·10⁻⁵ T; và B_DE = [μ₀I / (4π·2b)] · 2 sin α = ½ B_BC ≈ 1,123·10⁻⁵ T.",
      "Vì dòng điện chạy theo chiều khép kín quanh hình thang nên trên 2 đáy BC và DE chạy ngược chiều nhau ⇒ B⃗_BC ↑↓ B⃗_DE ⇒ B_A = B_BC − B_DE ≈ 1,12·10⁻⁵ T."
    ],
    trap: "Quên nhân 2 hoặc cộng thay vì trừ hai đáy ngược chiều!",
    answer: "B_A ≈ 1,12·10⁻⁵ T"
  },
  {
    id: "4.10",
    chapter: 3,
    pattern: "Dạng 7: Biot–Savart dây gấp khúc (Đề 20241)",
    slideId: "S3-2",
    statement: "Một dây dẫn dài vô hạn được uốn thành một góc vuông xOy, trên có dòng điện 20 A chạy qua. Tìm: a) Cường độ từ trường tại điểm A nằm trên một cạnh góc vuông kéo dài và cách đỉnh O đoạn OA = 2 cm (Hình 4–12); b) Cường độ từ trường tại điểm B nằm trên phân giác của góc vuông và cách đỉnh O đoạn OB = 10 cm.",
    svg: SVG(`<line x1="110" y1="90" x2="110" y2="18" stroke="#dc2626" stroke-width="2.5" marker-end="url(#e410R)"/><line x1="110" y1="90" x2="210" y2="90" stroke="#dc2626" stroke-width="2.5"/><line x1="40" y1="90" x2="110" y2="90" stroke="#94a3b8" stroke-dasharray="3,2"/><circle cx="62" cy="90" r="4" fill="#2563eb"/><text x="58" y="106" font-weight="700" fill="#2563eb">A</text><line x1="110" y1="90" x2="178" y2="25" stroke="#64748b" stroke-dasharray="3,2"/><circle cx="164" cy="39" r="4" fill="#059669"/><text x="170" y="42" font-weight="700" fill="#059669">B</text><text x="106" y="106" font-weight="700">O</text><text x="116" y="25" font-size="10.5" fill="#dc2626" font-weight="700">y</text><text x="212" y="94" font-size="10.5" fill="#dc2626" font-weight="700">x</text><defs><marker id="e410R" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#dc2626"/></marker></defs>`, 235, 118, "Hình 4–12: Điểm A nằm trên cạnh kéo dài; điểm B trên tia phân giác góc xOy"),
    hint: "Dây gấp vuông gồm 2 tia nửa vô hạn (một đầu tại O, đầu kia ở ∞). Dùng công thức H = [I/(4πd)]·(sin α₁ + sin α₂) cho từng tia!",
    steps: [
      "Chia dây dẫn thành hai nửa đường thẳng vô hạn gốc O: tia Ox và tia Oy.",
      "a) Xét tại điểm A nằm trên đường kéo dài của tia Ox (OA = 0,02 m): Do A thẳng hàng với tia Ox nên H_Ox = 0. Đối với tia Oy, đoạn OA vuông góc với Oy tại đỉnh O nên khoảng cách d = OA = 0,02 m, góc đầu mút O là α₁ = 0° và đầu vô cực là α₂ = 90°.",
      "⇒ H_A = H_Oy = [I / (4π·OA)] · (sin 0° + sin 90°) = I / (4π·OA) = 20 / (4 · 3,14 · 0,02) ≈ 79,6 A/m.",
      "b) Xét tại điểm B nằm trên phân giác góc xOy (OB = 0,10 m): khoảng cách từ B đến cả tia Ox lẫn tia Oy đều bằng nhau là d = OB·sin 45° = 0,1 / √2 ≈ 0,0707 m.",
      "Đối với mỗi tia, đầu mút O tạo góc α₁ = 45° và đầu vô cực tạo góc α₂ = 90°. Theo quy tắc nắm tay phải, cả H⃗_Ox và H⃗_Oy tại B đều cùng chiều (cùng hướng vào trong ⊗ hoặc cùng ra ngoài ⊙ tùy chiều I).",
      "⇒ H_B = 2 · [I / (4π d)] · (sin 45° + sin 90°) = [20 / (2·3,14·(0,1/√2))] · (√2/2 + 1) ≈ 76,9 A/m."
    ],
    trap: "Quên nhân 1/2 cho nửa tia vô hạn (dùng nhầm I/(2πd) thay vì I/(4πd)) ở câu a!",
    answer: "a) H_A ≈ 79,6 A/m; b) H_B ≈ 76,9 A/m"
  },
  {
    id: "4.13",
    chapter: 3,
    pattern: "Dạng 8: Vòng dây & Cung tròn",
    slideId: "S3-3",
    statement: "Trên một vòng dây dẫn bán kính R = 10 cm có dòng điện cường độ I = 1 A chạy qua. Tìm cảm ứng từ B: a) Tại tâm O của vòng dây; b) Tại một điểm trên trục của vòng dây và cách tâm O một đoạn h = 10 cm.",
    svg: SVG(`<ellipse cx="62" cy="60" rx="16" ry="44" fill="none" stroke="#dc2626" stroke-width="2.5"/><line x1="62" y1="60" x2="195" y2="60" stroke="#64748b" stroke-dasharray="3,2"/><circle cx="62" cy="60" r="3.5" fill="#0f172a"/><text x="48" y="55" font-weight="700">O</text><circle cx="145" cy="60" r="3.5" fill="#059669"/><text x="142" y="75" font-weight="700" fill="#059669">M</text><line x1="62" y1="60" x2="105" y2="60" stroke="#2563eb" stroke-width="2.5" marker-end="url(#e413B)"/><line x1="145" y1="60" x2="182" y2="60" stroke="#059669" stroke-width="2.5" marker-end="url(#e413G)"/><text x="100" y="52" font-size="10.5" font-weight="700" fill="#2563eb">B⃗_O</text><text x="170" y="52" font-size="10.5" font-weight="700" fill="#059669">B⃗_M</text><text x="103" y="88" text-anchor="middle" font-size="10.5">R = 10 cm; h = 10 cm</text><defs><marker id="e413B" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#2563eb"/></marker><marker id="e413G" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#059669"/></marker></defs>`, 220, 114, "Hình 4.13: Vòng dây tròn tại tâm O và tại điểm M trên trục cách h"),
    hint: "Áp dụng công thức Biot–Savart tích phân cho từng phần tử dl quanh chu vi 2πR trên trục vòng dây!",
    steps: [
      "Đổi đơn vị: R = 10 cm = 0,1 m; h = 10 cm = 0,1 m.",
      "Chia vòng dây thành các phần tử dl, khoảng cách từ dl tới điểm M trên trục là r = √(R² + h²). Theo đối xứng trục, thành phần vuông góc trục triệt tiêu, còn lại dọc trục: B(h) = ∫ dB·sin α = ∫ [μ₀I dl / (4π r²)]·(R/r) = μ₀ I R² / [2(R² + h²)^(3/2)].",
      "a) Tại tâm vòng dây (h = 0): B_O = μ₀ I / (2R) = (4 · 3,14·10⁻⁷ · 1) / (2 · 0,1) = 6,28·10⁻⁶ T.",
      "b) Tại điểm cách tâm đoạn h = R = 0,1 m: B_M = μ₀ I R² / [2(2R²)^(3/2)] = B_O / (2√2) = 6,28·10⁻⁶ / 2,828 ≈ 2,22·10⁻⁶ T."
    ],
    trap: "Quên lũy thừa 3/2 ở mẫu số (R² + h²)^(3/2)!",
    answer: "a) B_O = 6,28·10⁻⁶ T; b) B_M ≈ 2,22·10⁻⁶ T"
  },
  {
    id: "4.14",
    chapter: 3,
    pattern: "Dạng 8: Vòng dây & Cung tròn",
    slideId: "S3-3",
    statement: "Người ta nối hai điểm A, B của một vòng dây dẫn kín hình tròn đồng chất với hai cực của nguồn điện. Phương của các dây nối đi qua tâm của vòng dây, chiều dài của chúng coi như lớn vô cùng (Hình 4–14). Xác định cường độ từ trường tại tâm của vòng dây.",
    svg: SVG(`<circle cx="110" cy="60" r="40" fill="none" stroke="#1e40af" stroke-width="2.5"/><line x1="110" y1="60" x2="185" y2="18" stroke="#94a3b8" stroke-dasharray="3,2"/><line x1="110" y1="60" x2="185" y2="102" stroke="#94a3b8" stroke-dasharray="3,2"/><line x1="145" y1="40" x2="185" y2="18" stroke="#dc2626" stroke-width="2.5"/><line x1="145" y1="80" x2="185" y2="102" stroke="#dc2626" stroke-width="2.5"/><circle cx="110" cy="60" r="3" fill="#0f172a"/><text x="95" y="64" font-weight="700">O</text><text x="148" y="34" font-weight="700">B</text><text x="148" y="96" font-weight="700">A</text><text x="56" y="64" font-size="11" font-weight="700" fill="#2563eb">I₁</text><text x="155" y="64" font-size="11" font-weight="700" fill="#dc2626">I₂</text>`, 215, 115, "Hình 4–14: Dòng chia làm 2 cung mắc song song từ A đến B; dây nối hướng qua tâm O"),
    hint: "1) Phương hai dây nối đi qua tâm O ⇒ H_nối = 0; 2) Hai cung song song cùng U_AB nên I₁α₁ = I₂α₂ ⇒ H₁ = H₂ ngược chiều triệt tiêu!",
    steps: [
      "Theo nguyên lý chồng chất, cường độ từ trường tại tâm O là tổng đóng góp của hai dây dẫn thẳng nối nguồn và hai cung tròn A₁B (góc ở tâm α₁) và A₂B (góc ở tâm α₂).",
      "Do phương của hai dây dẫn nối nguồn đều đi qua đúng tâm O nên góc giữa dl⃗ và véctơ r⃗ luôn bằng 0° (hoặc 180°) ⇒ H_nối1 = H_nối2 = 0.",
      "Hai cung tròn mắc song song với nhau giữa hai điểm A và B nên hiệu điện thế hai đầu cung bằng nhau: U_AB = I₁·R₁ = I₂·R₂.",
      "Do dây dẫn làm cùng vật liệu và tiết diện đều nên điện trở tỉ lệ thuận với chiều dài cung L = R_cung·α ⇒ R₁/R₂ = α₁/α₂ ⇒ I₁·α₁ = I₂·α₂. (1)",
      "Độ lớn cường độ từ trường do từng cung gây ra tại tâm O lần lượt là H₁ = I₁·α₁ / (4π R_cung) và H₂ = I₂·α₂ / (4π R_cung).",
      "Từ (1) suy ra H₁ = H₂. Dùng nắm tay phải thấy dòng I₁ và I₂ chạy ngược chiều quay quanh tâm O nên H⃗₁ ↑↓ H⃗₂ ⇒ H⃗_O = H⃗₁ + H⃗₂ = 0⃗."
    ],
    trap: "Nghĩ sai rằng cung ngắn dòng mạnh hơn sẽ thắng cung dài dòng yếu!",
    answer: "H_O = 0 (tại mọi vị trí mắc hai điểm A, B trên vòng)"
  },
  {
    id: "4.17",
    chapter: 3,
    pattern: "Dạng 8: Hai vòng dây đồng trục",
    slideId: "S3-3",
    statement: "Hai vòng dây dẫn giống nhau bán kính r₀ = 10 cm đặt đồng trục và mặt phẳng của chúng cách nhau một đoạn a = 20 cm (dòng I). Tìm cảm ứng từ tại tâm mỗi vòng và tại điểm giữa đoạn nối tâm trong 2 trường hợp: a) Dòng cùng chiều; b) Dòng ngược chiều.",
    svg: SVG(`<ellipse cx="62" cy="58" rx="14" ry="38" fill="none" stroke="#dc2626" stroke-width="2.5"/><ellipse cx="168" cy="58" rx="14" ry="38" fill="none" stroke="#2563eb" stroke-width="2.5"/><line x1="30" y1="58" x2="215" y2="58" stroke="#64748b" stroke-dasharray="3,2"/><circle cx="62" cy="58" r="3" fill="#dc2626"/><text x="55" y="108" font-size="10.5" font-weight="700">O₁</text><circle cx="168" cy="58" r="3" fill="#2563eb"/><text x="162" y="108" font-size="10.5" font-weight="700">O₂</text><circle cx="115" cy="58" r="3.5" fill="#059669"/><text x="111" y="48" font-size="10.5" font-weight="700" fill="#059669">M</text><text x="115" y="108" text-anchor="middle" font-size="10">a = 20 cm; r₀ = 10 cm</text>`, 230, 118, "Hình 4.17: Hai vòng dây đồng trục cách nhau đoạn a"),
    hint: "Tính B_tâm1 = μ₀I/(2r₀), B_xa = μ₀Ir₀²/[2(r₀²+a²)^(3/2)], và B_giữa1 = μ₀Ir₀²/[2(r₀²+(a/2)²)^(3/2)], rồi cộng nếu cùng chiều, trừ nếu ngược chiều!",
    steps: [
      "Tại tâm O₁ (hoặc O₂), tổng cảm ứng từ là B⃗ = B⃗₁ + B⃗₂ với độ lớn B₁ = μ₀I/(2r₀) = 2π·10⁻⁶·I ≈ 6,283·10⁻⁶·I (T), còn cảm ứng từ do vòng kia ở cách a = 0,2 m gây ra là B₂ = μ₀Ir₀² / [2(r₀² + a²)^(3/2)] = 6,283·10⁻⁶·I / 5^(3/2) ≈ 0,562·10⁻⁶·I (T).",
      "Tại điểm giữa M (cách mỗi vòng x = a/2 = 0,1 m = r₀): mỗi vòng đều gây ra B_M1 = B_M2 = μ₀Ir₀² / [2(2r₀²)^(3/2)] = B₁ / (2√2) ≈ 2,221·10⁻⁶·I (T).",
      "a) Khi hai dòng điện CÙNG CHIỀU: mọi véctơ B⃗₁ và B⃗₂ cùng hướng dọc trục ⇒",
      "• Tại tâm mỗi vòng: B_tâm = B₁ + B₂ ≈ 6,85·10⁻⁶·I (T).",
      "• Tại điểm giữa M: B_M = 2·B_M1 ≈ 4,44·10⁻⁶·I (T).",
      "b) Khi hai dòng điện NGƯỢC CHIỀU: B⃗₁ và B⃗₂ ngược hướng nhau dọc trục ⇒",
      "• Tại tâm mỗi vòng: B_tâm = |B₁ − B₂| ≈ 5,72·10⁻⁶·I (T).",
      "• Tại điểm giữa M: B_M = B_M1 − B_M2 = 0 T."
    ],
    trap: "Quên đảo chiều khi xét trường hợp dòng ngược chiều!",
    answer: "a) B_tâm ≈ 6,85·10⁻⁶ I (T), B_giữa ≈ 4,44·10⁻⁶ I (T); b) B_tâm ≈ 5,72·10⁻⁶ I (T), B_giữa = 0"
  },
  {
    id: "4.20",
    chapter: 3,
    pattern: "Dạng 9: Từ thông, Định lý Ampere (Ống dây, Trụ)",
    slideId: "S3-4",
    statement: "Một khung dây hình vuông abcd mỗi cạnh l = 2 cm, đặt gần dòng điện thẳng dài vô hạn AB cường độ I = 30 A. Khung abcd và dây AB cùng nằm trong một mặt phẳng, cạnh ad song song dây AB và cách dây một đoạn r = 1 cm (Hình 4–15). Tính từ thông gửi qua khung dây.",
    svg: SVG(`<line x1="35" y1="15" x2="35" y2="112" stroke="#dc2626" stroke-width="3.5"/><text x="18" y="30" font-weight="800" fill="#dc2626">A(I)</text><text x="18" y="108" font-weight="800" fill="#dc2626">B</text><rect x="75" y="28" width="76" height="76" fill="#eff6ff" stroke="#1d4ed8" stroke-width="2"/><rect x="104" y="28" width="12" height="76" fill="#93c5fd" opacity="0.7" stroke="#2563eb"/><text x="110" y="22" font-size="10" fill="#2563eb" font-weight="700">dx</text><text x="65" y="26" font-size="10.5">a</text><text x="155" y="26" font-size="10.5">b</text><text x="155" y="112" font-size="10.5">c</text><text x="65" y="112" font-size="10.5">d</text><line x1="35" y1="65" x2="75" y2="65" stroke="#475569" stroke-dasharray="3,2"/><text x="55" y="59" text-anchor="middle" font-size="10">r=1cm</text><text x="180" y="65" font-size="10.5" font-weight="700" fill="#1d4ed8">l = 2 cm</text>`, 235, 122, "Hình 4–15: Cắt dải hẹp dS = l dx cách dây khoảng x từ r đến r + l"),
    hint: "Vì B(x) thay đổi theo 1/x, chia khung vuông thành dải hẹp song song dây rộng dx, dài l ⇒ dΦ = [μ₀I/(2πx)]·l dx rồi tích phân từ r đến r+l.",
    steps: [
      "Chọn hệ tọa độ với trục Ox vuông góc dây AB hướng ra ngoài. Ở khoảng cách x (r ≤ x ≤ r + l), cảm ứng từ do dây thẳng dài AB gây ra vuông góc mặt phẳng khung và có độ lớn: B(x) = μ₀I / (2πx).",
      "Chia khung vuông thành các dải hình chữ nhật vô cùng hẹp song song với dây AB, chiều dài l, bề rộng dx, diện tích dS = l dx (pháp tuyến chọn cùng chiều B⃗).",
      "Từ thông gửi qua dải vi phân là: dΦ = B(x)·dS = [μ₀I / (2πx)] · l dx.",
      "Lấy tích phân x từ cạnh gần (x₁ = r = 1 cm) tới cạnh xa (x₂ = r + l = 3 cm): Φ = ∫_r^{r+l} [μ₀Il / (2πx)] dx = [μ₀Il / (2π)] · ln((r + l) / r).",
      "Thay số (μ₀/(2π) = 2·10⁻⁷; I = 30 A; l = 0,02 m; (r+l)/r = 3/1 = 3): Φ = 2·10⁻⁷ · 30 · 0,02 · ln 3 = 1,2·10⁻⁷ · 1,0986 ≈ 1,32·10⁻⁷ Wb."
    ],
    trap: "Lấy nhầm cận trên là l = 2 cm thay vì r + l = 3 cm!",
    answer: "Φ ≈ 1,32·10⁻⁷ Wb"
  },
  {
    id: "4.21",
    chapter: 3,
    pattern: "Dạng 9: Từ thông khung quay",
    slideId: "S3-4",
    statement: "Cho một khung dây phẳng diện tích S = 16 cm² quay trong một từ trường đều với vận tốc n = 2 vòng/s. Trục quay nằm trong mặt phẳng khung và vuông góc các đường sức từ trường. Cường độ từ trường bằng H = 7,96·10⁴ A/m (không khí). Tìm: a) Sự phụ thuộc của từ thông theo thời gian t; b) Giá trị lớn nhất của từ thông.",
    svg: SVG(`<ellipse cx="105" cy="58" rx="45" ry="22" fill="#eff6ff" stroke="#1d4ed8" stroke-width="2" transform="rotate(-25 105 58)"/><line x1="105" y1="12" x2="105" y2="104" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="4,2"/><text x="110" y="20" font-size="10.5" font-weight="700" fill="#dc2626">Trục quay ω = 4π</text><line x1="30" y1="58" x2="195" y2="58" stroke="#059669" stroke-width="2" marker-end="url(#e421G)"/><text x="180" y="50" font-weight="700" fill="#059669">B⃗ = μ₀H⃗</text><line x1="105" y1="58" x2="72" y2="18" stroke="#0f172a" stroke-width="2" marker-end="url(#e421K)"/><text x="60" y="22" font-weight="700">n⃗</text><defs><marker id="e421G" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#059669"/></marker><marker id="e421K" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#0f172a"/></marker></defs>`, 220, 112, "Hình 4.21: Khung diện tích S quay đều trong B⃗ với góc hợp pháp tuyến α = ωt"),
    hint: "Đổi H sang B = μ₀·H (≈ 0,10 T), đổi S = 16·10⁻⁴ m², và ω = 2πn = 4π rad/s!",
    steps: [
      "Đổi đơn vị chuẩn SI: S = 16 cm² = 16·10⁻⁴ m²; B = μ₀·H = 4 · 3,14·10⁻⁷ · 7,96·10⁴ ≈ 0,10 T.",
      "Tốc độ góc của khung dây: ω = 2π·n = 2π · 2 = 4π rad/s.",
      "Chọn gốc thời gian t = 0 lúc mặt phẳng khung vuông góc với đường sức (tức pháp tuyến n⃗ cùng chiều B⃗, α₀ = 0) ⇒ tại thời điểm t bất kì, góc (n⃗, B⃗) = ωt + α₀.",
      "b) Giá trị cực đại của từ thông: Φ_max = B·S = 0,10 · 16·10⁻⁴ = 1,6·10⁻⁴ Wb.",
      "a) Biểu thức từ thông theo thời gian: Φ(t) = Φ_max · cos(ωt + φ₀) = 1,6·10⁻⁴ · cos(4πt + φ₀) Wb (nếu lấy φ₀ = 0 thì Φ(t) = 1,6·10⁻⁴ cos(4πt) Wb)."
    ],
    trap: "Quên nhân μ₀ để đổi từ H (A/m) sang B (T)!",
    answer: "a) Φ(t) = 1,6·10⁻⁴ cos(4πt) Wb; b) Φ_max = 1,6·10⁻⁴ Wb"
  },
  {
    id: "4.23",
    chapter: 3,
    pattern: "Dạng 9: Định lý Ampere cho dây trụ đặc",
    slideId: "S3-5",
    statement: "Cho một dòng điện I = 5 A chạy qua một dây dẫn đặc hình trụ, bán kính tiết diện thẳng góc R = 2 cm (phân bố đều). Tính cường độ từ trường H tại hai điểm M₁ và M₂ cách trục dây lần lượt là r₁ = 1 cm, r₂ = 5 cm.",
    svg: SVG(`<circle cx="80" cy="60" r="32" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/><circle cx="80" cy="60" r="16" fill="none" stroke="#2563eb" stroke-dasharray="3,2" stroke-width="2"/><circle cx="80" cy="60" r="46" fill="none" stroke="#059669" stroke-dasharray="4,2" stroke-width="2"/><circle cx="80" cy="60" r="2.5" fill="#0f172a"/><text x="136" y="42" font-size="10.5" font-weight="700" fill="#dc2626">Dây R = 2 cm</text><text x="136" y="60" font-size="10.5" font-weight="700" fill="#2563eb">C₁ (r₁=1 cm &lt; R)</text><text x="136" y="78" font-size="10.5" font-weight="700" fill="#059669">C₂ (r₂=5 cm &gt; R)</text>`, 265, 118, "Hình 4.23: Hai vòng tròn Ampere đồng tâm C₁ (trong dây) và C₂ (ngoài dây)"),
    hint: "Áp dụng Định lý Ampere ∮ H⃗·dl⃗ = ∑I_in cho vòng tròn bán kính r₁ < R (chỉ lấy dòng phần diện tích r₁²/R²) và vòng r₂ > R (lấy cả I).",
    steps: [
      "Chọn vòng kín Ampere (C) là đường tròn đồng trục với dây dẫn, bán kính r nằm trong mặt phẳng vuông góc dây. Theo đối xứng trục, H⃗ tiếp tuyến với (C) và có độ lớn không đổi ⇒ ∮ H⃗·dl⃗ = H · 2πr.",
      "• Tại M₁ (r₁ = 1 cm = 0,01 m < R = 0,02 m, nằm TRONG dây): Mật độ dòng điện đều j = I / (πR²) ⇒ dòng điện xuyên qua vòng tròn bán kính r₁ là I_in = j · πr₁² = I · (r₁² / R²).",
      "Theo Định lý Ampere: H₁ · 2πr₁ = I · (r₁² / R²) ⇒ H₁ = I·r₁ / (2π R²) = (5 · 0,01) / (2 · 3,14 · 0,02²) ≈ 19,9 A/m.",
      "• Tại M₂ (r₂ = 5 cm = 0,05 m > R = 0,02 m, nằm NGOÀI dây): Vòng tròn (C₂) bao trọn toàn bộ dòng điện I ⇒ I_in = I.",
      "Theo Định lý Ampere: H₂ · 2πr₂ = I ⇒ H₂ = I / (2πr₂) = 5 / (2 · 3,14 · 0,05) ≈ 15,9 A/m."
    ],
    trap: "Quên tỷ lệ diện tích (r₁²/R²) mà dùng công thức ngoài dây cho điểm M₁ bên trong dây!",
    answer: "H₁ ≈ 19,9 A/m; H₂ ≈ 15,9 A/m"
  },
  {
    id: "4.24",
    chapter: 3,
    pattern: "Dạng 9: Cáp đồng trục & Định lý Ampere",
    slideId: "S3-5",
    statement: "Một dòng điện I = 10 A chạy dọc theo thành của một ống mỏng hình trụ bán kính R₂ = 5 cm, sau đó chạy ngược lại qua một dây dẫn đặc bán kính R₁ = 1 mm đặt trùng trục ống. Tìm: a) Cảm ứng từ B tại r₁ = 6 cm và r₂ = 2 cm; b) Từ thông gây ra bởi 1 đơn vị chiều dài hệ thống (bỏ qua từ trường trong kim loại).",
    svg: SVG(`<circle cx="80" cy="60" r="38" fill="none" stroke="#2563eb" stroke-width="2.5"/><circle cx="80" cy="60" r="6" fill="#dc2626"/><circle cx="80" cy="60" r="22" fill="none" stroke="#059669" stroke-dasharray="3,2" stroke-width="1.8"/><text x="128" y="38" font-size="10.5">R₁ = 1 mm (I ⊙)</text><text x="128" y="56" font-size="10.5">R₂ = 5 cm (I ⊗)</text><text x="128" y="74" font-size="10.5" fill="#059669" font-weight="700">r₂=2 cm: B ≠ 0</text><text x="128" y="92" font-size="10.5" fill="#475569" font-weight="700">r₁=6 cm: B = 0 (∑I=0)</text>`, 265, 116, "Hình 4.24: Cáp đồng trục với hai dòng ngược chiều nhau"),
    hint: "Ngoài ống (r₁ = 6 cm) bao cả 2 dòng ngược chiều nên ∑I = 0 ⇒ B = 0! Trong khe r ∈ [R₁, R₂] chỉ bọc dòng lõi I, tích phân dΦ từ R₁ = 1 mm đến R₂ = 50 mm.",
    steps: [
      "a) Chọn đường cong kín Ampere là đường tròn đồng trục bán kính r ⇒ B·2πr = μ₀·∑I_xuyên.",
      "• Tại r₁ = 6 cm > R₂ = 5 cm (bên ngoài ống): Vòng Ampere bao cả dòng đi trên thành ống (+I) và dòng về trên lõi (−I) ⇒ ∑I = +I − I = 0 ⇒ B(6 cm) = 0.",
      "• Tại r₂ = 2 cm (R₁ < r₂ < R₂, trong khe giữa lõi và ống): Vòng Ampere chỉ bao dòng lõi I ⇒ B(2 cm) = μ₀I / (2πr₂) = 2·10⁻⁷ · 10 / 0,02 = 10⁻⁴ T.",
      "b) Từ trường chỉ tồn tại trong khoảng khe không khí R₁ ≤ r ≤ R₂. Xét đoạn dài l = 1 m, cắt dải dọc trục dày dr (diện tích dS = 1·dr): dΦ/l = B(r) dr = [μ₀I / (2πr)] dr.",
      "Tích phân từ R₁ = 1 mm = 0,001 m đến R₂ = 5 cm = 0,05 m: Φ/l = [μ₀I / (2π)] · ln(R₂ / R₁) = 2·10⁻⁷ · 10 · ln(0,05 / 0,001) = 2·10⁻⁶ · ln 50 ≈ 7,82·10⁻⁶ Wb/m."
    ],
    trap: "Quên đổi R₁ = 1 mm thành 0,1 cm trước khi lập tỉ số R₂/R₁ = 50!",
    answer: "a) B(6cm) = 0; B(2cm) = 10⁻⁴ T; b) Φ/l ≈ 7,82·10⁻⁶ Wb/m"
  },
  {
    id: "4.29",
    chapter: 3,
    pattern: "Dạng 10: Lực từ Ampere & Công từ lực",
    slideId: "S3-6",
    statement: "Trong một từ trường đều cảm ứng từ B = 0,1 T và trong mặt phẳng vuông góc đường sức, người ta đặt một dây dẫn uốn thành nửa vòng tròn. Dây dẫn dài s = 63 cm, có dòng điện I = 20 A chạy qua. Tìm lực tác dụng của từ trường lên dây dẫn.",
    svg: SVG(`<path d="M 45 85 A 55 55 0 0 1 155 85" fill="none" stroke="#dc2626" stroke-width="3"/><line x1="45" y1="85" x2="155" y2="85" stroke="#94a3b8" stroke-dasharray="4,2"/><line x1="100" y1="30" x2="100" y2="6" stroke="#059669" stroke-width="2.5" marker-end="url(#e429G)"/><text x="108" y="18" font-size="11" font-weight="800" fill="#059669">F⃗ = I[L⃗ × B⃗]</text><text x="100" y="98" text-anchor="middle" font-size="10.5" font-weight="700">Chiều dài hiệu dụng L = 2R = 2s/π</text><text x="35" y="40" font-size="12" fill="#64748b">× B⃗ ⊗</text><defs><marker id="e429G" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#059669"/></marker></defs>`, 215, 108, "Hình 4.29: Lực từ trên cung dây cong trong từ trường đều thay bằng dây cung nối 2 đầu"),
    hint: "Trong từ trường ĐỀU, lực từ tổng hợp lên dây uốn cong bằng lực từ lên đoạn thẳng nối 2 đầu mút L = 2R!",
    steps: [
      "Xét phần tử dl⃗ trên nửa vòng tròn mang dòng I. Lực từ vi phân là dF⃗ = I·[dl⃗ × B⃗].",
      "Vì từ trường B⃗ là ĐỀU (hằng véctơ), ta lấy tích phân toàn cung dây: F⃗ = ∫ I·[dl⃗ × B⃗] = I · [(∫ dl⃗) × B⃗] = I · [L⃗ × B⃗], trong đó L⃗ là véctơ nối trực tiếp từ điểm đầu đến điểm cuối của dây (chính là đường kính L = 2R).",
      "Từ chiều dài cung nửa đường tròn: s = πR ⇒ L = 2R = 2s / π = 2 · 0,63 / 3,14 ≈ 0,4013 m.",
      "Do dây đặt trong mặt phẳng vuông góc B⃗ (L⃗ ⊥ B⃗) nên độ lớn lực từ: F = B · I · L = 0,1 · 20 · (2 · 0,63 / 3,14) ≈ 0,803 N ≈ 0,8 N."
    ],
    trap: "Thay chiều dài cung cong s = 0,63 m thẳng vào công thức F = B·I·s!",
    answer: "F ≈ 0,80 N"
  },
  {
    id: "4.33",
    chapter: 3,
    pattern: "Dạng 10: Lực tương tác từ & Mômen từ",
    slideId: "S3-6",
    statement: "Hai cuộn dây điện nhỏ giống nhau đặt sao cho trục nằm trên cùng một đường thẳng, cách nhau l = 200 mm (l ≫ R). Số vòng mỗi cuộn N = 200 vòng, bán kính R = 10 mm, cùng dòng điện I = 0,1 A chạy qua. Tính lực tương tác f giữa các cuộn dây.",
    svg: SVG(`<ellipse cx="45" cy="52" rx="10" ry="24" fill="none" stroke="#dc2626" stroke-width="2.5"/><ellipse cx="175" cy="52" rx="10" ry="24" fill="none" stroke="#2563eb" stroke-width="2.5"/><line x1="20" y1="52" x2="205" y2="52" stroke="#64748b" stroke-dasharray="3,2"/><line x1="45" y1="52" x2="78" y2="52" stroke="#dc2626" stroke-width="2" marker-end="url(#e433R)"/><text x="55" y="42" font-size="10.5" font-weight="700" fill="#dc2626">p⃗_m1</text><line x1="175" y1="52" x2="208" y2="52" stroke="#2563eb" stroke-width="2" marker-end="url(#e433B)"/><text x="180" y="42" font-size="10.5" font-weight="700" fill="#2563eb">p⃗_m2</text><text x="110" y="46" text-anchor="middle" font-size="10.5" font-weight="700">l = 200 mm</text><text x="110" y="88" text-anchor="middle" font-size="10.5" fill="#059669" font-weight="700">f = 3μ₀p_m² / (2π l⁴)</text><defs><marker id="e433R" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#dc2626"/></marker><marker id="e433B" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#2563eb"/></marker></defs>`, 230, 98, "Hình 4.33: Tương tác giữa 2 lưỡng cực từ đồng trục ở khoảng cách xa l ≫ R"),
    hint: "Cuộn 1 có mômen từ p_m = N·I·πR², sinh từ trường dọc trục ở xa x ≫ R là B(x) ≈ μ₀p_m/(2πx³); lực hút lên cuộn 2 là f = p_m · |dB/dx| tại x = l.",
    steps: [
      "Đổi đơn vị: l = 200 mm = 0,2 m; R = 10 mm = 0,01 m.",
      "Mỗi cuộn dây nhỏ có mômen từ: p_m = N · I · πR² = 200 · 0,1 · 3,14 · (0,01)² = 6,28·10⁻³ A·m².",
      "Vì l ≫ R, cảm ứng từ do cuộn 1 gây ra tại điểm trên trục cách nó khoảng x là: B(x) = N·μ₀·I·R² / [2(R² + x²)^(3/2)] ≈ μ₀·p_m / (2π x³).",
      "Lực tương tác lên cuộn 2 (đóng vai trò lưỡng cực từ p_m đặt trong từ trường không đều dọc trục): f = p_m · |dB/dx|_{x=l} = p_m · |−3μ₀p_m / (2π l⁴)| = 3μ₀ p_m² / (2π l⁴).",
      "Thay số: f = 3 · (4·3,14·10⁻⁷) · (6,28·10⁻³)² / (2 · 3,14 · 0,2⁴) = 6·10⁻⁷ · 3,944·10⁻⁵ / 0,0016 ≈ 1,48·10⁻⁸ N."
    ],
    trap: "Quên lấy đạo hàm dB/dx hoặc nhầm l = 0,2 m thành cm!",
    answer: "f ≈ 1,48·10⁻⁸ N"
  },
  {
    id: "4.34",
    chapter: 3,
    pattern: "Dạng 10: Lực từ & Công quay khung cạnh dây thẳng",
    slideId: "S3-6",
    statement: "Cạnh một dây dẫn thẳng dài có dòng điện I₁ = 30 A chạy, đặt một khung dây hình vuông dòng I₂ = 2 A cùng mặt phẳng. Khung quay được quanh trục đi qua điểm giữa hai cạnh đối diện song song với dây I₁, trục quay cách dây đoạn b = 20 mm. Mỗi cạnh khung dài a = 20 mm. Tìm: a) Lực f tác dụng lên khung; b) Công quay khung 180° quanh trục.",
    svg: SVG(`<line x1="30" y1="15" x2="30" y2="112" stroke="#dc2626" stroke-width="3.5" marker-end="url(#e434R)"/><text x="12" y="28" font-weight="800" fill="#dc2626">I₁</text><rect x="68" y="34" width="60" height="60" fill="#eff6ff" stroke="#1d4ed8" stroke-width="2"/><line x1="98" y1="22" x2="98" y2="106" stroke="#059669" stroke-dasharray="4,2" stroke-width="1.8"/><text x="115" y="18" text-anchor="middle" font-size="10" fill="#059669" font-weight="700">Trục quay (b=20mm)</text><text x="48" y="58" font-size="10">r₁=10</text><text x="134" y="68" font-size="10">r₂=30mm</text><defs><marker id="e434R" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#dc2626"/></marker></defs>`, 245, 118, "Hình 4.34: Khung vuông cạnh a = 20 mm quay quanh trục đối xứng cách dây I₁ đoạn b = 20 mm"),
    hint: "Hai cạnh song song dây cách r₁ = b − a/2 = 10 mm và r₂ = b + a/2 = 30 mm. Từ thông đổi dấu khi quay 180° nên |ΔΦ| = 2Φ!",
    steps: [
      "Khoảng cách từ dây thẳng I₁ tới cạnh gần và cạnh xa của khung vuông: r₁ = b − a/2 = 20 − 10 = 10 mm = 0,01 m; r₂ = b + a/2 = 20 + 10 = 30 mm = 0,03 m.",
      "a) Hai cạnh trên và dưới vuông góc với dây I₁ nằm đối xứng trong cùng phân bố B(r) nên chịu hai lực từ cùng độ lớn, ngược chiều và tự triệt tiêu. Với hai cạnh song song dây I₁: giả sử cạnh gần (r₁) mang dòng cùng chiều I₁ chịu lực hút F⃗₁ về phía dây, thì cạnh xa (r₂) tất yếu mang dòng ngược chiều I₁ và chịu lực đẩy F⃗₂ ra xa dây (tức F⃗₁ ↑↓ F⃗₂; trường hợp dòng I₂ đổi chiều cũng chỉ đảo đồng thời cả hai lực nên độ lớn hợp lực không đổi):",
      "F_tổng = |F₁ − F₂| = (μ₀ I₁ I₂ a / 2π) · (1/r₁ − 1/r₂) = 2·10⁻⁷ · 30 · 2 · 0,02 · (1/0,01 − 1/0,03) = 2,4·10⁻⁷ · (200/3) = 1,6·10⁻⁵ N.",
      "b) Từ thông của dòng I₁ gửi qua khung ở vị trí ban đầu: Φ = (μ₀ I₁ a / 2π) · ln(r₂ / r₁) = 2·10⁻⁷ · 30 · 0,02 · ln(30/10) = 1,2·10⁻⁷ · ln 3 ≈ 1,318·10⁻⁷ Wb.",
      "Khi quay khung 180° quanh trục đối xứng, véctơ pháp tuyến khung đảo chiều ngược lại nên từ thông đổi từ +Φ sang −Φ ⇒ độ biến thiên |ΔΦ| = 2Φ.",
      "Công cần thực hiện để thắng từ lực quay 180°: A = I₂ · |ΔΦ| = 2 · 2 · 1,318·10⁻⁷ ≈ 5,27·10⁻⁷ J."
    ],
    trap: "Quên nhân 2 ở |ΔΦ| = 2Φ khi khung quay 180°!",
    answer: "a) F = 1,6·10⁻⁵ N; b) A ≈ 5,27·10⁻⁷ J"
  },
  {
    id: "4.35",
    chapter: 3,
    pattern: "Dạng 10: Công từ lực tách hai dây song song",
    slideId: "S3-6",
    statement: "Hai dây dẫn thẳng dài vô hạn đặt song song cách nhau một khoảng nào đó, dòng điện chạy qua hai dây bằng nhau và cùng chiều I. Tìm I biết muốn dịch chuyển các dây tới khoảng cách lớn gấp đôi lúc đầu thì tốn công A/l = 5,5·10⁻⁵ J/m (trên 1 m dài).",
    svg: SVG(`<line x1="55" y1="20" x2="55" y2="95" stroke="#dc2626" stroke-width="3" marker-end="url(#e435R)"/><text x="42" y="30" font-weight="700" fill="#dc2626">I</text><line x1="115" y1="20" x2="115" y2="95" stroke="#dc2626" stroke-width="3" marker-end="url(#e435R)"/><text x="122" y="30" font-weight="700" fill="#dc2626">I</text><line x1="175" y1="20" x2="175" y2="95" stroke="#94a3b8" stroke-dasharray="4,2" stroke-width="2"/><line x1="115" y1="60" x2="173" y2="60" stroke="#059669" stroke-width="2" marker-end="url(#e435G)"/><text x="85" y="106" text-anchor="middle" font-size="10.5">r₀</text><text x="145" y="52" text-anchor="middle" font-size="10.5" fill="#059669" font-weight="700">Kéo ra 2r₀</text><defs><marker id="e435R" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#dc2626"/></marker><marker id="e435G" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#059669"/></marker></defs>`, 220, 114, "Hình 4.35: Tách 2 dây dòng cùng chiều (hút nhau) từ khoảng cách r₀ ra 2r₀"),
    hint: "Hai dòng cùng chiều hút nhau lực F/l = μ₀I²/(2πx) ⇒ công kéo ra xa từ r₀ đến 2r₀ là tích phân ∫ [μ₀I²/(2πx)] dx = [μ₀I²/(2π)]·ln 2!",
    steps: [
      "Khi hai dây cách nhau khoảng x, lực hút từ trường trên 1 m chiều dài dây là: F(x)/l = μ₀I² / (2πx).",
      "Muốn kéo giãn khoảng cách từ r₀ ra đến 2r₀, ngoại lực cần thắng lực hút thực hiện công trên mỗi mét dài là: A/l = ∫_{r₀}^{2r₀} [μ₀I² / (2πx)] dx = [μ₀I² / (2π)] · ln(2r₀ / r₀) = (μ₀I² / 2π) · ln 2.",
      "Nhận thấy công kéo không phụ thuộc khoảng cách ban đầu r₀.",
      "Thay số (μ₀/(2π) = 2·10⁻⁷; A/l = 5,5·10⁻⁵): 5,5·10⁻⁵ = 2·10⁻⁷ · I² · ln 2 ⇒ I² = 5,5·10⁻⁵ / (2·10⁻⁷ · 0,69315) ≈ 396,7 ⇒ I ≈ 19,9 A ≈ 20 A."
    ],
    trap: "Quên bình phương I hoặc dùng sai hằng số 4·10⁻⁷!",
    answer: "I ≈ 19,9 A (≈ 20 A)"
  },
  {
    id: "4.37",
    chapter: 3,
    pattern: "Dạng 10: Thế năng & Công quay khung dây",
    slideId: "S3-6",
    statement: "Cuộn dây của một điện kế gồm 400 vòng có dạng khung chữ nhật dài 3 cm, rộng 2 cm, đặt trong từ trường đều B = 0,1 T, dòng I = 10⁻⁷ A. Hỏi: a) Thế năng khung dây tại Vị trí 1 (mặt phẳng khung song song đường sức) và Vị trí 2 (mặt phẳng khung hợp đường sức góc 90°); b) Công của lực điện từ khi quay từ vị trí 1 sang vị trí 2.",
    svg: SVG(`<line x1="25" y1="54" x2="105" y2="54" stroke="#dc2626" stroke-width="2.5"/><text x="65" y="94" text-anchor="middle" font-size="10.5" font-weight="700">VT 1: Khung ∥ B⃗</text><line x1="65" y1="54" x2="65" y2="20" stroke="#059669" stroke-width="2" marker-end="url(#e437G)"/><text x="73" y="26" font-size="10" fill="#059669" font-weight="700">n⃗ ⊥ B⃗</text><line x1="175" y1="18" x2="175" y2="78" stroke="#2563eb" stroke-width="2.5"/><text x="175" y="94" text-anchor="middle" font-size="10.5" font-weight="700">VT 2: Khung ⊥ B⃗</text><line x1="175" y1="48" x2="215" y2="48" stroke="#059669" stroke-width="2" marker-end="url(#e437G)"/><text x="196" y="40" font-size="10" fill="#059669" font-weight="700">n⃗ ∥ B⃗</text><defs><marker id="e437G" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#059669"/></marker></defs>`, 245, 106, "Hình 4.37: Góc hợp giữa pháp tuyến n⃗ và B⃗ tại Vị trí 1 (90°) và Vị trí 2 (0° hoặc 180°)"),
    hint: "Thế năng khung dây có dòng điện: W_t = −p_m·B·cos(n⃗, B⃗) = −I·Φ với p_m = N·I·S!",
    steps: [
      "Diện tích một vòng dây: S = 0,03 · 0,02 = 6·10⁻⁴ m². Mômen từ của cuộn dây: p_m = N·I·S = 400 · 10⁻⁷ · 6·10⁻⁴ = 2,4·10⁻⁸ A·m².",
      "Giá trị p_m·B = 2,4·10⁻⁸ · 0,1 = 2,4·10⁻⁹ J.",
      "Áp dụng công thức thế năng của khung dây trong từ trường: W_t = −p_m·B·cos θ, với θ = (n⃗, B⃗).",
      "a) • Tại Vị trí 1: Mặt phẳng khung song song B⃗ ⇒ pháp tuyến n⃗ vuông góc B⃗ (θ₁ = 90°) ⇒ W_t1 = −p_m·B·cos 90° = 0 J.",
      "• Tại Vị trí 2: Mặt phẳng khung hợp B⃗ góc 90° ⇒ n⃗ song song B⃗ (cùng chiều θ₂ = 0° hoặc ngược chiều θ₂ = 180°) ⇒ W_t2 = −2,4·10⁻⁹ J (cân bằng bền) hoặc +2,4·10⁻⁹ J (không bền).",
      "b) Công của lực điện từ: A₁₂ = W_t1 − W_t2 = 0 − (∓2,4·10⁻⁹) = ±2,4·10⁻⁹ J (khi tự quay về vị trí cân bằng bền sinh công dương +2,4·10⁻⁹ J)."
    ],
    trap: "Thay góc giữa MẶT KHUNG và B⃗ vào hàm cos thay vì góc với PHÁP TUYẾN n⃗!",
    answer: "a) W_t1 = 0; W_t2 = ∓2,4·10⁻⁹ J; b) A₁₂ = ±2,4·10⁻⁹ J"
  },
  {
    id: "4.39",
    chapter: 3,
    pattern: "Dạng 11: Lực Lorentz, Quỹ đạo tròn & Xoắn ốc",
    slideId: "S3-7",
    statement: "Một êlectrôn, được gia tốc bởi hiệu điện thế U = 1 000 V, bay vào một từ trường đều có cảm ứng từ B = 1,19·10⁻³ T. Hướng bay vuông góc với các đường sức từ trường. Tìm: a) Bán kính quỹ đạo; b) Chu kì quay T; c) Mômen động lượng đối với tâm quỹ đạo.",
    svg: SVG(`<circle cx="95" cy="58" r="38" fill="none" stroke="#2563eb" stroke-width="2"/><circle cx="133" cy="58" r="4.5" fill="#dc2626"/><line x1="133" y1="58" x2="133" y2="20" stroke="#dc2626" stroke-width="2" marker-end="url(#e439R)"/><text x="140" y="25" font-weight="700" fill="#dc2626">v⃗</text><line x1="133" y1="58" x2="104" y2="58" stroke="#059669" stroke-width="2" marker-end="url(#e439G)"/><text x="106" y="50" font-weight="700" fill="#059669">f⃗_L</text><circle cx="95" cy="58" r="2.5" fill="#0f172a"/><text x="86" y="70" font-size="10.5">O</text><text x="48" y="34" font-size="11" fill="#64748b">× B⃗ ⊗</text><text x="165" y="48" font-size="10.5" font-weight="700">R = m_e v / (eB)</text><text x="165" y="66" font-size="10.5" font-weight="700">L = m_e · v · R</text><defs><marker id="e439R" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#dc2626"/></marker><marker id="e439G" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#059669"/></marker></defs>`, 265, 106, "Hình 4.39: Lực Lorentz làm lực hướng tâm giữ electron chuyển động tròn đều"),
    hint: "Tìm vận tốc từ ½m_e v² = eU, sau đó cân bằng lực hướng tâm e·v·B = m_e·v²/R!",
    steps: [
      "Động năng sau khi electron được gia tốc qua U = 1 000 V: ½ m_e v² = eU ⇒ v = √(2eU / m_e) = √(2 · 1,60·10⁻¹⁹ · 1000 / (9,1·10⁻³¹)) ≈ 1,875·10⁷ m/s.",
      "Do v⃗ ⊥ B⃗, lực Lorentz f_L = e·v·B luôn vuông góc v⃗ đóng vai trò lực hướng tâm giữ hạt quay tròn đều: e·v·B = m_e·v² / R.",
      "a) Bán kính quỹ đạo: R = m_e·v / (e·B) = (9,1·10⁻³¹ · 1,875·10⁷) / (1,60·10⁻¹⁹ · 1,19·10⁻³) ≈ 0,0896 m ≈ 8,96 cm.",
      "b) Chu kì quay tròn: T = 2πR / v = 2π·m_e / (e·B) = (2 · 3,14 · 9,1·10⁻³¹) / (1,60·10⁻¹⁹ · 1,19·10⁻³) ≈ 3,00·10⁻⁸ s.",
      "c) Mômen động lượng đối với tâm quỹ đạo O: L = m_e · v · R = 9,1·10⁻³¹ · 1,875·10⁷ · 0,0896 ≈ 1,53·10⁻²⁴ kg·m²/s."
    ],
    trap: "Quên lấy căn bậc hai khi tính v từ U = 1 000 V!",
    answer: "a) R ≈ 8,96 cm; b) T ≈ 3,0·10⁻⁸ s; c) L ≈ 1,53·10⁻²⁴ kg·m²/s"
  },
  {
    id: "4.42",
    chapter: 3,
    pattern: "Dạng 11: Lực Lorentz, Quỹ đạo tròn & Xoắn ốc",
    slideId: "S3-7",
    statement: "Một hạt α có động năng W_đ = 500 eV bay theo hướng vuông góc đường sức từ trường đều B = 0,1 T. Tìm: a) Lực tác dụng lên hạt α; b) Bán kính quỹ đạo; c) Chu kì quay (cho q_α = +2e, m_α ≈ 6,64·10⁻²⁷ kg).",
    svg: SVG(`<circle cx="85" cy="56" r="34" fill="none" stroke="#dc2626" stroke-width="2"/><circle cx="119" cy="56" r="4.5" fill="#d97706"/><text x="128" y="60" font-size="10.5" font-weight="800" fill="#b45309">Hạt α (+2e)</text><line x1="119" y1="56" x2="119" y2="24" stroke="#dc2626" stroke-width="2" marker-end="url(#e442R)"/><line x1="119" y1="56" x2="94" y2="56" stroke="#059669" stroke-width="2" marker-end="url(#e442G)"/><text x="155" y="40" font-size="10.5">W_đ = 500·1,6·10⁻¹⁹ J</text><text x="155" y="76" font-size="10.5" font-weight="700" fill="#dc2626">Lưu ý: q = 2e; m_α = 6,64·10⁻²⁷</text><defs><marker id="e442R" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#dc2626"/></marker><marker id="e442G" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#059669"/></marker></defs>`, 300, 100, "Hình 4.42: Quỹ đạo tròn của hạt α (+2e)"),
    hint: "Đổi 500 eV → Jun, tìm v = √(2W_đ/m_α). Đừng quên q_α = 2e = 3,20·10⁻¹⁹ C!",
    steps: [
      "Đổi động năng sang Jun: W_đ = 500 · 1,60·10⁻¹⁹ = 8·10⁻¹⁷ J.",
      "Vận tốc hạt α: v = √(2W_đ / m_α) = √(2 · 8·10⁻¹⁷ / (6,64·10⁻²⁷)) ≈ 1,552·10⁵ m/s.",
      "a) Lực Lorentz tác dụng lên hạt α (điện tích q = +2e = 3,20·10⁻¹⁹ C): f = |q|·v·B = 3,20·10⁻¹⁹ · 1,552·10⁵ · 0,1 ≈ 4,97·10⁻¹⁵ N.",
      "b) Bán kính quỹ đạo tròn: R = m_α·v / (|q|·B) = (6,64·10⁻²⁷ · 1,552·10⁵) / (3,20·10⁻¹⁹ · 0,1) ≈ 0,0322 m ≈ 3,22 cm.",
      "c) Chu kì quay trên quỹ đạo: T = 2πm_α / (|q|·B) = (2 · 3,14 · 6,64·10⁻²⁷) / (3,20·10⁻²⁰) ≈ 1,30·10⁻⁶ s."
    ],
    trap: "Quên nhân 2 cho điện tích hạt α (+2e) hoặc dùng khối lượng electron!",
    answer: "a) f ≈ 4,97·10⁻¹⁵ N; b) R ≈ 3,22 cm; c) T ≈ 1,30·10⁻⁶ s"
  },
  {
    id: "4.44",
    chapter: 3,
    pattern: "Dạng 11: Quỹ đạo xoắn ốc",
    slideId: "S3-7",
    statement: "Một êlectrôn được gia tốc bởi hiệu điện thế U = 6 000 V bay vào một từ trường đều B = 1,3·10⁻² T hợp với đường sức từ góc α = 30°; quỹ đạo êlectrôn là một đường đinh ốc. Tìm: a) Bán kính vòng xoắn ốc; b) Bước của đường đinh ốc.",
    svg: SVG(`<path d="M 20 62 C 38 18, 68 18, 72 62 C 76 96, 94 96, 102 62 C 110 18, 140 18, 148 62 C 156 96, 174 96, 190 62" fill="none" stroke="#2563eb" stroke-width="2.5"/><line x1="10" y1="62" x2="215" y2="62" stroke="#94a3b8" stroke-dasharray="3,2"/><line x1="50" y1="26" x2="128" y2="26" stroke="#dc2626" stroke-width="1.8"/><text x="89" y="20" text-anchor="middle" font-size="10.5" font-weight="700" fill="#dc2626">Bước h = v·cosα·T</text><text x="115" y="108" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1d4ed8">R = m_e·(v·sinα) / (eB)</text>`, 230, 118, "Hình 4.44: Tách v⃗ thành v_⊥ = v sin 30° (tạo vòng tròn R) và v_∥ = v cos 30° (đẩy dọc B⃗)"),
    hint: "Thành phần v_⊥ = v sin α sinh ra chuyển động tròn (R); thành phần v_∥ = v cos α không chịu lực từ nên chuyển động thẳng đều tạo bước xoắn h = v_∥ · T!",
    steps: [
      "Tốc độ toàn phần của electron sau khi tăng tốc qua U = 6 000 V: v = √(2eU / m_e) = √(2 · 1,60·10⁻¹⁹ · 6 000 / (9,1·10⁻³¹)) ≈ 4,593·10⁷ m/s.",
      "Phân tích vận tốc làm hai thành phần: v_⊥ = v·sin 30° (vuông góc B⃗) và v_∥ = v·cos 30° (dọc theo B⃗).",
      "a) Thành phần v_⊥ chịu lực Lorentz gây ra chuyển động tròn bán kính: R = m_e·v_⊥ / (e·B) = (9,1·10⁻³¹ · 4,593·10⁷ · 0,5) / (1,60·10⁻¹⁹ · 1,3·10⁻²) ≈ 0,01005 m ≈ 1,0 cm.",
      "b) Chu kì một vòng xoắn: T = 2πm_e / (e·B) = (2 · 3,14 · 9,1·10⁻³¹) / (1,60·10⁻¹⁹ · 1,3·10⁻²) ≈ 2,747·10⁻⁹ s.",
      "Trong thời gian 1 chu kì T, thành phần v_∥ = v cos 30° đẩy hạt đi dọc đường sức đoạn bằng bước đinh ốc: h = v·cos 30° · T = 4,593·10⁷ · 0,866 · 2,747·10⁻⁹ ≈ 0,109 m ≈ 10,9 cm."
    ],
    trap: "Nhầm lẫn sin 30° cho bước xoắn h và cos 30° cho bán kính R!",
    answer: "a) R ≈ 1,0 cm; b) h ≈ 10,9 cm"
  },
  {
    id: "4.46",
    chapter: 3,
    pattern: "Dạng 11: Bộ lọc vận tốc E ⊥ B",
    slideId: "S3-7",
    statement: "Một êlectrôn có năng lượng W = 10³ eV bay vào điện trường đều cường độ E = 800 V/cm theo hướng vuông góc đường sức điện trường. Hỏi phải đặt một từ trường có phương chiều và cảm ứng từ thế nào để chuyển động của êlectrôn không bị lệch phương?",
    svg: SVG(`<line x1="25" y1="60" x2="205" y2="60" stroke="#0f172a" stroke-width="2" marker-end="url(#e446K)"/><circle cx="110" cy="60" r="6" fill="#2563eb"/><text x="118" y="54" font-size="10.5" font-weight="700" fill="#2563eb">e⁻ (v⃗)</text><line x1="110" y1="60" x2="110" y2="20" stroke="#dc2626" stroke-width="2.5" marker-end="url(#e446R)"/><text x="116" y="25" font-size="10.5" font-weight="700" fill="#dc2626">F⃗_đ = (−e)E⃗</text><line x1="110" y1="60" x2="110" y2="100" stroke="#059669" stroke-width="2.5" marker-end="url(#e446G)"/><text x="116" y="100" font-size="10.5" font-weight="700" fill="#059669">f⃗_L = (−e)[v⃗×B⃗]</text><text x="172" y="28" font-size="11" fill="#64748b">B⃗ ⊥ (v⃗, E⃗)</text><defs><marker id="e446K" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#0f172a"/></marker><marker id="e446R" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#dc2626"/></marker><marker id="e446G" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#059669"/></marker></defs>`, 240, 110, "Hình 4.46: Cân bằng lực điện và lực Lorentz để hạt bay thẳng"),
    hint: "Để không bị lệch, tổng lực F⃗_đ + f⃗_L = 0⃗ ⇒ B⃗ ⊥ (v⃗, E⃗) với độ lớn B = E / v. Nhớ đổi E = 800 V/cm = 80 000 V/m!",
    steps: [
      "Đổi sang đơn vị SI chuẩn: W = 10³ eV = 1 000 · 1,60·10⁻¹⁹ = 1,60·10⁻¹⁶ J; E = 800 V/cm = 800 / 10⁻² = 80 000 V/m.",
      "Vận tốc êlectrôn bay vào vùng trường: v = √(2W / m_e) = √(2 · 1,60·10⁻¹⁶ / (9,1·10⁻³¹)) ≈ 1,875·10⁷ m/s.",
      "Để hạt chuyển động thẳng đều không bị lệch phương, hợp lực điện từ tác dụng lên electron phải triệt tiêu: F⃗_đ + f⃗_L = 0⃗ ⇔ (−e)E⃗ + (−e)[v⃗ × B⃗] = 0⃗ ⇒ E⃗ = −[v⃗ × B⃗].",
      "Về phương chiều: Véctơ B⃗ phải vuông góc với mặt phẳng chứa (v⃗, E⃗), có chiều sao cho véctơ f⃗_L hướng ngược chiều F⃗_đ (tức nếu E⃗ hướng xuống, v⃗ hướng sang phải thì F⃗_đ hướng lên ⇒ B⃗ phải đâm RA ngoài ⊙; hoặc áp dụng quy tắc vặn nút chai cho −E⃗ = [v⃗ × B⃗]).",
      "Về độ lớn (do v⃗ ⊥ B⃗): e·E = e·v·B ⇒ B = E / v = 80 000 / (1,875·10⁷) ≈ 4,27·10⁻³ T = 4,27 mT."
    ],
    trap: "Quên đổi E = 800 V/cm sang V/m (sai lệch 100 lần)!",
    answer: "B⃗ ⊥ (v⃗, E⃗) chiều sao cho f⃗_L ↑↓ F⃗_đ; B ≈ 4,27·10⁻³ T"
  }
];
