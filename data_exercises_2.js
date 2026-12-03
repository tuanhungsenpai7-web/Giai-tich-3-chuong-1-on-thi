// 20 Bài tập định hướng Chương 3 (Đánh số Chương 4 trong sách BT): 4.4 -> 4.46
// ĐẦY ĐỦ HÌNH VẼ SVG CHO TẤT CẢ 20 BÀI + CHỨNG MINH CHẶT CHẼ CHUẨN MỰC ĐỂ CHÉP NỘP BÀI
window.PH = window.PH || {};

window.PH.EXERCISES_PART2 = [
  {
    id: "4.4",
    chapter: 3,
    pattern: "Dạng 7: Biot–Savart & Tổng hợp H⃗ của dây thẳng",
    slideId: "S3-2",
    sourceOrigin: `Từ <b>Slide 3.2</b>: Một dòng điện thẳng dài vô hạn cường độ I gây ra tại điểm cách dây khoảng r từ trường tiếp tuyến (quy tắc nắm tay phải): ${SOLEQ(`H = ${FR("I", "2πr")}`)} Khi có nhiều dòng điện đồng thời tồn tại, áp dụng nguyên lý chồng chất véctơ: H⃗ = ∑H⃗_i.`,
    statement: "Hình 4–9 biểu diễn tiết diện của 3 dòng điện thẳng song song dài vô hạn. Cường độ lần lượt: I₁ = I₂ = I; I₃ = 2I (I₁, I₂ đi VÀO ⊗; I₃ đi RA ⊙). Biết AB = BC = 5 cm. Tìm trên đoạn AC điểm có cường độ từ trường tổng hợp bằng không.",
    svg: SVG(`
      <line x1="25" y1="88" x2="355" y2="88" stroke="#64748b" stroke-width="1.5"/>
      <line x1="55" y1="26" x2="195" y2="26" stroke="#94a3b8" stroke-dasharray="3,2"/>
      <line x1="195" y1="26" x2="335" y2="26" stroke="#94a3b8" stroke-dasharray="3,2"/>
      <text x="125" y="18" text-anchor="middle" font-size="11" fill="#475569" font-weight="600">AB = 5 cm</text>
      <text x="265" y="18" text-anchor="middle" font-size="11" fill="#475569" font-weight="600">BC = 5 cm</text>
      <circle cx="55" cy="88" r="13" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/>
      <text x="55" y="93" text-anchor="middle" font-size="14" font-weight="800" fill="#1d4ed8">×</text>
      <text x="55" y="116" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1d4ed8">A: I₁ = I</text>
      <circle cx="195" cy="88" r="13" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/>
      <text x="195" y="93" text-anchor="middle" font-size="14" font-weight="800" fill="#1d4ed8">×</text>
      <text x="195" y="116" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1d4ed8">B: I₂ = I</text>
      <circle cx="335" cy="88" r="13" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>
      <circle cx="335" cy="88" r="3.8" fill="#dc2626"/>
      <text x="335" y="116" text-anchor="middle" font-size="11.5" font-weight="700" fill="#dc2626">C: I₃ = 2I</text>
      <circle cx="148" cy="88" r="4" fill="#059669"/>
      <text x="135" y="79" text-anchor="end" font-size="12" font-weight="800" fill="#059669">M</text>
      <line x1="148" y1="88" x2="148" y2="38" stroke="#059669" stroke-width="2.4" marker-end="url(#e44G)"/>
      <text x="157" y="54" font-size="11.5" fill="#059669" font-weight="700">H⃗₂</text>
      <line x1="148" y1="88" x2="148" y2="134" stroke="#dc2626" stroke-width="2.4" marker-end="url(#e44R)"/>
      <text x="148" y="149" text-anchor="middle" font-size="11.5" fill="#dc2626" font-weight="700">H⃗₁ + H⃗₃</text>
      <line x1="55" y1="164" x2="148" y2="164" stroke="#059669" stroke-width="1.5"/>
      <text x="102" y="176" text-anchor="middle" font-size="11" font-weight="700" fill="#059669">x = 10/3 cm</text>
      <defs>
        <marker id="e44G" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#059669"/></marker>
        <marker id="e44R" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#dc2626"/></marker>
      </defs>
    `, 380, 184, "Hình 4–9: Tiết diện 3 dòng thẳng song song và sự cân bằng véctơ từ trường tại M ∈ AB"),
    hint: "Dùng quy tắc bàn tay phải kiểm tra hướng H⃗₁, H⃗₂, H⃗₃ trên từng đoạn AB và BC: trên BC cả 3 cùng hướng xuống nên không thể bằng 0!",
    steps: [
      `<b>Bước xác định chiều cảm ứng từ từng dòng (Quy tắc nắm tay phải):</b><br/>• Dòng I₁(⊗) và I₂(⊗) đi VÀO mặt phẳng ⇒ đường sức từ quay cùng chiều kim đồng hồ (bên phải dây hướng xuống, bên trái dây hướng lên).<br/>• Dòng I₃(⊙) đi RA ngoài mặt phẳng ⇒ đường sức từ quay ngược chiều kim đồng hồ (bên trái dây hướng xuống).`,
      `<b>Biện luận loại trừ trên đoạn BC:</b><br/>Với mọi điểm nằm trên khoảng BC (ở bên phải A, B và bên trái C), ta thấy cả H⃗₁, H⃗₂ và H⃗₃ đều hướng thẳng đứng xuống dưới.<br/>⇒ Ba véctơ thành phần cùng chiều nhau nên |H⃗_BC| = H₁ + H₂ + H₃ > 0, không tồn tại điểm triệt tiêu trên BC.`,
      `<b>Xét điểm M trên đoạn AB, cách A đoạn x (0 < x < 5 cm):</b><br/>• Điểm M ở bên phải A ⇒ H⃗₁ hướng xuống dưới; ở bên trái C ⇒ H⃗₃ hướng xuống dưới.<br/>• Điểm M ở bên trái B ⇒ H⃗₂ hướng lên trên.<br/>Điều kiện từ trường tổng hợp triệt tiêu:${SOLEQ(`H⃗_M = H⃗₁ + H⃗₂ + H⃗₃ = 0⃗  ⇔  H₁ + H₃ = H₂`)}`,
      `<b>Thiết lập phương trình theo công thức dây thẳng dài vô hạn (${FR("I", "2πr")}):</b><br/>Khoảng cách từ M đến I₁, I₂, I₃ lần lượt là r₁ = x, r₂ = 5 − x và r₃ = 10 − x (tính bằng cm):${SOLEQ(`${FR("I", "2πx")} + ${FR("2I", "2π(10 − x)")} = ${FR("I", "2π(5 − x)")}`)}`,
      `<b>Giải phương trình tìm x:</b><br/>Chia hai vế cho ${FR("I", "2π")} > 0:${SOLEQ(`${FR("1", "x")} + ${FR("2", "10 − x")} = ${FR("1", "5 − x")}  ⇒  ${FR("10 + x", "x(10 − x)")} = ${FR("1", "5 − x")}`)}Quy đồng và rút gọn:<br/>(10 + x)(5 − x) = x(10 − x)<br/>⇔ 50 − 5x − x² = 10x − x²<br/>⇔ 15x = 50 ⇒ x = ${FR("10", "3")} ≈ 3,33 cm (thỏa mãn 0 < x < 5 cm).`
    ],
    trap: "Quên biện luận loại đoạn BC ngay từ bước đầu hoặc nhầm chiều của dòng đi RA (⊙) tại C!",
    answer: `Trên đoạn AB, cách dây A một đoạn x = ${FR("10", "3")} cm ≈ 3,33 cm`
  },
  {
    id: "4.5",
    chapter: 3,
    pattern: "Dạng 7: Biot–Savart & Tổng hợp H⃗ của dây thẳng",
    slideId: "S3-2",
    sourceOrigin: `Từ <b>Slide 3.2</b>: Cường độ từ trường do dây dẫn thẳng dài vô hạn mang dòng I gây ra tại điểm cách dây đoạn r là ${SOLEQ(`H = ${FR("I", "2πr")}`)} Chú ý áp dụng đúng quy tắc nắm tay phải cho từng góc phần tư rồi mới cộng/trừ đại số các thành phần cùng phương vuông góc mặt phẳng.`,
    statement: "Hai dòng điện thẳng dài vô hạn đặt thẳng góc nhau trong cùng mặt phẳng (Hình 4–10). Xác định véctơ cường độ từ trường tổng hợp tại M₁ và M₂, biết I₁ = 2 A, I₂ = 3 A; AM₁ = AM₂ = 1 cm; BM₁ = CM₂ = 2 cm.",
    svg: SVG(`
      <line x1="185" y1="168" x2="185" y2="18" stroke="#dc2626" stroke-width="2.6" marker-end="url(#e45R)"/>
      <text x="195" y="28" font-size="12" font-weight="800" fill="#dc2626">I₁ = 2 A</text>
      <line x1="345" y1="132" x2="35" y2="132" stroke="#2563eb" stroke-width="2.6" marker-end="url(#e45B)"/>
      <text x="310" y="122" text-anchor="middle" font-size="12" font-weight="800" fill="#2563eb">← I₂ = 3 A</text>
      <line x1="125" y1="54" x2="245" y2="54" stroke="#94a3b8" stroke-dasharray="3,2"/>
      <line x1="125" y1="54" x2="125" y2="132" stroke="#94a3b8" stroke-dasharray="3,2"/>
      <line x1="245" y1="54" x2="245" y2="132" stroke="#94a3b8" stroke-dasharray="3,2"/>
      <circle cx="125" cy="54" r="7" fill="#d1fae5" stroke="#059669" stroke-width="1.8"/>
      <circle cx="125" cy="54" r="2.2" fill="#059669"/>
      <text x="112" y="48" text-anchor="end" font-size="11.5" font-weight="800" fill="#059669">M₂ (⊙)</text>
      <text x="112" y="64" text-anchor="end" font-size="10.5" fill="#475569">H⃗₁(⊙), H⃗₂(⊗)</text>
      <circle cx="245" cy="54" r="7" fill="#fee2e2" stroke="#dc2626" stroke-width="1.8"/>
      <text x="245" y="58" text-anchor="middle" font-size="11" font-weight="800" fill="#dc2626">×</text>
      <text x="266" y="48" font-size="11.5" font-weight="800" fill="#dc2626">M₁ (⊗)</text>
      <text x="266" y="64" font-size="10.5" fill="#475569">H⃗₁(⊗), H⃗₂(⊗)</text>
      <text x="155" y="46" text-anchor="middle" font-size="10.5" fill="#475569">1 cm</text>
      <text x="215" y="46" text-anchor="middle" font-size="10.5" fill="#475569">1 cm</text>
      <text x="117" y="96" text-anchor="end" font-size="10.5" fill="#475569">2 cm</text>
      <text x="253" y="96" font-size="10.5" fill="#475569">2 cm</text>
      <text x="179" y="48" text-anchor="end" font-size="11" font-weight="700">A</text>
      <text x="193" y="148" font-size="11" font-weight="700">O</text>
      <text x="121" y="148" text-anchor="middle" font-size="11" font-weight="700">C</text>
      <text x="245" y="148" text-anchor="middle" font-size="11" font-weight="700">B</text>
      <text x="190" y="182" text-anchor="middle" font-size="10.5" fill="#475569">Cả H⃗₁ và H⃗₂ đều vuông góc mặt phẳng (I₁, I₂)</text>
      <defs>
        <marker id="e45R" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#dc2626"/></marker>
        <marker id="e45B" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#2563eb"/></marker>
      </defs>
    `, 380, 190, "Hình 4–10: Xác định chiều H⃗₁, H⃗₂ theo quy tắc nắm tay phải tại hai góc phần tư M₁, M₂"),
    hint: "Tính H₁ và H₂ từ khoảng cách 1 cm và 2 cm, sau đó dùng quy tắc bàn tay phải xác định phương vuông góc mặt phẳng (⊗ vào / ⊙ ra).",
    steps: [
      `<b>Đổi đơn vị &amp; áp dụng nguyên lý chồng chất từ trường:</b><br/>Khoảng cách từ M₁ và M₂ tới dây I₁ là r₁ = 1 cm = 0,01 m; tới dây I₂ là r₂ = 2 cm = 0,02 m.<br/>Tại mỗi điểm: H⃗ = H⃗₁ + H⃗₂ (hai véctơ đều có phương vuông góc với mặt phẳng chứa hai dây dẫn).`,
      `<b>Tính độ lớn thành phần do từng dòng điện gây ra:</b>${SOLEQ(`H₁ = ${FR("I₁", "2πr₁")} = ${FR("2", "2·3,14·0,01")} ≈ 31,85 A/m  ;    H₂ = ${FR("I₂", "2πr₂")} = ${FR("3", "2·3,14·0,02")} ≈ 23,89 A/m`)}`,
      `<b>Xác định chiều từng thành phần bằng quy tắc nắm tay phải:</b><br/>• Dòng I₁ hướng lên: nửa mặt phẳng bên phải hướng VÀO (⊗), bên trái hướng RA (⊙).<br/>• Dòng I₂ hướng sang trái: nửa mặt phẳng phía trên hướng VÀO (⊗).`,
      `<b>Tổng hợp véctơ tại điểm M₁ (nằm bên phải I₁, phía trên I₂):</b><br/>Cả H⃗₁ và H⃗₂ đều hướng vuông góc đi VÀO (⊗) ⇒ cùng chiều nhau:${SOLEQ(`H(M₁) = H₁ + H₂ = 31,85 + 23,89 ≈ 55,7 A/m  (vuông góc đi VÀO ⊗)`)}`,
      `<b>Tổng hợp véctơ tại điểm M₂ (nằm bên trái I₁, phía trên I₂):</b><br/>H⃗₁ hướng RA (⊙) ngược chiều với H⃗₂ hướng VÀO (⊗). Vì H₁ > H₂:${SOLEQ(`H(M₂) = |H₁ − H₂| = 31,85 − 23,89 ≈ 8,0 A/m  (vuông góc hướng RA ⊙)`)}`
    ],
    trap: "Xác định nhầm chiều đường sức của I₂ (I₂ hướng sang trái nên phía trên dây là đi VÀO ⊗)!",
    answer: `H(M₁) ≈ 55,7 A/m (phương ⊥ mặt phẳng, đi VÀO ⊗)<br/>H(M₂) ≈ 8,0 A/m (phương ⊥ mặt phẳng, đi RA ⊙)`
  },
  {
    id: "4.9",
    chapter: 3,
    pattern: "Dạng 7: Biot–Savart đoạn dây thẳng hữu hạn",
    slideId: "S3-2",
    sourceOrigin: `Từ <b>Slide 3.2</b>: Với đoạn dây thẳng hữu hạn dòng I, khoảng cách từ điểm xét A đến đường chứa dây là b, hai đầu đoạn dây nhìn từ A dưới góc θ₁, θ₂ (lấy đối xứng α nếu A nằm trên trung trực): ${SOLEQ(`B = ${FR("μ₀I", "4πb")}(sin θ₁ + sin θ₂)  =  ${FR("μ₀I", "4πb")}·2 sin α`)} Đoạn dây có đường kéo dài đi qua A (b = 0) thì đóng góp từ trường bằng 0.`,
    statement: "Một dây dẫn được uốn thành một hình thang cân, có dòng điện cường độ I = 6,28 A chạy qua (Hình 4–11). Tỉ số chiều dài hai đáy bằng 2. Tìm cảm ứng từ tại điểm A — giao điểm đường kéo dài của 2 cạnh bên. Cho đáy bé l = 20 cm, khoảng cách từ A tới đáy bé b = 5 cm.",
    svg: SVG(`
      <polygon points="75,26 200,56 200,116 75,146" fill="#eff6ff" stroke="#1e40af" stroke-width="2.5"/>
      <line x1="200" y1="56" x2="325" y2="86" stroke="#94a3b8" stroke-dasharray="4,2" stroke-width="1.5"/>
      <line x1="200" y1="116" x2="325" y2="86" stroke="#94a3b8" stroke-dasharray="4,2" stroke-width="1.5"/>
      <line x1="55" y1="86" x2="325" y2="86" stroke="#cbd5e1" stroke-dasharray="3,2"/>
      <path d="M 272 86 A 53 53 0 0 1 275 74" fill="none" stroke="#dc2626" stroke-width="1.5"/>
      <text x="260" y="80" font-size="11" font-weight="700" fill="#dc2626">α</text>
      <circle cx="325" cy="86" r="4.5" fill="#dc2626"/>
      <text x="336" y="90" font-size="12" font-weight="800" fill="#dc2626">A</text>
      <text x="64" y="28" text-anchor="end" font-size="11.5" font-weight="700">E</text>
      <text x="64" y="150" text-anchor="end" font-size="11.5" font-weight="700">D</text>
      <text x="200" y="46" text-anchor="middle" font-size="11.5" font-weight="700">B</text>
      <text x="200" y="132" text-anchor="middle" font-size="11.5" font-weight="700">C</text>
      <text x="65" y="90" text-anchor="end" font-size="11" font-weight="700" fill="#1e40af">2l</text>
      <text x="190" y="76" text-anchor="end" font-size="11" font-weight="700" fill="#1e40af">l = 20 cm</text>
      <text x="138" y="102" text-anchor="middle" font-size="11" fill="#475569">b = 5 cm</text>
      <text x="255" y="102" text-anchor="middle" font-size="11" fill="#475569">b = 5 cm</text>
      <text x="200" y="172" text-anchor="middle" font-size="10.5" fill="#475569">EB, CD kéo dài qua A → B_EB = B_CD = 0 ;  B⃗_BC ↑↓ B⃗_DE</text>
    `, 380, 182, "Hình 4–11: Áp dụng định lý Thales xác định khoảng cách 2 đáy và góc nhìn α tại A"),
    hint: "Hai cạnh bên kéo dài đi qua đúng A nên không gây từ trường tại A. Hai đáy ngược chiều dòng điện quanh A và cách A lần lượt b và 2b.",
    steps: [
      `<b>Nguyên lý chồng chất cho khung dây 4 cạnh khép kín:</b><br/>Chia hình thang cân thành 4 đoạn dây dẫn thẳng nối tiếp nhau:${SOLEQ(`B⃗_A = B⃗_EB + B⃗_BC + B⃗_CD + B⃗_DE`)}`,
      `<b>Loại bỏ 2 cạnh bên &amp; tìm khoảng cách từ A tới hai đáy theo định lý Thales:</b><br/>• Hai cạnh bên EB và CD có đường kéo dài đi qua đúng điểm A (góc θ = 0 hoặc π ⇒ sin θ = 0) nên B_EB = B_CD = 0.<br/>• Vì đáy lớn gấp đôi đáy bé (${FR("DE", "BC")} = 2), theo định lý Thales trong tam giác ADE, khoảng cách từ A đến đáy bé BC là b = 5 cm = 0,05 m và đến đáy lớn DE là 2b = 10 cm = 0,10 m.`,
      `<b>Tính góc nửa đáy α nhìn từ A:</b><br/>Cả hai đáy đều có trung trực là trục đối xứng đi qua A với cùng nửa góc mở α:${SOLEQ(`sin α = ${FR("l/2", SQ(`(${FR("l", "2")})² + b²`))} = ${FR("0,10", SQ("0,10² + 0,05²"))} = ${FR("2", SQ("5"))} ≈ 0,8944`)}`,
      `<b>Tính cảm ứng từ từng đáy tại A:</b><br/>• Đáy bé BC (cách A đoạn b = 0,05 m):${SOLEQ(`B_BC = ${FR("μ₀I", "4πb")} · 2 sin α = ${FR("10⁻⁷ · 6,28", "0,05")} · ${FR("4", SQ("5"))} ≈ 2,247·10⁻⁵ T`)}• Đáy lớn DE (cách A đoạn 2b = 0,10 m):${SOLEQ(`B_DE = ${FR("μ₀I", "4π(2b)")} · 2 sin α = ${FR("1", "2")} B_BC ≈ 1,123·10⁻⁵ T`)}`,
      `<b>Tổng hợp hai véctơ:</b><br/>Vì dòng điện chạy theo một vòng khép kín quanh chu vi hình thang, chiều dòng trên đáy BC và đáy DE ngược nhau ⇒ B⃗_BC và B⃗_DE ngược chiều nhau:${SOLEQ(`B_A = |B_BC − B_DE| = 2,247·10⁻⁵ − 1,123·10⁻⁵ ≈ 1,12·10⁻⁵ T`)}`
    ],
    trap: "Quên nhân 2 trong công thức góc đối xứng (2 sin α) hoặc cộng thay vì trừ hai đáy ngược chiều!",
    answer: `B_A ≈ 1,12·10⁻⁵ T`
  },
  {
    id: "4.10",
    chapter: 3,
    pattern: "Dạng 7: Biot–Savart dây gấp khúc (Đề 20241)",
    slideId: "S3-2",
    sourceOrigin: `Từ <b>Slide 3.2</b>: Với một tia dây dẫn nửa vô hạn xuất phát từ gốc O (một đầu cố định, đầu kia kéo ra ∞), góc nhìn đầu mút O là α₁ và đầu vô cực luôn cho α₂ = 90° (sin 90° = 1): ${SOLEQ(`H_tia = ${FR("I", "4πd")}(sin α₁ + 1)`)} Chú ý dấu của sin α₁ tùy thuộc chân đường vuông góc nằm trên dây (+) hay trên phần kéo dài (−).`,
    statement: "Một dây dẫn dài vô hạn được uốn thành một góc vuông xOy, trên có dòng điện 20 A chạy qua. Tìm: a) Cường độ từ trường tại điểm A nằm trên một cạnh góc vuông kéo dài và cách đỉnh O đoạn OA = 2 cm (Hình 4–12); b) Cường độ từ trường tại điểm B nằm trên phân giác của góc vuông và cách đỉnh O đoạn OB = 10 cm.",
    svg: SVG(`
      <line x1="145" y1="142" x2="145" y2="20" stroke="#dc2626" stroke-width="2.8" marker-end="url(#e410R)"/>
      <line x1="145" y1="142" x2="340" y2="142" stroke="#dc2626" stroke-width="2.8"/>
      <line x1="35" y1="142" x2="145" y2="142" stroke="#94a3b8" stroke-dasharray="4,2" stroke-width="1.5"/>
      <circle cx="72" cy="142" r="4.5" fill="#2563eb"/>
      <text x="72" y="162" text-anchor="middle" font-size="11.5" font-weight="800" fill="#2563eb">A (OA = 2 cm)</text>
      <line x1="145" y1="142" x2="268" y2="22" stroke="#64748b" stroke-dasharray="4,2" stroke-width="1.5"/>
      <line x1="242" y1="47" x2="242" y2="142" stroke="#94a3b8" stroke-dasharray="3,2"/>
      <line x1="242" y1="47" x2="145" y2="47" stroke="#94a3b8" stroke-dasharray="3,2"/>
      <circle cx="242" cy="47" r="4.5" fill="#059669"/>
      <text x="254" y="44" font-size="12" font-weight="800" fill="#059669">B (OB = 10 cm)</text>
      <path d="M 176 142 A 31 31 0 0 0 167 120" fill="none" stroke="#475569" stroke-width="1.4"/>
      <text x="184" y="132" font-size="11" font-weight="700" fill="#475569">45°</text>
      <text x="145" y="162" text-anchor="middle" font-size="12" font-weight="800">O</text>
      <text x="156" y="30" font-size="11.5" fill="#dc2626" font-weight="700">y (I = 20 A)</text>
      <text x="344" y="146" font-size="11.5" fill="#dc2626" font-weight="700">x</text>
      <text x="194" y="40" text-anchor="middle" font-size="10.5" fill="#475569">d = OB·sin 45°</text>
      <text x="250" y="98" font-size="10.5" fill="#475569">d</text>
      <text x="242" y="162" text-anchor="middle" font-size="11" fill="#475569">K (α₁ = 45°)</text>
      <defs><marker id="e410R" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#dc2626"/></marker></defs>
    `, 380, 180, "Hình 4–12: Chia dây gấp khúc xOy thành 2 tia nửa vô hạn vuông góc tại O"),
    hint: "Dây gấp vuông gồm 2 tia nửa vô hạn (một đầu tại O, đầu kia ở ∞). Dùng công thức H = [I/(4πd)]·(sin α₁ + sin α₂) cho từng tia!",
    steps: [
      `<b>Phân tích bài toán:</b><br/>Chia dây dẫn góc vuông thành hai tia nửa đường thẳng kéo ra vô cực chung gốc O: tia Ox và tia Oy.<br/>Theo nguyên lý chồng chất tại mọi điểm: H⃗ = H⃗_Ox + H⃗_Oy.`,
      `<b>a) Tại điểm A (nằm trên đường kéo dài tia Ox, OA = 0,02 m):</b><br/>• Đối với tia Ox: A nằm thẳng hàng trên phần kéo dài của dây ⇒ H_Ox = 0.<br/>• Đối với tia Oy: đoạn OA vuông góc với tia Oy ngay tại gốc O nên khoảng cách d = OA = 0,02 m; góc ứng với đầu mút O là α₁ = 0° (chân đường vuông góc trùng O) và góc ứng với đầu vô cực là α₂ = 90°.${SOLEQ(`H_A = H_Oy = ${FR("I", "4π·OA")}(sin 0° + sin 90°) = ${FR("20", "4 · 3,14 · 0,02")} ≈ 79,6 A/m`)}`,
      `<b>b) Tại điểm B (nằm trên tia phân giác góc xOy, OB = 0,10 m):</b><br/>Hạ vuông góc BK từ B xuống cạnh Ox (và tương tự xuống Oy), khoảng cách từ B tới hai tia bằng nhau:${SOLEQ(`d = OB·sin 45° = ${FR("0,10", SQ("2"))} ≈ 0,0707 m`)}• Xét tia Ox: hai đầu mút nhìn từ B giới hạn góc α₁ = 45° (gần O) và α₂ = 90° (ra ∞).<br/>• Theo quy tắc nắm tay phải, hai véctơ H⃗_Ox và H⃗_Oy tại điểm B (nằm cùng một phía bên trong góc phần tư xOy) đều vuông góc mặt phẳng và CÙNG CHIỀU nhau.${SOLEQ(`H_B = 2·H_Ox = 2·${FR("I", "4πd")}(sin 45° + sin 90°) = ${FR("20", `2·3,14·${FR("0,10", SQ("2"))}`)}·(${FR(SQ("2"), "2")} + 1) ≈ 76,9 A/m`)}`
    ],
    trap: "Quên nhân 1/2 cho nửa tia vô hạn (dùng nhầm I/(2πd) thay vì I/(4πd)) ở câu a!",
    answer: `a) H_A ≈ 79,6 A/m<br/>b) H_B ≈ 76,9 A/m`
  },
  {
    id: "4.13",
    chapter: 3,
    pattern: "Dạng 8: Vòng dây & Cung tròn",
    slideId: "S3-3",
    sourceOrigin: `Từ <b>Slide 3.3</b>: Chia vòng dây tròn bán kính R mang dòng I thành vi phân dl⃗, áp dụng Biot–Savart rồi chiếu dọc trục đối xứng (thành phần vuông góc trục tự triệt tiêu từng cặp đối xứng) thu được: ${SOLEQ(`B(h) = ${FR("μ₀·I·R²", "2(R² + h²)^(3/2)")}   ⇒   Tại tâm (h = 0): B_O = ${FR("μ₀·I", "2R")}`)}`,
    statement: "Trên một vòng dây dẫn bán kính R = 10 cm có dòng điện cường độ I = 1 A chạy qua. Tìm cảm ứng từ B: a) Tại tâm O của vòng dây; b) Tại một điểm trên trục của vòng dây và cách tâm O một đoạn h = 10 cm.",
    svg: SVG(`
      <ellipse cx="95" cy="92" rx="22" ry="62" fill="#eff6ff" fill-opacity="0.45" stroke="#dc2626" stroke-width="2.6"/>
      <line x1="50" y1="92" x2="355" y2="92" stroke="#64748b" stroke-dasharray="4,2" stroke-width="1.4"/>
      <line x1="95" y1="92" x2="95" y2="30" stroke="#475569" stroke-width="1.5"/>
      <text x="86" y="64" text-anchor="end" font-size="11" font-weight="700" fill="#dc2626">R = 10 cm</text>
      <circle cx="95" cy="30" r="3.5" fill="#dc2626"/>
      <text x="95" y="21" text-anchor="middle" font-size="10.5" font-weight="700" fill="#dc2626">dl⃗</text>
      <line x1="95" y1="30" x2="245" y2="92" stroke="#2563eb" stroke-dasharray="4,2" stroke-width="1.8"/>
      <text x="176" y="52" font-size="11" font-weight="700" fill="#2563eb">r = √(R² + h²)</text>
      <path d="M 215 92 A 30 30 0 0 1 217 80" fill="none" stroke="#2563eb" stroke-width="1.4"/>
      <text x="206" y="83" text-anchor="end" font-size="11" font-weight="700" fill="#2563eb">α</text>
      <circle cx="95" cy="92" r="3.5" fill="#0f172a"/>
      <text x="82" y="106" font-size="11.5" font-weight="700">O</text>
      <line x1="95" y1="92" x2="146" y2="92" stroke="#1d4ed8" stroke-width="2.4" marker-end="url(#e413B)"/>
      <text x="132" y="110" font-size="11" font-weight="700" fill="#1d4ed8">B⃗_O</text>
      <circle cx="245" cy="92" r="4" fill="#059669"/>
      <text x="242" y="110" text-anchor="middle" font-size="11.5" font-weight="800" fill="#059669">M</text>
      <line x1="245" y1="92" x2="310" y2="92" stroke="#059669" stroke-width="2.6" marker-end="url(#e413G)"/>
      <text x="304" y="82" font-size="11.5" font-weight="700" fill="#059669">B⃗_M</text>
      <line x1="245" y1="92" x2="275" y2="42" stroke="#7c3aed" stroke-width="1.8" marker-end="url(#e413P)"/>
      <text x="282" y="45" font-size="11" font-weight="700" fill="#7c3aed">dB⃗</text>
      <line x1="95" y1="142" x2="245" y2="142" stroke="#94a3b8" stroke-width="1.3"/>
      <text x="170" y="137" text-anchor="middle" font-size="11" fill="#475569">h = 10 cm</text>
      <text x="190" y="172" text-anchor="middle" font-size="10.5" fill="#475569">Thành phần dB⃗_⊥ trục triệt tiêu; chỉ giữ dB_x = dB·sin α</text>
      <defs>
        <marker id="e413B" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#1d4ed8"/></marker>
        <marker id="e413G" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#059669"/></marker>
        <marker id="e413P" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#7c3aed"/></marker>
      </defs>
    `, 380, 184, "Hình 4.13: Tích phân phần tử dl⃗ quanh vòng dây tròn trên trục tại M"),
    hint: "Áp dụng công thức Biot–Savart tích phân cho từng phần tử dl quanh chu vi 2πR trên trục vòng dây!",
    steps: [
      `<b>Đổi đơn vị chuẩn SI &amp; thiết lập biểu thức tổng quát:</b><br/>R = 10 cm = 0,1 m; h = 10 cm = 0,1 m.<br/>Xét phần tử dòng dl⃗ cách điểm M khoảng r = ${SQ("R² + h²")}. Do tính đối xứng trục tròn, mọi thành phần dB⃗_⊥ vuông góc trục đều tự triệt tiêu từng cặp đối xứng, chỉ còn lại thành phần dọc trục sin α = ${FR("R", "r")}:${SOLEQ(`B(h) = ${INT("0", "2πR", `${FR("μ₀·I·dl", "4π r²")} · ${FR("R", "r")}`)} = ${FR("μ₀·I·R²", "2(R² + h²)^(3/2)")}`)}`,
      `<b>a) Tại tâm vòng dây (h = 0):</b>${SOLEQ(`B_O = ${FR("μ₀·I", "2R")} = ${FR("4 · 3,14·10⁻⁷ · 1", "2 · 0,1")} = 6,28·10⁻⁶ T`)}`,
      `<b>b) Tại điểm M trên trục cách tâm h = R = 0,1 m:</b><br/>Thay h = R vào công thức tổng quát:${SOLEQ(`B_M = ${FR("μ₀·I·R²", "2(2R²)^(3/2)")} = ${FR("B_O", `2${SQ("2")}`)} = ${FR("6,28·10⁻⁶", "2,828")} ≈ 2,22·10⁻⁶ T`)}`
    ],
    trap: "Quên lũy thừa 3/2 ở mẫu số (R² + h²)^(3/2) khi tính cảm ứng từ trên trục!",
    answer: `a) B_O = 6,28·10⁻⁶ T<br/>b) B_M ≈ 2,22·10⁻⁶ T`
  },
  {
    id: "4.14",
    chapter: 3,
    pattern: "Dạng 8: Vòng dây & Cung tròn",
    slideId: "S3-3",
    sourceOrigin: `Từ <b>Slide 3.3</b>: Cảm ứng từ tại tâm cung tròn bán kính R góc ở tâm α (rad) mang dòng I là: ${SOLEQ(`H_cung = ${FR("I·α", "4πR")}`)} Kết hợp công thức dây thẳng có đường kéo dài qua điểm xét (H_dây = 0) và định luật Ohm cho hai nhánh mắc song song.`,
    statement: "Người ta nối hai điểm A, B của một vòng dây dẫn kín hình tròn đồng chất với hai cực của nguồn điện. Phương của các dây nối đi qua tâm của vòng dây, chiều dài của chúng coi như lớn vô cùng (Hình 4–14). Xác định cường độ từ trường tại tâm của vòng dây.",
    svg: SVG(`
      <line x1="36" y1="158" x2="108" y2="112" stroke="#0f172a" stroke-width="2.6" marker-end="url(#e414K)"/>
      <line x1="108" y1="112" x2="155" y2="82" stroke="#94a3b8" stroke-dasharray="3,2" stroke-width="1.4"/>
      <line x1="202" y1="52" x2="155" y2="82" stroke="#94a3b8" stroke-dasharray="3,2" stroke-width="1.4"/>
      <line x1="202" y1="52" x2="270" y2="10" stroke="#0f172a" stroke-width="2.6" marker-end="url(#e414K)"/>
      <path d="M 108 112 A 55 55 0 0 1 202 52" fill="none" stroke="#2563eb" stroke-width="2.8"/>
      <path d="M 108 112 A 55 55 0 0 0 202 52" fill="none" stroke="#dc2626" stroke-width="2.8"/>
      <circle cx="155" cy="82" r="3.5" fill="#0f172a"/>
      <text x="150" y="72" font-size="11.5" font-weight="800">O</text>
      <text x="95" y="106" text-anchor="end" font-size="11.5" font-weight="800">A</text>
      <text x="212" y="62" font-size="11.5" font-weight="800">B</text>
      <text x="58" y="132" font-size="11.5" font-weight="700">I</text>
      <text x="246" y="34" font-size="11.5" font-weight="700">I</text>
      <text x="115" y="34" font-size="11.5" font-weight="700" fill="#2563eb">Cung 1: I₁ (α₁)</text>
      <text x="148" y="156" text-anchor="middle" font-size="11.5" font-weight="700" fill="#dc2626">Cung 2: I₂ (α₂)</text>
      <rect x="242" y="74" width="130" height="84" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
      <text x="307" y="95" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">Dây nối qua O → H = 0</text>
      <text x="307" y="118" text-anchor="middle" font-size="10.5" font-weight="700" fill="#2563eb">U_AB = I₁R₁ = I₂R₂</text>
      <text x="307" y="142" text-anchor="middle" font-size="10.5" font-weight="700" fill="#059669">⇒ I₁α₁ = I₂α₂ → H_O = 0</text>
      <defs><marker id="e414K" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#0f172a"/></marker></defs>
    `, 380, 175, "Hình 4–14: Dòng rẽ làm hai cung song song giữa A, B còn dây nối nguồn có phương đi qua tâm O"),
    hint: "1) Phương hai dây nối đi qua tâm O ⇒ H_nối = 0; 2) Hai cung song song cùng U_AB nên I₁α₁ = I₂α₂ ⇒ H₁ = H₂ ngược chiều triệt tiêu!",
    steps: [
      `<b>Phân tích theo nguyên lý chồng chất từ trường:</b><br/>Cường độ từ trường tổng hợp tại tâm O gồm 4 đóng góp: hai dây dẫn nối nguồn và hai cung tròn A₁B (góc ở tâm α₁), A₂B (góc ở tâm α₂):${SOLEQ(`H⃗_O = H⃗_nối1 + H⃗_nối2 + H⃗₁ + H⃗₂`)}`,
      `<b>Đóng góp của hai dây nối nguồn:</b><br/>Vì phương của hai dây nối đều đi qua tâm O nên mọi phần tử dòng dl⃗ trên dây nối hợp với véctơ vị trí r⃗ tới tâm O góc 0° hoặc 180° (sin θ = 0) ⇒ H⃗_nối1 = H⃗_nối2 = 0⃗.`,
      `<b>Áp dụng tính chất hai cung song song:</b><br/>Hai cung AB mắc song song giữa cùng hai nút A, B nên có chung hiệu điện thế U_AB:<br/>U_AB = I₁·R₁ = I₂·R₂.<br/>Vì dây đồng chất, tiết diện đều nên điện trở tỉ lệ thuận với chiều dài cung L = R_cung·α ⇒ R₁/R₂ = α₁/α₂:${SOLEQ(`I₁·α₁ = I₂·α₂   (1)`)}`,
      `<b>So sánh độ lớn &amp; chiều hai véctơ từ trường cung tròn tại tâm O:</b><br/>Độ lớn tại tâm do hai cung gây ra là:${SOLEQ(`H₁ = ${FR("I₁·α₁", "4πR_cung")}   ;     H₂ = ${FR("I₂·α₂", "4πR_cung")}`)}Từ (1) suy ra H₁ = H₂. Dùng quy tắc nắm tay phải nhận thấy dòng I₁ (quay cùng chiều kim đồng hồ quanh O → đi VÀO ⊗) và I₂ (quay ngược chiều → đi RA ⊙) tạo ra hai véctơ H⃗₁ ↑↓ H⃗₂ ⇒ H⃗_O = H⃗₁ + H⃗₂ = 0⃗.`
    ],
    trap: "Nghĩ sai rằng cung ngắn (điện trở nhỏ, dòng mạnh hơn) sẽ thắng cung dài dòng yếu!",
    answer: `H_O = 0 (tại mọi vị trí mắc hai điểm A, B trên vòng)`
  },
  {
    id: "4.17",
    chapter: 3,
    pattern: "Dạng 8: Hai vòng dây đồng trục",
    slideId: "S3-3",
    sourceOrigin: `Từ <b>Slide 3.3</b>: Trên trục một vòng dây bán kính r₀, tại điểm cách tâm khoảng x: ${SOLEQ(`B(x) = ${FR("μ₀·I·r₀²", "2(r₀² + x²)^(3/2)")}`)} Áp dụng chồng chất B⃗ = B⃗₁ + B⃗₂ cho hai trường hợp cùng chiều và ngược chiều.`,
    statement: "Hai vòng dây dẫn giống nhau bán kính r₀ = 10 cm đặt đồng trục và mặt phẳng của chúng cách nhau một đoạn a = 20 cm (dòng I). Tìm cảm ứng từ tại tâm mỗi vòng và tại điểm giữa đoạn nối tâm trong 2 trường hợp: a) Dòng cùng chiều; b) Dòng ngược chiều.",
    svg: SVG(`
      <ellipse cx="95" cy="86" rx="18" ry="52" fill="#fee2e2" fill-opacity="0.35" stroke="#dc2626" stroke-width="2.6"/>
      <ellipse cx="285" cy="86" rx="18" ry="52" fill="#eff6ff" fill-opacity="0.45" stroke="#2563eb" stroke-width="2.6"/>
      <line x1="35" y1="86" x2="350" y2="86" stroke="#64748b" stroke-dasharray="4,2"/>
      <line x1="95" y1="86" x2="95" y2="34" stroke="#dc2626" stroke-width="1.5"/>
      <text x="86" y="60" text-anchor="end" font-size="11" font-weight="700" fill="#dc2626">r₀=10 cm</text>
      <circle cx="95" cy="86" r="3.5" fill="#dc2626"/>
      <text x="95" y="152" text-anchor="middle" font-size="11.5" font-weight="800" fill="#dc2626">O₁</text>
      <circle cx="285" cy="86" r="3.5" fill="#2563eb"/>
      <text x="285" y="152" text-anchor="middle" font-size="11.5" font-weight="800" fill="#2563eb">O₂</text>
      <circle cx="190" cy="86" r="4" fill="#059669"/>
      <text x="190" y="72" text-anchor="middle" font-size="12" font-weight="800" fill="#059669">M</text>
      <line x1="190" y1="86" x2="236" y2="86" stroke="#dc2626" stroke-width="2.2" marker-end="url(#e417R)"/>
      <text x="225" y="76" font-size="11" font-weight="700" fill="#dc2626">B⃗₁</text>
      <line x1="190" y1="100" x2="236" y2="100" stroke="#2563eb" stroke-width="2" stroke-dasharray="3,2" marker-end="url(#e417B)"/>
      <text x="225" y="114" font-size="10.5" font-weight="700" fill="#2563eb">B⃗₂ (a)</text>
      <line x1="95" y1="22" x2="285" y2="22" stroke="#475569" stroke-width="1.3"/>
      <text x="190" y="16" text-anchor="middle" font-size="11" font-weight="700" fill="#475569">Khoảng cách a = 20 cm</text>
      <text x="142" y="152" text-anchor="middle" font-size="10.5" fill="#475569">a/2 = 10 cm</text>
      <text x="238" y="152" text-anchor="middle" font-size="10.5" fill="#475569">a/2 = 10 cm</text>
      <text x="190" y="172" text-anchor="middle" font-size="10.5" fill="#475569">Trường hợp (b): I ngược chiều → B⃗₂ đảo hướng sang trái</text>
      <defs>
        <marker id="e417R" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#dc2626"/></marker>
        <marker id="e417B" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#2563eb"/></marker>
      </defs>
    `, 380, 184, "Hình 4.17: Chồng chất từ trường của hai vòng dây đồng trục bán kính r₀ = 10 cm"),
    hint: "Tính B_tâm1 = μ₀I/(2r₀), B_xa = μ₀Ir₀²/[2(r₀²+a²)^(3/2)], và B_giữa1 = μ₀Ir₀²/[2(r₀²+(a/2)²)^(3/2)], rồi cộng nếu cùng chiều, trừ nếu ngược chiều!",
    steps: [
      `<b>Tính giá trị thành phần tại tâm mỗi vòng dây (ví dụ tại O₁):</b><br/>• Cảm ứng từ do chính vòng 1 gây ra tại tâm O₁:${SOLEQ(`B₁ = ${FR("μ₀·I", "2r₀")} = ${FR("4π·10⁻⁷ · I", "2 · 0,1")} ≈ 6,283·10⁻⁶·I  (T)`)}• Cảm ứng từ do vòng 2 (ở cách đoạn a = 0,20 m = 2r₀) gây ra tại tâm O₁:${SOLEQ(`B₂ = ${FR("μ₀·I·r₀²", "2(r₀² + a²)^(3/2)")} = ${FR("B₁", "5^(3/2)")} ≈ 0,562·10⁻⁶·I  (T)`)}`,
      `<b>Tính giá trị thành phần tại trung điểm M (cách mỗi vòng x = ${FR("a", "2")} = 0,10 m = r₀):</b><br/>Hai vòng giống nhau đặt đối xứng nên tạo cùng độ lớn tại M:${SOLEQ(`B_M1 = B_M2 = ${FR("μ₀·I·r₀²", "2(2r₀²)^(3/2)")} = ${FR("B₁", `2${SQ("2")}`)} ≈ 2,221·10⁻⁶·I  (T)`)}`,
      `<b>a) Khi hai dòng điện chạy CÙNG CHIỀU:</b><br/>Các véctơ B⃗₁ và B⃗₂ cùng hướng dọc trục đối xứng nên độ lớn cộng vào nhau:<br/>• Tại tâm mỗi vòng: B_tâm = B₁ + B₂ ≈ 6,283·10⁻⁶ I + 0,562·10⁻⁶ I ≈ 6,85·10⁻⁶·I (T).<br/>• Tại điểm giữa M: B_M = B_M1 + B_M2 ≈ 4,44·10⁻⁶·I (T).`,
      `<b>b) Khi hai dòng điện chạy NGƯỢC CHIỀU:</b><br/>Các véctơ B⃗₁ và B⃗₂ hướng ngược chiều nhau dọc trục:<br/>• Tại tâm mỗi vòng: B_tâm = |B₁ − B₂| ≈ 6,283·10⁻⁶ I − 0,562·10⁻⁶ I ≈ 5,72·10⁻⁶·I (T).<br/>• Tại điểm giữa M: B_M = B_M1 − B_M2 = 0 (T).`
    ],
    trap: "Quên đảo chiều khi xét trường hợp dòng ngược chiều hoặc quên lũy thừa 3/2!",
    answer: `a) Cùng chiều: B_tâm ≈ 6,85·10⁻⁶ I (T); B_giữa ≈ 4,44·10⁻⁶ I (T)<br/>b) Ngược chiều: B_tâm ≈ 5,72·10⁻⁶ I (T); B_giữa = 0`
  },
  {
    id: "4.20",
    chapter: 3,
    pattern: "Dạng 9: Từ thông, Định lý Ampere (Ống dây, Trụ)",
    slideId: "S3-4",
    sourceOrigin: `Từ <b>Slide 3.4 &amp; Slide 3.2</b>: Vì từ trường B(x) = ${FR("μ₀I", "2πx")} của dây thẳng không đều (giảm theo 1/x), không được dùng Φ = B·S mà phải chia diện tích thành dải hẹp dS = l·dx và lấy tích phân logarit: ${SOLEQ(`Φ = ${INT("S", "", "B⃗·dS⃗")} = ${INT("r", "r+l", `${FR("μ₀·I", "2πx")}·l dx`)}`)}`,
    statement: "Một khung dây hình vuông abcd mỗi cạnh l = 2 cm, đặt gần dòng điện thẳng dài vô hạn AB cường độ I = 30 A. Khung abcd và dây AB cùng nằm trong một mặt phẳng, cạnh ad song song dây AB và cách dây một đoạn r = 1 cm (Hình 4–15). Tính từ thông gửi qua khung dây.",
    svg: SVG(`
      <line x1="80" y1="20" x2="80" y2="165" stroke="#dc2626" stroke-width="3.2" marker-end="url(#e420R)"/>
      <text x="68" y="28" text-anchor="end" font-size="11.5" font-weight="800" fill="#dc2626">B</text>
      <text x="68" y="96" text-anchor="end" font-size="11.5" font-weight="800" fill="#dc2626">I = 30 A</text>
      <text x="68" y="160" text-anchor="end" font-size="11.5" font-weight="800" fill="#dc2626">A</text>
      <line x1="80" y1="165" x2="345" y2="165" stroke="#475569" stroke-width="1.5" marker-end="url(#e420K)"/>
      <text x="352" y="169" font-size="12" font-weight="700" fill="#475569">x</text>
      <rect x="135" y="42" width="110" height="104" fill="#eff6ff" stroke="#1d4ed8" stroke-width="2.2"/>
      <rect x="178" y="42" width="14" height="104" fill="#60a5fa" fill-opacity="0.55" stroke="#2563eb" stroke-width="1.4"/>
      <text x="185" y="33" text-anchor="middle" font-size="11.5" font-weight="800" fill="#2563eb">dx</text>
      <text x="128" y="38" text-anchor="end" font-size="11.5" font-weight="700">a</text>
      <text x="252" y="38" font-size="11.5" font-weight="700">b</text>
      <text x="252" y="152" font-size="11.5" font-weight="700">c</text>
      <text x="128" y="152" text-anchor="end" font-size="11.5" font-weight="700">d</text>
      <text x="218" y="96" text-anchor="middle" font-size="12" font-weight="700" fill="#dc2626">B⃗(x) ⊗</text>
      <text x="256" y="96" font-size="11.5" font-weight="700" fill="#1d4ed8">l = 2 cm</text>
      <line x1="80" y1="120" x2="185" y2="120" stroke="#059669" stroke-width="1.6"/>
      <text x="110" y="114" text-anchor="middle" font-size="11" font-weight="700" fill="#059669">x</text>
      <text x="108" y="179" text-anchor="middle" font-size="10.5" fill="#475569">r = 1 cm</text>
      <text x="190" y="188" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1d4ed8">Cận tích phân: x = r → r + l = 3 cm</text>
      <defs>
        <marker id="e420R" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#dc2626"/></marker>
        <marker id="e420K" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#475569"/></marker>
      </defs>
    `, 380, 196, "Hình 4–15: Chia khung vuông thành các dải vi phân hẹp dS = l·dx song song dây AB"),
    hint: "Vì B(x) thay đổi theo 1/x, chia khung vuông thành dải hẹp song song dây rộng dx, dài l ⇒ dΦ = [μ₀I/(2πx)]·l dx rồi tích phân từ r đến r+l.",
    steps: [
      `<b>Chọn trục tọa độ &amp; viết biểu thức từ trường theo vị trí:</b><br/>Chọn trục Ox nằm trong mặt phẳng khung, vuông góc và hướng ra xa dây AB. Tại điểm cách dây khoảng x (r ≤ x ≤ r + l), cảm ứng từ do dây thẳng dài vô hạn gây ra vuông góc mặt phẳng khung (đi VÀO ⊗):${SOLEQ(`B(x) = ${FR("μ₀·I", "2πx")}`)}`,
      `<b>Chia khung thành các dải chữ nhật vi phân:</b><br/>Cắt khung vuông thành các dải vô cùng hẹp song song với dây AB, chiều dài l, bề rộng dx ⇒ diện tích dải là dS = l·dx.<br/>Chọn chiều pháp tuyến n⃗ cùng chiều B⃗, từ thông gửi qua một dải là:${SOLEQ(`dΦ = B(x)·dS = ${FR("μ₀·I", "2πx")}·l dx`)}`,
      `<b>Lấy tích phân từ cạnh gần (x₁ = r = 1 cm) đến cạnh xa (x₂ = r + l = 3 cm):</b>${SOLEQ(`Φ = ${INT("r", "r+l", `${FR("μ₀·I·l", "2πx")} dx`)} = ${FR("μ₀·I·l", "2π")} · ln${FR("r + l", "r")}`)}`,
      `<b>Thay số chuẩn SI (l = 0,02 m; ${FR("μ₀", "2π")} = 2·10⁻⁷; ${FR("r+l", "r")} = 3):</b>${SOLEQ(`Φ = 2·10⁻⁷ · 30 · 0,02 · ln 3 = 1,2·10⁻⁷ · 1,0986 ≈ 1,32·10⁻⁷ Wb`)}`
    ],
    trap: "Lấy nhầm cận trên tích phân là l = 2 cm thay vì r + l = 3 cm!",
    answer: `Φ ≈ 1,32·10⁻⁷ Wb`
  },
  {
    id: "4.21",
    chapter: 3,
    pattern: "Dạng 9: Từ thông khung quay",
    slideId: "S3-4",
    sourceOrigin: `Từ <b>Slide 3.4</b>: Từ thông gửi qua khung diện tích S quay đều với tốc độ góc ω = 2πn trong từ trường đều B = μ₀H là hàm điều hòa theo góc hợp với pháp tuyến: ${SOLEQ(`Φ(t) = B·S·cos(n⃗, B⃗) = Φ_max·cos(ωt + α₀)`)}`,
    statement: "Cho một khung dây phẳng diện tích S = 16 cm² quay trong một từ trường đều với vận tốc n = 2 vòng/s. Trục quay nằm trong mặt phẳng khung và vuông góc các đường sức từ trường. Cường độ từ trường bằng H = 7,96·10⁴ A/m (không khí). Tìm: a) Sự phụ thuộc của từ thông theo thời gian t; b) Giá trị lớn nhất của từ thông.",
    svg: SVG(`
      <line x1="32" y1="62" x2="345" y2="62" stroke="#059669" stroke-width="1.6" marker-end="url(#e421G)"/>
      <line x1="32" y1="96" x2="345" y2="96" stroke="#059669" stroke-width="2.1" marker-end="url(#e421G)"/>
      <line x1="32" y1="130" x2="345" y2="130" stroke="#059669" stroke-width="1.6" marker-end="url(#e421G)"/>
      <text x="345" y="86" text-anchor="end" font-size="11.5" font-weight="800" fill="#059669">B⃗ = μ₀H⃗</text>
      <ellipse cx="180" cy="96" rx="58" ry="28" fill="#eff6ff" fill-opacity="0.82" stroke="#1d4ed8" stroke-width="2.4" transform="rotate(35 180 96)"/>
      <line x1="180" y1="22" x2="180" y2="165" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="4,2"/>
      <text x="180" y="16" text-anchor="middle" font-size="11.5" font-weight="800" fill="#dc2626">Trục quay ω = 2πn = 4π rad/s</text>
      <line x1="180" y1="96" x2="236" y2="42" stroke="#0f172a" stroke-width="2.4" marker-end="url(#e421K)"/>
      <text x="244" y="42" font-size="12" font-weight="800" fill="#0f172a">n⃗</text>
      <path d="M 218 96 A 38 38 0 0 0 207 69" fill="none" stroke="#dc2626" stroke-width="1.6"/>
      <text x="226" y="76" font-size="11" font-weight="700" fill="#dc2626">α = ωt</text>
      <text x="108" y="114" text-anchor="end" font-size="11" font-weight="700" fill="#1d4ed8">Khung S = 16 cm²</text>
      <text x="180" y="180" text-anchor="middle" font-size="10.5" fill="#475569">Lưu ý: Góc trong cos là góc hợp giữa pháp tuyến n⃗ và B⃗</text>
      <defs>
        <marker id="e421G" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#059669"/></marker>
        <marker id="e421K" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#0f172a"/></marker>
      </defs>
    `, 380, 188, "Hình 4.21: Khung phẳng diện tích S quay quanh trục vuông góc đường sức từ"),
    hint: "Đổi H sang B = μ₀·H (≈ 0,10 T), đổi S = 16·10⁻⁴ m², và ω = 2πn = 4π rad/s!",
    steps: [
      `<b>Đổi đơn vị SI &amp; tính cảm ứng từ B từ H:</b><br/>• Diện tích khung: S = 16 cm² = 16·10⁻⁴ m².<br/>• Cảm ứng từ trong không khí (μ ≈ 1):${SOLEQ(`B = μ₀·H = 4·3,14·10⁻⁷ · 7,96·10⁴ ≈ 0,10 T`)}• Tốc độ góc quay: ω = 2π·n = 2π · 2 = 4π rad/s.`,
      `<b>b) Giá trị cực đại của từ thông qua khung:</b><br/>Từ thông đạt cực đại khi mặt phẳng khung vuông góc đường sức (n⃗ ∥ B⃗, cos α = 1):${SOLEQ(`Φ_max = B·S = 0,10 · 16·10⁻⁴ = 1,6·10⁻⁴ Wb`)}`,
      `<b>a) Biểu thức từ thông theo thời gian t:</b><br/>Gọi α₀ là góc giữa pháp tuyến n⃗ và B⃗ tại t = 0. Tại thời điểm t bất kì, góc này bằng α(t) = ωt + α₀:${SOLEQ(`Φ(t) = B·S·cos(ωt + α₀) = 1,6·10⁻⁴ · cos(4πt + α₀)  (Wb)`)}Nếu chọn gốc thời gian t = 0 lúc mặt khung vuông góc B⃗ (α₀ = 0) thì: Φ(t) = 1,6·10⁻⁴ cos(4πt) Wb.`
    ],
    trap: "Quên nhân hằng số μ₀ = 4π·10⁻⁷ để đổi từ H (A/m) sang B (T)!",
    answer: `a) Φ(t) = 1,6·10⁻⁴ cos(4πt + α₀) Wb (chọn α₀ = 0 ⇒ 1,6·10⁻⁴ cos(4πt) Wb)<br/>b) Φ_max = 1,6·10⁻⁴ Wb`
  },
  {
    id: "4.23",
    chapter: 3,
    pattern: "Dạng 9: Định lý Ampere cho dây trụ đặc",
    slideId: "S3-5",
    sourceOrigin: `Từ <b>Slide 3.5</b>: Định lý dòng toàn phần Ampere cho vòng kín (C) đồng trục dây trụ bán kính r: ${SOLEQ(`${OINT("C", "H⃗·dl⃗")} = H·2πr = ∑I_xuyên`)} Bên trong dây dẫn đặc (r < R), dòng điện xuyên qua tỉ lệ với diện tích tiết diện hình tròn bán kính r.`,
    statement: "Cho một dòng điện I = 5 A chạy qua một dây dẫn đặc hình trụ, bán kính tiết diện thẳng góc R = 2 cm (phân bố đều). Tính cường độ từ trường H tại hai điểm M₁ và M₂ cách trục dây lần lượt là r₁ = 1 cm, r₂ = 5 cm.",
    svg: SVG(`
      <circle cx="105" cy="94" r="78" fill="none" stroke="#059669" stroke-dasharray="5,3" stroke-width="2.2"/>
      <circle cx="105" cy="94" r="50" fill="#fee2e2" stroke="#dc2626" stroke-width="2.4"/>
      <circle cx="105" cy="94" r="26" fill="none" stroke="#2563eb" stroke-dasharray="3,2" stroke-width="2"/>
      <circle cx="105" cy="94" r="3" fill="#0f172a"/>
      <line x1="105" y1="94" x2="128" y2="82" stroke="#2563eb" stroke-width="1.6"/>
      <text x="118" y="82" font-size="10.5" font-weight="700" fill="#2563eb">r₁</text>
      <line x1="105" y1="94" x2="146" y2="122" stroke="#dc2626" stroke-width="1.6"/>
      <text x="128" y="120" font-size="10.5" font-weight="700" fill="#dc2626">R</text>
      <line x1="105" y1="94" x2="62" y2="30" stroke="#059669" stroke-width="1.6"/>
      <text x="72" y="54" font-size="10.5" font-weight="700" fill="#059669">r₂</text>
      <circle cx="131" cy="94" r="3" fill="#2563eb"/>
      <circle cx="183" cy="94" r="3" fill="#059669"/>
      <text x="208" y="42" font-size="11.5" font-weight="700" fill="#059669">C₂ (r₂ = 5 cm > R): ∑I_in = I</text>
      <text x="208" y="76" font-size="11.5" font-weight="700" fill="#dc2626">Dây đặc R = 2 cm (j = I / πR²)</text>
      <text x="208" y="110" font-size="11.5" font-weight="700" fill="#2563eb">C₁ (r₁ = 1 cm < R): I_in = I(r₁/R)²</text>
      <text x="208" y="144" font-size="11" font-weight="700" fill="#475569">Ampere: H·2πr = ∑I_in</text>
    `, 380, 184, "Hình 4.23: Mặt cắt ngang dây dẫn trụ đặc và hai vòng Ampere C₁ (trong) & C₂ (ngoài)"),
    hint: "Áp dụng Định lý Ampere ∮ H⃗·dl⃗ = ∑I_in cho vòng tròn bán kính r₁ < R (chỉ lấy dòng phần diện tích r₁²/R²) và vòng r₂ > R (lấy cả I).",
    steps: [
      `<b>Thiết lập vòng kín Ampere (C):</b><br/>Do tính đối xứng trụ, chọn đường cong kín (C) là đường tròn đồng trục bán kính r nằm vuông góc với dây dẫn ⇒ H⃗ tiếp tuyến với (C) và không đổi về độ lớn trên (C):${SOLEQ(`${OINT("C", "H⃗·dl⃗")} = H·2πr = ∑I_xuyên`)}`,
      `<b>Tại điểm M₁ nằm BÊN TRONG dây dẫn (r₁ = 1 cm = 0,01 m < R = 0,02 m):</b><br/>Vì dòng điện phân bố đều qua tiết diện với mật độ j = ${FR("I", "πR²")}, cường độ dòng xuyên qua hình tròn bán kính r₁ là:${SOLEQ(`I_in = j · πr₁² = I·${FR("r₁²", "R²")}`)}Thay vào định lý Ampere:${SOLEQ(`H₁·2πr₁ = I·${FR("r₁²", "R²")}  ⇒  H₁ = ${FR("I·r₁", "2πR²")} = ${FR("5 · 0,01", "2 · 3,14 · 0,02²")} ≈ 19,9 A/m`)}`,
      `<b>Tại điểm M₂ nằm BÊN NGOÀI dây dẫn (r₂ = 5 cm = 0,05 m > R):</b><br/>Vòng tròn (C₂) bao trọn toàn bộ tiết diện dây nên ∑I_xuyên = I:${SOLEQ(`H₂·2πr₂ = I  ⇒  H₂ = ${FR("I", "2πr₂")} = ${FR("5", "2 · 3,14 · 0,05")} ≈ 15,9 A/m`)}`
    ],
    trap: "Quên tỷ lệ diện tích (r₁²/R²) mà dùng nhầm công thức ngoài dây cho điểm M₁ bên trong dây!",
    answer: `H₁ ≈ 19,9 A/m<br/>H₂ ≈ 15,9 A/m`
  },
  {
    id: "4.24",
    chapter: 3,
    pattern: "Dạng 9: Cáp đồng trục & Định lý Ampere",
    slideId: "S3-5",
    sourceOrigin: `Từ <b>Slide 3.5 &amp; Slide 3.4</b>: Áp dụng định lý Ampere ∮B⃗·dl⃗ = μ₀∑I_xuyên theo bán kính r cho từng vùng không gian cáp đồng trục, sau đó tích phân dΦ/l = B(r) dr trong khoảng khe không khí [R₁, R₂].`,
    statement: "Một dòng điện I = 10 A chạy dọc theo thành của một ống mỏng hình trụ bán kính R₂ = 5 cm, sau đó chạy ngược lại qua một dây dẫn đặc bán kính R₁ = 1 mm đặt trùng trục ống. Tìm: a) Cảm ứng từ B tại r₁ = 6 cm và r₂ = 2 cm; b) Từ thông gây ra bởi 1 đơn vị chiều dài hệ thống (bỏ qua từ trường trong kim loại).",
    svg: SVG(`
      <circle cx="105" cy="94" r="76" fill="none" stroke="#64748b" stroke-dasharray="4,3" stroke-width="2"/>
      <circle cx="105" cy="94" r="56" fill="none" stroke="#2563eb" stroke-width="3.2"/>
      <circle cx="105" cy="94" r="34" fill="none" stroke="#059669" stroke-dasharray="3,2" stroke-width="2"/>
      <circle cx="105" cy="94" r="8" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>
      <circle cx="105" cy="94" r="2.2" fill="#dc2626"/>
      <line x1="105" y1="94" x2="152" y2="62" stroke="#2563eb" stroke-width="1.4"/>
      <text x="142" y="60" font-size="10.5" font-weight="700" fill="#2563eb">R₂</text>
      <circle cx="139" cy="94" r="2.8" fill="#059669"/>
      <circle cx="181" cy="94" r="2.8" fill="#64748b"/>
      <text x="196" y="40" font-size="11" font-weight="700" fill="#dc2626">Lõi R₁ = 1 mm (dòng về ⊙)</text>
      <text x="196" y="72" font-size="11" font-weight="700" fill="#059669">Khe r₂ = 2 cm: chỉ bọc lõi → B ≠ 0</text>
      <text x="196" y="104" font-size="11" font-weight="700" fill="#2563eb">Vỏ mỏng R₂ = 5 cm (dòng đi ⊗)</text>
      <text x="196" y="136" font-size="11" font-weight="700" fill="#475569">Ngoài r₁ = 6 cm: ∑I = +I − I = 0</text>
      <text x="196" y="164" font-size="10.5" fill="#475569">Từ thông 1 m chỉ nằm trong khe [R₁, R₂]</text>
    `, 380, 184, "Hình 4.24: Cáp đồng trục mang hai dòng ngược chiều có độ lớn bằng nhau"),
    hint: "Ngoài ống (r₁ = 6 cm) bao cả 2 dòng ngược chiều nên ∑I = 0 ⇒ B = 0! Trong khe r ∈ [R₁, R₂] chỉ bọc dòng lõi I, tích phân dΦ từ R₁ = 1 mm đến R₂ = 50 mm.",
    steps: [
      `<b>a) Chọn đường tròn đồng trục (C) bán kính r và áp dụng Định lý Ampere:</b>${SOLEQ(`B·2πr = μ₀·∑I_xuyên`)}• <b>Tại r₁ = 6 cm > R₂ = 5 cm (ngoài vỏ trụ):</b> Vòng Ampere bao cả dòng (+I) đi trên vỏ và dòng (−I) về trên lõi ⇒ ∑I_xuyên = I − I = 0 ⇒ <b>B(6 cm) = 0</b>.<br/>• <b>Tại r₂ = 2 cm (R₁ < r₂ < R₂, trong khe không khí):</b> Vòng Ampere chỉ bao dòng lõi I ⇒${SOLEQ(`B(2 cm) = ${FR("μ₀·I", "2πr₂")} = ${FR("2·10⁻⁷ · 10", "0,02")} = 10⁻⁴ T`)}`,
      `<b>b) Tính từ thông trên một đơn vị chiều dài (l = 1 m):</b><br/>Từ trường chỉ tồn tại trong khe giữa hai ống (R₁ ≤ r ≤ R₂). Cắt một dải dọc theo trục dài 1 m, bề rộng hướng kính dr ⇒ dS = 1·dr:${SOLEQ(`dΦ/l = B(r)·dr = ${FR("μ₀·I", "2πr")} dr`)}`,
      `<b>Lấy tích phân từ R₁ = 1 mm = 0,001 m đến R₂ = 5 cm = 0,05 m:</b>${SOLEQ(`${FR("Φ", "l")} = ${INT("R₁", "R₂", `${FR("μ₀·I", "2πr")} dr`)} = ${FR("μ₀·I", "2π")} · ln${FR("R₂", "R₁")} = 2·10⁻⁷ · 10 · ln${FR("0,05", "0,001")} = 2·10⁻⁶ · ln 50 ≈ 7,82·10⁻⁶ Wb/m`)}`
    ],
    trap: "Quên đổi R₁ = 1 mm sang 0,1 cm (hoặc 0,001 m) trước khi lập tỉ số R₂/R₁ = 50!",
    answer: `a) B(6 cm) = 0;  B(2 cm) = 10⁻⁴ T<br/>b) Φ/l ≈ 7,82·10⁻⁶ Wb/m`
  },
  {
    id: "4.29",
    chapter: 3,
    pattern: "Dạng 10: Lực từ Ampere & Công từ lực",
    slideId: "S3-6",
    sourceOrigin: `Từ <b>Slide 3.6</b>: Lực từ lên một đoạn dây dẫn bất kì đặt trong từ trường ĐỀU (B⃗ = const⃗) chỉ phụ thuộc véctơ L⃗ nối thẳng từ điểm đầu đến điểm cuối dây: ${SOLEQ(`F⃗ = ${INT("", "", "I[dl⃗ × B⃗]")} = I·[L⃗ × B⃗]`)}`,
    statement: "Trong một từ trường đều cảm ứng từ B = 0,1 T và trong mặt phẳng vuông góc đường sức, người ta đặt một dây dẫn uốn thành nửa vòng tròn. Dây dẫn dài s = 63 cm, có dòng điện I = 20 A chạy qua. Tìm lực tác dụng của từ trường lên dây dẫn.",
    svg: SVG(`
      <rect x="35" y="42" width="310" height="118" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
      <text x="62" y="64" font-size="12" fill="#64748b">⊗</text>
      <text x="115" y="64" font-size="12" fill="#64748b">⊗</text>
      <text x="265" y="64" font-size="12" fill="#64748b">⊗</text>
      <text x="318" y="64" font-size="12" fill="#64748b">⊗ B⃗ = 0,1 T</text>
      <text x="62" y="146" font-size="12" fill="#64748b">⊗</text>
      <text x="318" y="146" font-size="12" fill="#64748b">⊗</text>
      <path d="M 110 138 A 80 80 0 0 1 270 138" fill="none" stroke="#dc2626" stroke-width="3.2"/>
      <line x1="110" y1="138" x2="270" y2="138" stroke="#2563eb" stroke-dasharray="4,2" stroke-width="2" marker-end="url(#e429B)"/>
      <text x="190" y="128" text-anchor="middle" font-size="11.5" font-weight="700" fill="#2563eb">Véctơ dây cung L⃗ (dài 2R)</text>
      <line x1="190" y1="58" x2="190" y2="16" stroke="#059669" stroke-width="2.8" marker-end="url(#e429G)"/>
      <text x="200" y="28" font-size="12" font-weight="800" fill="#059669">F⃗ = I[L⃗ × B⃗]</text>
      <text x="112" y="92" text-anchor="end" font-size="11.5" font-weight="700" fill="#dc2626">I = 20 A</text>
      <text x="270" y="92" font-size="11.5" font-weight="700" fill="#dc2626">Cung s = πR</text>
      <text x="190" y="176" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">B⃗ đều ⇒ Chiều dài hiệu dụng L = 2R = 2s/π</text>
      <defs>
        <marker id="e429G" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#059669"/></marker>
        <marker id="e429B" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#2563eb"/></marker>
      </defs>
    `, 380, 186, "Hình 4.29: Thay thế cung tròn dòng điện bằng dây dẫn thẳng nối trực tiếp hai đầu mút"),
    hint: "Trong từ trường ĐỀU, lực từ tổng hợp lên dây uốn cong bằng lực từ lên đoạn thẳng nối 2 đầu mút L = 2R!",
    steps: [
      `<b>Chứng minh lực tổng hợp trong từ trường đều:</b><br/>Xét phần tử dl⃗ mang dòng I chịu lực vi phân dF⃗ = I·[dl⃗ × B⃗]. Vì cảm ứng từ B⃗ không đổi tại mọi điểm trên dây nên ta đưa được B⃗ ra ngoài dấu tích phân:${SOLEQ(`F⃗ = ${INT("cung", "", "I[dl⃗ × B⃗]")} = I·[(${INT("cung", "", "dl⃗")}) × B⃗] = I·[L⃗ × B⃗]`)}với L⃗ là véctơ nối thẳng từ đầu này đến đầu kia của nửa vòng tròn (chính là đường kính L = 2R).`,
      `<b>Tính đường kính hiệu dụng L = 2R từ chiều dài cung s = 0,63 m:</b>${SOLEQ(`s = πR  ⇒  L = 2R = ${FR("2s", "π")} = ${FR("2 · 0,63", "3,14")} ≈ 0,4013 m`)}`,
      `<b>Tính độ lớn lực từ:</b><br/>Do mặt phẳng dây vuông góc với đường sức (L⃗ ⊥ B⃗ ⇒ sin 90° = 1):${SOLEQ(`F = B · I · L = 0,1 · 20 · ${FR("2 · 0,63", "3,14")} ≈ 0,80 N`)}`
    ],
    trap: "Thay nhầm chiều dài cung cong s = 0,63 m vào công thức F = B·I·s thay vì L = 2s/π!",
    answer: `F ≈ 0,80 N`
  },
  {
    id: "4.33",
    chapter: 3,
    pattern: "Dạng 10: Lực tương tác từ & Mômen từ",
    slideId: "S3-6",
    sourceOrigin: `Từ <b>Slide 3.3 &amp; Slide 3.6</b>: Ở khoảng cách rất lớn l ≫ R, cuộn dây N vòng tương đương lưỡng cực từ mômen p_m = N·I·S gây từ trường B(x) ≈ ${FR("μ₀·p_m", "2πx³")}. Lực hút lên lưỡng cực thứ hai đặt đồng trục bằng đạo hàm thế năng: ${SOLEQ(`f = −${FR("dW_t", "dx")} = p_m·${FR("dB", "dx")}|_{x=l}`)}`,
    statement: "Hai cuộn dây điện nhỏ giống nhau đặt sao cho trục nằm trên cùng một đường thẳng, cách nhau l = 200 mm (l ≫ R). Số vòng mỗi cuộn N = 200 vòng, bán kính R = 10 mm, cùng dòng điện I = 0,1 A chạy qua. Tính lực tương tác f giữa các cuộn dây.",
    svg: SVG(`
      <line x1="25" y1="84" x2="355" y2="84" stroke="#64748b" stroke-dasharray="4,2"/>
      <ellipse cx="75" cy="84" rx="12" ry="34" fill="#fee2e2" fill-opacity="0.4" stroke="#dc2626" stroke-width="2.6"/>
      <ellipse cx="275" cy="84" rx="12" ry="34" fill="#eff6ff" fill-opacity="0.4" stroke="#2563eb" stroke-width="2.6"/>
      <line x1="75" y1="84" x2="128" y2="84" stroke="#dc2626" stroke-width="2.4" marker-end="url(#e433R)"/>
      <text x="108" y="72" text-anchor="middle" font-size="11.5" font-weight="800" fill="#dc2626">p⃗_m1</text>
      <line x1="275" y1="84" x2="328" y2="84" stroke="#2563eb" stroke-width="2.4" marker-end="url(#e433B)"/>
      <text x="308" y="72" text-anchor="middle" font-size="11.5" font-weight="800" fill="#2563eb">p⃗_m2</text>
      <line x1="260" y1="100" x2="215" y2="100" stroke="#059669" stroke-width="2.4" marker-end="url(#e433G)"/>
      <text x="235" y="118" text-anchor="middle" font-size="11.5" font-weight="800" fill="#059669">f⃗ (lực hút)</text>
      <line x1="75" y1="28" x2="275" y2="28" stroke="#475569" stroke-width="1.4"/>
      <text x="175" y="21" text-anchor="middle" font-size="11.5" font-weight="700" fill="#475569">l = 200 mm = 0,2 m  (l ≫ R)</text>
      <text x="75" y="138" text-anchor="middle" font-size="10.5" fill="#dc2626">N = 200 vòng; R = 10 mm</text>
      <text x="200" y="166" text-anchor="middle" font-size="11" font-weight="700" fill="#059669">B(x) ≈ μ₀p_m / (2πx³)   ⇒   f = 3μ₀p_m² / (2πl⁴)</text>
      <defs>
        <marker id="e433R" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#dc2626"/></marker>
        <marker id="e433B" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#2563eb"/></marker>
        <marker id="e433G" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#059669"/></marker>
      </defs>
    `, 380, 178, "Hình 4.33: Lực tương tác giữa hai lưỡng cực từ đồng trục ở khoảng cách xa l ≫ R"),
    hint: "Cuộn 1 có mômen từ p_m = N·I·πR², sinh từ trường dọc trục ở xa x ≫ R là B(x) ≈ μ₀p_m/(2πx³); lực hút lên cuộn 2 là f = p_m · |dB/dx| tại x = l.",
    steps: [
      `<b>Đổi đơn vị &amp; tính mômen từ p_m của mỗi cuộn dây:</b><br/>l = 200 mm = 0,2 m; R = 10 mm = 0,01 m.${SOLEQ(`p_m = N·I·πR² = 200 · 0,1 · 3,14 · (0,01)² = 6,28·10⁻³ A·m²`)}`,
      `<b>Biểu thức cảm ứng từ do cuộn 1 gây ra tại khoảng cách xa x ≫ R:</b>${SOLEQ(`B(x) = ${FR("N·μ₀·I·R²", "2(R² + x²)^(3/2)")} ≈ ${FR("N·μ₀·I·πR²", "2πx³")} = ${FR("μ₀·p_m", "2πx³")}`)}`,
      `<b>Tính lực tương tác lên cuộn dây thứ hai ở vị trí x = l:</b><br/>Vì cuộn 2 có kích thước rất nhỏ đặt dọc trục nên lực tác dụng bằng tích mômen từ với độ biến thiên từ trường dọc trục:${SOLEQ(`f = p_m·|${FR("dB", "dx")}|_{x=l} = p_m·|−${FR("3μ₀·p_m", "2π l⁴")}| = ${FR("3μ₀·p_m²", "2π l⁴")}`)}`,
      `<b>Thay số tính kết quả:</b>${SOLEQ(`f = ${FR("3 · 4·3,14·10⁻⁷ · (6,28·10⁻³)²", "2 · 3,14 · 0,2⁴")} = ${FR("6·10⁻⁷ · 3,944·10⁻⁵", "0,0016")} ≈ 1,48·10⁻⁸ N`)}`
    ],
    trap: "Quên lấy đạo hàm dB/dx hoặc nhầm l = 200 mm thành 2 cm!",
    answer: `f ≈ 1,48·10⁻⁸ N`
  },
  {
    id: "4.34",
    chapter: 3,
    pattern: "Dạng 10: Lực từ & Công quay khung cạnh dây thẳng",
    slideId: "S3-6",
    sourceOrigin: `Từ <b>Slide 3.6</b>: Hợp lực lên khung chữ nhật đặt đồng phẳng cạnh dây thẳng bằng hiệu lực trên hai cạnh song song dây; còn công cơ học quay khung bằng tích dòng khung với độ biến thiên từ thông qua khung: ${SOLEQ(`F = |F₁ − F₂|   ;     A = I₂·|ΔΦ|`)}`,
    statement: "Cạnh một dây dẫn thẳng dài có dòng điện I₁ = 30 A chạy, đặt một khung dây hình vuông dòng I₂ = 2 A cùng mặt phẳng. Khung quay được quanh trục đi qua điểm giữa hai cạnh đối diện song song với dây I₁, trục quay cách dây đoạn b = 20 mm. Mỗi cạnh khung dài a = 20 mm. Tìm: a) Lực f tác dụng lên khung; b) Công quay khung 180° quanh trục.",
    svg: SVG(`
      <line x1="65" y1="22" x2="65" y2="165" stroke="#dc2626" stroke-width="3.2" marker-end="url(#e434R)"/>
      <text x="54" y="92" text-anchor="end" font-size="11.5" font-weight="800" fill="#dc2626">I₁ = 30 A</text>
      <rect x="120" y="42" width="110" height="110" fill="#eff6ff" stroke="#1d4ed8" stroke-width="2.2"/>
      <line x1="175" y1="22" x2="175" y2="170" stroke="#059669" stroke-dasharray="4,2" stroke-width="2"/>
      <text x="175" y="16" text-anchor="middle" font-size="11" font-weight="700" fill="#059669">Trục quay ω</text>
      <line x1="120" y1="97" x2="82" y2="97" stroke="#dc2626" stroke-width="2.4" marker-end="url(#e434L)"/>
      <text x="95" y="88" text-anchor="middle" font-size="11.5" font-weight="800" fill="#dc2626">F⃗₁</text>
      <line x1="230" y1="97" x2="262" y2="97" stroke="#059669" stroke-width="2.4" marker-end="url(#e434G)"/>
      <text x="256" y="88" font-size="11.5" font-weight="800" fill="#059669">F⃗₂</text>
      <text x="132" y="72" font-size="10.5" font-weight="700" fill="#1d4ed8">I₂↑</text>
      <text x="218" y="124" text-anchor="end" font-size="10.5" font-weight="700" fill="#1d4ed8">I₂↓</text>
      <line x1="65" y1="176" x2="175" y2="176" stroke="#475569" stroke-width="1.3"/>
      <text x="120" y="189" text-anchor="middle" font-size="10.5" font-weight="700" fill="#475569">b = 20 mm</text>
      <text x="276" y="56" font-size="11" font-weight="700" fill="#dc2626">r₁ = 10 mm</text>
      <text x="276" y="82" font-size="11" font-weight="700" fill="#059669">r₂ = 30 mm</text>
      <text x="276" y="108" font-size="11" font-weight="700" fill="#1d4ed8">a = 20 mm</text>
      <text x="276" y="134" font-size="10.5" fill="#475569">Quay 180° → ΔΦ = 2Φ</text>
      <defs>
        <marker id="e434R" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#dc2626"/></marker>
        <marker id="e434L" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#dc2626"/></marker>
        <marker id="e434G" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#059669"/></marker>
      </defs>
    `, 380, 196, "Hình 4.34: Lực từ tác dụng lên hai cạnh đối xứng song song và công quay khung 180°"),
    hint: "Hai cạnh song song dây cách r₁ = b − a/2 = 10 mm và r₂ = b + a/2 = 30 mm. Từ thông đổi dấu khi quay 180° nên |ΔΦ| = 2Φ!",
    steps: [
      `<b>Xác định khoảng cách từ dây I₁ tới hai cạnh song song của khung:</b>${SOLEQ(`r₁ = b − ${FR("a", "2")} = 20 − 10 = 10 mm = 0,01 m   ;     r₂ = b + ${FR("a", "2")} = 20 + 10 = 30 mm = 0,03 m`)}`,
      `<b>a) Hợp lực từ tác dụng lên khung dây:</b><br/>• Hai cạnh trên và dưới vuông góc với dây I₁ chịu hai lực từ cùng độ lớn, ngược chiều nên tự triệt tiêu lẫn nhau.<br/>• Hai cạnh song song với dây I₁ mang dòng I₂ ngược chiều nhau nên chịu hai lực ngược chiều (F⃗₁ ↑↓ F⃗₂):${SOLEQ(`F = |F₁ − F₂| = ${FR("μ₀·I₁·I₂·a", "2π")}(${FR("1", "r₁")} − ${FR("1", "r₂")})`)}Thay số (${FR("μ₀", "2π")} = 2·10⁻⁷; a = 0,02 m):${SOLEQ(`F = 2·10⁻⁷ · 30 · 2 · 0,02 · (${FR("1", "0,01")} − ${FR("1", "0,03")}) = 2,4·10⁻⁷ · ${FR("200", "3")} = 1,6·10⁻⁵ N`)}`,
      `<b>b) Công quay khung một góc 180° quanh trục đối xứng:</b><br/>Tính từ thông gửi qua khung ở vị trí ban đầu (tương tự Bài 4.20):${SOLEQ(`Φ = ${FR("μ₀·I₁·a", "2π")} · ln${FR("r₂", "r₁")} = 2·10⁻⁷ · 30 · 0,02 · ln${FR("30", "10")} = 1,2·10⁻⁷ · ln 3 ≈ 1,318·10⁻⁷ Wb`)}Khi khung quay 180°, véctơ pháp tuyến n⃗ đảo ngược hướng nên từ thông biến thiên từ +Φ sang −Φ ⇒ |ΔΦ| = 2Φ:${SOLEQ(`A = I₂ · |ΔΦ| = 2 · 2 · 1,318·10⁻⁷ ≈ 5,27·10⁻⁷ J`)}`
    ],
    trap: "Quên nhân 2 ở độ biến thiên từ thông |ΔΦ| = 2Φ khi khung quay ngược 180°!",
    answer: `a) F = 1,6·10⁻⁵ N<br/>b) A ≈ 5,27·10⁻⁷ J`
  },
  {
    id: "4.35",
    chapter: 3,
    pattern: "Dạng 10: Công từ lực tách hai dây song song",
    slideId: "S3-6",
    sourceOrigin: `Từ <b>Slide 3.6</b>: Hai dòng song song cùng chiều I hút nhau với lực trên 1 m dài là ${FR("F", "l")} = ${FR("μ₀I²", "2πx")}. Công của ngoại lực thắng lực hút để tách dần hai dây từ r₀ ra 2r₀ bằng tích phân A/l = ${INT("r₀", "2r₀", "[F(x)/l] dx")}.`,
    statement: "Hai dây dẫn thẳng dài vô hạn đặt song song cách nhau một khoảng nào đó, dòng điện chạy qua hai dây bằng nhau và cùng chiều I. Tìm I biết muốn dịch chuyển các dây tới khoảng cách lớn gấp đôi lúc đầu thì tốn công A/l = 5,5·10⁻⁵ J/m (trên 1 m dài).",
    svg: SVG(`
      <line x1="85" y1="38" x2="85" y2="145" stroke="#dc2626" stroke-width="3" marker-end="url(#e435R)"/>
      <text x="72" y="54" text-anchor="end" font-size="12" font-weight="800" fill="#dc2626">I</text>
      <line x1="175" y1="38" x2="175" y2="145" stroke="#dc2626" stroke-width="3" marker-end="url(#e435R)"/>
      <text x="163" y="54" text-anchor="end" font-size="12" font-weight="800" fill="#dc2626">I</text>
      <line x1="265" y1="38" x2="265" y2="145" stroke="#94a3b8" stroke-dasharray="4,2" stroke-width="2.2"/>
      <text x="275" y="54" font-size="11" font-weight="700" fill="#64748b">Vị trí mới</text>
      <line x1="175" y1="86" x2="136" y2="86" stroke="#2563eb" stroke-width="2.2" marker-end="url(#e435B)"/>
      <text x="148" y="76" text-anchor="middle" font-size="11" font-weight="700" fill="#2563eb">F⃗_hút</text>
      <line x1="175" y1="112" x2="263" y2="112" stroke="#059669" stroke-width="2.4" marker-end="url(#e435G)"/>
      <text x="220" y="102" text-anchor="middle" font-size="11" font-weight="800" fill="#059669">Kéo ra 2r₀</text>
      <line x1="85" y1="158" x2="175" y2="158" stroke="#475569" stroke-width="1.3"/>
      <text x="130" y="170" text-anchor="middle" font-size="11" font-weight="700" fill="#475569">r₀</text>
      <line x1="85" y1="20" x2="265" y2="20" stroke="#059669" stroke-width="1.3"/>
      <text x="175" y="14" text-anchor="middle" font-size="11" font-weight="700" fill="#059669">2r₀</text>
      <defs>
        <marker id="e435R" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#dc2626"/></marker>
        <marker id="e435B" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#2563eb"/></marker>
        <marker id="e435G" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#059669"/></marker>
      </defs>
    `, 380, 178, "Hình 4.35: Ngoại lực thắng lực hút giữa hai dây dòng cùng chiều để tách từ r₀ ra 2r₀"),
    hint: "Hai dòng cùng chiều hút nhau lực F/l = μ₀I²/(2πx) ⇒ công kéo ra xa từ r₀ đến 2r₀ là tích phân ∫ [μ₀I²/(2πx)] dx = [μ₀I²/(2π)]·ln 2!",
    steps: [
      `<b>Viết công thức lực hút từ trường giữa hai dây tại khoảng cách x:</b>${SOLEQ(`${FR("F(x)", "l")} = ${FR("μ₀·I²", "2πx")}`)}`,
      `<b>Tính công cần thiết để tách khoảng cách từ r₀ ra 2r₀ trên 1 mét chiều dài:</b><br/>Công tối thiểu thắng lực hút bằng tích phân lực theo quãng đường dx:${SOLEQ(`${FR("A", "l")} = ${INT("r₀", "2r₀", `${FR("μ₀·I²", "2πx")} dx`)} = ${FR("μ₀·I²", "2π")} · ln${FR("2r₀", "r₀")} = ${FR("μ₀·I²", "2π")} · ln 2`)}Nhận xét: Giá trị công không phụ thuộc khoảng cách ban đầu r₀.`,
      `<b>Giải tìm cường độ dòng điện I:</b><br/>Thay ${FR("A", "l")} = 5,5·10⁻⁵ J/m và ${FR("μ₀", "2π")} = 2·10⁻⁷:${SOLEQ(`I² = ${FR("5,5·10⁻⁵", "2·10⁻⁷ · ln 2")} = ${FR("5,5·10⁻⁵", "2·10⁻⁷ · 0,69315")} ≈ 396,7  ⇒  I ≈ ${SQ("396,7")} ≈ 19,9 A ≈ 20 A`)}`
    ],
    trap: "Quên bình phương I trong F/l hoặc dùng sai hằng số 4·10⁻⁷ thay cho 2·10⁻⁷!",
    answer: `I ≈ 19,9 A (≈ 20 A)`
  },
  {
    id: "4.37",
    chapter: 3,
    pattern: "Dạng 10: Thế năng & Công quay khung dây",
    slideId: "S3-6",
    sourceOrigin: `Từ <b>Slide 3.6</b>: Một khung dây có mômen từ p_m = N·I·S đặt trong từ trường đều B⃗ có thế năng: ${SOLEQ(`W_t = −p⃗_m·B⃗ = −p_m·B·cos(n⃗, B⃗) = −I·Φ`)} Công của lực từ khi khung quay từ vị trí 1 sang 2 bằng độ giảm thế năng: A₁₂ = W_t1 − W_t2.`,
    statement: "Cuộn dây của một điện kế gồm 400 vòng có dạng khung chữ nhật dài 3 cm, rộng 2 cm, đặt trong từ trường đều B = 0,1 T, dòng I = 10⁻⁷ A. Hỏi: a) Thế năng khung dây tại Vị trí 1 (mặt phẳng khung song song đường sức) và Vị trí 2 (mặt phẳng khung hợp đường sức góc 90°); b) Công của lực điện từ khi quay từ vị trí 1 sang vị trí 2.",
    svg: SVG(`
      <line x1="190" y1="16" x2="190" y2="176" stroke="#cbd5e1" stroke-dasharray="4,3"/>
      <text x="100" y="24" text-anchor="middle" font-size="11.5" font-weight="800" fill="#dc2626">Vị trí 1: Khung ∥ B⃗</text>
      <line x1="32" y1="74" x2="165" y2="74" stroke="#059669" stroke-width="1.5" marker-end="url(#e437G)"/>
      <line x1="32" y1="120" x2="165" y2="120" stroke="#059669" stroke-width="1.5" marker-end="url(#e437G)"/>
      <text x="165" y="114" text-anchor="end" font-size="10.5" font-weight="700" fill="#059669">B⃗</text>
      <line x1="55" y1="96" x2="145" y2="96" stroke="#dc2626" stroke-width="3.2"/>
      <line x1="100" y1="96" x2="100" y2="44" stroke="#0f172a" stroke-width="2.2" marker-end="url(#e437K)"/>
      <text x="110" y="54" font-size="11" font-weight="800" fill="#0f172a">n⃗ ⊥ B⃗</text>
      <text x="100" y="146" text-anchor="middle" font-size="11" font-weight="700">θ₁ = 90°</text>
      <text x="100" y="166" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">W_t1 = 0 J</text>
      <text x="284" y="24" text-anchor="middle" font-size="11.5" font-weight="800" fill="#2563eb">Vị trí 2: Khung ⊥ B⃗</text>
      <line x1="210" y1="74" x2="352" y2="74" stroke="#059669" stroke-width="1.5" marker-end="url(#e437G)"/>
      <line x1="210" y1="120" x2="352" y2="120" stroke="#059669" stroke-width="1.5" marker-end="url(#e437G)"/>
      <text x="352" y="114" text-anchor="end" font-size="10.5" font-weight="700" fill="#059669">B⃗</text>
      <line x1="265" y1="54" x2="265" y2="132" stroke="#2563eb" stroke-width="3.2"/>
      <line x1="265" y1="96" x2="322" y2="96" stroke="#0f172a" stroke-width="2.2" marker-end="url(#e437K)"/>
      <text x="296" y="88" font-size="11" font-weight="800" fill="#0f172a">n⃗ ∥ B⃗</text>
      <text x="284" y="146" text-anchor="middle" font-size="11" font-weight="700">θ₂ = 0° (hoặc 180°)</text>
      <text x="284" y="166" text-anchor="middle" font-size="11" font-weight="700" fill="#2563eb">W_t2 = ∓ p_m·B</text>
      <defs>
        <marker id="e437G" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#059669"/></marker>
        <marker id="e437K" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#0f172a"/></marker>
      </defs>
    `, 380, 180, "Hình 4.37: Phân biệt góc giữa MẶT KHUNG với B⃗ và góc θ = (n⃗, B⃗) trong công thức thế năng"),
    hint: "Thế năng khung dây có dòng điện: W_t = −p_m·B·cos(n⃗, B⃗) = −I·Φ với p_m = N·I·S!",
    steps: [
      `<b>Tính diện tích và mômen từ của cuộn dây 400 vòng:</b><br/>• S = 0,03 · 0,02 = 6·10⁻⁴ m².<br/>• p_m = N·I·S = 400 · 10⁻⁷ · 6·10⁻⁴ = 2,4·10⁻⁸ A·m².<br/>⇒ Tích p_m·B = 2,4·10⁻⁸ · 0,1 = 2,4·10⁻⁹ J.`,
      `<b>a) Thế năng của khung tại hai vị trí theo W_t = −p_m·B·cos θ (với θ = (n⃗, B⃗)):</b><br/>• <b>Tại Vị trí 1:</b> Mặt phẳng khung song song B⃗ ⇒ pháp tuyến n⃗ ⊥ B⃗ (θ₁ = 90°):${SOLEQ(`W_t1 = −p_m·B·cos 90° = 0 J`)}• <b>Tại Vị trí 2:</b> Mặt phẳng khung vuông góc B⃗ ⇒ pháp tuyến n⃗ song song với B⃗ (cùng chiều θ₂ = 0° ứng cân bằng bền, hoặc ngược chiều θ₂ = 180°):${SOLEQ(`W_t2 = −p_m·B·cos 0° = −2,4·10⁻⁹ J   (hoặc +2,4·10⁻⁹ J nếu n⃗ ngược B⃗)`)}`,
      `<b>b) Công của lực điện từ khi khung quay từ Vị trí 1 sang Vị trí 2:</b>${SOLEQ(`A₁₂ = W_t1 − W_t2 = 0 − (∓2,4·10⁻⁹) = ±2,4·10⁻⁹ J`)}Khi quay tự phát về vị trí cân bằng bền (θ₂ = 0°), lực từ sinh công dương +2,4·10⁻⁹ J.`
    ],
    trap: "Thay nhầm góc giữa MẶT KHUNG và B⃗ vào hàm cos thay vì góc của PHÁP TUYẾN n⃗!",
    answer: `a) W_t1 = 0 J;  W_t2 = ∓2,4·10⁻⁹ J<br/>b) A₁₂ = ±2,4·10⁻⁹ J`
  },
  {
    id: "4.39",
    chapter: 3,
    pattern: "Dạng 11: Lực Lorentz, Quỹ đạo tròn & Xoắn ốc",
    slideId: "S3-7",
    sourceOrigin: `Từ <b>Slide 3.7 &amp; Slide 1.8</b>: Hạt điện tích q tăng tốc qua hiệu điện thế U thu được động năng ${FR("1", "2")}mv² = |q|U. Khi bay vuông góc với B⃗, lực Lorentz f_L = |q|vB luôn ⊥ v⃗ đóng vai trò lực hướng tâm: ${SOLEQ(`|q|vB = ${FR("mv²", "R")}  ⇒  R = ${FR("mv", "|q|B")}  ;   T = ${FR("2πm", "|q|B")}`)}`,
    statement: "Một êlectrôn, được gia tốc bởi hiệu điện thế U = 1 000 V, bay vào một từ trường đều có cảm ứng từ B = 1,19·10⁻³ T. Hướng bay vuông góc với các đường sức từ trường. Tìm: a) Bán kính quỹ đạo; b) Chu kì quay T; c) Mômen động lượng đối với tâm quỹ đạo.",
    svg: SVG(`
      <rect x="20" y="20" width="180" height="148" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
      <text x="34" y="40" font-size="11.5" fill="#64748b">⊗</text>
      <text x="176" y="40" font-size="11.5" fill="#64748b">⊗</text>
      <text x="34" y="156" font-size="11.5" fill="#64748b">⊗</text>
      <text x="176" y="156" font-size="11.5" fill="#64748b">⊗</text>
      <text x="110" y="36" text-anchor="middle" font-size="11" font-weight="700" fill="#475569">Từ trường đều B⃗ (⊗)</text>
      <circle cx="105" cy="96" r="50" fill="none" stroke="#2563eb" stroke-width="2.4"/>
      <circle cx="105" cy="96" r="3" fill="#0f172a"/>
      <text x="96" y="92" text-anchor="end" font-size="11.5" font-weight="700">O</text>
      <line x1="105" y1="96" x2="68" y2="128" stroke="#475569" stroke-width="1.5"/>
      <text x="82" y="110" text-anchor="end" font-size="11" font-weight="700" fill="#475569">R</text>
      <circle cx="155" cy="96" r="5.5" fill="#dc2626"/>
      <text x="165" y="92" font-size="11.5" font-weight="800" fill="#dc2626">e⁻</text>
      <line x1="155" y1="96" x2="155" y2="146" stroke="#dc2626" stroke-width="2.4" marker-end="url(#e439R)"/>
      <text x="166" y="138" font-size="12" font-weight="800" fill="#dc2626">v⃗</text>
      <line x1="155" y1="96" x2="115" y2="96" stroke="#059669" stroke-width="2.4" marker-end="url(#e439G)"/>
      <text x="133" y="87" text-anchor="middle" font-size="11.5" font-weight="800" fill="#059669">f⃗_L</text>
      <text x="220" y="42" font-size="11.5" font-weight="700" fill="#0f172a">1) ½ m_e v² = e·U</text>
      <text x="220" y="72" font-size="11.5" font-weight="700" fill="#059669">2) f_L = e·v·B = m_e v²/R</text>
      <text x="220" y="102" font-size="11.5" font-weight="700" fill="#2563eb">3) T = 2πm_e / (eB)</text>
      <text x="216" y="132" font-size="11.5" font-weight="700" fill="#7c3aed">4) L = m_e · v · R</text>
      <text x="216" y="160" font-size="10.5" fill="#475569">Quỹ đạo e⁻ quay cùng chiều kim</text>
      <defs>
        <marker id="e439R" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#dc2626"/></marker>
        <marker id="e439G" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#059669"/></marker>
      </defs>
    `, 380, 182, "Hình 4.39: Lực Lorentz đóng vai trò lực hướng tâm giữ electron chuyển động tròn đều"),
    hint: "Tìm vận tốc từ ½m_e v² = eU, sau đó cân bằng lực hướng tâm e·v·B = m_e·v²/R!",
    steps: [
      `<b>Tìm tốc độ v sau khi gia tốc qua hiệu điện thế U = 1 000 V:</b><br/>Áp dụng định lý động năng:${SOLEQ(`${FR("1", "2")}m_e v² = e·U  ⇒  v = ${SQ(FR("2eU", "m_e"))} = ${SQ(FR("2 · 1,60·10⁻¹⁹ · 1 000", "9,1·10⁻³¹"))} ≈ 1,875·10⁷ m/s`)}`,
      `<b>a) Bán kính quỹ đạo tròn:</b><br/>Do v⃗ ⊥ B⃗, lực Lorentz hướng tâm cho ta:${SOLEQ(`e·v·B = ${FR("m_e v²", "R")}  ⇒  R = ${FR("m_e v", "e·B")} = ${FR("9,1·10⁻³¹ · 1,875·10⁷", "1,60·10⁻¹⁹ · 1,19·10⁻³")} ≈ 0,0896 m ≈ 8,96 cm`)}`,
      `<b>b) Chu kì quay tròn T:</b>${SOLEQ(`T = ${FR("2πR", "v")} = ${FR("2π·m_e", "e·B")} = ${FR("2 · 3,14 · 9,1·10⁻³¹", "1,60·10⁻¹⁹ · 1,19·10⁻³")} ≈ 3,00·10⁻⁸ s`)}`,
      `<b>c) Mômen động lượng đối với tâm quỹ đạo O:</b>${SOLEQ(`L = m_e · v · R = 9,1·10⁻³¹ · 1,875·10⁷ · 0,0896 ≈ 1,53·10⁻²⁴ kg·m²/s`)}`
    ],
    trap: "Quên lấy căn bậc hai khi tính v từ động năng ½m_e v² = eU!",
    answer: `a) R ≈ 8,96 cm<br/>b) T ≈ 3,00·10⁻⁸ s<br/>c) L ≈ 1,53·10⁻²⁴ kg·m²/s`
  },
  {
    id: "4.42",
    chapter: 3,
    pattern: "Dạng 11: Lực Lorentz, Quỹ đạo tròn & Xoắn ốc",
    slideId: "S3-7",
    sourceOrigin: `Từ <b>Slide 3.7</b>: Tương tự electron nhưng hạt nhân α (He²⁺) mang điện tích q_α = +2e và khối lượng lớn m_α = 6,64·10⁻²⁷ kg. Động năng đơn vị eV phải đổi sang Jun (1 eV = 1,60·10⁻¹⁹ J): ${SOLEQ(`v = ${SQ(FR("2W_đ", "m_α"))}  ;   f_L = |q_α|·v·B  ;   R = ${FR("m_α v", "|q_α|·B")}`)}`,
    statement: "Một hạt α có động năng W_đ = 500 eV bay theo hướng vuông góc đường sức từ trường đều B = 0,1 T. Tìm: a) Lực tác dụng lên hạt α; b) Bán kính quỹ đạo; c) Chu kì quay (cho q_α = +2e, m_α ≈ 6,64·10⁻²⁷ kg).",
    svg: SVG(`
      <rect x="20" y="20" width="175" height="148" rx="10" fill="#fffbeb" stroke="#fcd34d"/>
      <text x="34" y="40" font-size="11.5" fill="#92400e">⊗</text>
      <text x="172" y="40" font-size="11.5" fill="#92400e">⊗</text>
      <text x="34" y="156" font-size="11.5" fill="#92400e">⊗</text>
      <text x="172" y="156" font-size="11.5" fill="#92400e">⊗</text>
      <text x="108" y="36" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">B⃗ = 0,1 T (⊗)</text>
      <circle cx="102" cy="96" r="48" fill="none" stroke="#d97706" stroke-width="2.4"/>
      <circle cx="102" cy="96" r="3" fill="#0f172a"/>
      <text x="93" y="92" text-anchor="end" font-size="11.5" font-weight="700">O</text>
      <circle cx="150" cy="96" r="5.5" fill="#b45309"/>
      <text x="160" y="92" font-size="11" font-weight="800" fill="#b45309">α (+2e)</text>
      <line x1="150" y1="96" x2="150" y2="44" stroke="#dc2626" stroke-width="2.4" marker-end="url(#e442R)"/>
      <text x="160" y="54" font-size="12" font-weight="800" fill="#dc2626">v⃗</text>
      <line x1="150" y1="96" x2="112" y2="96" stroke="#059669" stroke-width="2.4" marker-end="url(#e442G)"/>
      <text x="128" y="87" text-anchor="middle" font-size="11.5" font-weight="800" fill="#059669">f⃗_L</text>
      <text x="214" y="42" font-size="11.5" font-weight="800" fill="#b45309">Lưu ý hằng số hạt α:</text>
      <text x="214" y="68" font-size="11" font-weight="700" fill="#dc2626">• q_α = +2e = 3,20·10⁻¹⁹ C</text>
      <text x="214" y="94" font-size="11" font-weight="700" fill="#dc2626">• m_α = 6,64·10⁻²⁷ kg</text>
      <text x="214" y="120" font-size="11" font-weight="700" fill="#059669">• W_đ = 500 eV = 8·10⁻¹⁷ J</text>
      <text x="214" y="148" font-size="11" font-weight="700" fill="#2563eb">• R = m_α·v / (2eB)</text>
      <defs>
        <marker id="e442R" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#dc2626"/></marker>
        <marker id="e442G" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#059669"/></marker>
      </defs>
    `, 380, 182, "Hình 4.42: Quỹ đạo tròn ngược chiều kim đồng hồ của hạt nhân α mang điện tích +2e"),
    hint: "Đổi 500 eV → Jun, tìm v = √(2W_đ/m_α). Đừng quên q_α = 2e = 3,20·10⁻¹⁹ C!",
    steps: [
      `<b>Đổi động năng sang Jun và tìm vận tốc hạt α:</b><br/>W_đ = 500 eV = 500 · 1,60·10⁻¹⁹ = 8·10⁻¹⁷ J.${SOLEQ(`v = ${SQ(FR("2W_đ", "m_α"))} = ${SQ(FR("2 · 8·10⁻¹⁷", "6,64·10⁻²⁷"))} ≈ 1,552·10⁵ m/s`)}`,
      `<b>a) Lực Lorentz tác dụng lên hạt α (với q_α = +2e = 3,20·10⁻¹⁹ C):</b>${SOLEQ(`f = |q_α|·v·B = 3,20·10⁻¹⁹ · 1,552·10⁵ · 0,1 ≈ 4,97·10⁻¹⁵ N`)}`,
      `<b>b) Bán kính quỹ đạo tròn:</b>${SOLEQ(`R = ${FR("m_α·v", "|q_α|·B")} = ${FR("6,64·10⁻²⁷ · 1,552·10⁵", "3,20·10⁻¹⁹ · 0,1")} ≈ 0,0322 m ≈ 3,22 cm`)}`,
      `<b>c) Chu kì quay trên quỹ đạo:</b>${SOLEQ(`T = ${FR("2πm_α", "|q_α|·B")} = ${FR("2 · 3,14 · 6,64·10⁻²⁷", "3,20·10⁻¹⁹ · 0,1")} ≈ 1,30·10⁻⁶ s`)}`
    ],
    trap: "Quên nhân 2 cho điện tích hạt α (+2e) hoặc dùng nhầm khối lượng electron m_e!",
    answer: `a) f ≈ 4,97·10⁻¹⁵ N<br/>b) R ≈ 3,22 cm<br/>c) T ≈ 1,30·10⁻⁶ s`
  },
  {
    id: "4.44",
    chapter: 3,
    pattern: "Dạng 11: Quỹ đạo xoắn ốc",
    slideId: "S3-7",
    sourceOrigin: `Từ <b>Slide 3.7</b>: Khi v⃗ hợp với B⃗ góc α xiên (0° < α < 90°), tách vận tốc thành hai chuyển động độc lập: v_⊥ = v·sin α gây lực Lorentz hướng tâm quay tròn bán kính R, còn v_∥ = v·cos α không chịu lực từ nên tịnh tiến đều tạo bước đinh ốc h: ${SOLEQ(`R = ${FR("m_e·v_⊥", "eB")} = ${FR("m_e·v·sin α", "eB")}   ;     h = v_∥·T = v·cos α·${FR("2πm_e", "eB")}`)}`,
    statement: "Một êlectrôn được gia tốc bởi hiệu điện thế U = 6 000 V bay vào một từ trường đều B = 1,3·10⁻² T hợp với đường sức từ góc α = 30°; quỹ đạo êlectrôn là một đường đinh ốc. Tìm: a) Bán kính vòng xoắn ốc; b) Bước của đường đinh ốc.",
    svg: SVG(`
      <line x1="20" y1="54" x2="365" y2="54" stroke="#059669" stroke-width="1.2" stroke-opacity="0.45" marker-end="url(#e444G)"/>
      <line x1="20" y1="108" x2="365" y2="108" stroke="#64748b" stroke-dasharray="4,2" stroke-width="1.5" marker-end="url(#e444G)"/>
      <line x1="20" y1="162" x2="365" y2="162" stroke="#059669" stroke-width="1.2" stroke-opacity="0.45" marker-end="url(#e444G)"/>
      <text x="364" y="98" text-anchor="end" font-size="11.5" font-weight="800" fill="#059669">B⃗</text>
      <circle cx="48" cy="108" r="4" fill="#dc2626"/>
      <line x1="48" y1="108" x2="108" y2="108" stroke="#059669" stroke-width="2.2" marker-end="url(#e444G)"/>
      <text x="82" y="126" text-anchor="middle" font-size="11" font-weight="700" fill="#059669">v_∥ = v cosα</text>
      <line x1="48" y1="108" x2="48" y2="68" stroke="#2563eb" stroke-width="2.2" marker-end="url(#e444B)"/>
      <text x="41" y="84" text-anchor="end" font-size="11" font-weight="700" fill="#2563eb">v_⊥</text>
      <line x1="48" y1="108" x2="102" y2="70" stroke="#dc2626" stroke-width="2.5" marker-end="url(#e444R)"/>
      <text x="108" y="68" font-size="12" font-weight="800" fill="#dc2626">v⃗</text>
      <path d="M 80 108 A 32 32 0 0 0 74 90" fill="none" stroke="#dc2626" stroke-width="1.5"/>
      <text x="86" y="100" font-size="10.5" font-weight="700" fill="#dc2626">α</text>
      <path d="M 135 108 C 148 62, 186 62, 194 108 C 202 154, 224 154, 232 108 C 240 62, 278 62, 286 108 C 294 154, 316 154, 326 108" fill="none" stroke="#2563eb" stroke-width="2.6"/>
      <line x1="166" y1="73" x2="166" y2="34" stroke="#dc2626" stroke-dasharray="2,2"/>
      <line x1="258" y1="73" x2="258" y2="34" stroke="#dc2626" stroke-dasharray="2,2"/>
      <line x1="166" y1="36" x2="258" y2="36" stroke="#dc2626" stroke-width="1.8"/>
      <text x="212" y="25" text-anchor="middle" font-size="11.5" font-weight="800" fill="#dc2626">Bước xoắn h = v_∥·T</text>
      <line x1="258" y1="108" x2="258" y2="73" stroke="#1d4ed8" stroke-width="1.8"/>
      <text x="264" y="94" font-size="11.5" font-weight="800" fill="#1d4ed8">R</text>
      <text x="215" y="186" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">v_⊥ = v sin 30° tạo vòng tròn R  |  v_∥ = v cos 30° đẩy dọc B⃗</text>
      <defs>
        <marker id="e444G" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#059669"/></marker>
        <marker id="e444B" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#2563eb"/></marker>
        <marker id="e444R" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#dc2626"/></marker>
      </defs>
    `, 380, 198, "Hình 4.44: Phân tích v⃗ thành v_⊥ (tạo vòng tròn R) và v_∥ (đẩy đều dọc đường sức tạo bước h)"),
    hint: "Thành phần v_⊥ = v sin α sinh ra chuyển động tròn (R); thành phần v_∥ = v cos α không chịu lực từ nên chuyển động thẳng đều tạo bước xoắn h = v_∥ · T!",
    steps: [
      `<b>Tìm tốc độ toàn phần v của electron sau khi tăng tốc qua U = 6 000 V:</b><br/>Áp dụng định lý động năng:${SOLEQ(`${FR("1", "2")}m_e v² = e·U  ⇒  v = ${SQ(FR("2eU", "m_e"))} = ${SQ(FR("2 · 1,60·10⁻¹⁹ · 6 000", "9,1·10⁻³¹"))} ≈ 4,593·10⁷ m/s`)}`,
      `<b>Phân tích vận tốc theo 2 phương song song và vuông góc đường sức từ B⃗:</b><br/>• Thành phần vuông góc đường sức: v_⊥ = v·sin 30° = 0,5·v.<br/>• Thành phần dọc đường sức: v_∥ = v·cos 30° ≈ 0,866·v.`,
      `<b>a) Bán kính vòng xoắn ốc R:</b><br/>Chỉ thành phần v_⊥ chịu lực Lorentz gây ra chuyển động tròn đều:${SOLEQ(`R = ${FR("m_e·v_⊥", "e·B")} = ${FR("m_e·v·sin 30°", "e·B")} = ${FR("9,1·10⁻³¹ · 4,593·10⁷ · 0,5", "1,60·10⁻¹⁹ · 1,3·10⁻²")} ≈ 0,01005 m ≈ 1,0 cm`)}`,
      `<b>b) Chu kì một vòng quay T &amp; bước đường đinh ốc h:</b><br/>Chu kì quay không phụ thuộc v_⊥:${SOLEQ(`T = ${FR("2π·m_e", "e·B")} = ${FR("2 · 3,14 · 9,1·10⁻³¹", "1,60·10⁻¹⁹ · 1,3·10⁻²")} ≈ 2,747·10⁻⁹ s`)}Trong thời gian 1 chu kì T, thành phần v_∥ đẩy hạt đi dọc đường sức một đoạn bằng bước đinh ốc h:${SOLEQ(`h = v_∥ · T = (v·cos 30°)·T = 4,593·10⁷ · 0,866 · 2,747·10⁻⁹ ≈ 0,109 m ≈ 10,9 cm`)}`
    ],
    trap: "Nhầm lẫn sin 30° cho bước xoắn h và cos 30° cho bán kính R!",
    answer: `a) R ≈ 1,0 cm<br/>b) h ≈ 10,9 cm`
  },
  {
    id: "4.46",
    chapter: 3,
    pattern: "Dạng 11: Bộ lọc vận tốc E ⊥ B",
    slideId: "S3-7",
    sourceOrigin: `Từ <b>Slide 3.7</b>: Trong bộ lọc vận tốc (chọn vận tốc hạt bay thẳng không lệch trong điện từ trường vuông góc), điều kiện hợp lực điện từ triệt tiêu là: ${SOLEQ(`F⃗_đ + f⃗_L = q(E⃗ + [v⃗ × B⃗]) = 0⃗  ⇒  E⃗ = −[v⃗ × B⃗]  ⇒  B = ${FR("E", "v")}`)}`,
    statement: "Một êlectrôn có năng lượng W = 10³ eV bay vào điện trường đều cường độ E = 800 V/cm theo hướng vuông góc đường sức điện trường. Hỏi phải đặt một từ trường có phương chiều và cảm ứng từ thế nào để chuyển động của êlectrôn không bị lệch phương?",
    svg: SVG(`
      <rect x="45" y="24" width="290" height="8" rx="2" fill="#dc2626"/>
      <text x="190" y="18" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">+  +  +  Bản dương (+)  +  +  +</text>
      <rect x="45" y="164" width="290" height="8" rx="2" fill="#2563eb"/>
      <text x="190" y="185" text-anchor="middle" font-size="11" font-weight="700" fill="#2563eb">−  −  −  Bản âm (−)  −  −  −</text>
      <line x1="78" y1="36" x2="78" y2="156" stroke="#2563eb" stroke-width="1.8" marker-end="url(#e446B)"/>
      <text x="68" y="98" text-anchor="end" font-size="11.5" font-weight="800" fill="#2563eb">E⃗</text>
      <circle cx="112" cy="56" r="8" fill="none" stroke="#64748b"/><text x="112" y="60" text-anchor="middle" font-size="11" fill="#64748b">×</text>
      <circle cx="112" cy="144" r="8" fill="none" stroke="#64748b"/><text x="112" y="148" text-anchor="middle" font-size="11" fill="#64748b">×</text>
      <circle cx="295" cy="144" r="8" fill="none" stroke="#64748b"/><text x="295" y="148" text-anchor="middle" font-size="11" fill="#64748b">×</text>
      <rect x="252" y="42" width="112" height="36" rx="6" fill="#f8fafc" stroke="#94a3b8"/>
      <text x="308" y="57" text-anchor="middle" font-size="10.5" font-weight="700" fill="#475569">B⃗ (⊗ đâm VÀO)</text>
      <text x="308" y="71" text-anchor="middle" font-size="10" fill="#475569">vuông góc (v⃗, E⃗)</text>
      <line x1="35" y1="100" x2="245" y2="100" stroke="#0f172a" stroke-width="2.2" marker-end="url(#e446K)"/>
      <circle cx="155" cy="100" r="6.5" fill="#2563eb"/>
      <text x="142" y="92" text-anchor="end" font-size="11.5" font-weight="800" fill="#2563eb">e⁻</text>
      <text x="253" y="104" font-size="12" font-weight="800" fill="#0f172a">v⃗ (thẳng đều)</text>
      <line x1="155" y1="100" x2="155" y2="52" stroke="#dc2626" stroke-width="2.6" marker-end="url(#e446R)"/>
      <text x="165" y="62" font-size="11" font-weight="800" fill="#dc2626">F⃗_đ = (−e)E⃗</text>
      <line x1="155" y1="100" x2="155" y2="148" stroke="#059669" stroke-width="2.6" marker-end="url(#e446G)"/>
      <text x="165" y="144" font-size="11" font-weight="800" fill="#059669">f⃗_L = (−e)[v⃗ × B⃗]</text>
      <text x="190" y="201" text-anchor="middle" font-size="11" font-weight="700" fill="#059669">Cân bằng: F⃗_đ + f⃗_L = 0⃗  ⇒  eE = evB  ⇒  B = E / v</text>
      <defs>
        <marker id="e446K" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#0f172a"/></marker>
        <marker id="e446B" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#2563eb"/></marker>
        <marker id="e446R" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#dc2626"/></marker>
        <marker id="e446G" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#059669"/></marker>
      </defs>
    `, 380, 208, "Hình 4.46: Bộ lọc vận tốc E ⊥ B cân bằng lực điện và lực Lorentz giữ electron bay thẳng"),
    hint: "Để không bị lệch, tổng lực F⃗_đ + f⃗_L = 0⃗ ⇒ B⃗ ⊥ (v⃗, E⃗) với độ lớn B = E / v. Nhớ đổi E = 800 V/cm = 80 000 V/m!",
    steps: [
      `<b>Đổi sang đơn vị SI chuẩn &amp; tính vận tốc electron:</b><br/>• Năng lượng: W = 10³ eV = 1 000 · 1,60·10⁻¹⁹ = 1,60·10⁻¹⁶ J.<br/>• Cường độ điện trường: E = 800 V/cm = ${FR("800 V", "10⁻² m")} = 80 000 V/m.${SOLEQ(`v = ${SQ(FR("2W", "m_e"))} = ${SQ(FR("2 · 1,60·10⁻¹⁶", "9,1·10⁻³¹"))} ≈ 1,875·10⁷ m/s`)}`,
      `<b>Điều kiện cân bằng để hạt chuyển động thẳng đều không lệch phương:</b><br/>Hợp lực điện từ tác dụng lên electron phải bằng không:${SOLEQ(`F⃗_đ + f⃗_L = 0⃗  ⇔  (−e)E⃗ + (−e)[v⃗ × B⃗] = 0⃗  ⇒  E⃗ = −[v⃗ × B⃗]`)}`,
      `<b>Xác định phương và chiều cảm ứng từ B⃗:</b><br/>Vì E⃗ = −[v⃗ × B⃗] nên véctơ B⃗ phải <b>vuông góc với mặt phẳng chứa (v⃗, E⃗)</b>, chiều tuân theo quy tắc vặn nút chai sao cho f⃗_L ngược chiều F⃗_đ.<br/>Minh họa trên Hình 4.46: nếu E⃗ hướng xuống (thì F⃗_đ hướng lên) và v⃗ hướng sang phải, để [v⃗ × B⃗] hướng lên (cho f⃗_L = (−e)[v⃗ × B⃗] hướng xuống) thì véctơ B⃗ phải hướng vuông góc mặt phẳng hình vẽ <b>đâm VÀO trong (⊗)</b>.`,
      `<b>Tính độ lớn cảm ứng từ B (do v⃗ ⊥ B⃗):</b>${SOLEQ(`e·E = e·v·B  ⇒  B = ${FR("E", "v")} = ${FR("80 000", "1,875·10⁷")} ≈ 4,27·10⁻³ T = 4,27 mT`)}`
    ],
    trap: "Quên đổi E = 800 V/cm sang V/m (sai lệch 100 lần) hoặc xác định ngược dấu tích hữu hướng cho electron mang điện âm!",
    answer: `Phương: B⃗ ⊥ (v⃗, E⃗), chiều sao cho [v⃗ × B⃗] ngược chiều E⃗ (như hình vẽ là đi VÀO ⊗)<br/>Độ lớn: B ≈ 4,27·10⁻³ T = 4,27 mT`
  }
];
