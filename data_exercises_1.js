// 24 Bài tập định hướng chuẩn Đề cương PH1121 (Chương 1: 18 bài + Chương 2: 6 bài)
// ĐẦY ĐỦ HÌNH VẼ SVG CHO TẤT CẢ 24 BÀI + CHỨNG MINH CHẶT CHẼ CHUẨN MỰC ĐỂ CHÉP NỘP BÀI
window.PH = window.PH || {};

window.PH.EXERCISES_PART1 = [
  // ========== CHƯƠNG 1 (18 BÀI) ==========
  {
    id: "1.5",
    chapter: 1,
    pattern: "Dạng 1: Định luật Coulomb & Cân bằng cơ học",
    slideId: "S1-1",
    sourceOrigin: `Từ <b>Slide 1.1</b>: Hai điện tích đặt cân bằng trên hai dây treo góc lệch α thỏa mãn tan α = ${FR("F_điện", "P'")}. Khi nhúng trong dầu có hằng số điện môi ε và khối lượng riêng ρ₁, lực Coulomb giảm ε lần (F' = ${FR("F", "ε")}), đồng thời xuất hiện lực đẩy Archimedes F_A = ρ₁Vg làm trọng lượng hiệu dụng còn: ${SOLEQ(`P' = P − F_A = (ρ − ρ₁)Vg   ;     tan α = ${FR("F'", "P'")}`)}`,
    statement: "Hai quả cầu mang điện có bán kính và khối lượng bằng nhau được treo ở hai đầu sợi dây có chiều dài bằng nhau. Người ta nhúng chúng vào một chất điện môi (dầu) có khối lượng riêng ρ₁ và hằng số điện môi ε. Hỏi khối lượng riêng của quả cầu (ρ) phải bằng bao nhiêu để góc giữa các sợi dây trong không khí và trong chất điện môi là như nhau?",
    svg: SVG(`
      <rect x="20" y="68" width="215" height="114" rx="6" fill="#fefce8" stroke="#fde047"/>
      <text x="30" y="86" font-size="10.5" font-weight="700" fill="#a16207">Dầu (ρ₁, ε)</text>
      <circle cx="115" cy="18" r="3.5" fill="#0f172a"/>
      <line x1="115" y1="18" x2="115" y2="165" stroke="#94a3b8" stroke-dasharray="3,2"/>
      <line x1="115" y1="18" x2="62" y2="120" stroke="#334155" stroke-width="2"/>
      <line x1="115" y1="18" x2="168" y2="120" stroke="#334155" stroke-width="2"/>
      <path d="M 115 54 A 36 36 0 0 0 132 50" fill="none" stroke="#475569" stroke-width="1.4"/>
      <text x="128" y="64" font-size="11" font-weight="700">α</text>
      <circle cx="62" cy="120" r="9.5" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
      <circle cx="168" cy="120" r="9.5" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
      <line x1="168" y1="120" x2="136" y2="58" stroke="#475569" stroke-width="2.2" marker-end="url(#e15T)"/>
      <text x="148" y="54" font-size="11" font-weight="800" fill="#334155">T⃗</text>
      <line x1="168" y1="120" x2="218" y2="120" stroke="#dc2626" stroke-width="2.4" marker-end="url(#e15R)"/>
      <text x="204" y="112" font-size="11.5" font-weight="800" fill="#dc2626">F⃗'</text>
      <line x1="168" y1="120" x2="168" y2="166" stroke="#0f172a" stroke-width="2.4" marker-end="url(#e15K)"/>
      <text x="176" y="164" font-size="11" font-weight="800">P⃗</text>
      <line x1="168" y1="120" x2="168" y2="82" stroke="#059669" stroke-width="2.4" marker-end="url(#e15G)"/>
      <text x="176" y="92" font-size="11" font-weight="800" fill="#059669">F⃗_A</text>
      <rect x="246" y="34" width="124" height="114" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
      <text x="256" y="56" font-size="10.5" font-weight="700" fill="#0f172a">Trong không khí:</text>
      <text x="256" y="75" font-size="10.5" fill="#2563eb" font-weight="700">tan α = F / (ρVg)</text>
      <text x="256" y="102" font-size="10.5" font-weight="700" fill="#0f172a">Trong điện môi:</text>
      <text x="256" y="121" font-size="10.5" fill="#dc2626" font-weight="700">F' = F / ε</text>
      <text x="256" y="139" font-size="10.5" fill="#059669" font-weight="700">P' = (ρ − ρ₁)Vg</text>
      <defs>
        <marker id="e15R" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#dc2626"/></marker>
        <marker id="e15K" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#0f172a"/></marker>
        <marker id="e15G" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#059669"/></marker>
        <marker id="e15T" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#475569"/></marker>
      </defs>
    `, 380, 192, "Hình 1.5: Sơ đồ 4 lực cân bằng lên quả cầu khi nhúng chìm trong dầu (ρ₁, ε)"),
    hint: "Vẽ tam giác lực cân bằng ở hai trường hợp: tan α = F_điện / P'. Khi nhúng dầu, lực điện giảm ε lần, còn trọng lượng hiệu dụng còn P' = (ρ − ρ₁)Vg.",
    steps: [
      `<b>Thiết lập biến hình học &amp; lực không khí:</b><br/>Gọi V là thể tích mỗi quả cầu, l là chiều dài dây treo. Vì góc lệch α trong hai môi trường bằng nhau nên khoảng cách giữa hai quả cầu r = 2l·sin α không đổi.<br/>Trong không khí (ε ≈ 1), quả cầu cân bằng dưới 3 lực: T⃗ + P⃗ + F⃗ = 0⃗ với P = ρVg và lực đẩy tĩnh điện F:${SOLEQ(`tan α = ${FR("F", "P")} = ${FR("F", "ρVg")}   (1)`)}`,
      `<b>Phân tích lực khi nhúng hệ vào điện môi (dầu ρ₁, ε):</b><br/>• Lực tương tác tĩnh điện giảm ε lần: F' = ${FR("F", "ε")}.<br/>• Lực đẩy Archimedes hướng thẳng đứng lên trên: F_A = ρ₁Vg.<br/>⇒ Trọng lượng hiệu dụng còn lại: P' = P − F_A = (ρ − ρ₁)Vg.${SOLEQ(`tan α = ${FR("F'", "P'")} = ${FR("F", "ε(ρ − ρ₁)Vg")}   (2)`)}`,
      `<b>Cân bằng góc α từ (1) và (2) để giải tìm ρ:</b>${SOLEQ(`${FR("F", "ρVg")} = ${FR("F", "ε(ρ − ρ₁)Vg")}  ⇒  ρ = ε(ρ − ρ₁)  ⇒  (ε − 1)ρ = ερ₁`)}Suy ra khối lượng riêng cần tìm của quả cầu:${SOLEQ(`ρ = ${FR("ε·ρ₁", "ε − 1")}`)}`
    ],
    trap: "Quên lực đẩy Archimedes F_A = ρ₁Vg hướng lên làm sai phương trình cân bằng thẳng đứng!",
    answer: `ρ = ${FR("ε·ρ₁", "ε − 1")}`
  },
  {
    id: "1.9",
    chapter: 1,
    pattern: "Dạng 2: Tích phân vật tích điện liên tục",
    slideId: "S1-3",
    sourceOrigin: `Từ <b>Slide 1.3 &amp; Slide 0.2</b>: Chia cung tròn thành vi phân dl = r₀ dα mang điện tích dq = λ·dl. Do tính đối xứng qua trục Ox, các thành phần dF_y triệt tiêu lẫn nhau nên chỉ cần tích phân thành phần dọc trục: ${SOLEQ(`F = ${INT("−π/2", "π/2", "dF·cos α")}`)}`,
    statement: "Tìm lực tác dụng lên một điện tích điểm q = (5/3)·10⁻⁹ C đặt ở tâm nửa vòng xuyến bán kính r₀ = 5 cm tích điện đều với điện tích Q = 3·10⁻⁷ C (đặt trong chân không).",
    svg: SVG(`
      <path d="M 135 28 A 66 66 0 0 0 135 160" fill="none" stroke="#dc2626" stroke-width="3.8"/>
      <line x1="35" y1="94" x2="345" y2="94" stroke="#475569" stroke-width="1.5" marker-end="url(#e19K)"/>
      <text x="352" y="98" font-size="12" font-weight="700" fill="#475569">x</text>
      <line x1="135" y1="16" x2="135" y2="176" stroke="#475569" stroke-width="1.5"/>
      <text x="142" y="24" font-size="11.5" font-weight="700" fill="#475569">y</text>
      <line x1="135" y1="94" x2="84" y2="52" stroke="#2563eb" stroke-width="1.8"/>
      <circle cx="84" cy="52" r="4" fill="#dc2626"/>
      <text x="72" y="42" text-anchor="end" font-size="11" font-weight="800" fill="#dc2626">dl = r₀ dα (dq)</text>
      <text x="106" y="64" font-size="11" font-weight="700" fill="#2563eb">r₀</text>
      <path d="M 105 94 A 30 30 0 0 1 112 75" fill="none" stroke="#475569" stroke-width="1.4"/>
      <text x="96" y="88" text-anchor="end" font-size="11" font-weight="700">α</text>
      <circle cx="135" cy="94" r="4.5" fill="#0f172a"/>
      <text x="125" y="114" text-anchor="end" font-size="11.5" font-weight="800">O (q)</text>
      <line x1="135" y1="94" x2="215" y2="152" stroke="#2563eb" stroke-width="2.4" marker-end="url(#e19B)"/>
      <text x="224" y="158" font-size="11.5" font-weight="800" fill="#2563eb">dF⃗</text>
      <line x1="135" y1="94" x2="215" y2="94" stroke="#059669" stroke-width="2.6" marker-end="url(#e19G)"/>
      <text x="224" y="86" font-size="11.5" font-weight="800" fill="#059669">dF⃗_x = dF·cos α</text>
      <line x1="215" y1="94" x2="215" y2="152" stroke="#94a3b8" stroke-dasharray="3,2"/>
      <text x="224" y="124" font-size="10.5" fill="#64748b">dF⃗_y (triệt tiêu)</text>
      <text x="275" y="38" text-anchor="middle" font-size="10.5" font-weight="700" fill="#059669">Đối xứng qua Ox → ∑dF⃗_y = 0</text>
      <defs>
        <marker id="e19K" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#475569"/></marker>
        <marker id="e19B" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#2563eb"/></marker>
        <marker id="e19G" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#059669"/></marker>
      </defs>
    `, 380, 186, "Hình 1.9: Chiếu lực vi phân dF⃗ lên trục đối xứng Ox của nửa vòng xuyến"),
    hint: "Chia nửa vòng thành vô số phần tử dl = r₀ dα mang điện dq = λ dl, chiếu dF⃗ lên Ox và Oy để triệt tiêu thành phần đối xứng.",
    steps: [
      `<b>Chọn hệ tọa độ &amp; xác định vi phân điện tích dq:</b><br/>Chọn trục Oxy có gốc O trùng tâm nửa vòng, trục Ox là trục đối xứng (Hình 1.9). Chiều dài nửa vòng là L = πr₀ ⇒ mật độ điện dài: λ = ${FR("Q", "πr₀")}.<br/>Phần tử chiều dài ứng với góc ở tâm dα có độ dài dl = r₀ dα, mang điện tích:${SOLEQ(`dq = λ·dl = ${FR("Q", "π")} dα`)}`,
      `<b>Viết biểu thức lực tĩnh điện vi phân dF⃗:</b><br/>Mỗi phần tử dq (coi như điện tích điểm cách O khoảng r₀) tác dụng lên q lực dF⃗ hướng dọc bán kính với độ lớn:${SOLEQ(`dF = ${FR("q·dq", "4πε₀r₀²")} = ${FR("q·Q·dα", "4π²ε₀r₀²")}`)}`,
      `<b>Chiếu lên hệ trục để triệt tiêu đối xứng &amp; tích phân:</b><br/>Do nửa vòng đối xứng qua trục Ox, mọi cặp phần tử tại góc +α và −α có thành phần dF⃗_y bằng nhau và ngược chiều ⇒ ∑dF⃗_y = 0⃗.<br/>Hợp lực hướng dọc trục Ox:${SOLEQ(`F = ${INT("−π/2", "π/2", "dF·cos α")} = ${FR("q·Q", "4π²ε₀r₀²")}·${INT("−π/2", "π/2", "cos α dα")} = ${FR("q·Q", "4π²ε₀r₀²")}·[sin α]_{−π/2}^{π/2} = ${FR("q·Q", "2π²ε₀r₀²")}`)}`,
      `<b>Thay số chuẩn SI (r₀ = 0,05 m; ε₀ = 8,86·10⁻¹²):</b>${SOLEQ(`F = ${FR("(5/3)·10⁻⁹ · 3·10⁻⁷", "2 · 3,14² · 8,86·10⁻¹² · 0,05²")} = ${FR("5·10⁻¹⁶", "4,368·10⁻¹³")} ≈ 1,15·10⁻³ N`)}`
    ],
    trap: "Quên cận tích phân từ −π/2 đến π/2 (làm mất hệ số 2) hoặc quên đổi r₀ = 5 cm = 0,05 m!",
    answer: `F = ${FR("qQ", "2π²ε₀r₀²")} ≈ 1,15·10⁻³ N`
  },
  {
    id: "1.11",
    chapter: 1,
    pattern: "Dạng 1: Chồng chất lực & Triệt tiêu E⃗",
    slideId: "S1-2",
    sourceOrigin: `Từ <b>Slide 1.2</b>: Điểm có cường độ điện trường tổng hợp triệt tiêu (E⃗₁ + E⃗₂ = 0⃗) đòi hỏi hai véctơ thành phần cùng phương, NGƯỢC CHIỀU và bằng độ lớn: ${SOLEQ(`E₁ = E₂  ⇔  ${FR("|q₁|", "r₁²")} = ${FR("|q₂|", "r₂²")}`)}`,
    statement: "Cho hai điện tích q và 2q đặt cách nhau l = 10 cm. Hỏi tại điểm nào trên đường nối hai điện tích ấy điện trường triệt tiêu?",
    svg: SVG(`
      <line x1="30" y1="86" x2="350" y2="86" stroke="#64748b" stroke-width="1.8"/>
      <circle cx="65" cy="86" r="10" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>
      <text x="65" y="64" text-anchor="middle" font-size="11.5" font-weight="800" fill="#dc2626">A (+q)</text>
      <circle cx="315" cy="86" r="12" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>
      <text x="315" y="64" text-anchor="middle" font-size="11.5" font-weight="800" fill="#dc2626">B (+2q)</text>
      <circle cx="168" cy="86" r="4.5" fill="#059669"/>
      <text x="168" y="64" text-anchor="middle" font-size="12" font-weight="800" fill="#059669">M</text>
      <line x1="168" y1="86" x2="226" y2="86" stroke="#2563eb" stroke-width="2.4" marker-end="url(#e111B)"/>
      <text x="212" y="76" font-size="11.5" font-weight="800" fill="#2563eb">E⃗₁</text>
      <line x1="168" y1="86" x2="110" y2="86" stroke="#dc2626" stroke-width="2.4" marker-end="url(#e111R)"/>
      <text x="124" y="76" text-anchor="end" font-size="11.5" font-weight="800" fill="#dc2626">E⃗₂</text>
      <line x1="65" y1="114" x2="168" y2="114" stroke="#059669" stroke-width="1.3"/>
      <text x="116" y="128" text-anchor="middle" font-size="11" font-weight="700" fill="#059669">x ≈ 4,14 cm</text>
      <line x1="168" y1="114" x2="315" y2="114" stroke="#475569" stroke-width="1.3"/>
      <text x="242" y="128" text-anchor="middle" font-size="11" fill="#475569">l − x</text>
      <line x1="65" y1="146" x2="315" y2="146" stroke="#94a3b8" stroke-width="1.3"/>
      <text x="190" y="162" text-anchor="middle" font-size="11" font-weight="700">l = 10 cm  (Hai điện tích cùng dấu ⇒ nằm TRONG AB)</text>
      <defs>
        <marker id="e111B" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#2563eb"/></marker>
        <marker id="e111R" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#dc2626"/></marker>
      </defs>
    `, 380, 174, "Hình 1.11: Hai điện tích cùng dấu ⇒ điểm M triệt tiêu nằm bên trong đoạn nối và gần q hơn"),
    hint: "Hai điện tích q và 2q luôn cùng dấu ⇒ trên đường thẳng nối chỉ có vùng nằm GIỮA hai điện tích mới có E⃗₁ ngược chiều E⃗₂.",
    steps: [
      `<b>Biện luận vị trí của điểm M (theo dấu điện tích):</b><br/>Vì hai điện tích q và 2q luôn cùng dấu (q·2q > 0):<br/>• Nếu điểm M nằm ngoài đoạn AB thì E⃗₁ và E⃗₂ luôn cùng hướng nên không thể triệt tiêu.<br/>• Để E⃗_M = E⃗₁ + E⃗₂ = 0⃗ ⇔ E⃗₁ ↑↓ E⃗₂, điểm M bắt buộc nằm <b>bên trong đoạn thẳng AB</b>.`,
      `<b>Giải phương trình cân bằng độ lớn E₁ = E₂:</b><br/>Đặt MA = x (0 < x < 10 cm) ⇒ MB = l − x.${SOLEQ(`${FR("k|q|", "x²")} = ${FR("k|2q|", "(l − x)²")}  ⇒  ${FR("(l − x)²", "x²")} = 2`)}Khai căn hai vế (vì x > 0 và l − x > 0):${SOLEQ(`${FR("l − x", "x")} = ${SQ("2")}  ⇒  x = ${FR("l", `1 + ${SQ("2")}`)} = ${FR("10", "1 + 1,414")} ≈ 4,14 cm`)}`
    ],
    trap: "Quên biện luận dấu ngược chiều dẫn đến lấy thêm nghiệm nằm ngoài đoạn AB!",
    answer: `Nằm trên đoạn thẳng nối 2 điện tích, cách điện tích q một khoảng ≈ 4,14 cm`
  },
  {
    id: "1.12",
    chapter: 1,
    pattern: "Dạng 1: Chồng chất lực & Triệt tiêu E⃗",
    slideId: "S1-2",
    sourceOrigin: `Từ <b>Slide 1.2</b>: Tổng hợp nhiều điện tích điểm bằng cách ghép cặp đối xứng qua tâm O. Mỗi điện tích ±q tại đỉnh cách tâm đoạn R = a gây ra E₀ = ${FR("|q|", "4πεε₀a²")}; hai điện tích trái dấu đặt đối diện nhau qua tâm O hợp thành véctơ độ lớn 2E₀ hướng về phía điện tích âm.`,
    statement: "Xác định cường độ điện trường ở tâm một lục giác đều cạnh a, biết rằng ở sáu đỉnh của nó có đặt: 1) 6 điện tích bằng nhau và cùng dấu; 2) 3 điện tích âm và 3 điện tích dương về trị số đều bằng nhau.",
    svg: SVG(`
      <polygon points="70,40 130,40 160,92 130,144 70,144 40,92" fill="#f8fafc" stroke="#475569" stroke-width="2"/>
      <line x1="70" y1="40" x2="130" y2="144" stroke="#cbd5e1" stroke-dasharray="3,2"/>
      <line x1="130" y1="40" x2="70" y2="144" stroke="#cbd5e1" stroke-dasharray="3,2"/>
      <line x1="40" y1="92" x2="160" y2="92" stroke="#cbd5e1" stroke-dasharray="3,2"/>
      <circle cx="100" cy="92" r="3.5" fill="#0f172a"/>
      <text x="88" y="84" font-size="11" font-weight="800">O</text>
      <circle cx="70" cy="40" r="6" fill="#dc2626"/>
      <text x="64" y="28" text-anchor="end" font-size="11" font-weight="800" fill="#dc2626">+q</text>
      <circle cx="130" cy="40" r="6" fill="#dc2626"/>
      <text x="136" y="28" font-size="11" font-weight="800" fill="#dc2626">+q</text>
      <circle cx="160" cy="92" r="6" fill="#dc2626"/>
      <text x="170" y="96" font-size="11" font-weight="800" fill="#dc2626">+q</text>
      <circle cx="130" cy="144" r="6" fill="#2563eb"/>
      <text x="136" y="160" font-size="11" font-weight="800" fill="#2563eb">−q</text>
      <circle cx="70" cy="144" r="6" fill="#2563eb"/>
      <text x="64" y="160" text-anchor="end" font-size="11" font-weight="800" fill="#2563eb">−q</text>
      <circle cx="40" cy="92" r="6" fill="#2563eb"/>
      <text x="28" y="96" text-anchor="end" font-size="11" font-weight="800" fill="#2563eb">−q</text>
      <line x1="100" y1="92" x2="74" y2="137" stroke="#059669" stroke-width="2.6" marker-end="url(#e112G)"/>
      <text x="118" y="120" font-size="11" font-weight="800" fill="#059669">E⃗_O</text>
      <rect x="196" y="26" width="176" height="136" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
      <text x="206" y="48" font-size="11" font-weight="800" fill="#0f172a">3 cấu hình ở câu (2):</text>
      <text x="206" y="72" font-size="10.5" font-weight="700" fill="#475569">• (+,−,+,−,+,−): E_O = 0</text>
      <text x="206" y="96" font-size="10.5" font-weight="700" fill="#059669">• (+,+,+,−,−,−): E_O = 4E₀</text>
      <text x="206" y="120" font-size="10.5" font-weight="700" fill="#2563eb">• (+,+,−,+,−,−): E_O = 2E₀</text>
      <text x="206" y="146" font-size="10" fill="#64748b">Với E₀ = |q| / (4πεε₀a²)</text>
      <defs><marker id="e112G" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#059669"/></marker></defs>
    `, 380, 184, "Hình 1.12: Ghép 3 cặp đỉnh đối xứng qua tâm O của lục giác đều cạnh a"),
    hint: "Tâm lục giác đều cách mỗi đỉnh một khoảng R = a, nên mỗi đỉnh gây E₀ = k|q|/(εa²). Hãy ghép 3 cặp đỉnh đối xứng qua tâm O!",
    steps: [
      `<b>Thiết lập đại lượng cơ sở:</b><br/>Trong lục giác đều cạnh a, khoảng cách từ tâm O đến mỗi đỉnh đều bằng đúng a. Độ lớn do mỗi điện tích đặt tại đỉnh gây ra tại tâm O:${SOLEQ(`E₀ = ${FR("|q|", "4πεε₀a²")}`)}`,
      `<b>1) Trường hợp 6 điện tích cùng dấu:</b><br/>Ghép 6 đỉnh thành 3 cặp đỉnh đối xứng qua tâm O. Hai điện tích ở mỗi cặp cùng dấu, cùng độ lớn ⇒ sinh ra hai véctơ E⃗ bằng nhau và ngược chiều qua O nên tự triệt tiêu:<br/>⇒ <b>E⃗_O = 0⃗</b>.`,
      `<b>2) Trường hợp 3 điện tích dương (+q) và 3 điện tích âm (−q) — Xét đủ 3 cấu hình khác nhau (trừ quay/lật):</b><br/>• <b>Cấu hình (a) đặt xen kẽ (+, −, +, −, +, −):</b> cả 3 cặp đối xứng qua O đều gồm hai điện tích cùng dấu (+ đối +, − đối −) nên từng cặp tự triệt tiêu:<br/>⇒ E_O = 0.<br/>• <b>Cấu hình (b) đặt liên tiếp (+, +, +, −, −, −):</b> cả 3 cặp đối xứng qua O đều trái dấu (+ đối −) ⇒ mỗi cặp tổng hợp thành véctơ độ lớn 2E₀ hướng về phía điện tích âm. Ba véctơ 2E₀ hợp thành 2 góc 60°: hai véctơ hai bên tổng hợp dọc theo trục véctơ giữa là 2·(2E₀)·cos 60° = 2E₀:${SOLEQ(`E_O = 2E₀ + 2E₀ = 4E₀ = ${FR("|q|", "πεε₀a²")}`)}• <b>Cấu hình (c) đặt (+, +, −, +, −, −):</b> có 1 cặp (+ đối +) tự triệt tiêu, còn lại 2 cặp (+ đối −) đều có độ lớn 2E₀ lệch nhau góc 120°:${SOLEQ(`E_O = ${SQ("(2E₀)² + (2E₀)² + 2(2E₀)² cos 120°")} = 2E₀ = ${FR("|q|", "2πεε₀a²")}`)}`
    ],
    trap: "Bỏ sót cấu hình (b) và (c) ở câu 2 khi không liệt kê đủ các hoán vị trên 6 đỉnh lục giác!",
    answer: `1) E_O = 0<br/>2) Câu (a): E_O = 0;  Câu (b): E_O = ${FR("|q|", "πεε₀a²")};  Câu (c): E_O = ${FR("|q|", "2πεε₀a²")}`
  },
  {
    id: "1.13",
    chapter: 1,
    pattern: "Dạng 1: Định luật Coulomb & Cân bằng cơ học",
    slideId: "S1-6",
    sourceOrigin: `Từ <b>Slide 1.6 &amp; Slide 1.1</b>: Mặt phẳng rộng vô hạn tích điện đều mật độ mặt σ tạo ra điện trường đều vuông góc mặt phẳng: E = ${FR("σ", "2ε₀")}. Kết hợp điều kiện cân bằng 3 lực trên dây treo tan α = ${FR("qE", "mg")}.`,
    statement: "Trên hình 1–5 AA' là một mặt phẳng vô hạn tích điện đều với mật độ điện mặt σ = 4·10⁻⁹ C/cm² và B là một quả cầu tích điện cùng dấu với điện tích trên mặt phẳng. Khối lượng quả cầu m = 1 g, điện tích q = 10⁻⁹ C. Hỏi sợi dây treo quả cầu lệch đi một góc bao nhiêu so với phương thẳng đứng?",
    svg: SVG(`
      <line x1="75" y1="18" x2="75" y2="172" stroke="#dc2626" stroke-width="3.6"/>
      <text x="64" y="28" text-anchor="end" font-size="11.5" font-weight="800" fill="#dc2626">A</text>
      <text x="64" y="168" text-anchor="end" font-size="11.5" font-weight="800" fill="#dc2626">A'</text>
      <text x="58" y="96" text-anchor="end" font-size="11.5" font-weight="700" fill="#dc2626">+σ</text>
      <line x1="75" y1="68" x2="185" y2="68" stroke="#93c5fd" stroke-width="1.4" marker-end="url(#e113B)"/>
      <line x1="75" y1="158" x2="185" y2="158" stroke="#93c5fd" stroke-width="1.4" marker-end="url(#e113B)"/>
      <text x="180" y="60" font-size="10.5" font-weight="700" fill="#2563eb">E⃗ = σ / (2ε₀)</text>
      <line x1="75" y1="26" x2="138" y2="118" stroke="#334155" stroke-width="2"/>
      <path d="M 75 64 A 38 38 0 0 0 96 57" fill="none" stroke="#475569" stroke-width="1.5"/>
      <text x="89" y="54" font-size="11.5" font-weight="700">α</text>
      <circle cx="138" cy="118" r="8.5" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
      <text x="150" y="108" font-size="11.5" font-weight="800">B (q, m)</text>
      <line x1="138" y1="118" x2="195" y2="118" stroke="#2563eb" stroke-width="2.4" marker-end="url(#e113B)"/>
      <text x="202" y="122" font-size="11.5" font-weight="800" fill="#2563eb">F⃗_đ = qE⃗</text>
      <line x1="138" y1="118" x2="138" y2="165" stroke="#0f172a" stroke-width="2.4" marker-end="url(#e113K)"/>
      <text x="148" y="164" font-size="11.5" font-weight="800">P⃗ = mg⃗</text>
      <rect x="242" y="34" width="128" height="82" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
      <text x="252" y="56" font-size="10.5" font-weight="700" fill="#dc2626">σ = 4·10⁻⁵ C/m²</text>
      <text x="252" y="78" font-size="10.5" font-weight="700" fill="#2563eb">tan α = F_đ / P</text>
      <text x="252" y="100" font-size="10.5" font-weight="700" fill="#059669">= qσ / (2ε₀mg)</text>
      <defs>
        <marker id="e113B" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#2563eb"/></marker>
        <marker id="e113K" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#0f172a"/></marker>
      </defs>
    `, 380, 184, "Hình 1–5: Quả cầu B cân bằng dưới lực đẩy ngang F⃗_đ của mặt phẳng vô hạn AA'"),
    hint: "Đổi σ từ C/cm² sang C/m² (× 10⁴!). Mặt phẳng vô hạn tạo điện trường đều vuông góc đẩy B ra xa với E = σ/(2ε₀).",
    steps: [
      `<b>Đổi sang đơn vị chuẩn SI:</b><br/>• Mật độ điện mặt: σ = 4·10⁻⁹ C/cm² = 4·10⁻⁹ / 10⁻⁴ = 4·10⁻⁵ C/m².<br/>• Khối lượng quả cầu: m = 1 g = 10⁻³ kg; điện tích q = 10⁻⁹ C.`,
      `<b>Tính cường độ điện trường của mặt phẳng rộng vô hạn:</b>${SOLEQ(`E = ${FR("σ", "2ε₀")} = ${FR("4·10⁻⁵", "2 · 8,86·10⁻¹²")} ≈ 2,257·10⁶ V/m`)}`,
      `<b>Viết phương trình cân bằng lực &amp; tính góc lệch α:</b><br/>Quả cầu B chịu T⃗ + P⃗ + F⃗_đ = 0⃗ với F_đ = q·E nằm ngang đẩy ra xa mặt phẳng:${SOLEQ(`tan α = ${FR("F_đ", "P")} = ${FR("q·E", "m·g")} = ${FR("q·σ", "2ε₀·m·g")}`)}Thay số (g = 9,8 m/s²):${SOLEQ(`tan α = ${FR("10⁻⁹ · 4·10⁻⁵", "2 · 8,86·10⁻¹² · 10⁻³ · 9,8")} ≈ 0,2303  ⇒  α ≈ 12°58' ≈ 13°`)}`
    ],
    trap: "Quên đổi σ từ C/cm² sang C/m² (sai lệch 10 000 lần)!",
    answer: `α ≈ 12°58' (≈ 13°)`
  },
  {
    id: "1.17",
    chapter: 1,
    pattern: "Dạng 2: Tích phân vật tích điện liên tục",
    slideId: "S1-3",
    sourceOrigin: `Từ <b>Slide 1.3 &amp; Slide 1.6</b>: Áp dụng nguyên lý chồng chất ngược (bù lỗ): Mặt phẳng khoét lỗ = Mặt phẳng vô hạn nguyên vẹn (+σ) trừ đi Đĩa tròn đặc bán kính a (+σ): ${SOLEQ(`E_đĩa(b) = ${FR("σ", "2εε₀")}(1 − ${FR("b", SQ("a² + b²"))})  ⇒  E_lỗ = E_mp − E_đĩa`)}`,
    statement: "Một mặt phẳng tích điện đều với mật độ σ. Tại khoảng giữa của mặt có một lỗ hổng tròn bán kính a nhỏ so với kích thước của mặt. Tính cường độ điện trường tại một điểm nằm trên đường thẳng vuông góc với mặt phẳng và đi qua tâm lỗ hổng, cách tâm đó một đoạn b.",
    svg: SVG(`
      <polygon points="35,148 195,148 238,76 78,76" fill="#fee2e2" stroke="#dc2626" stroke-width="2.2"/>
      <ellipse cx="136" cy="112" rx="34" ry="15" fill="#ffffff" stroke="#2563eb" stroke-width="2.2" stroke-dasharray="4,2"/>
      <line x1="136" y1="112" x2="170" y2="112" stroke="#2563eb" stroke-width="1.6"/>
      <text x="153" y="124" text-anchor="middle" font-size="11" font-weight="800" fill="#2563eb">a</text>
      <line x1="136" y1="112" x2="136" y2="38" stroke="#475569" stroke-dasharray="3,2" stroke-width="1.5"/>
      <text x="145" y="72" font-size="11" font-weight="700">b</text>
      <circle cx="136" cy="38" r="4" fill="#0f172a"/>
      <text x="126" y="42" text-anchor="end" font-size="11.5" font-weight="800">M</text>
      <line x1="136" y1="38" x2="136" y2="10" stroke="#059669" stroke-width="2.5" marker-end="url(#e117G)"/>
      <text x="146" y="22" font-size="11.5" font-weight="800" fill="#059669">E⃗_lỗ</text>
      <rect x="248" y="28" width="124" height="122" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
      <text x="258" y="48" font-size="10.5" font-weight="800" fill="#0f172a">Chồng chất ngược:</text>
      <text x="258" y="70" font-size="10.5" font-weight="700" fill="#dc2626">E_đầy = σ / (2εε₀)</text>
      <text x="258" y="92" font-size="10.5" font-weight="700" fill="#2563eb">E_đĩa = E_đầy(1 − b/r)</text>
      <text x="258" y="114" font-size="10.5" font-weight="700" fill="#059669">E_lỗ = E_đầy − E_đĩa</text>
      <text x="258" y="136" font-size="10" fill="#475569">(với r = √(a² + b²))</text>
      <defs><marker id="e117G" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#059669"/></marker></defs>
    `, 380, 174, "Hình 1.17: Mặt khoét lỗ tròn bán kính a = Mặt phẳng vô hạn đầy trừ đi Đĩa tròn bán kính a"),
    hint: "Không tích phân trực tiếp từ a ra ∞ mà dùng nguyên lý chồng chất ngược: Mặt có lỗ = Mặt vô hạn ĐẦY − Đĩa tròn bán kính a.",
    steps: [
      `<b>Áp dụng nguyên lý chồng chất ngược (phương pháp bù lỗ):</b><br/>Mặt phẳng vô hạn nguyên vẹn = Mặt phẳng bị khoét lỗ bán kính a + Đĩa tròn lấp đầy bán kính a (cùng mật độ σ).<br/>Vì hai phần tạo tại điểm M trên trục lỗ tròn hai véctơ điện trường cùng phương vuông góc mặt phẳng:${SOLEQ(`E⃗_lỗ + E⃗_đĩa = E⃗_đầy  ⇒  E_lỗ = E_đầy − E_đĩa`)}`,
      `<b>Tính thành phần của mặt phẳng đầy và đĩa tròn bán kính a:</b><br/>• Mặt phẳng vô hạn đầy: E_đầy = ${FR("σ", "2εε₀")}.<br/>• Đĩa tròn bán kính a (chia đĩa thành các vành khăn bán kính x, bề rộng dx, tích phân dọc trục từ 0 → a):${SOLEQ(`E_đĩa = ${INT("0", "a", `${FR("b·σ·2πx dx", "4πεε₀(x² + b²)^(3/2)")}`)} = ${FR("σ", "2εε₀")}·(1 − ${FR("b", SQ("a² + b²"))})`)}`,
      `<b>Trừ hai kết quả thu được cường độ tại M:</b>${SOLEQ(`E_lỗ = ${FR("σ", "2εε₀")} − ${FR("σ", "2εε₀")}·(1 − ${FR("b", SQ("a² + b²"))}) = ${FR("σ·b", `2εε₀${SQ("a² + b²")}`)}`)}`
    ],
    trap: "Lao vào viết tích phân suy rộng trực tiếp từ a đến ∞ thay vì dùng nguyên lý chồng chất ngược!",
    answer: `E = ${FR("σ·b", `2εε₀·${SQ("a² + b²")}`)}`
  },
  {
    id: "1.18",
    chapter: 1,
    pattern: "Dạng 2: Tích phân vật tích điện liên tục",
    slideId: "S1-3",
    sourceOrigin: `Từ <b>Slide 1.3</b>: Cường độ điện trường trên trung trực đoạn dây thẳng dài l = 2a tại khoảng cách r là E = ${FR("λ", "2πε₀r")}·sin α với sin α = ${FR("a", SQ("a² + r²"))}. Khi r ≪ a (khoảng cách rất gần dây), sin α ≈ 1 quay về công thức dây vô hạn.`,
    statement: "Một hạt bụi mang điện tích q₂ = −1,7·10⁻¹⁶ C ở cách một dây dẫn thẳng một khoảng r = 0,4 cm và ở gần đường trung trực của dây dẫn ấy. Đoạn dây dẫn này dài l = 150 cm, mang điện tích q₁ = 2·10⁻⁷ C phân bố đều. Xác định lực tác dụng lên hạt bụi.",
    svg: SVG(`
      <line x1="35" y1="112" x2="345" y2="112" stroke="#dc2626" stroke-width="4"/>
      <text x="345" y="130" text-anchor="end" font-size="11" font-weight="700" fill="#dc2626">+q₁ = 2·10⁻⁷ C (l = 150 cm)</text>
      <line x1="35" y1="112" x2="190" y2="38" stroke="#94a3b8" stroke-dasharray="3,2"/>
      <line x1="345" y1="112" x2="190" y2="38" stroke="#94a3b8" stroke-dasharray="3,2"/>
      <line x1="190" y1="38" x2="190" y2="112" stroke="#64748b" stroke-dasharray="3,2"/>
      <circle cx="190" cy="38" r="5" fill="#2563eb"/>
      <text x="202" y="36" font-size="11.5" font-weight="800" fill="#2563eb">Hạt bụi q₂ &lt; 0</text>
      <line x1="190" y1="38" x2="190" y2="86" stroke="#059669" stroke-width="2.6" marker-end="url(#e118G)"/>
      <text x="200" y="72" font-size="11.5" font-weight="800" fill="#059669">F⃗ = |q₂|E⃗ (hút)</text>
      <text x="180" y="96" text-anchor="end" font-size="11" font-weight="700" fill="#475569">r = 0,4 cm</text>
      <text x="190" y="156" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">Vì r = 0,4 cm ≪ l/2 = 75 cm (sin α ≈ 0,99999 ≈ 1) ⇒ Xấp xỉ dây vô hạn</text>
      <defs><marker id="e118G" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#059669"/></marker></defs>
    `, 380, 170, "Hình 1.18: Hạt bụi âm nằm rất gần trung trực đoạn dây thẳng dài l = 150 cm"),
    hint: "Vì khoảng cách r = 0,4 cm cực nhỏ so với nửa chiều dài dây l/2 = 75 cm (sin α₀ ≈ 1), áp dụng công thức dây thẳng dài vô hạn!",
    steps: [
      `<b>Đổi đơn vị chuẩn SI &amp; tính mật độ điện dài λ:</b><br/>l = 150 cm = 1,5 m; r = 0,4 cm = 4·10⁻³ m.${SOLEQ(`λ = ${FR("q₁", "l")} = ${FR("2·10⁻⁷", "1,5")} = ${FR("4", "3")}·10⁻⁷ C/m`)}`,
      `<b>Kiểm tra điều kiện xấp xỉ dây vô hạn &amp; tính E:</b><br/>Khoảng cách tới dây r = 0,4 cm rất nhỏ so với nửa chiều dài dây a = l/2 = 75 cm (sin α = ${FR("75", SQ("75² + 0,4²"))} ≈ 0,999986 ≈ 1), nên áp dụng công thức dây thẳng dài vô hạn:${SOLEQ(`E = ${FR("λ", "2πε₀r")} = ${FR("2k·λ", "r")} = ${FR("2 · 9·10⁹ · (4/3)·10⁻⁷", "4·10⁻³")} = 6·10⁵ V/m`)}`,
      `<b>Tính lực tĩnh điện tác dụng lên hạt bụi:</b>${SOLEQ(`F = |q₂|·E = 1,7·10⁻¹⁶ · 6·10⁵ = 1,02·10⁻¹⁰ N`)}Vì q₁ > 0 và q₂ < 0 nên lực có phương vuông góc với dây, chiều hướng vào dây (lực hút).`
    ],
    trap: "Quên đổi r = 0,4 cm = 4·10⁻³ m hoặc quên chiều dài dây là l = 1,5 m!",
    answer: `F = 1,02·10⁻¹⁰ N (vuông góc và hướng vào dây)`
  },
  {
    id: "1.19",
    chapter: 1,
    pattern: "Dạng 3: Định lý O–G & Đối xứng",
    slideId: "S1-5",
    sourceOrigin: `Từ <b>Slide 1.5 &amp; Slide 1.6</b>: Định lý O–G suy ra điện trường mặt phẳng vô hạn tích điện đều là ĐIỆN TRƯỜNG ĐỀU (E⃗ = const⃗ tại mọi điểm, không phụ thuộc khoảng cách tới mặt phẳng): ${SOLEQ(`E = ${FR("σ", "2εε₀")}   ⇒   F⃗ = ${INT("thanh", "", "E⃗·dq")} = Q·E⃗`)}`,
    statement: "Trong điện trường của một mặt phẳng vô hạn tích điện đều có đặt hai thanh tích điện như nhau. Hỏi lực tác dụng của điện trường lên hai thanh đó có như nhau không nếu một thanh nằm song song với mặt phẳng còn thanh kia nằm thẳng góc với mặt phẳng?",
    svg: SVG(`
      <line x1="25" y1="138" x2="355" y2="138" stroke="#dc2626" stroke-width="3.6"/>
      <text x="348" y="154" text-anchor="end" font-size="11.5" font-weight="800" fill="#dc2626">Mặt phẳng vô hạn (+σ)</text>
      <line x1="55" y1="132" x2="55" y2="28" stroke="#2563eb" stroke-width="1.6" stroke-dasharray="3,2" marker-end="url(#e119B)"/>
      <line x1="190" y1="132" x2="190" y2="28" stroke="#2563eb" stroke-width="1.6" stroke-dasharray="3,2" marker-end="url(#e119B)"/>
      <line x1="325" y1="132" x2="325" y2="28" stroke="#2563eb" stroke-width="1.6" stroke-dasharray="3,2" marker-end="url(#e119B)"/>
      <text x="190" y="20" text-anchor="middle" font-size="11" font-weight="800" fill="#2563eb">E⃗ đều = σ / (2εε₀) không đổi mọi nơi</text>
      <line x1="82" y1="92" x2="162" y2="92" stroke="#0f172a" stroke-width="5"/>
      <line x1="122" y1="92" x2="122" y2="48" stroke="#059669" stroke-width="2.6" marker-end="url(#e119G)"/>
      <text x="132" y="58" font-size="11.5" font-weight="800" fill="#059669">F⃗₁ = Q·E⃗</text>
      <text x="122" y="116" text-anchor="middle" font-size="11" font-weight="700">Thanh 1 (∥ mặt phẳng)</text>
      <line x1="255" y1="56" x2="255" y2="122" stroke="#0f172a" stroke-width="5"/>
      <line x1="255" y1="56" x2="255" y2="24" stroke="#059669" stroke-width="2.6" marker-end="url(#e119G)"/>
      <text x="266" y="38" font-size="11.5" font-weight="800" fill="#059669">F⃗₂ = Q·E⃗</text>
      <text x="270" y="96" font-size="11" font-weight="700">Thanh 2 (⊥)</text>
      <text x="190" y="172" text-anchor="middle" font-size="11" font-weight="700" fill="#059669">E⃗ hằng véctơ ⇒ F⃗₁ = F⃗₂ = Q·E⃗ (Hoàn toàn như nhau)</text>
      <defs>
        <marker id="e119B" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#2563eb"/></marker>
        <marker id="e119G" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#059669"/></marker>
      </defs>
    `, 380, 182, "Hình 1.19: Hai thanh tích điện giống nhau đặt song song và vuông góc trong điện trường đều"),
    hint: "Điện trường của mặt phẳng vô hạn là ĐIỆN TRƯỜNG ĐỀU tại mọi điểm ⇒ chia thanh thành phần tử dq thì F⃗ = ∫ E⃗ dq = Q·E⃗!",
    steps: [
      `<b>Chứng minh điện trường là đều:</b><br/>Áp dụng định lý O–G, cường độ điện trường do mặt phẳng rộng vô hạn tích điện đều mật độ σ gây ra tại điểm bất kì đều vuông góc mặt phẳng và có độ lớn không đổi (không phụ thuộc khoảng cách tới mặt phẳng):${SOLEQ(`E⃗ = const⃗   (với độ lớn E = ${FR("σ", "2εε₀")})`)}`,
      `<b>Tính tổng hợp lực điện trường lên thanh tích điện Q:</b><br/>Chia mỗi thanh thành vô số phần tử nhỏ mang điện tích dq. Lực tác dụng lên từng phần tử là dF⃗ = E⃗·dq.<br/>Lấy tích phân trên toàn bộ thanh (đưa được véctơ hằng E⃗ ra ngoài dấu tích phân):${SOLEQ(`F⃗ = ${INT("thanh", "", "dF⃗")} = ${INT("thanh", "", "E⃗·dq")} = E⃗·${INT("thanh", "", "dq")} = Q·E⃗`)}`,
      `<b>Kết luận chặt chẽ:</b><br/>Vì hai thanh mang tổng điện tích Q như nhau, lực điện trường tác dụng lên cả hai thanh đều bằng Q·E⃗, <b>hoàn toàn như nhau</b> về phương, chiều lẫn độ lớn dù một thanh đặt song song hay vuông góc với mặt phẳng.`
    ],
    trap: "Ngộ nhận cảm tính rằng thanh đặt vuông góc có một đầu gần mặt phẳng hơn nên chịu lực mạnh hơn!",
    answer: `Lực tác dụng lên hai thanh là HOÀN TOÀN NHƯ NHAU (F⃗ = Q·E⃗)`
  },
  {
    id: "1.22",
    chapter: 1,
    pattern: "Dạng 3: Định lý O–G & Đối xứng",
    slideId: "S1-6",
    sourceOrigin: `Từ <b>Slide 1.6 &amp; Slide 1.7</b>: Dây thẳng dài mang mật độ dài ±λ gây điện trường hướng kính E(r) = ${FR("λ", "2πε₀r")}. Tích phân hiệu điện thế U = ${INT("r", "l−r", "E(x) dx")} giữa hai dây song song suy ra liên hệ trực tiếp giữa U và λ.`,
    statement: "Giữa hai dây dẫn hình trụ song song cách nhau một khoảng l = 15 cm người ta đặt một hiệu điện thế U = 1 500 V. Bán kính tiết diện mỗi dây là r = 0,1 cm. Hãy xác định cường độ điện trường tại trung điểm của khoảng cách giữa hai sợi dây biết rằng các dây dẫn đặt trong không khí.",
    svg: SVG(`
      <line x1="65" y1="84" x2="315" y2="84" stroke="#64748b" stroke-dasharray="4,2"/>
      <circle cx="55" cy="84" r="12" fill="#fee2e2" stroke="#dc2626" stroke-width="2.2"/>
      <text x="55" y="88" text-anchor="middle" font-size="13" font-weight="800" fill="#dc2626">+</text>
      <text x="55" y="58" text-anchor="middle" font-size="11.5" font-weight="800" fill="#dc2626">+λ (r)</text>
      <circle cx="325" cy="84" r="12" fill="#dbeafe" stroke="#2563eb" stroke-width="2.2"/>
      <text x="325" y="88" text-anchor="middle" font-size="13" font-weight="800" fill="#2563eb">−</text>
      <text x="325" y="58" text-anchor="middle" font-size="11.5" font-weight="800" fill="#2563eb">−λ (r)</text>
      <circle cx="190" cy="84" r="4.5" fill="#059669"/>
      <text x="190" y="64" text-anchor="middle" font-size="12" font-weight="800" fill="#059669">M (trung điểm)</text>
      <line x1="190" y1="80" x2="245" y2="80" stroke="#dc2626" stroke-width="2.2" marker-end="url(#e122R)"/>
      <line x1="190" y1="88" x2="245" y2="88" stroke="#2563eb" stroke-width="2.2" marker-end="url(#e122B)"/>
      <text x="252" y="88" font-size="11" font-weight="800" fill="#059669">E⃗₁ + E⃗₂</text>
      <line x1="55" y1="122" x2="190" y2="122" stroke="#475569" stroke-width="1.3"/>
      <text x="122" y="135" text-anchor="middle" font-size="10.5" fill="#475569">l/2 = 7,5 cm</text>
      <line x1="190" y1="122" x2="325" y2="122" stroke="#475569" stroke-width="1.3"/>
      <text x="258" y="135" text-anchor="middle" font-size="10.5" fill="#475569">l/2 = 7,5 cm</text>
      <text x="190" y="158" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">l = 15 cm; r = 0,1 cm; U = 1 500 V ⇒ E_M = 2U / [l·ln((l−r)/r)]</text>
      <defs>
        <marker id="e122R" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#dc2626"/></marker>
        <marker id="e122B" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#2563eb"/></marker>
      </defs>
    `, 380, 172, "Hình 1.22: Điện trường tại trung điểm giữa hai dây trụ song song tích điện trái dấu"),
    hint: "Chứng minh công thức hiệu điện thế U giữa 2 dây trụ tích điện +λ và −λ bằng tích phân từ x = r đến x = l − r, từ đó rút ra λ và thay vào E tại trung điểm x = l/2.",
    steps: [
      `<b>Thiết lập biểu thức điện trường giữa hai dây tại tọa độ x (r ≤ x ≤ l − r):</b><br/>Hai dây trụ mang mật độ điện dài trái dấu +λ và −λ. Vì bán kính dây r ≪ l, trên đường nối hai dây thì E⃗₁ (hướng ra khỏi dây +) và E⃗₂ (hướng vào dây −) cùng chiều nhau:${SOLEQ(`E(x) = E₁(x) + E₂(x) = ${FR("λ", "2πε₀")}(${FR("1", "x")} + ${FR("1", "l − x")})`)}`,
      `<b>Tìm liên hệ giữa hiệu điện thế U và mật độ điện dài λ:</b>${SOLEQ(`U = ${INT("r", "l − r", "E(x) dx")} = ${FR("λ", "2πε₀")}·[ln x − ln(l − x)]_{r}^{l − r} = ${FR("λ", "πε₀")}·ln(${FR("l − r", "r")})`)}Rút ra: ${FR("λ", "πε₀")} = ${FR("U", "ln((l − r)/r)")}.`,
      `<b>Tính cường độ điện trường tại trung điểm M (x = ${FR("l", "2")}):</b>${SOLEQ(`E_M = 2·${FR("λ", "2πε₀·(l/2)")} = ${FR("2λ", "πε₀·l")} = ${FR("2U", "l · ln((l − r)/r)")}`)}Thay số (l = 0,15 m; ${FR("l − r", "r")} = ${FR("14,9", "0,1")} = 149):${SOLEQ(`E_M = ${FR("2 · 1 500", "0,15 · ln 149")} = ${FR("20 000", "5,0039")} ≈ 3 997 V/m ≈ 4,0 kV/m`)}`
    ],
    trap: "Quên nhân 2 trong biểu thức E_M (tưởng điện trường tại trung điểm chỉ do 1 dây gây ra)!",
    answer: `E_M = ${FR("2U", "l·ln((l−r)/r)")} ≈ 4,0·10³ V/m`
  },
  {
    id: "1.24",
    chapter: 1,
    pattern: "Dạng 4: Công, Điện thế & Hệ thức E–V",
    slideId: "S1-7",
    sourceOrigin: `Từ <b>Slide 1.7 &amp; Slide 1.8</b>: Bên ngoài quả cầu bán kính R tích điện Q = σ·4πR², điện thế tại điểm cách TÂM quả cầu đoạn r_M (với gốc V_∞ = 0) là V_M = ${FR("Q", "4πε₀r_M")}. Công đưa q ra vô cực là A = q(V_M − V_∞).`,
    statement: "Tính công cần thiết để dịch chuyển một điện tích q = (1/3)·10⁻⁷ C từ một điểm M cách mặt quả cầu tích điện bán kính R = 10 cm một khoảng r = 1 cm ra xa vô cực. Biết quả cầu có mật độ điện mặt σ = 10⁻¹¹ C/cm².",
    svg: SVG(`
      <circle cx="84" cy="88" r="48" fill="#fef3c7" stroke="#d97706" stroke-width="2.4"/>
      <circle cx="84" cy="88" r="3" fill="#0f172a"/>
      <text x="76" y="82" text-anchor="end" font-size="11" font-weight="800">O</text>
      <line x1="84" y1="88" x2="132" y2="88" stroke="#475569" stroke-width="1.6"/>
      <text x="108" y="80" text-anchor="middle" font-size="11" font-weight="700">R=10</text>
      <line x1="132" y1="88" x2="176" y2="88" stroke="#dc2626" stroke-width="2"/>
      <text x="154" y="80" text-anchor="middle" font-size="10.5" font-weight="700" fill="#dc2626">r=1</text>
      <circle cx="176" cy="88" r="4.5" fill="#dc2626"/>
      <text x="176" y="68" text-anchor="middle" font-size="11.5" font-weight="800" fill="#dc2626">M (q)</text>
      <line x1="184" y1="88" x2="328" y2="88" stroke="#2563eb" stroke-width="2.2" stroke-dasharray="5,3" marker-end="url(#e124B)"/>
      <text x="265" y="76" text-anchor="middle" font-size="11" font-weight="800" fill="#2563eb">Dịch chuyển ra ∞ (V_∞ = 0)</text>
      <line x1="84" y1="150" x2="176" y2="150" stroke="#1d4ed8" stroke-width="1.5"/>
      <text x="130" y="166" text-anchor="middle" font-size="11" font-weight="800" fill="#1d4ed8">r_M = R + r = 11 cm = 0,11 m</text>
      <text x="348" y="166" text-anchor="end" font-size="10.5" fill="#475569">σ = 10⁻⁷ C/m²</text>
      <defs><marker id="e124B" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#2563eb"/></marker></defs>
    `, 380, 178, "Hình 1.24: Lưu ý điểm M cách MẶT cầu r = 1 cm nên cách TÂM khoảng r_M = R + r = 11 cm"),
    hint: "Cẩn thận: M cách BỀ MẶT cầu 1 cm nên cách TÂM quả cầu là r_M = R + r = 11 cm; công đưa ra vô cực A = q(V_M − V_∞).",
    steps: [
      `<b>Đổi đơn vị chuẩn SI &amp; xác định khoảng cách tới TÂM quả cầu:</b><br/>• R = 10 cm = 0,10 m; khoảng cách tới mặt cầu r = 1 cm = 0,01 m ⇒ <b>r_M = R + r = 0,11 m</b>.<br/>• Mật độ điện mặt: σ = 10⁻¹¹ C/cm² = 10⁻¹¹ / 10⁻⁴ = 10⁻⁷ C/m².`,
      `<b>Tính tổng điện tích Q &amp; điện thế tại M:</b><br/>Q = σ·4πR². Vì M nằm ngoài quả cầu (r_M > R), điện thế tại M (với gốc V_∞ = 0) là:${SOLEQ(`V_M = ${FR("Q", "4πε₀r_M")} = ${FR("σ·4πR²", "4πε₀r_M")} = ${FR("σ·R²", "ε₀·r_M")}`)}`,
      `<b>Tính công dịch chuyển điện tích q từ M ra vô cực:</b>${SOLEQ(`A = q·(V_M − V_∞) = q·${FR("σ·R²", "ε₀·r_M")}`)}Thay số (q = (1/3)·10⁻⁷ C; ε₀ = 8,86·10⁻¹²):${SOLEQ(`A = ${FR("(1/3)·10⁻⁷ · 10⁻⁷ · 0,10²", "8,86·10⁻¹² · 0,11")} = ${FR("3,333·10⁻¹⁷", "9,746·10⁻¹³")} ≈ 3,42·10⁻⁵ J`)}`
    ],
    trap: "Nhầm r = 1 cm là khoảng cách tới TÂM quả cầu (quên cộng thêm bán kính R = 10 cm) và quên đổi C/cm² → C/m²!",
    answer: `A ≈ 3,42·10⁻⁵ J`
  },
  {
    id: "1.26",
    chapter: 1,
    pattern: "Dạng 4: Công, Điện thế & Hệ thức E–V",
    slideId: "S1-7",
    sourceOrigin: `Từ <b>Slide 1.7 &amp; Slide 1.6</b>: Công của lực điện do dây thẳng dài vô hạn mật độ dài λ tác dụng lên q dịch chuyển theo phương bán kính từ r₁ đến r₂: ${SOLEQ(`A = q(V₁ − V₂) = ${INT("r₁", "r₂", `q·${FR("λ", "2πε₀r")} dr`)} = ${FR("q·λ", "2πε₀")}·ln${FR("r₁", "r₂")}`)}`,
    statement: "Một điện tích điểm q = (2/3)·10⁻⁹ C nằm cách một sợi dây dài tích điện đều một khoảng r₁ = 4 cm; dưới tác dụng của điện trường do sợi dây gây ra, điện tích di chuyển theo hướng đường sức điện trường đến khoảng cách r₂ = 2 cm, khi đó lực điện trường thực hiện công A = 50·10⁻⁷ J. Tính mật độ điện dài λ của dây.",
    svg: SVG(`
      <line x1="70" y1="20" x2="70" y2="152" stroke="#dc2626" stroke-width="3.8"/>
      <text x="58" y="34" text-anchor="end" font-size="11.5" font-weight="800" fill="#dc2626">Dây (λ &lt; 0)</text>
      <line x1="70" y1="86" x2="340" y2="86" stroke="#64748b" stroke-dasharray="4,2"/>
      <circle cx="170" cy="86" r="4.5" fill="#059669"/>
      <text x="170" y="106" text-anchor="middle" font-size="11" font-weight="700" fill="#059669">r₂ = 2 cm</text>
      <circle cx="285" cy="86" r="5" fill="#2563eb"/>
      <text x="285" y="106" text-anchor="middle" font-size="11" font-weight="700" fill="#2563eb">r₁ = 4 cm</text>
      <line x1="278" y1="68" x2="176" y2="68" stroke="#2563eb" stroke-width="2.6" marker-end="url(#e126B)"/>
      <text x="228" y="56" text-anchor="middle" font-size="11" font-weight="800" fill="#2563eb">q &gt; 0 tự dịch chuyển vào gần dây (A &gt; 0)</text>
      <line x1="70" y1="138" x2="170" y2="138" stroke="#059669" stroke-width="1.3"/>
      <text x="120" y="152" text-anchor="middle" font-size="10.5" fill="#059669">r₂ = 2 cm</text>
      <line x1="70" y1="164" x2="285" y2="164" stroke="#475569" stroke-width="1.3"/>
      <text x="178" y="175" text-anchor="middle" font-size="10.5" fill="#475569">r₁ = 4 cm  ⇒  Hút vào dây ⇒ λ mang dấu ÂM (−)</text>
      <defs><marker id="e126B" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#2563eb"/></marker></defs>
    `, 380, 182, "Hình 1.26: Điện tích dương q > 0 tự tiến gần lại dây sinh công dương chứng tỏ λ < 0"),
    hint: "Tích phân công dA = q·E(r) dr với E(r) = λ/(2πε₀r) từ r₁ = 4 cm tới r₂ = 2 cm ra A = [qλ/(2πε₀)]·ln(r₁/r₂).",
    steps: [
      `<b>Biện luận dấu mật độ điện dài λ từ chiều chuyển động:</b><br/>Dưới tác dụng của riêng lực điện, điện tích dương q > 0 tự dịch chuyển từ vị trí xa (r₁ = 4 cm) lại gần dây hơn (r₂ = 2 cm) và lực điện sinh công dương A > 0.<br/>⇒ Lực điện hướng vào phía dây (lực hút) ⇒ <b>Sợi dây tích điện ÂM (λ < 0)</b>.`,
      `<b>Thiết lập công thức tính công lực điện trường:</b><br/>Độ lớn cường độ điện trường của dây dài tại khoảng cách r là E(r) = ${FR("|λ|", "2πε₀r")}. Khi q > 0 tiến từ r₁ lại r₂ (dr < 0), lực điện cùng chiều dịch chuyển nên:${SOLEQ(`A = ${INT("r₂", "r₁", `q·${FR("|λ|", "2πε₀r")} dr`)} = ${FR("q·|λ|", "2πε₀")}·ln${FR("r₁", "r₂")}`)}`,
      `<b>Giải tìm |λ| &amp; kết luận dấu:</b>${SOLEQ(`|λ| = ${FR("2πε₀·A", `q·ln(${FR("r₁", "r₂")})`)} = ${FR("2 · 3,14 · 8,86·10⁻¹² · 50·10⁻⁷", "(2/3)·10⁻⁹ · ln 2")} ≈ 6,02·10⁻⁷ C/m`)}Kết hợp dấu đã biện luận ở Bước 1: <b>λ ≈ −6,02·10⁻⁷ C/m</b>.`
    ],
    trap: "Quên xét chiều dịch chuyển của q > 0 lại gần dây để suy ra dấu âm của mật độ điện dài λ!",
    answer: `λ ≈ −6,02·10⁻⁷ C/m`
  },
  {
    id: "1.29",
    chapter: 1,
    pattern: "Dạng 4: Công, Điện thế & Hệ thức E–V",
    slideId: "S1-8",
    sourceOrigin: `Từ <b>Slide 1.8</b>: Vì điện thế V là đại lượng VÔ HƯỚNG nên KHÔNG phải chiếu cos α; chỉ cần chia đĩa thành vành khăn bán kính x, bề rộng dx (dS = 2πx dx) rồi tích phân trực tiếp: ${SOLEQ(`V = ${INT("0", "R", FR("dq", `4πεε₀${SQ("x² + h²")}`))}`)}`,
    statement: "Tính điện thế tại một điểm trên trục của một đĩa tròn mang điện tích đều và cách tâm đĩa một khoảng h. Đĩa có bán kính R, mật độ điện mặt σ (chọn gốc điện thế ở vô cùng).",
    svg: SVG(`
      <ellipse cx="90" cy="88" rx="28" ry="64" fill="#fee2e2" fill-opacity="0.7" stroke="#dc2626" stroke-width="2.4"/>
      <ellipse cx="90" cy="88" rx="16" ry="38" fill="none" stroke="#2563eb" stroke-width="3"/>
      <line x1="42" y1="88" x2="345" y2="88" stroke="#475569" stroke-dasharray="4,2"/>
      <line x1="90" y1="88" x2="90" y2="50" stroke="#2563eb" stroke-width="1.6"/>
      <text x="82" y="68" text-anchor="end" font-size="11" font-weight="800" fill="#2563eb">x</text>
      <circle cx="90" cy="88" r="3" fill="#0f172a"/>
      <text x="78" y="102" font-size="11" font-weight="700">O</text>
      <circle cx="242" cy="88" r="4.5" fill="#0f172a"/>
      <text x="242" y="106" text-anchor="middle" font-size="11.5" font-weight="800">M</text>
      <line x1="90" y1="50" x2="242" y2="88" stroke="#2563eb" stroke-width="1.8"/>
      <text x="172" y="58" font-size="11" font-weight="800" fill="#2563eb">r = √(x² + h²)</text>
      <text x="166" y="104" text-anchor="middle" font-size="11" font-weight="700" fill="#475569">h</text>
      <rect x="264" y="34" width="108" height="106" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
      <text x="272" y="54" font-size="10.5" font-weight="800" fill="#dc2626">Vành khăn dx:</text>
      <text x="272" y="74" font-size="10.5" fill="#0f172a">dS = 2πx·dx</text>
      <text x="272" y="94" font-size="10.5" fill="#2563eb">dq = σ·2πx·dx</text>
      <text x="272" y="114" font-size="10.5" font-weight="700" fill="#059669">dV = k·dq / r</text>
      <text x="272" y="132" font-size="10" fill="#475569">(Vô hướng!)</text>
      <text x="90" y="172" text-anchor="middle" font-size="10.5" font-weight="700" fill="#dc2626">Bán kính đĩa R, mật độ mặt σ</text>
    `, 380, 182, "Hình 1.29: Chia đĩa thành các vành khăn đồng tâm bán kính x (0 ≤ x ≤ R), bề rộng dx"),
    hint: "Điện thế là đại lượng VÔ HƯỚNG nên không cần chiếu vectơ! Chia đĩa thành vành khăn bán kính x dày dx: mọi điểm trên vành đều cách M đoạn √(x² + h²).",
    steps: [
      `<b>Chia đĩa thành các vành khăn đồng tâm mảnh:</b><br/>Xét vành khăn bán kính x (0 ≤ x ≤ R), bề rộng dx có diện tích dS = 2πx dx, mang điện tích:${SOLEQ(`dq = σ·dS = 2πσ·x dx`)}`,
      `<b>Viết biểu thức điện thế vi phân dV tại điểm M (với gốc V_∞ = 0):</b><br/>Mọi phần tử trên cùng một vành khăn đều cách M cùng một khoảng r = ${SQ("x² + h²")}:${SOLEQ(`dV = ${FR("dq", "4πεε₀·r")} = ${FR("2πσ·x dx", `4πεε₀${SQ("x² + h²")}`)} = ${FR("σ", "2εε₀")}·${FR("x dx", SQ("x² + h²"))}`)}`,
      `<b>Tích phân trên toàn bộ đĩa tròn (từ x = 0 đến x = R):</b><br/>Sử dụng vi phân d(x² + h²) = 2x dx:${SOLEQ(`V = ${FR("σ", "2εε₀")}·${INT("0", "R", FR("x dx", SQ("x² + h²")))} = ${FR("σ", "2εε₀")}·[${SQ("x² + h²")}]_{0}^{R} = ${FR("σ", "2εε₀")}·[${SQ("R² + h²")} − h]`)}`
    ],
    trap: "Nhầm công thức điện thế sang điện trường rồi nhân thêm thừa số chiếu cos α = h/√(x²+h²)!",
    answer: `V = ${FR("σ", "2εε₀")}·[${SQ("R² + h²")} − h]`
  },
  {
    id: "1.32",
    chapter: 1,
    pattern: "Dạng 4: Công, Điện thế & Hệ thức E–V",
    slideId: "S1-8",
    sourceOrigin: `Từ <b>Slide 1.8</b>: Điện thế tổng hợp của hệ điện tích điểm tuân theo nguyên lý chồng chất ĐẠI SỐ (phải giữ nguyên dấu dương/âm của qᵢ): ${SOLEQ(`V_M = ∑${FR("k·qᵢ", "rᵢ")}   ;     U_AB = V_A − V_B`)}`,
    statement: "Tại hai đỉnh C, D của một hình chữ nhật ABCD (các cạnh AB = 4 m, BC = 3 m) đặt hai điện tích điểm q₁ = −3·10⁻⁸ C (tại C) và q₂ = 3·10⁻⁸ C (tại D) trong không khí. Tính hiệu điện thế giữa A và B.",
    svg: SVG(`
      <rect x="52" y="34" width="160" height="100" fill="#f8fafc" stroke="#475569" stroke-width="2.2"/>
      <line x1="52" y1="34" x2="212" y2="134" stroke="#94a3b8" stroke-dasharray="4,2"/>
      <line x1="212" y1="34" x2="52" y2="134" stroke="#94a3b8" stroke-dasharray="4,2"/>
      <circle cx="52" cy="34" r="4" fill="#0f172a"/>
      <text x="42" y="28" text-anchor="end" font-size="12" font-weight="800">A</text>
      <circle cx="212" cy="34" r="4" fill="#0f172a"/>
      <text x="220" y="28" font-size="12" font-weight="800">B</text>
      <circle cx="212" cy="134" r="6" fill="#2563eb"/>
      <text x="212" y="154" text-anchor="middle" font-size="11" font-weight="800" fill="#2563eb">C (q₁ = −3·10⁻⁸ C)</text>
      <circle cx="52" cy="134" r="6" fill="#dc2626"/>
      <text x="58" y="154" text-anchor="middle" font-size="11" font-weight="800" fill="#dc2626">D (q₂ = +3·10⁻⁸ C)</text>
      <text x="132" y="24" text-anchor="middle" font-size="11" font-weight="700" fill="#475569">AB = 4 m</text>
      <text x="220" y="88" font-size="11" font-weight="700" fill="#475569">3 m</text>
      <text x="132" y="72" text-anchor="middle" font-size="10.5" font-weight="700" fill="#059669">AC = BD = 5 m</text>
      <rect x="260" y="34" width="112" height="106" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
      <text x="268" y="54" font-size="10.5" font-weight="800" fill="#0f172a">Cộng đại số:</text>
      <text x="268" y="76" font-size="10.5" font-weight="700" fill="#dc2626">V_A = +36 V</text>
      <text x="268" y="98" font-size="10.5" font-weight="700" fill="#2563eb">V_B = −36 V</text>
      <text x="268" y="122" font-size="10.5" font-weight="800" fill="#059669">U_AB = 72 V</text>
    `, 380, 174, "Hình 1.32: Hình chữ nhật ABCD cạnh 4 m × 3 m (đường chéo AC = BD = 5 m)"),
    hint: "Tính riêng V_A và V_B theo công thức cộng đại số giữ nguyên dấu của q₁, q₂, rồi lấy U_AB = V_A − V_B.",
    steps: [
      `<b>Tính khoảng cách đường chéo:</b><br/>AC = BD = ${SQ("AB² + BC²")} = ${SQ("4² + 3²")} = 5 m (AD = BC = 3 m).`,
      `<b>Tính điện thế tổng hợp tại đỉnh A và đỉnh B (giữ nguyên dấu điện tích):</b>${SOLEQ(`V_A = k·(${FR("q₁", "AC")} + ${FR("q₂", "AD")}) = 9·10⁹·(${FR("−3·10⁻⁸", "5")} + ${FR("3·10⁻⁸", "3")}) = 270·(−${FR("1", "5")} + ${FR("1", "3")}) = +36 V`)}Tương tự tại B:${SOLEQ(`V_B = k·(${FR("q₁", "BC")} + ${FR("q₂", "BD")}) = 9·10⁹·(${FR("−3·10⁻⁸", "3")} + ${FR("3·10⁻⁸", "5")}) = 270·(−${FR("1", "3")} + ${FR("1", "5")}) = −36 V`)}`,
      `<b>Tính hiệu điện thế giữa A và B:</b>${SOLEQ(`U_AB = V_A − V_B = 36 − (−36) = 72 V`)}`
    ],
    trap: "Trừ nhầm dấu thành 36 − 36 = 0 V hoặc quên lấy giá trị âm của q₁ = −3·10⁻⁸ C!",
    answer: `U_AB = 72 V`
  },
  {
    id: "1.33",
    chapter: 1,
    pattern: "Dạng 4: Công, Điện thế & Hệ thức E–V",
    slideId: "S1-8",
    sourceOrigin: `Từ <b>Slide 1.7 &amp; Slide 1.8</b>: Trong trường tĩnh điện thế, công dịch chuyển điện tích thử q từ C tới D không phụ thuộc dạng đường đi, chỉ phụ thuộc hiệu điện thế hai điểm đầu–cuối: ${SOLEQ(`A_CD = q·(V_C − V_D)`)}`,
    statement: "Tính công của lực điện trường khi chuyển dịch điện tích q = 10⁻⁹ C từ điểm C đến điểm D nếu a = 6 cm, Q₁ = (10/3)·10⁻⁹ C, Q₂ = −2·10⁻⁹ C (Hình 1–7).",
    svg: SVG(`
      <polygon points="45,134 225,134 135,44" fill="#f8fafc" stroke="#334155" stroke-width="2.2"/>
      <line x1="135" y1="134" x2="135" y2="52" stroke="#059669" stroke-dasharray="4,2" stroke-width="2.2" marker-end="url(#e133G)"/>
      <circle cx="45" cy="134" r="5.5" fill="#dc2626"/>
      <text x="45" y="156" text-anchor="middle" font-size="11" font-weight="800" fill="#dc2626">Q₁ = 10/3 nC</text>
      <circle cx="225" cy="134" r="5.5" fill="#2563eb"/>
      <text x="225" y="156" text-anchor="middle" font-size="11" font-weight="800" fill="#2563eb">Q₂ = −2 nC</text>
      <circle cx="135" cy="134" r="4" fill="#059669"/>
      <text x="135" y="156" text-anchor="middle" font-size="11.5" font-weight="800" fill="#059669">C</text>
      <circle cx="135" cy="44" r="4" fill="#059669"/>
      <text x="135" y="32" text-anchor="middle" font-size="11.5" font-weight="800" fill="#059669">D</text>
      <text x="90" y="126" text-anchor="middle" font-size="11" font-weight="700">a</text>
      <text x="180" y="126" text-anchor="middle" font-size="11" font-weight="700">a</text>
      <text x="145" y="96" font-size="11" font-weight="700" fill="#059669">a</text>
      <text x="80" y="84" text-anchor="end" font-size="11" font-weight="700">a√2</text>
      <rect x="252" y="34" width="120" height="104" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
      <text x="260" y="54" font-size="10.5" font-weight="800">a = 0,06 m:</text>
      <text x="260" y="76" font-size="10.5" fill="#475569">r_C = a</text>
      <text x="260" y="96" font-size="10.5" fill="#475569">r_D = a√2</text>
      <text x="260" y="118" font-size="10.5" font-weight="700" fill="#059669">A = q(V_C − V_D)</text>
      <defs><marker id="e133G" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#059669"/></marker></defs>
    `, 380, 174, "Hình 1–7: Khoảng cách từ Q₁, Q₂ tới C là a; tới D là a√2"),
    hint: "Tính điện thế tại C (cách đều a) và D (cách đều a√2), rồi dùng A_CD = q(V_C − V_D).",
    steps: [
      `<b>Xác định khoảng cách từ Q₁, Q₂ đến hai điểm C và D:</b><br/>• Điểm C là trung điểm đoạn Q₁Q₂ nên r_C1 = r_C2 = a = 0,06 m.<br/>• Tam giác DCQ₁ vuông cân tại C nên r_D1 = r_D2 = a${SQ("2")}.`,
      `<b>Viết biểu thức điện thế tại C và D:</b>${SOLEQ(`V_C = k·${FR("Q₁ + Q₂", "a")}   ;     V_D = k·${FR("Q₁ + Q₂", `a${SQ("2")}`)}`)}`,
      `<b>Tính công A_CD = q·(V_C − V_D):</b><br/>Với Q₁ + Q₂ = (${FR("10", "3")} − 2)·10⁻⁹ = ${FR("4", "3")}·10⁻⁹ C:${SOLEQ(`A_CD = q·${FR("k(Q₁ + Q₂)", "a")}·(1 − ${FR("1", SQ("2"))}) = 10⁻⁹ · 9·10⁹ · ${FR("(4/3)·10⁻⁹", "0,06")}·(1 − 0,7071) ≈ 5,86·10⁻⁸ J`)}`
    ],
    trap: "Quên giữ dấu âm của Q₂ = −2·10⁻⁹ C khi tính tổng đại số Q₁ + Q₂!",
    answer: `A_CD ≈ 5,86·10⁻⁸ J`
  },
  {
    id: "1.34",
    chapter: 1,
    pattern: "Dạng 4: Cân bằng lực & Chuyển động hạt",
    slideId: "S1-6",
    sourceOrigin: `Từ <b>Slide 1.6 &amp; Cơ học</b>: Khi hạt rơi đều trong không khí, trọng lực cân bằng lực cản nhớt tỉ lệ thuận vận tốc (F_c = k_c·v). Khi đặt điện trường đều E = ${FR("U", "d")} làm vận tốc giảm một nửa ⇒ lực cản giảm còn nửa trọng lượng.`,
    statement: "Giữa hai mặt phẳng song song vô hạn mang điện đều mật độ bằng nhau nhưng trái dấu, cách nhau d = 1 cm đặt nằm ngang, có một hạt mang điện khối lượng m = 5·10⁻¹⁴ kg. Khi không có điện trường, do sức cản của không khí, hạt rơi đều với vận tốc v₁. Khi có hiệu điện thế U = 600 V giữa hai bản thì hạt rơi chậm đi với vận tốc v₂ = v₁/2. Tìm điện tích của hạt.",
    svg: SVG(`
      <rect x="30" y="24" width="195" height="8" rx="2" fill="#dc2626"/>
      <text x="128" y="18" text-anchor="middle" font-size="11" font-weight="800" fill="#dc2626">+  +  +  Bản trên (+σ)  +  +  +</text>
      <rect x="30" y="152" width="195" height="8" rx="2" fill="#2563eb"/>
      <text x="128" y="176" text-anchor="middle" font-size="11" font-weight="800" fill="#2563eb">−  −  −  Bản dưới (−σ)  −  −  −</text>
      <line x1="234" y1="28" x2="234" y2="156" stroke="#475569" stroke-width="1.3"/>
      <text x="242" y="96" font-size="10.5" font-weight="700" fill="#475569">d=1 cm</text>
      <circle cx="128" cy="94" r="6.5" fill="#0f172a"/>
      <line x1="128" y1="94" x2="128" y2="142" stroke="#0f172a" stroke-width="2.4" marker-end="url(#e134K)"/>
      <text x="138" y="138" font-size="11.5" font-weight="800">P⃗ = mg⃗</text>
      <line x1="120" y1="94" x2="120" y2="44" stroke="#dc2626" stroke-width="2.4" marker-end="url(#e134R)"/>
      <text x="108" y="54" text-anchor="end" font-size="11.5" font-weight="800" fill="#dc2626">F⃗_đ = |q|E⃗</text>
      <line x1="136" y1="94" x2="136" y2="58" stroke="#059669" stroke-width="2.2" marker-end="url(#e134G)"/>
      <text x="146" y="64" font-size="11" font-weight="800" fill="#059669">F⃗_c2 = mg/2</text>
      <rect x="280" y="34" width="94" height="114" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
      <text x="288" y="56" font-size="10.5" font-weight="800" fill="#0f172a">U = 0:</text>
      <text x="288" y="74" font-size="10.5" fill="#475569">k_c·v₁ = mg</text>
      <text x="288" y="98" font-size="10.5" font-weight="800" fill="#059669">U = 600 V:</text>
      <text x="288" y="116" font-size="10.5" fill="#059669">v₂ = v₁ / 2</text>
      <text x="288" y="136" font-size="10.5" font-weight="700" fill="#dc2626">⇒ |q|E = mg/2</text>
      <defs>
        <marker id="e134K" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#0f172a"/></marker>
        <marker id="e134R" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#dc2626"/></marker>
        <marker id="e134G" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#059669"/></marker>
      </defs>
    `, 380, 186, "Hình 1.34: Lực điện F⃗_đ hướng lên cộng với lực cản F⃗_c2 = P/2 cân bằng trọng lực P⃗"),
    hint: "Sức cản không khí tỷ lệ với vận tốc (định luật Stokes F_c = k_c·v). Rơi chậm còn nửa vận tốc ⇒ lực cản giảm 1 nửa bằng P/2!",
    steps: [
      `<b>Cân bằng khi chưa bật điện trường (U = 0):</b><br/>Hạt rơi thẳng đều với vận tốc v₁ ⇒ trọng lực P cân bằng lực cản không khí (tỉ lệ bậc nhất với vận tốc theo định luật Stokes):${SOLEQ(`P = m·g = F_c1 = k_c·v₁`)}`,
      `<b>Cân bằng khi đặt hiệu điện thế U = 600 V giữa hai bản (d = 0,01 m):</b><br/>Hạt rơi chậm lại với vận tốc đều v₂ = ${FR("v₁", "2")} ⇒ lực cản mới giảm còn một nửa:${SOLEQ(`F_c2 = k_c·v₂ = ${FR("k_c·v₁", "2")} = ${FR("m·g", "2")}`)}Vì vậy lực điện trường F_đ = |q|·${FR("U", "d")} hướng thẳng đứng lên trên chống lại trọng lực:<br/>P = F_đ + F_c2 ⇔ mg = |q|·${FR("U", "d")} + ${FR("mg", "2")} ⇒ |q|·${FR("U", "d")} = ${FR("mg", "2")}.`,
      `<b>Giải tìm độ lớn điện tích |q|:</b>${SOLEQ(`|q| = ${FR("m·g·d", "2·U")} = ${FR("5·10⁻¹⁴ · 9,81 · 0,01", "2 · 600")} ≈ 4,09·10⁻¹⁸ C`)}`
    ],
    trap: "Quên tính chất tỉ lệ bậc nhất F_c = k_c·v của lực cản không khí với vận tốc!",
    answer: `|q| ≈ 4,09·10⁻¹⁸ C`
  },
  {
    id: "1.35",
    chapter: 1,
    pattern: "Dạng 4: Mặt đẳng thế & Công",
    slideId: "S1-7",
    sourceOrigin: `Từ <b>Slide 1.7</b>: Các mặt cầu (hay đường tròn đồng phẳng) đồng tâm quanh điện tích điểm q là các MẶT ĐẲNG THẾ (V = ${FR("kq", "r")} = const). Công trên cùng một mặt đẳng thế luôn bằng 0: A_MN = q₀(V_M − V_N).`,
    statement: "Có một điện tích điểm q đặt tại tâm O của hai đường tròn đồng tâm bán kính r và R. Qua tâm O vẽ một đường thẳng cắt hai đường tròn tại các điểm A, B, C, D (Hình 1–8). 1) Tính công của lực điện trường khi dịch chuyển một điện tích q₀ từ B đến C và từ A đến D. 2) So sánh công của lực tĩnh điện khi dịch chuyển điện tích q₀ từ A đến C và từ C đến D.",
    svg: SVG(`
      <circle cx="115" cy="92" r="70" fill="none" stroke="#1e40af" stroke-width="2.2"/>
      <circle cx="115" cy="92" r="38" fill="#eff6ff" fill-opacity="0.5" stroke="#2563eb" stroke-width="2.2"/>
      <line x1="25" y1="92" x2="205" y2="92" stroke="#334155" stroke-width="1.8"/>
      <circle cx="115" cy="92" r="4.5" fill="#dc2626"/>
      <text x="115" y="114" text-anchor="middle" font-size="11.5" font-weight="800" fill="#dc2626">O (q)</text>
      <circle cx="45" cy="92" r="3" fill="#0f172a"/>
      <text x="37" y="80" font-size="11.5" font-weight="800">A</text>
      <circle cx="77" cy="92" r="3" fill="#0f172a"/>
      <text x="72" y="80" font-size="11.5" font-weight="800">B</text>
      <circle cx="153" cy="92" r="3" fill="#0f172a"/>
      <text x="150" y="80" font-size="11.5" font-weight="800">C</text>
      <circle cx="185" cy="92" r="3" fill="#0f172a"/>
      <text x="186" y="80" font-size="11.5" font-weight="800">D</text>
      <text x="115" y="48" text-anchor="middle" font-size="10.5" font-weight="700" fill="#2563eb">V_B = V_C (r)</text>
      <text x="115" y="16" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e40af">V_A = V_D (R)</text>
      <rect x="218" y="34" width="154" height="114" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
      <text x="228" y="56" font-size="10.5" font-weight="800" fill="#0f172a">Tính chất đẳng thế:</text>
      <text x="228" y="78" font-size="10.5" fill="#2563eb" font-weight="700">1) A_BC = q₀(V_B − V_C) = 0</text>
      <text x="228" y="100" font-size="10.5" fill="#1e40af" font-weight="700">    A_AD = q₀(V_A − V_D) = 0</text>
      <text x="228" y="124" font-size="10.5" fill="#059669" font-weight="700">2) A_AC = −A_CD</text>
    `, 380, 180, "Hình 1–8: Hai vòng tròn đồng tâm bán kính r và R chính là hai mặt đẳng thế"),
    hint: "Các điểm trên cùng vòng tròn đồng tâm có cùng khoảng cách tới q ⇒ cùng điện thế V!",
    steps: [
      `<b>1) Tính công trên từng mặt đẳng thế:</b><br/>Vì điện tích điểm q đặt tại tâm O nên hai đường tròn đồng tâm là hai mặt đẳng thế (V_B = V_C; V_A = V_D):${SOLEQ(`A_BC = q₀(V_B − V_C) = 0   ;     A_AD = q₀(V_A − V_D) = 0`)}`,
      `<b>2) So sánh công A_AC và A_CD:</b><br/>Viết công thức hiệu điện thế:${SOLEQ(`A_AC = q₀(V_A − V_C)   ;     A_CD = q₀(V_C − V_D)`)}Thay V_D = V_A vào biểu thức A_CD:${SOLEQ(`A_CD = q₀(V_C − V_A) = −q₀(V_A − V_C) = −A_AC`)}Vậy hai công có <b>độ lớn bằng nhau nhưng ngược dấu</b> (tổng A_AC + A_CD = A_AD = 0).`
    ],
    trap: "Lao vào viết tích phân lực dọc đường kính đi xuyên qua điểm kì dị O (r = 0)!",
    answer: `1) A_BC = 0;  A_AD = 0<br/>2) A_AC = −A_CD (độ lớn bằng nhau, ngược dấu)`
  },
  {
    id: "1.38",
    chapter: 1,
    pattern: "Dạng 3: Định lý O–G & Điện thế bên trong khối đặc",
    slideId: "S1-6",
    sourceOrigin: `Từ <b>Slide 1.6 &amp; Slide 1.7</b>: Không được dùng công thức vỏ cầu V = kQ/r bên trong khối cầu đặc tích điện đều! Phải dùng Định lý O–G (∮D⃗·dS⃗ = ρ·${FR("4", "3")}πr³) tìm hàm E(r) trước rồi mới tích phân U = ${INT("a/2", "a", "E(r) dr")}.`,
    statement: "Cho một quả cầu tích điện đều với mật độ điện khối ρ, bán kính a. Tính hiệu điện thế giữa hai điểm cách tâm lần lượt là a/2 và a.",
    svg: SVG(`
      <circle cx="96" cy="92" r="64" fill="#fee2e2" stroke="#dc2626" stroke-width="2.4"/>
      <circle cx="96" cy="92" r="32" fill="none" stroke="#2563eb" stroke-dasharray="4,2" stroke-width="2"/>
      <circle cx="96" cy="92" r="3" fill="#0f172a"/>
      <text x="88" y="86" text-anchor="end" font-size="11" font-weight="700">O</text>
      <line x1="96" y1="92" x2="160" y2="92" stroke="#475569" stroke-width="1.6"/>
      <circle cx="128" cy="92" r="4" fill="#2563eb"/>
      <text x="128" y="78" text-anchor="middle" font-size="11" font-weight="800" fill="#2563eb">a/2</text>
      <circle cx="160" cy="92" r="4" fill="#dc2626"/>
      <text x="166" y="108" font-size="11" font-weight="800" fill="#dc2626">a</text>
      <text x="96" y="144" text-anchor="middle" font-size="10.5" font-weight="700" fill="#dc2626">Khối cầu đặc (+ρ)</text>
      <rect x="192" y="24" width="180" height="136" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
      <text x="202" y="46" font-size="10.5" font-weight="800" fill="#0f172a">Bên trong khối đặc (r ≤ a):</text>
      <text x="202" y="70" font-size="10.5" font-weight="700" fill="#2563eb">1) q_in = ρ · (4/3)πr³</text>
      <text x="202" y="94" font-size="10.5" font-weight="700" fill="#dc2626">2) E(r) = ρr / (3εε₀)</text>
      <text x="202" y="118" font-size="10.5" font-weight="700" fill="#059669">3) U = ∫ E(r) dr (a/2 → a)</text>
      <text x="202" y="142" font-size="10.5" font-weight="800" fill="#059669">⇒ U = ρa² / (8εε₀)</text>
    `, 380, 180, "Hình 1.38: Áp dụng mặt Gauss r ≤ a rồi tích phân E(r) để tìm hiệu điện thế"),
    hint: "Tìm E(r) bên trong quả cầu đặc bằng O-G trước, sau đó lấy tích phân U = ∫ E(r) dr từ a/2 đến a!",
    steps: [
      `<b>Áp dụng định lý O–G tìm E(r) bên trong quả cầu đặc (0 ≤ r ≤ a):</b><br/>Chọn mặt cầu Gauss đồng tâm bán kính r. Điện tích nhốt bên trong mặt Gauss là q_in = ρ·${FR("4", "3")}πr³:${SOLEQ(`${OINT("S", "D⃗·dS⃗")} = D·4πr² = ρ·${FR("4", "3")}πr³  ⇒  D(r) = ${FR("ρr", "3")}  ⇒  E(r) = ${FR("ρr", "3εε₀")}`)}`,
      `<b>Tích phân hệ thức E = −dV/dr từ r₁ = ${FR("a", "2")} đến r₂ = a:</b>${SOLEQ(`U = V(${FR("a", "2")}) − V(a) = ${INT("a/2", "a", `${FR("ρr", "3εε₀")} dr`)} = ${FR("ρ", "3εε₀")}·[${FR("r²", "2")}]_{a/2}^{a} = ${FR("ρ", "6εε₀")}·(a² − ${FR("a²", "4")}) = ${FR("ρa²", "8εε₀")}`)}`
    ],
    trap: "Dùng sai công thức vỏ cầu rỗng (cho E = 0 hoặc V = kQ/r) bên trong khối cầu đặc!",
    answer: `U = ${FR("ρa²", "8εε₀")}`
  },
  {
    id: "1.39",
    chapter: 1,
    pattern: "Dạng 3: Định lý O–G tụ trụ đồng trục",
    slideId: "S1-6",
    sourceOrigin: `Từ <b>Slide 1.6 &amp; Slide 2.3</b>: Khoảng giữa hai trụ kim loại đồng trục (r₁ ≤ r ≤ r₂) có điện trường trụ E(r) = ${FR("λ", "2πε₀r")}. Tích phân dV = −E dr suy ra liên hệ U = ${FR("λ", "2πε₀")}·ln(${FR("r₂", "r₁")}).`,
    statement: "Người ta đặt hiệu điện thế U = 450 V giữa hai hình trụ dài đồng trục bằng kim loại mỏng bán kính r₁ = 3 cm, r₂ = 10 cm (không khí). Tính: 1) Điện tích trên 1 đơn vị dài λ; 2) Mật độ điện mặt σ₁, σ₂ trên mỗi hình trụ; 3) Cường độ điện trường ở sát mặt trụ trong, trung điểm khoảng cách giữa hai trụ và sát mặt trụ ngoài.",
    svg: SVG(`
      <circle cx="102" cy="92" r="68" fill="none" stroke="#2563eb" stroke-width="2.8"/>
      <circle cx="102" cy="92" r="46" fill="none" stroke="#059669" stroke-dasharray="4,2" stroke-width="1.6"/>
      <circle cx="102" cy="92" r="24" fill="#fef3c7" stroke="#dc2626" stroke-width="2.6"/>
      <circle cx="102" cy="92" r="3" fill="#0f172a"/>
      <line x1="102" y1="92" x2="126" y2="92" stroke="#dc2626" stroke-width="1.6"/>
      <text x="114" y="86" text-anchor="middle" font-size="10.5" font-weight="800" fill="#dc2626">r₁</text>
      <line x1="102" y1="92" x2="136" y2="60" stroke="#059669" stroke-width="1.4"/>
      <text x="136" y="54" font-size="10" font-weight="700" fill="#059669">r_tb</text>
      <line x1="102" y1="92" x2="60" y2="38" stroke="#2563eb" stroke-width="1.6"/>
      <text x="72" y="42" font-size="10.5" font-weight="800" fill="#2563eb">r₂</text>
      <rect x="188" y="24" width="184" height="136" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
      <text x="198" y="46" font-size="10.5" font-weight="800" fill="#0f172a">r₁ = 3 cm; r₂ = 10 cm; U = 450 V</text>
      <text x="198" y="70" font-size="10.5" font-weight="700" fill="#1d4ed8">1) U = [λ/(2πε₀)]·ln(r₂/r₁)</text>
      <text x="198" y="94" font-size="10.5" font-weight="700" fill="#dc2626">2) σ₁ = λ/(2πr₁); σ₂ = λ/(2πr₂)</text>
      <text x="198" y="118" font-size="10.5" font-weight="700" fill="#059669">3) r_tb = (3 + 10)/2 = 6,5 cm</text>
      <text x="198" y="142" font-size="10.5" fill="#475569">E(r) = U / [r · ln(r₂/r₁)]</text>
    `, 380, 180, "Hình 1.39: Mặt cắt ngang hai mặt trụ kim loại đồng trục bán kính r₁, r₂"),
    hint: "Từ E(r) = λ/(2πε₀r) tích phân từ r₁ đến r₂ tìm được U = [λ/(2πε₀)] ln(r₂/r₁) ⇒ rút λ, chia 2πr để ra σ, chia 2πε₀r để ra E.",
    steps: [
      `<b>1) Tính điện tích trên một đơn vị chiều dài λ:</b><br/>Giữa hai trụ (r₁ ≤ r ≤ r₂), cường độ điện trường E(r) = ${FR("λ", "2πε₀r")}. Tích phân dV = −E dr cho:${SOLEQ(`U = ${INT("r₁", "r₂", FR("λ", "2πε₀r") + " dr")} = ${FR("λ", "2πε₀")}·ln${FR("r₂", "r₁")}  ⇒  λ = ${FR("2πε₀·U", `ln(${FR("r₂", "r₁")})`)}`)}Thay số (${FR("r₂", "r₁")} = ${FR("10", "3")}; ε₀ = 8,86·10⁻¹²):${SOLEQ(`λ = ${FR("2 · 3,14 · 8,86·10⁻¹² · 450", "ln(10/3)")} ≈ 2,08·10⁻⁸ C/m`)}`,
      `<b>2) Mật độ điện mặt σ₁, σ₂ trên mỗi hình trụ:</b><br/>Lấy trên đoạn dài 1 m có diện tích mặt trụ S = 2πr·1:${SOLEQ(`σ₁ = ${FR("λ", "2πr₁")} = ${FR("2,08·10⁻⁸", "2 · 3,14 · 0,03")} ≈ 1,10·10⁻⁷ C/m²   ;     σ₂ = ${FR("λ", "2πr₂")} = ${FR("2,08·10⁻⁸", "2 · 3,14 · 0,10")} ≈ 3,31·10⁻⁸ C/m²`)}`,
      `<b>3) Cường độ điện trường E(r) = ${FR("λ", "2πε₀r")} tại 3 vị trí:</b><br/>• Sát mặt trụ trong (r₁ = 0,03 m): E₁ = ${FR("2,08·10⁻⁸", "2·3,14·8,86·10⁻¹²·0,03")} ≈ 12 459 V/m ≈ 12,46 kV/m.<br/>• Trung điểm hai trụ (r_tb = ${FR("3 + 10", "2")} = 6,5 cm = 0,065 m): E_tb ≈ 5 750 V/m ≈ 5,75 kV/m.<br/>• Sát mặt trụ ngoài (r₂ = 0,10 m): E₂ ≈ 3 738 V/m ≈ 3,74 kV/m.`
    ],
    trap: "Quên chia chu vi 2πr khi đổi mật độ dài λ sang mật độ mặt σ!",
    answer: `1) λ ≈ 2,08·10⁻⁸ C/m<br/>2) σ₁ ≈ 1,10·10⁻⁷ C/m²;  σ₂ ≈ 3,31·10⁻⁸ C/m²<br/>3) E₁ ≈ 12,46 kV/m;  E_tb ≈ 5,75 kV/m;  E₂ ≈ 3,74 kV/m`
  },

  // ========== CHƯƠNG 2 (6 BÀI) ==========
  {
    id: "2.1",
    chapter: 2,
    pattern: "Dạng 5: Hệ mặt cầu kim loại đồng tâm",
    slideId: "S2-2",
    sourceOrigin: `Từ <b>Slide 2.2 &amp; Slide 1.6</b>: Mặt Gauss bán kính r chỉ tính tổng điện tích nhốt BÊN TRONG nó: E = ${FR("k|∑q_in|", "r²")}. Trong khi điện thế V tại r được cộng ĐẠI SỐ đóng góp của cả vỏ trong lẫn vỏ ngoài: với vỏ ngoài có r < R thì V_vỏ = ${FR("kQ", "R")} (hằng số bên trong vỏ).`,
    statement: "Cho hai mặt cầu kim loại đồng tâm bán kính R₁ = 4 cm, R₂ = 2 cm mang điện tích Q₁ = −(2/3)·10⁻⁹ C, Q₂ = 3·10⁻⁹ C (không khí). Tính E và V tại các điểm cách tâm 1 cm, 2 cm, 3 cm, 4 cm, 5 cm.",
    svg: SVG(`
      <circle cx="96" cy="94" r="66" fill="none" stroke="#1d4ed8" stroke-width="2.6"/>
      <circle cx="96" cy="94" r="34" fill="#fee2e2" fill-opacity="0.35" stroke="#dc2626" stroke-width="2.6"/>
      <circle cx="96" cy="94" r="3" fill="#0f172a"/>
      <line x1="96" y1="94" x2="124" y2="76" stroke="#dc2626" stroke-width="1.6"/>
      <text x="120" y="72" font-size="10.5" font-weight="800" fill="#dc2626">R₂=2</text>
      <line x1="96" y1="94" x2="54" y2="42" stroke="#1d4ed8" stroke-width="1.6"/>
      <text x="64" y="42" font-size="10.5" font-weight="800" fill="#1d4ed8">R₁=4</text>
      <rect x="180" y="20" width="192" height="148" rx="8" fill="#fef2f2" stroke="#fca5a5"/>
      <text x="190" y="42" font-size="11" font-weight="800" fill="#dc2626">⚠️ Đọc kĩ: R₂ = 2 cm ở TRONG!</text>
      <text x="190" y="66" font-size="10.5" font-weight="700" fill="#0f172a">• r &lt; 2 cm: E = 0 (không bọc q nào)</text>
      <text x="190" y="90" font-size="10.5" font-weight="700" fill="#dc2626">• 2 &lt; r &lt; 4 cm: bọc Q₂ = +3 nC</text>
      <text x="190" y="114" font-size="10.5" font-weight="700" fill="#1d4ed8">• r &gt; 4 cm: bọc Q₁+Q₂ = +7/3 nC</text>
      <text x="190" y="140" font-size="10.5" fill="#475569">V(r) cộng cả Q₁ và Q₂ theo công thức vỏ</text>
    `, 380, 184, "Hình 2.1: Chú ý đề cho R₂ = 2 cm (mặt trong) nhỏ hơn R₁ = 4 cm (mặt ngoài)"),
    hint: "Kiểm tra kĩ R₂ = 2 cm là mặt TRONG, R₁ = 4 cm là mặt NGOÀI! Áp dụng nguyên lý O-G tìm E và cộng đại số tìm V ở từng miền.",
    steps: [
      `<b>Đọc chính xác bán kính &amp; điện tích từng vỏ:</b><br/>• Mặt cầu TRONG: R₂ = 0,02 m mang Q₂ = +3·10⁻⁹ C.<br/>• Mặt cầu NGOÀI: R₁ = 0,04 m mang Q₁ = −${FR("2", "3")}·10⁻⁹ C ⇒ Q₁ + Q₂ = ${FR("7", "3")}·10⁻⁹ C.`,
      `<b>Tại r = 1 cm (< R₂) &amp; r = 2 cm (ngay mặt trong R₂):</b><br/>• Tại r = 1 cm: E = 0 V/m. Điện thế bằng tổng thế hằng do cả hai vỏ:${SOLEQ(`V(1 cm) = k·(${FR("Q₂", "R₂")} + ${FR("Q₁", "R₁")}) = 9·10⁹·(${FR("3·10⁻⁹", "0,02")} − ${FR("(2/3)·10⁻⁹", "0,04")}) = 1 350 − 150 = 1 200 V`)}• Tại r = 2 cm: sát mặt trong E = 0, sát mặt ngoài E = ${FR("k|Q₂|", "0,02²")} = 67 500 V/m; V = 1 200 V.`,
      `<b>Tại r = 3 cm (nằm giữa hai vỏ cầu R₂ < r < R₁):</b><br/>Mặt cầu Gauss chỉ bọc Q₂:${SOLEQ(`E(3 cm) = ${FR("k|Q₂|", "0,03²")} = 30 000 V/m  ;   V(3 cm) = k·(${FR("Q₂", "0,03")} + ${FR("Q₁", "0,04")}) = 900 − 150 = 750 V`)}`,
      `<b>Tại r = 4 cm (ngay mặt ngoài R₁) &amp; r = 5 cm (> R₁):</b><br/>• Tại r = 4 cm: sát mặt trong E = ${FR("k|Q₂|", "0,04²")} = 16 875 V/m, sát mặt ngoài E = ${FR("k|Q₁ + Q₂|", "0,04²")} = 13 125 V/m; V(4 cm) = 675 − 150 = 525 V.<br/>• Tại r = 5 cm: bọc cả Q₁ + Q₂ ⇒ E(5 cm) = ${FR("k|Q₁ + Q₂|", "0,05²")} = 8 400 V/m; V(5 cm) = ${FR("k(Q₁ + Q₂)", "0,05")} = 420 V.`
    ],
    trap: "Đảo lộn chỉ số tưởng R₁ là vỏ trong, R₂ là vỏ ngoài làm sai toàn bộ cả E lẫn V!",
    answer: `E: 0 | 67,5 k (ngoài) | 30 k | 13,125 k (ngoài) | 8,4 k V/m<br/>V: 1 200 V | 1 200 V | 750 V | 525 V | 420 V`
  },
  {
    id: "2.3",
    chapter: 2,
    pattern: "Dạng 5: Hệ hai quả cầu kim loại",
    slideId: "S2-1",
    sourceOrigin: `Từ <b>Slide 2.1 &amp; Slide 1.8</b>: Điện thế trên một quả cầu cô lập là ${FR("kq₁", "r")}, còn khi có mặt quả cầu thứ hai ở cách xa d ≫ r, phải cộng thêm điện thế tương hỗ ${FR("kq₂", "d")} do quả cầu kia gây ra tại tâm quả cầu đang xét: ${SOLEQ(`V₁ = ${FR("kq₁", "r")} + ${FR("kq₂", "d")}   ;     V₂ = ${FR("kq₂", "r")} + ${FR("kq₁", "d")}`)}`,
    statement: "Hai quả cầu kim loại bán kính r = 2,5 cm đặt cách nhau d = 1 m (chân không), điện thế của một quả cầu là V₁ = 1 200 V, của quả cầu kia là V₂ = −1 200 V. Tính điện tích của mỗi quả cầu.",
    svg: SVG(`
      <circle cx="72" cy="78" r="24" fill="#fee2e2" stroke="#dc2626" stroke-width="2.4"/>
      <text x="72" y="82" text-anchor="middle" font-size="11.5" font-weight="800" fill="#dc2626">q₁, r</text>
      <circle cx="308" cy="78" r="24" fill="#dbeafe" stroke="#2563eb" stroke-width="2.4"/>
      <text x="308" y="82" text-anchor="middle" font-size="11.5" font-weight="800" fill="#2563eb">q₂, r</text>
      <line x1="98" y1="78" x2="282" y2="78" stroke="#475569" stroke-dasharray="4,2" stroke-width="1.6"/>
      <text x="190" y="66" text-anchor="middle" font-size="11.5" font-weight="800" fill="#475569">d = 1 m  ≫  r = 2,5 cm</text>
      <text x="72" y="122" text-anchor="middle" font-size="11.5" font-weight="700" fill="#dc2626">V₁ = +1 200 V</text>
      <text x="308" y="122" text-anchor="middle" font-size="11.5" font-weight="700" fill="#2563eb">V₂ = −1 200 V</text>
      <text x="190" y="156" text-anchor="middle" font-size="11" font-weight="700" fill="#059669">Hệ phương trình: V₁ = kq₁/r + kq₂/d  ;  V₂ = kq₂/r + kq₁/d</text>
    `, 380, 170, "Hình 2.3: Tính cả điện thế tương hỗ lẫn nhau khi khoảng cách d = 1 m là hữu hạn"),
    hint: "Điện thế trên quả cầu 1 bằng tổng điện thế do chính q₁ gây ra trên bán kính r CỘNG với điện thế do quả cầu 2 (coi như điểm ở cách d = 1 m) gây ra!",
    steps: [
      `<b>Viết hệ phương trình điện thế tương hỗ (do d = 1 m ≫ r = 0,025 m):</b>${SOLEQ(`V₁ = ${FR("kq₁", "r")} + ${FR("kq₂", "d")} = +1 200 V   (1)   ;     V₂ = ${FR("kq₂", "r")} + ${FR("kq₁", "d")} = −1 200 V   (2)`)}`,
      `<b>Khử tìm quan hệ giữa q₁ và q₂:</b><br/>Cộng (1) và (2) theo vế:<br/>V₁ + V₂ = k(q₁ + q₂)(${FR("1", "r")} + ${FR("1", "d")}) = 0 ⇒ <b>q₂ = −q₁</b>.`,
      `<b>Thế q₂ = −q₁ vào phương trình (1) để giải q₁:</b>${SOLEQ(`1 200 = k·q₁·(${FR("1", "r")} − ${FR("1", "d")}) = 9·10⁹ · q₁ · (${FR("1", "0,025")} − ${FR("1", "1")}) = 3,51·10¹¹·q₁`)}Suy ra:${SOLEQ(`q₁ = ${FR("1 200", "3,51·10¹¹")} ≈ +3,42·10⁻⁹ C   ⇒   q₂ ≈ −3,42·10⁻⁹ C`)}`
    ],
    trap: "Quên cộng thành phần điện thế do quả cầu đối diện gây ra kq₂/d!",
    answer: `q₁ ≈ +3,42·10⁻⁹ C<br/>q₂ ≈ −3,42·10⁻⁹ C`
  },
  {
    id: "2.4",
    chapter: 2,
    pattern: "Dạng 5: Con lắc quả cầu & Điện thế",
    slideId: "S2-1",
    sourceOrigin: `Từ <b>Slide 2.1 &amp; Slide 1.1</b>: Chiếu cân bằng con lắc T⃗ + P⃗ + F⃗ = 0⃗ để tìm góc lệch cos α = ${FR("P", "T")} ⇒ khoảng cách d = 2l sin α ⇒ lực đẩy Coulomb F = P tan α ⇒ điện tích q và điện thế V = ${FR("kq", "R")}.`,
    statement: "Hai quả cầu kim loại giống nhau R = 1 cm, m = 4·10⁻⁵ kg treo ở đầu hai dây dài bằng nhau tiếp xúc nhau. Truyền điện tích xong chúng đẩy lệch góc α, lực căng dây là T = 4,9·10⁻⁴ N. Tính điện thế của các quả cầu (chiều dài dây đến tâm l = 10 cm, không khí).",
    svg: SVG(`
      <circle cx="115" cy="18" r="3.5" fill="#0f172a"/>
      <line x1="115" y1="18" x2="115" y2="165" stroke="#94a3b8" stroke-dasharray="3,2"/>
      <line x1="115" y1="18" x2="52" y2="118" stroke="#334155" stroke-width="2"/>
      <line x1="115" y1="18" x2="178" y2="118" stroke="#334155" stroke-width="2"/>
      <text x="155" y="64" font-size="11" font-weight="700" fill="#475569">l = 10 cm</text>
      <text x="122" y="56" font-size="11" font-weight="700">α</text>
      <circle cx="52" cy="118" r="9" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
      <circle cx="178" cy="118" r="9" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
      <line x1="52" y1="118" x2="178" y2="118" stroke="#2563eb" stroke-dasharray="4,2" stroke-width="1.6"/>
      <text x="115" y="136" text-anchor="middle" font-size="11" font-weight="800" fill="#2563eb">d = 2l·sin α = 0,12 m</text>
      <line x1="178" y1="118" x2="225" y2="118" stroke="#dc2626" stroke-width="2.2" marker-end="url(#e24R)"/>
      <text x="230" y="122" font-size="11" font-weight="800" fill="#dc2626">F⃗</text>
      <line x1="178" y1="118" x2="178" y2="164" stroke="#0f172a" stroke-width="2.2" marker-end="url(#e24K)"/>
      <text x="186" y="162" font-size="11" font-weight="800">P⃗</text>
      <rect x="252" y="26" width="120" height="122" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
      <text x="260" y="48" font-size="10.5" font-weight="700" fill="#0f172a">cos α = P / T = 0,8</text>
      <text x="260" y="70" font-size="10.5" font-weight="700" fill="#2563eb">⇒ sin α = 0,6</text>
      <text x="260" y="92" font-size="10.5" font-weight="700" fill="#059669">⇒ tan α = 0,75</text>
      <text x="260" y="114" font-size="10.5" font-weight="700" fill="#dc2626">F = P·tan α = kq²/d²</text>
      <text x="260" y="136" font-size="10.5" font-weight="700">⇒ V = kq / R</text>
      <defs>
        <marker id="e24R" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#dc2626"/></marker>
        <marker id="e24K" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#0f172a"/></marker>
      </defs>
    `, 380, 184, "Hình 2.4: Tam giác lực con lắc tĩnh điện xác định sin α = 0,6 và khoảng cách d = 2l sin α"),
    hint: "Tìm góc lệch từ cos α = mg/T = 0,8 ⇒ sin α = 0,6! Suy ra khoảng cách d = 2l sin α, lực F = P tan α ⇒ điện tích q ⇒ V!",
    steps: [
      `<b>Tìm trọng lượng P &amp; góc lệch α của dây treo:</b><br/>P = m·g = 4·10⁻⁵ · 9,8 = 3,92·10⁻⁴ N.<br/>Chiếu T⃗ + P⃗ + F⃗ = 0⃗ lên phương thẳng đứng:${SOLEQ(`T·cos α = P  ⇒  cos α = ${FR("3,92·10⁻⁴", "4,9·10⁻⁴")} = 0,8  ⇒  sin α = 0,6  ;  tan α = ${FR("3", "4")} = 0,75`)}Khoảng cách giữa hai quả cầu: d = 2l·sin α = 2 · 0,10 · 0,6 = 0,12 m.`,
      `<b>Tìm lực đẩy F và điện tích q mỗi quả cầu:</b><br/>Chiếu lên phương ngang: F = P·tan α = 3,92·10⁻⁴ · 0,75 = 2,94·10⁻⁴ N.${SOLEQ(`F = ${FR("k·q²", "d²")}  ⇒  q = d·${SQ(FR("F", "k"))} = 0,12·${SQ(FR("2,94·10⁻⁴", "9·10⁹"))} ≈ 2,17·10⁻⁸ C`)}`,
      `<b>Tính điện thế của các quả cầu (R = 0,01 m):</b>${SOLEQ(`V = ${FR("k·q", "R")} = ${FR("9·10⁹ · 2,17·10⁻⁸", "0,01")} ≈ 19 530 V ≈ 19,5 kV`)}<i>(Nếu xét thêm thế tương hỗ kq/d từ quả cầu kia: V = kq(${FR("1", "R")} + ${FR("1", "d")}) ≈ 21,1 kV).</i>`
    ],
    trap: "Quên nhân 2 trong công thức khoảng cách d = 2l·sin α!",
    answer: `V ≈ 19,5 kV (hoặc 21,1 kV nếu tính thêm điện thế tương hỗ từ quả cầu kia)`
  },
  {
    id: "2.10",
    chapter: 2,
    pattern: "Dạng 6: Tụ điện & Chuyển động electron trong tụ",
    slideId: "S2-3",
    sourceOrigin: `Từ <b>Slide 2.3 &amp; Slide 1.8</b>: Trong tụ trụ (r < R), điện thế biến thiên theo HÀM LOGARIT, nên tỉ số hiệu điện thế giữa hai mặt trụ trung gian r₁, r₂ bằng: ${SOLEQ(`${FR("ΔV", "U₀")} = ${FR("ln(r₂/r₁)", "ln(R/r)")}   ;     ${FR("1", "2")}m_e v² = |e|·ΔV`)}`,
    statement: "Cho một tụ điện hình trụ bán kính hai bản r = 1,5 cm, R = 3,5 cm. Hiệu điện thế giữa hai bản là U₀ = 2 300 V. Tính vận tốc của một êlectrôn chuyển động theo đường sức từ r₁ = 2,5 cm đến r₂ = 3 cm (v₀ = 0).",
    svg: SVG(`
      <circle cx="96" cy="92" r="68" fill="none" stroke="#2563eb" stroke-width="3"/>
      <circle cx="96" cy="92" r="24" fill="#fee2e2" stroke="#dc2626" stroke-width="2.6"/>
      <circle cx="96" cy="92" r="46" fill="none" stroke="#94a3b8" stroke-dasharray="3,2"/>
      <circle cx="96" cy="92" r="57" fill="none" stroke="#94a3b8" stroke-dasharray="3,2"/>
      <circle cx="142" cy="92" r="4" fill="#059669"/>
      <line x1="142" y1="92" x2="155" y2="92" stroke="#059669" stroke-width="2.4" marker-end="url(#e210G)"/>
      <text x="112" y="84" font-size="10.5" font-weight="700" fill="#dc2626">r</text>
      <text x="64" y="42" font-size="10.5" font-weight="800" fill="#2563eb">R</text>
      <text x="148" y="76" font-size="10" font-weight="800" fill="#059669">e⁻ (r₁→r₂)</text>
      <rect x="186" y="24" width="186" height="136" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
      <text x="196" y="46" font-size="10.5" font-weight="800" fill="#0f172a">Tụ trụ: r = 1,5; R = 3,5 cm</text>
      <text x="196" y="70" font-size="10.5" font-weight="700" fill="#059669">Bay dọc sức: 2,5 → 3,0 cm</text>
      <text x="196" y="94" font-size="10.5" font-weight="700" fill="#1d4ed8">ΔV = U₀ · ln(r₂/r₁) / ln(R/r)</text>
      <text x="196" y="118" font-size="10.5" font-weight="700" fill="#dc2626">v = √(2|e|·ΔV / m_e)</text>
      <text x="196" y="142" font-size="10" fill="#475569">U₀ = 2 300 V (v₀ = 0)</text>
      <defs><marker id="e210G" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#059669"/></marker></defs>
    `, 380, 180, "Hình 2.10: Mặt cắt tụ điện hình trụ và quãng đường electron chạy từ r₁ = 2,5 cm đến r₂ = 3 cm"),
    hint: "Trong tụ trụ hiệu điện thế giữa 2 bán kính bất kỳ tỷ lệ thuận với ln(r₂/r₁)!",
    steps: [
      `<b>Tìm hiệu điện thế ΔV giữa hai bán kính r₁ = 2,5 cm và r₂ = 3 cm:</b><br/>Hiệu điện thế trong tụ trụ tỉ lệ logarit theo bán kính:<br/>U₀ = ${FR("λ", "2πε₀")}·ln(${FR("R", "r")}) và ΔV = |V(r₁) − V(r₂)| = ${FR("λ", "2πε₀")}·ln(${FR("r₂", "r₁")}).${SOLEQ(`ΔV = U₀ · ${FR("ln(r₂/r₁)", "ln(R/r)")} = 2 300 · ${FR("ln(3 / 2,5)", "ln(3,5 / 1,5)")} = 2 300 · ${FR("0,18232", "0,84730")} ≈ 494,9 V`)}`,
      `<b>Áp dụng định lý động năng cho electron (v₀ = 0):</b>${SOLEQ(`${FR("1", "2")}m_e v² = |e|·ΔV  ⇒  v = ${SQ(FR("2|e|·ΔV", "m_e"))} = ${SQ(FR("2 · 1,60·10⁻¹⁹ · 494,9", "9,1·10⁻³¹"))} ≈ 1,32·10⁷ m/s`)}`
    ],
    trap: "Chia tỉ lệ tuyến tính (r₂−r₁)/(R−r) thay vì tỉ lệ logarit ln(r₂/r₁)/ln(R/r)!",
    answer: `v ≈ 1,32·10⁷ m/s`
  },
  {
    id: "2.12",
    chapter: 2,
    pattern: "Dạng 6: Tụ điện & Chuyển động electron trong tụ",
    slideId: "S2-3",
    sourceOrigin: `Từ <b>Slide 2.3 &amp; Slide 1.8</b>: Trong tụ cầu đồng tâm (R₁ < R₂), điện thế biến thiên tỉ lệ nghịch bán kính (1/r), nên hiệu điện thế giữa hai mặt cầu r₂ < r₁ bằng: ${SOLEQ(`${FR("ΔV", "U")} = ${FR("1/r₂ − 1/r₁", "1/R₁ − 1/R₂")}   ;     v = ${SQ(FR("2|e|·ΔV", "m_e"))}`)}`,
    statement: "Cho một tụ điện cầu bán kính hai bản R₁ = 1 cm, R₂ = 3 cm, hiệu điện thế giữa hai bản U = 2 300 V. Tính vận tốc của êlectrôn đi theo đường sức từ r₁ = 3 cm đến r₂ = 2 cm (v₀ = 0).",
    svg: SVG(`
      <circle cx="92" cy="92" r="62" fill="none" stroke="#2563eb" stroke-width="3"/>
      <circle cx="92" cy="92" r="42" fill="none" stroke="#94a3b8" stroke-dasharray="3,2"/>
      <circle cx="92" cy="92" r="20" fill="#fee2e2" stroke="#dc2626" stroke-width="2.6"/>
      <circle cx="154" cy="92" r="4" fill="#059669"/>
      <line x1="154" y1="92" x2="135" y2="92" stroke="#059669" stroke-width="2.4" marker-end="url(#e212G)"/>
      <text x="108" y="84" font-size="10.5" font-weight="700" fill="#dc2626">R₁</text>
      <text x="58" y="42" font-size="10.5" font-weight="800" fill="#2563eb">R₂</text>
      <text x="150" y="74" text-anchor="middle" font-size="10" font-weight="800" fill="#059669">e⁻ (3→2)</text>
      <rect x="192" y="24" width="180" height="136" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
      <text x="200" y="46" font-size="10.5" font-weight="800" fill="#0f172a">Tụ cầu: R₁ = 1; R₂ = 3 cm</text>
      <text x="200" y="70" font-size="10.5" font-weight="700" fill="#059669">Đi vào trong: r₁=3 → r₂=2 cm</text>
      <text x="200" y="94" font-size="10.5" font-weight="700" fill="#1d4ed8">ΔV = U·(1/r₂−1/r₁)/(1/R₁−1/R₂)</text>
      <text x="200" y="118" font-size="10.5" font-weight="700" fill="#dc2626">ΔV = U / 4 = 575 V</text>
      <text x="200" y="142" font-size="10.5" font-weight="700" fill="#0f172a">v = √(2e·ΔV / m_e)</text>
      <defs><marker id="e212G" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#059669"/></marker></defs>
    `, 380, 180, "Hình 2.12: Tụ cầu R₁ = 1 cm, R₂ = 3 cm; electron di chuyển hướng tâm từ r₁ = 3 cm vào r₂ = 2 cm"),
    hint: "Trong tụ cầu, hiệu điện thế tỷ lệ với (1/r_nhỏ − 1/r_lớn)!",
    steps: [
      `<b>Tìm hiệu điện thế ΔV trên quãng đường từ r₁ = 3 cm vào r₂ = 2 cm:</b><br/>Hiệu điện thế giữa hai mặt cầu tỉ lệ với hiệu nghịch đảo bán kính:${SOLEQ(`ΔV = U · ${FR("1/r₂ − 1/r₁", "1/R₁ − 1/R₂")} = 2 300 · ${FR("1/2 − 1/3", "1/1 − 1/3")} = 2 300 · ${FR("1/6", "2/3")} = ${FR("2 300", "4")} = 575 V`)}`,
      `<b>Áp dụng định lý động năng cho electron (v₀ = 0):</b>${SOLEQ(`${FR("1", "2")}m_e v² = |e|·ΔV  ⇒  v = ${SQ(FR("2|e|·ΔV", "m_e"))} = ${SQ(FR("2 · 1,60·10⁻¹⁹ · 575", "9,1·10⁻³¹"))} ≈ 1,42·10⁷ m/s`)}`
    ],
    trap: "Lấy nhầm công thức logarit của tụ trụ lắp sang tụ cầu!",
    answer: `v ≈ 1,42·10⁷ m/s`
  },
  {
    id: "2.15",
    chapter: 2,
    pattern: "Dạng 6: Mạch ghép tụ điện",
    slideId: "S2-3",
    sourceOrigin: `Từ <b>Slide 2.3</b>: Trong đoạn mạch gồm các tụ mắc NỐI TIẾP, các bản tụ trung gian bị cô lập nên hưởng ứng hoàn toàn: điện tích mọi tụ đều bằng nhau, còn hiệu điện thế cộng lại bằng điện áp hai đầu mạch: ${SOLEQ(`Q₁ = Q₂ = Q = C_b·U_AB  ;   ${FR("1", "C_b")} = ${FR("1", "C₁")} + ${FR("1", "C₂")}`)}`,
    statement: "Hiệu điện thế giữa hai điểm A và B bằng U_AB = 6 V (Hình 2–5). Điện dung của tụ thứ nhất C₁ = 2 μF và của tụ thứ hai C₂ = 4 μF. Tính hiệu điện thế và điện tích trên các bản tụ điện.",
    svg: SVG(`
      <line x1="35" y1="68" x2="112" y2="68" stroke="#334155" stroke-width="2.4"/>
      <line x1="112" y1="42" x2="112" y2="94" stroke="#1e40af" stroke-width="3.6"/>
      <line x1="128" y1="42" x2="128" y2="94" stroke="#1e40af" stroke-width="3.6"/>
      <line x1="128" y1="68" x2="245" y2="68" stroke="#334155" stroke-width="2.4"/>
      <line x1="245" y1="42" x2="245" y2="94" stroke="#1e40af" stroke-width="3.6"/>
      <line x1="261" y1="42" x2="261" y2="94" stroke="#1e40af" stroke-width="3.6"/>
      <line x1="261" y1="68" x2="345" y2="68" stroke="#334155" stroke-width="2.4"/>
      <circle cx="35" cy="68" r="4" fill="#0f172a"/>
      <text x="35" y="54" text-anchor="middle" font-size="12" font-weight="800">A</text>
      <circle cx="186" cy="68" r="4" fill="#0f172a"/>
      <text x="186" y="54" text-anchor="middle" font-size="12" font-weight="800">D</text>
      <circle cx="345" cy="68" r="4" fill="#0f172a"/>
      <text x="345" y="54" text-anchor="middle" font-size="12" font-weight="800">B</text>
      <text x="120" y="30" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1e40af">C₁ = 2 μF</text>
      <text x="253" y="30" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1e40af">C₂ = 4 μF</text>
      <text x="120" y="112" text-anchor="middle" font-size="10.5" font-weight="700" fill="#dc2626">U₁ = 4 V (+Q / −Q)</text>
      <text x="253" y="112" text-anchor="middle" font-size="10.5" font-weight="700" fill="#059669">U₂ = 2 V (+Q / −Q)</text>
      <line x1="35" y1="138" x2="345" y2="138" stroke="#475569" stroke-width="1.4"/>
      <text x="190" y="156" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">U_AB = 6 V  (Ghép nối tiếp ⇒ Q₁ = Q₂ = 8 μC)</text>
    `, 380, 168, "Hình 2–5: Hai tụ C₁ và C₂ mắc nối tiếp giữa hai cực A và B"),
    hint: "Mắc nối tiếp: Q₁ = Q₂ = Q = C_b·U_AB, với C_b = C₁C₂ / (C₁ + C₂).",
    steps: [
      `<b>Tính điện dung tương đương C_b của đoạn mạch nối tiếp:</b>${SOLEQ(`${FR("1", "C_b")} = ${FR("1", "C₁")} + ${FR("1", "C₂")}  ⇒  C_b = ${FR("C₁·C₂", "C₁ + C₂")} = ${FR("2 · 4", "2 + 4")} = ${FR("4", "3")} μF`)}`,
      `<b>Tính điện tích trên mỗi bản tụ (bằng nhau vì mắc nối tiếp):</b>${SOLEQ(`Q₁ = Q₂ = Q = C_b·U_AB = ${FR("4", "3")}·10⁻⁶ · 6 = 8·10⁻⁶ C = 8 μC`)}`,
      `<b>Tính hiệu điện thế trên mỗi tụ điện:</b>${SOLEQ(`U₁ = ${FR("Q₁", "C₁")} = ${FR("8 μC", "2 μF")} = 4 V   ;     U₂ = ${FR("Q₂", "C₂")} = ${FR("8 μC", "4 μF")} = 2 V`)}Kiểm tra tổng: U₁ + U₂ = 4 V + 2 V = 6 V = U_AB.`
    ],
    trap: "Nhầm công thức ghép tụ điện với công thức ghép điện trở!",
    answer: `Q₁ = Q₂ = 8 μC (trên các bản đối diện là +8 μC và −8 μC)<br/>U₁ = 4 V;  U₂ = 2 V`
  }
];
