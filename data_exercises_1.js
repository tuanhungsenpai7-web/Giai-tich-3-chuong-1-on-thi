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
    statement: "Hai quả cầu mang điện có bán kính và khối lượng bằng nhau được treo ở hai đầu sợi dây có chiều dài bằng nhau. Người ta nhúng chúng vào một chất điện môi (dầu) có khối lượng riêng ρ₁ và hằng số điện môi ε. Hỏi khối lượng riêng của quả cầu (ρ) phải bằng bao nhiêu để góc giữa các sợi dây trong không khí và trong chất điện môi là như nhau?",
    svg: SVG(`<circle cx="115" cy="14" r="3" fill="#0f172a"/><line x1="115" y1="14" x2="115" y2="128" stroke="#94a3b8" stroke-dasharray="3,2"/><line x1="115" y1="14" x2="68" y2="95" stroke="#334155" stroke-width="1.8"/><line x1="115" y1="14" x2="162" y2="95" stroke="#334155" stroke-width="1.8"/><circle cx="68" cy="95" r="9" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><circle cx="162" cy="95" r="9" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><line x1="162" y1="95" x2="205" y2="95" stroke="#dc2626" stroke-width="2" marker-end="url(#e15R)"/><text x="208" y="99" font-size="11" font-weight="700" fill="#dc2626">F⃗'</text><line x1="162" y1="95" x2="162" y2="132" stroke="#0f172a" stroke-width="2" marker-end="url(#e15K)"/><text x="168" y="132" font-size="11" font-weight="700">P⃗</text><line x1="162" y1="95" x2="162" y2="62" stroke="#059669" stroke-width="2" marker-end="url(#e15G)"/><text x="168" y="68" font-size="11" font-weight="700" fill="#059669">F⃗_A</text><text x="122" y="54" font-size="11" font-weight="700">α</text><defs><marker id="e15R" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#dc2626"/></marker><marker id="e15K" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#0f172a"/></marker><marker id="e15G" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#059669"/></marker></defs>`, 240, 142, "Hình 1.5: Sơ đồ phân tích lực khi nhúng trong dầu (thêm lực đẩy Archimedes F⃗_A)"),
    hint: "Vẽ tam giác lực cân bằng ở hai trường hợp: tan α = F_điện / P'. Khi nhúng dầu, lực điện giảm ε lần, còn trọng lượng hiệu dụng còn P' = (ρ − ρ₁)Vg.",
    steps: [
      "Gọi V là thể tích mỗi quả cầu, l là chiều dài dây treo, g là gia tốc trọng trường. Khi hệ cân bằng, hai dây treo lệch một góc α như nhau so với phương thẳng đứng ⇒ khoảng cách giữa hai quả cầu trong hai trường hợp là như nhau (r = 2l sin α).",
      "Trong không khí (ε_kk ≈ 1): mỗi quả cầu chịu tác dụng của 3 lực: trọng lực P⃗ (độ lớn P = ρVg), lực đẩy tĩnh điện F⃗ (độ lớn F = kq₁q₂/r²), và lực căng dây T⃗. Điều kiện cân bằng: T⃗ + P⃗ + F⃗ = 0⃗ ⇒ tan α = F / P = F / (ρVg). (1)",
      "Khi nhúng hệ vào chất lỏng (ε, ρ₁): lực tương tác tĩnh điện giảm ε lần thành F' = F / ε. Đồng thời quả cầu chịu thêm lực đẩy Archimedes hướng thẳng đứng lên trên có độ lớn F_A = ρ₁Vg. Trọng lượng hiệu dụng lúc này là P' = P − F_A = (ρ − ρ₁)Vg.",
      "Điều kiện cân bằng mới: tan α = F' / P' = (F / ε) / [(ρ − ρ₁)Vg]. (2)",
      "Vì góc α không đổi nên từ (1) và (2) suy ra: F / (ρVg) = F / [ε(ρ − ρ₁)Vg] ⇒ ρ = ε(ρ − ρ₁) ⇒ (ε − 1)ρ = ερ₁ ⇒ ρ = ερ₁ / (ε − 1)."
    ],
    trap: "Quên lực đẩy Archimedes F_A = ρ₁Vg hướng lên làm sai phương trình cân bằng thẳng đứng!",
    answer: "ρ = ε·ρ₁ / (ε − 1)"
  },
  {
    id: "1.9",
    chapter: 1,
    pattern: "Dạng 2: Tích phân vật tích điện liên tục",
    slideId: "S1-3",
    statement: "Tìm lực tác dụng lên một điện tích điểm q = (5/3)·10⁻⁹ C đặt ở tâm nửa vòng xuyến bán kính r₀ = 5 cm tích điện đều với điện tích Q = 3·10⁻⁷ C (đặt trong chân không).",
    svg: SVG(`<path d="M 105 18 A 50 50 0 0 0 105 118" fill="none" stroke="#dc2626" stroke-width="3.5"/><line x1="22" y1="68" x2="210" y2="68" stroke="#475569" stroke-width="1.5" marker-end="url(#e19K)"/><line x1="105" y1="10" x2="105" y2="128" stroke="#475569" stroke-width="1.5"/><circle cx="105" cy="68" r="4" fill="#0f172a"/><text x="112" y="84" font-size="10.5" font-weight="700">O(q)</text><line x1="105" y1="68" x2="66" y2="36" stroke="#2563eb" stroke-width="1.5"/><text x="30" y="28" font-size="10.5" font-weight="700" fill="#dc2626">dl (dq)</text><text x="72" y="46" font-size="10.5" font-weight="700" fill="#2563eb">r₀</text><text x="80" y="63" font-size="10">α</text><line x1="105" y1="68" x2="155" y2="108" stroke="#2563eb" stroke-width="2" marker-end="url(#e19B)"/><line x1="105" y1="68" x2="155" y2="68" stroke="#059669" stroke-width="2.5" marker-end="url(#e19G)"/><line x1="155" y1="68" x2="155" y2="108" stroke="#94a3b8" stroke-dasharray="3,2"/><text x="162" y="114" font-size="10.5" font-weight="700" fill="#2563eb">dF⃗</text><text x="160" y="60" font-size="10.5" font-weight="800" fill="#059669">dF⃗_x</text><text x="206" y="82" font-size="10.5">x</text><defs><marker id="e19K" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#475569"/></marker><marker id="e19B" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#2563eb"/></marker><marker id="e19G" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#059669"/></marker></defs>`, 245, 138, "Hình 1.9: Chọn hệ trục Oxy với Ox là trục đối xứng nửa vòng xuyến"),
    hint: "Chia nửa vòng thành vô số phần tử dl = r₀ dα mang điện dq = λ dl, chiếu dF⃗ lên Ox và Oy để triệt tiêu thành phần đối xứng.",
    steps: [
      "Chọn hệ trục tọa độ Oxy gốc O trùng tâm nửa vòng xuyến, trục Ox là trục đối xứng (hình vẽ). Chiều dài nửa vòng là L = πr₀ ⇒ mật độ điện dài: λ = Q / (πr₀).",
      "Chia nửa vòng thành các phần tử rất nhỏ có độ dài dl = r₀ dα (ứng với góc ở tâm dα), mang điện tích dq = λ dl = (Q / π) dα.",
      "Mỗi phần tử dq coi như điện tích điểm tác dụng lên q tại O lực tĩnh điện dF⃗ có độ lớn: dF = q·dq / (4πε₀ r₀²) = qQ dα / (4π² ε₀ r₀²).",
      "Theo nguyên lý chồng chất, lực tổng hợp F⃗ = ∫ dF⃗ = ∫ dF⃗_x + ∫ dF⃗_y. Do tính đối xứng qua trục Ox, với mỗi phần tử góc +α luôn có phần tử đối xứng ở góc −α nên ∑dF⃗_y = 0.",
      "Do đó hợp lực hướng dọc theo trục Ox và có độ lớn: F = ∫_{-π/2}^{π/2} dF·cos α = [qQ / (4π² ε₀ r₀²)] · ∫_{-π/2}^{π/2} cos α dα = [qQ / (4π² ε₀ r₀²)] · [sin α]_{-π/2}^{π/2} = qQ / (2π² ε₀ r₀²).",
      "Thay số với ε₀ = 8,86·10⁻¹² C²/(N·m²), π = 3,14, r₀ = 0,05 m, q = (5/3)·10⁻⁹ C, Q = 3·10⁻⁷ C: F = [(5/3)·10⁻⁹ · 3·10⁻⁷] / (2 · 3,14² · 8,86·10⁻¹² · 0,05²) = 5·10⁻¹⁶ / 4,368·10⁻¹³ ≈ 1,145·10⁻³ N ≈ 1,15 mN."
    ],
    trap: "Quên cận tích phân từ −π/2 đến π/2 (làm mất thừa số 2) hoặc quên đổi r₀ = 5 cm = 0,05 m!",
    answer: "F = qQ / (2π²ε₀r₀²) ≈ 1,15·10⁻³ N"
  },
  {
    id: "1.11",
    chapter: 1,
    pattern: "Dạng 1: Chồng chất lực & Triệt tiêu E⃗",
    slideId: "S1-2",
    statement: "Cho hai điện tích q và 2q đặt cách nhau l = 10 cm. Hỏi tại điểm nào trên đường nối hai điện tích ấy điện trường triệt tiêu?",
    svg: SVG(`<line x1="25" y1="45" x2="215" y2="45" stroke="#64748b" stroke-width="1.8"/><circle cx="50" cy="45" r="7" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/><text x="45" y="30" font-size="11" font-weight="700" fill="#dc2626">q</text><circle cx="190" cy="45" r="9" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/><text x="183" y="30" font-size="11" font-weight="700" fill="#dc2626">2q</text><circle cx="108" cy="45" r="4" fill="#059669"/><text x="103" y="31" font-size="11" font-weight="800" fill="#059669">M</text><line x1="108" y1="45" x2="136" y2="45" stroke="#2563eb" stroke-width="2" marker-end="url(#e111B)"/><text x="128" y="61" font-size="10" fill="#2563eb" font-weight="700">E⃗₁</text><line x1="108" y1="45" x2="80" y2="45" stroke="#dc2626" stroke-width="2" marker-end="url(#e111R)"/><text x="72" y="61" font-size="10" fill="#dc2626" font-weight="700">E⃗₂</text><text x="78" y="78" font-size="10.5">x</text><text x="148" y="78" font-size="10.5">10 − x</text><defs><marker id="e111B" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#2563eb"/></marker><marker id="e111R" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#dc2626"/></marker></defs>`, 240, 88, "Hình 1.11: Hai điện tích cùng dấu ⇒ điểm triệt tiêu nằm giữa và gần q hơn"),
    hint: "Hai điện tích q và 2q luôn cùng dấu ⇒ trên đường thẳng nối chỉ có vùng nằm GIỮA hai điện tích mới có E⃗₁ ngược chiều E⃗₂.",
    steps: [
      "Gọi A là vị trí đặt điện tích q, B là vị trí đặt điện tích 2q (AB = l = 10 cm). Theo nguyên lý chồng chất, cường độ điện trường tại điểm M là E⃗ = E⃗₁ + E⃗₂.",
      "Để E⃗ = 0⃗ ⇔ E⃗₁ = −E⃗₂, tức hai véctơ phải cùng phương, ngược chiều và bằng nhau về độ lớn (E₁ = E₂).",
      "Nhận xét về dấu: Vì q và 2q luôn cùng dấu (q·2q > 0) nên nếu M nằm ngoài đoạn AB thì E⃗₁ và E⃗₂ cùng chiều, không thể triệt tiêu. Vậy M bắt buộc nằm TRONG đoạn thẳng AB.",
      "Đặt MA = x (0 < x < 10 cm) ⇒ MB = l − x. Điều kiện độ lớn E₁ = E₂ ⇔ k|q| / x² = k|2q| / (l − x)².",
      "Khai căn hai vế (vì x > 0 và l − x > 0): (l − x) / x = √2 ⇒ x = l / (1 + √2) = 10 / (1 + 1,414) ≈ 4,14 cm."
    ],
    trap: "Quên lập luận điều kiện ngược chiều dẫn tới lấy thêm nghiệm âm hoặc nghiệm ngoài đoạn AB.",
    answer: "Nằm trong đoạn nối 2 điện tích, cách điện tích q một khoảng 4,14 cm"
  },
  {
    id: "1.12",
    chapter: 1,
    pattern: "Dạng 1: Chồng chất lực & Triệt tiêu E⃗",
    slideId: "S1-2",
    statement: "Xác định cường độ điện trường ở tâm một lục giác đều cạnh a, biết rằng ở sáu đỉnh của nó có đặt: 1) 6 điện tích bằng nhau và cùng dấu; 2) 3 điện tích âm và 3 điện tích dương về trị số đều bằng nhau.",
    svg: SVG(`<polygon points="60,25 110,25 135,68 110,111 60,111 35,68" fill="none" stroke="#475569" stroke-width="1.8"/><line x1="60" y1="25" x2="110" y2="111" stroke="#cbd5e1" stroke-dasharray="3,2"/><line x1="110" y1="25" x2="60" y2="111" stroke="#cbd5e1" stroke-dasharray="3,2"/><line x1="35" y1="68" x2="135" y2="68" stroke="#cbd5e1" stroke-dasharray="3,2"/><circle cx="85" cy="68" r="3.5" fill="#0f172a"/><text x="72" y="62" font-size="10.5" font-weight="700">O</text><circle cx="60" cy="25" r="5" fill="#dc2626"/><text x="48" y="19" font-size="10" fill="#dc2626" font-weight="700">+q</text><circle cx="110" cy="25" r="5" fill="#dc2626"/><text x="115" y="19" font-size="10" fill="#dc2626" font-weight="700">+q</text><circle cx="135" cy="68" r="5" fill="#dc2626"/><text x="144" y="72" font-size="10" fill="#dc2626" font-weight="700">+q</text><circle cx="110" cy="111" r="5" fill="#2563eb"/><text x="115" y="123" font-size="10" fill="#2563eb" font-weight="700">−q</text><circle cx="60" cy="111" r="5" fill="#2563eb"/><text x="45" y="123" font-size="10" fill="#2563eb" font-weight="700">−q</text><circle cx="35" cy="68" r="5" fill="#2563eb"/><text x="12" y="72" font-size="10" fill="#2563eb" font-weight="700">−q</text><line x1="85" y1="68" x2="108" y2="106" stroke="#059669" stroke-width="2.5" marker-end="url(#e112G)"/><rect x="176" y="34" width="170" height="84" rx="8" fill="#f8fafc" stroke="#cbd5e1"/><text x="186" y="52" font-size="10.5" font-weight="700">TH 2 gồm 3 cách xếp:</text><text x="186" y="69" font-size="10.5">• Xen kẽ: E = 0</text><text x="186" y="86" font-size="10.5">• +,+,+,−,−,−: E = 4E₀</text><text x="186" y="103" font-size="10.5">• +,+,−,+,−,−: E = 2E₀</text><defs><marker id="e112G" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#059669"/></marker></defs>`, 355, 134, "Hình 1.12: Lục giác đều cạnh a, các đỉnh cách tâm O đúng bằng a"),
    hint: "Tâm lục giác đều cách mỗi đỉnh một khoảng R = a, nên mỗi đỉnh gây E₀ = k|q|/(εa²). Hãy ghép 3 cặp đỉnh đối xứng qua tâm O!",
    steps: [
      "Khoảng cách từ tâm O của lục giác đều tới mọi đỉnh đều bằng cạnh a ⇒ mỗi điện tích tạo tại O thành phần có độ lớn E₀ = |q| / (4πεε₀a²).",
      "1) Trường hợp 6 điện tích bằng nhau cùng dấu: chia 6 đỉnh thành 3 cặp đối xứng qua tâm O. Hai điện tích ở 2 đỉnh đối xứng gây ra 2 véctơ E⃗ cùng độ lớn E₀ và ngược chiều nhau ⇒ từng cặp triệt tiêu lẫn nhau ⇒ E⃗_O = 0⃗.",
      "2) Trường hợp 3 điện tích dương (+q) và 3 điện tích âm (−q) có thể xảy ra 3 cấu hình sắp xếp (loại trừ phép quay/lật trùng nhau):",
      "• Cấu hình (a) đặt xen kẽ (+, −, +, −, +, −): 3 cặp đối xứng đều cùng dấu (+ đối +, − đối −) nên từng cặp tự triệt tiêu ⇒ E_O = 0.",
      "• Cấu hình (b) đặt liên tiếp (+, +, +, −, −, −): cả 3 cặp đối xứng qua tâm đều là (+ đối −) nên mỗi cặp cộng cùng chiều tạo thành véctơ độ lớn 2E₀ hướng về phía điện tích âm. Ba véctơ 2E₀ này nằm lệch nhau 60°: hai véctơ hai bên tạo hợp lực dọc trục véctơ giữa là 2·(2E₀)·cos 60° = 2E₀ ⇒ Tổng E_O = 2E₀ + 2E₀ = 4E₀ = |q| / (πεε₀a²).",
      "• Cấu hình (c) đặt (+, +, −, +, −, −): có 1 cặp (+ đối +) tự triệt tiêu, còn lại 2 cặp (+ đối −) đều cho độ lớn 2E₀ hợp với nhau góc 120° ⇒ hợp lực E_O = 2E₀ = |q| / (2πεε₀a²)."
    ],
    trap: "Rất dễ bỏ sót cấu hình (b) và (c) ở câu 2 nếu không liệt kê đủ 3 cách xếp trên 6 đỉnh lục giác!",
    answer: "1) E = 0; 2) E = 0 (câu a), E = |q|/(πεε₀a²) (câu b), E = |q|/(2πεε₀a²) (câu c)"
  },
  {
    id: "1.13",
    chapter: 1,
    pattern: "Dạng 1: Định luật Coulomb & Cân bằng cơ học",
    slideId: "S1-6",
    statement: "Trên hình 1–5 AA' là một mặt phẳng vô hạn tích điện đều với mật độ điện mặt σ = 4·10⁻⁹ C/cm² và B là một quả cầu tích điện cùng dấu với điện tích trên mặt phẳng. Khối lượng quả cầu m = 1 g, điện tích q = 10⁻⁹ C. Hỏi sợi dây treo quả cầu lệch đi một góc bao nhiêu so với phương thẳng đứng?",
    svg: SVG(`<line x1="65" y1="15" x2="65" y2="128" stroke="#dc2626" stroke-width="3"/><text x="48" y="25" font-weight="700" fill="#dc2626">A</text><text x="45" y="128" font-weight="700" fill="#dc2626">A'</text><line x1="65" y1="22" x2="120" y2="96" stroke="#334155" stroke-width="1.8"/><circle cx="120" cy="96" r="8" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><text x="132" y="92" font-size="11" font-weight="700">B(q,m)</text><line x1="120" y1="96" x2="165" y2="96" stroke="#2563eb" stroke-width="2" marker-end="url(#e113B)"/><text x="169" y="100" font-size="11" font-weight="700" fill="#2563eb">F⃗_đ</text><line x1="120" y1="96" x2="120" y2="132" stroke="#0f172a" stroke-width="2" marker-end="url(#e113K)"/><text x="126" y="133" font-size="11" font-weight="700">P⃗</text><text x="75" y="64" font-size="11" font-weight="700">α</text><defs><marker id="e113B" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#2563eb"/></marker><marker id="e113K" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#0f172a"/></marker></defs>`, 240, 142, "Hình 1–5: Phân tích lực lên quả cầu B đặt cạnh mặt phẳng vô hạn AA'"),
    hint: "Đổi σ từ C/cm² sang C/m² (× 10⁴!). Mặt phẳng vô hạn tạo điện trường đều vuông góc đẩy B ra xa với E = σ/(2ε₀).",
    steps: [
      "Đổi sang đơn vị chuẩn SI: σ = 4·10⁻⁹ C/cm² = 4·10⁻⁵ C/m²; m = 1 g = 10⁻³ kg; q = 10⁻⁹ C.",
      "Mặt phẳng vô hạn tích điện đều sinh ra điện trường đều vuông góc với mặt phẳng có độ lớn: E = σ / (2ε₀) = 4·10⁻⁵ / (2 · 8,86·10⁻¹²) ≈ 2,257·10⁶ V/m.",
      "Quả cầu B cân bằng dưới tác dụng của trọng lực P⃗ = mg⃗, lực đẩy tĩnh điện nằm ngang F⃗ = qE⃗ và lực căng dây T⃗: T⃗ + P⃗ + F⃗ = 0⃗.",
      "Chiếu điều kiện cân bằng suy ra: tan α = F / P = qE / (mg) = qσ / (2ε₀mg).",
      "Thay số: tan α = (10⁻⁹ · 4·10⁻⁵) / (2 · 8,86·10⁻¹² · 10⁻³ · 9,8) ≈ 0,2303 ⇒ α ≈ 12°58' ≈ 13°."
    ],
    trap: "Quên đổi σ từ C/cm² sang C/m² (sai 10 000 lần)!",
    answer: "α ≈ 13° (tan α ≈ 0,23)"
  },
  {
    id: "1.17",
    chapter: 1,
    pattern: "Dạng 2: Tích phân vật tích điện liên tục",
    slideId: "S1-3",
    statement: "Một mặt phẳng tích điện đều với mật độ σ. Tại khoảng giữa của mặt có một lỗ hổng tròn bán kính a nhỏ so với kích thước của mặt. Tính cường độ điện trường tại một điểm nằm trên đường thẳng vuông góc với mặt phẳng và đi qua tâm lỗ hổng, cách tâm đó một đoạn b.",
    svg: SVG(`<polygon points="40,120 190,120 225,52 75,52" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/><ellipse cx="132" cy="86" rx="28" ry="13" fill="#ffffff" stroke="#2563eb" stroke-width="2" stroke-dasharray="3,2"/><line x1="132" y1="86" x2="132" y2="18" stroke="#475569" stroke-dasharray="3,2"/><circle cx="132" cy="24" r="3.5" fill="#0f172a"/><text x="140" y="28" font-weight="700">M</text><text x="138" y="55" font-size="10.5" font-weight="700">b</text><line x1="132" y1="86" x2="160" y2="86" stroke="#2563eb" stroke-width="1.5"/><text x="145" y="98" font-size="10.5" font-weight="700" fill="#2563eb">a</text><line x1="132" y1="24" x2="132" y2="4" stroke="#059669" stroke-width="2" marker-end="url(#e117G)"/><text x="142" y="12" font-size="10.5" font-weight="700" fill="#059669">E⃗_lỗ = E⃗_đầy − E⃗_đĩa</text><defs><marker id="e117G" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#059669"/></marker></defs>`, 265, 132, "Hình 1.17: Nguyên lý chồng chất ngược — Mặt khoét lỗ = Mặt đầy trừ đi Đĩa tròn"),
    hint: "Không tích phân trực tiếp từ a ra ∞ mà dùng nguyên lý chồng chất ngược: Mặt có lỗ = Mặt vô hạn ĐẦY − Đĩa tròn bán kính a.",
    steps: [
      "Áp dụng nguyên lý chồng chất điện trường: Mặt phẳng có lỗ tròn bán kính a mang mật độ σ (tạo E⃗) hợp với Đĩa tròn bán kính a mang cùng mật độ σ (tạo E⃗_đĩa) sẽ tạo thành một Mặt phẳng vô hạn nguyên vẹn (tạo E⃗_mp).",
      "Do đó tại điểm M trên trục lỗ tròn cách tâm đoạn b, các véctơ cùng phương vuông góc mặt phẳng nên ta có: E⃗ + E⃗_đĩa = E⃗_mp ⇒ E = E_mp − E_đĩa.",
      "Cường độ điện trường của mặt phẳng rộng vô hạn: E_mp = σ / (2εε₀).",
      "Cường độ điện trường trên trục đĩa tròn bán kính a tích điện đều mật độ σ (chia đĩa thành vành khăn bán kính r, dày dr, dq = σ·2πr dr, tổng hợp dọc trục): E_đĩa = ∫_0^a [b·σ·2πr dr / (4πεε₀(r²+b²)^(3/2))] = [σ / (2εε₀)] · [1 − b / √(a² + b²)].",
      "Trừ hai biểu thức: E = [σ / (2εε₀)] − [σ / (2εε₀)]·[1 − b / √(a² + b²)] = σb / [2εε₀√(a² + b²)]."
    ],
    trap: "Quên kết hợp nguyên lý chồng chất ngược dẫn đến tích phân suy rộng phức tạp!",
    answer: "E = σ·b / [2εε₀·√(a² + b²)]"
  },
  {
    id: "1.18",
    chapter: 1,
    pattern: "Dạng 2: Tích phân vật tích điện liên tục",
    slideId: "S1-3",
    statement: "Một hạt bụi mang điện tích q₂ = −1,7·10⁻¹⁶ C ở cách một dây dẫn thẳng một khoảng r = 0,4 cm và ở gần đường trung trực của dây dẫn ấy. Đoạn dây dẫn này dài l = 150 cm, mang điện tích q₁ = 2·10⁻⁷ C phân bố đều. Xác định lực tác dụng lên hạt bụi.",
    svg: SVG(`<line x1="30" y1="55" x2="210" y2="55" stroke="#dc2626" stroke-width="3.5"/><line x1="120" y1="55" x2="120" y2="20" stroke="#64748b" stroke-dasharray="3,2"/><line x1="30" y1="55" x2="120" y2="20" stroke="#94a3b8" stroke-width="1"/><line x1="210" y1="55" x2="120" y2="20" stroke="#94a3b8" stroke-width="1"/><circle cx="120" cy="20" r="4.5" fill="#2563eb"/><text x="128" y="23" font-size="11" font-weight="700" fill="#2563eb">q₂ &lt; 0</text><line x1="120" y1="20" x2="120" y2="44" stroke="#059669" stroke-width="2.5" marker-end="url(#e118G)"/><text x="126" y="42" font-size="10.5" font-weight="700" fill="#059669">F⃗ (hút)</text><text x="80" y="72" font-size="10.5" font-weight="700">l = 150 cm ≫ r = 0,4 cm</text><defs><marker id="e118G" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#059669"/></marker></defs>`, 250, 82, "Hình 1.18: Hạt bụi q₂ gần trung trực đoạn dây thẳng dài l = 150 cm"),
    hint: "Vì khoảng cách r = 0,4 cm cực nhỏ so với nửa chiều dài dây l/2 = 75 cm (sin α₀ ≈ 1), áp dụng công thức dây thẳng dài vô hạn!",
    steps: [
      "Đổi đơn vị chuẩn SI: l = 150 cm = 1,5 m; r = 0,4 cm = 4·10⁻³ m.",
      "Mật độ điện dài trên dây: λ = q₁ / l = 2·10⁻⁷ / 1,5 = (4/3)·10⁻⁷ C/m.",
      "Vì hạt bụi nằm gần trung trực và r = 0,4 cm ≪ l/2 = 75 cm (sin α₁ = sin α₂ = (l/2) / √((l/2)² + r²) = 75 / √(75² + 0,4²) ≈ 0,999986 ≈ 1), ta áp dụng công thức cường độ điện trường của đoạn dây thẳng (xấp xỉ dây dài vô hạn):",
      "E = λ / (2πε₀r) = 2kλ / r = 2 · 9·10⁹ · (4/3)·10⁻⁷ / (4·10⁻³) = 6·10⁵ V/m.",
      "Lực tĩnh điện tác dụng lên hạt bụi: F = |q₂|·E = 1,7·10⁻¹⁶ · 6·10⁵ = 1,02·10⁻¹⁰ N (hướng vuông góc vào sợi dây vì q₁ > 0 và q₂ < 0 hút nhau)."
    ],
    trap: "Quên đổi 0,4 cm = 0,004 m hoặc quên chiều dài dây là 1,5 m!",
    answer: "F = 1,02·10⁻¹⁰ N (hướng vuông góc vào dây)"
  },
  {
    id: "1.19",
    chapter: 1,
    pattern: "Dạng 3: Định lý O–G & Đối xứng",
    slideId: "S1-5",
    statement: "Trong điện trường của một mặt phẳng vô hạn tích điện đều có đặt hai thanh tích điện như nhau. Hỏi lực tác dụng của điện trường lên hai thanh đó có như nhau không nếu một thanh nằm song song với mặt phẳng còn thanh kia nằm thẳng góc với mặt phẳng?",
    svg: SVG(`<line x1="20" y1="108" x2="220" y2="108" stroke="#dc2626" stroke-width="3"/><text x="200" y="122" font-size="10.5" font-weight="700" fill="#dc2626">+σ</text><line x1="55" y1="88" x2="55" y2="28" stroke="#2563eb" stroke-width="1.5" stroke-dasharray="3,2" marker-end="url(#e119B)"/><line x1="175" y1="88" x2="175" y2="28" stroke="#2563eb" stroke-width="1.5" stroke-dasharray="3,2" marker-end="url(#e119B)"/><line x1="40" y1="62" x2="100" y2="62" stroke="#0f172a" stroke-width="4"/><text x="70" y="54" text-anchor="middle" font-size="10.5" font-weight="700">Thanh 1 (∥)</text><line x1="145" y1="35" x2="145" y2="95" stroke="#0f172a" stroke-width="4"/><text x="145" y="25" text-anchor="middle" font-size="10.5" font-weight="700">Thanh 2 (⊥)</text><text x="115" y="42" font-size="10" fill="#2563eb" font-weight="700">E⃗ đều</text><defs><marker id="e119B" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#2563eb"/></marker></defs>`, 240, 130, "Hình 1.19: Hai thanh giống nhau đặt song song và vuông góc trong điện trường ĐỀU"),
    hint: "Điện trường của mặt phẳng vô hạn là ĐIỆN TRƯỜNG ĐỀU tại mọi điểm ⇒ chia thanh thành phần tử dq thì F⃗ = ∫ E⃗ dq = Q·E⃗!",
    steps: [
      "Theo định lý O–G, điện trường do mặt phẳng rộng vô hạn tích điện đều mật độ σ gây ra là điện trường ĐỀU: véctơ E⃗ tại mọi điểm đều vuông góc mặt phẳng và có độ lớn không đổi E = σ / (2εε₀) (không phụ thuộc khoảng cách tới mặt phẳng).",
      "Chia thanh bất kỳ có tổng điện tích Q thành các phần tử vi phân rất nhỏ mang điện tích dq.",
      "Lực điện trường tác dụng lên mỗi vi phân dq là dF⃗ = dq·E⃗. Cộng tất cả các vi phân trên toàn thanh: F⃗ = ∫ dF⃗ = ∫ E⃗ dq.",
      "Vì E⃗ là véctơ hằng số đối với mọi điểm trong không gian nên đưa được ra ngoài dấu tích phân: F⃗ = E⃗ · ∫ dq = Q · E⃗.",
      "Do hai thanh tích điện như nhau (cùng tổng điện tích Q), lực điện trường tác dụng lên hai thanh hoàn toàn NHƯ NHAU cả về phương, chiều lẫn độ lớn, không phụ thuộc vào phương đặt thanh!"
    ],
    trap: "Ngộ nhận cảm tính rằng thanh đặt vuông góc có đầu gần mặt phẳng hơn nên chịu lực mạnh hơn!",
    answer: "Lực tác dụng lên hai thanh là HOÀN TOÀN NHƯ NHAU (F⃗ = Q·E⃗)"
  },
  {
    id: "1.22",
    chapter: 1,
    pattern: "Dạng 3: Định lý O–G & Đối xứng",
    slideId: "S1-6",
    statement: "Giữa hai dây dẫn hình trụ song song cách nhau một khoảng l = 15 cm người ta đặt một hiệu điện thế U = 1 500 V. Bán kính tiết diện mỗi dây là r = 0,1 cm. Hãy xác định cường độ điện trường tại trung điểm của khoảng cách giữa hai sợi dây biết rằng các dây dẫn đặt trong không khí.",
    svg: SVG(`<circle cx="38" cy="52" r="10" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/><text x="38" y="56" text-anchor="middle" font-weight="800" fill="#dc2626">+</text><circle cx="212" cy="52" r="10" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/><text x="212" y="56" text-anchor="middle" font-weight="800" fill="#2563eb">−</text><line x1="48" y1="52" x2="202" y2="52" stroke="#475569" stroke-dasharray="3,2"/><circle cx="114" cy="52" r="3.5" fill="#0f172a"/><text x="108" y="40" font-weight="700" font-size="11">M</text><line x1="114" y1="52" x2="156" y2="52" stroke="#059669" stroke-width="2.5" marker-end="url(#e122G)"/><text x="150" y="38" font-size="10.5" font-weight="700" fill="#059669">E⃗₁ + E⃗₂</text><text x="76" y="70" font-size="10.5">x</text><text x="160" y="70" font-size="10.5">l − x</text><text x="125" y="90" text-anchor="middle" font-size="10.5">r = 0,1 cm; l = 15 cm</text><defs><marker id="e122G" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#059669"/></marker></defs>`, 252, 98, "Hình 1.22: Điểm trên đường nối giữa 2 dây trụ tích điện trái dấu +λ và −λ"),
    hint: "Chứng minh công thức hiệu điện thế U giữa 2 dây trụ tích điện +λ và −λ bằng tích phân từ x = r đến x = l − r, từ đó rút ra λ và thay vào E tại trung điểm x = l/2.",
    steps: [
      "Giả sử hai dây trụ dài song song mang mật độ điện dài bằng nhau trái dấu +λ và −λ. Vì r ≪ l, sự phân bố điện tích coi như đối xứng trụ.",
      "Tại một điểm nằm trên đoạn thẳng nối trục hai dây, cách dây dương đoạn x (r ≤ x ≤ l − r), điện trường của hai dây CÙNG CHIỀU hướng từ dây dương sang dây âm nên: E(x) = E₁(x) + E₂(x) = [λ / (2πε₀)] · [1/x + 1/(l − x)].",
      "Hiệu điện thế giữa hai dây: U = ∫_r^{l-r} E(x) dx = [λ / (2πε₀)] · [ln x − ln(l − x)]_r^{l-r} = [λ / (πε₀)] · ln((l − r)/r).",
      "Từ đó rút ra: λ / (πε₀) = U / ln((l − r)/r).",
      "Tại trung điểm M (x = l/2): E_M = 2 · λ / (2πε₀ · (l/2)) = 2λ / (πε₀ l) = 2U / [l · ln((l − r)/r)].",
      "Thay số (l = 0,15 m; l − r = 14,9 cm; r = 0,1 cm ⇒ (l−r)/r = 149): E_M = (2 · 1 500) / (0,15 · ln 149) = 20 000 / 5,0039 ≈ 3 997 V/m ≈ 4,0 kV/m."
    ],
    trap: "Quên nhân 2 ở biểu thức E_M (tưởng E chỉ do 1 dây gây ra)!",
    answer: "E_M = 2U / [l·ln((l−r)/r)] ≈ 4,0·10³ V/m"
  },
  {
    id: "1.24",
    chapter: 1,
    pattern: "Dạng 4: Công, Điện thế & Hệ thức E–V",
    slideId: "S1-7",
    statement: "Tính công cần thiết để dịch chuyển một điện tích q = (1/3)·10⁻⁷ C từ một điểm M cách mặt quả cầu tích điện bán kính R = 10 cm một khoảng r = 1 cm ra xa vô cực. Biết quả cầu có mật độ điện mặt σ = 10⁻¹¹ C/cm².",
    svg: SVG(`<circle cx="64" cy="58" r="36" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><circle cx="64" cy="58" r="2.5" fill="#0f172a"/><line x1="64" y1="58" x2="100" y2="58" stroke="#475569" stroke-width="1.5"/><text x="80" y="51" font-size="10.5" font-weight="700">R</text><line x1="100" y1="58" x2="138" y2="58" stroke="#dc2626" stroke-width="1.8"/><circle cx="138" cy="58" r="4" fill="#dc2626"/><text x="118" y="75" font-size="10.5" fill="#dc2626" font-weight="700">r</text><text x="134" y="42" font-size="11" font-weight="700" fill="#dc2626">M(q)</text><line x1="144" y1="58" x2="226" y2="58" stroke="#2563eb" stroke-width="2" stroke-dasharray="4,2" marker-end="url(#e124B)"/><text x="200" y="44" font-size="10.5" font-weight="700" fill="#2563eb">∞ (V = 0)</text><text x="128" y="110" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1d4ed8">r_M = R + r = 11 cm!</text><defs><marker id="e124B" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#2563eb"/></marker></defs>`, 256, 120, "Hình 1.24: Điểm M nằm bên ngoài mặt cầu, cách tâm quả cầu khoảng r_M = R + r"),
    hint: "Cẩn thận: M cách BỀ MẶT cầu 1 cm nên cách TÂM quả cầu là r_M = R + r = 11 cm; công đưa ra vô cực A = q(V_M − V_∞).",
    steps: [
      "Đổi đơn vị: R = 10 cm = 0,1 m; r = 1 cm = 0,01 m ⇒ khoảng cách từ M tới tâm quả cầu là r_M = R + r = 0,11 m; σ = 10⁻¹¹ C/cm² = 10⁻⁷ C/m².",
      "Tổng điện tích trên quả cầu: Q = σ·S = σ · 4πR².",
      "Vì M nằm ngoài quả cầu (r_M > R), điện thế tại M (chọn gốc V_∞ = 0) là: V_M = Q / (4πε₀ r_M) = σ·4πR² / (4πε₀ r_M) = σR² / (ε₀ r_M).",
      "Công lực tĩnh điện dịch chuyển điện tích q từ M ra vô cực: A = q(V_M − V_∞) = q·V_M = q·σ·R² / (ε₀·r_M).",
      "Thay số: A = (1/3)·10⁻⁷ · 10⁻⁷ · 0,1² / (8,86·10⁻¹² · 0,11) = 3,333·10⁻¹⁷ / 9,746·10⁻¹³ ≈ 3,42·10⁻⁵ J."
    ],
    trap: "Nhầm r = 1 cm là khoảng cách tới TÂM quả cầu (phải cộng thêm R = 10 cm thành 11 cm) và quên đổi C/cm² → C/m²!",
    answer: "A ≈ 3,42·10⁻⁵ J"
  },
  {
    id: "1.26",
    chapter: 1,
    pattern: "Dạng 4: Công, Điện thế & Hệ thức E–V",
    slideId: "S1-7",
    statement: "Một điện tích điểm q = (2/3)·10⁻⁹ C nằm cách một sợi dây dài tích điện đều một khoảng r₁ = 4 cm; dưới tác dụng của điện trường do sợi dây gây ra, điện tích di chuyển theo hướng đường sức điện trường đến khoảng cách r₂ = 2 cm, khi đó lực điện trường thực hiện công A = 50·10⁻⁷ J. Tính mật độ điện dài λ của dây.",
    svg: SVG(`<line x1="35" y1="15" x2="35" y2="95" stroke="#dc2626" stroke-width="3.5"/><text x="20" y="30" font-weight="700" fill="#dc2626">λ</text><line x1="35" y1="55" x2="185" y2="55" stroke="#64748b" stroke-dasharray="3,2"/><circle cx="165" cy="55" r="5" fill="#2563eb"/><text x="160" y="42" font-size="10.5" font-weight="700">r₁=4cm</text><circle cx="100" cy="55" r="4" fill="#059669"/><text x="95" y="42" font-size="10.5" font-weight="700">r₂=2cm</text><line x1="158" y1="55" x2="106" y2="55" stroke="#2563eb" stroke-width="2.5" marker-end="url(#e126B)"/><text x="128" y="74" font-size="10.5" font-weight="700" fill="#2563eb">q&gt;0 bị hút vào</text><defs><marker id="e126B" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#2563eb"/></marker></defs>`, 215, 102, "Hình 1.26: Điện tích dương dịch chuyển vào gần dây ⇒ dây mang điện ÂM (λ < 0)"),
    hint: "Tích phân công dA = q·E(r) dr với E(r) = λ/(2πε₀r) từ r₁ = 4 cm tới r₂ = 2 cm ra A = [qλ/(2πε₀)]·ln(r₁/r₂).",
    steps: [
      "Cường độ điện trường tại điểm cách dây thẳng dài vô hạn một khoảng r: E(r) = λ / (2πε₀r) (hướng ra xa dây nếu λ > 0, hướng vào dây nếu λ < 0).",
      "Dưới tác dụng của lực điện, điện tích dương q > 0 tự dịch chuyển từ xa (r₁ = 4 cm) lại gần dây hơn (r₂ = 2 cm) và lực điện sinh công dương ⇒ lực điện là lực hút hướng vào dây ⇒ sợi dây phải tích điện ÂM (λ < 0).",
      "Công lực điện thực hiện: A = ∫_{r₁}^{r₂} q·E_r dr = ∫_{r₁}^{r₂} q·(−|λ|/(2πε₀r)) dr = (q|λ| / (2πε₀)) · ln(r₁ / r₂).",
      "Suy ra độ lớn mật độ dài: |λ| = (2πε₀·A) / [q · ln(r₁/r₂)].",
      "Thay số (A = 50·10⁻⁷ J; r₁/r₂ = 4/2 = 2): |λ| = (2 · 3,14 · 8,86·10⁻¹² · 50·10⁻⁷) / [(2/3)·10⁻⁹ · ln 2] ≈ 6,02·10⁻⁷ C/m.",
      "Kết hợp dấu đã biện luận ở bước 2: λ = −6,02·10⁻⁷ C/m."
    ],
    trap: "Quên xét chiều chuyển động của q > 0 để suy ra dấu âm của mật độ điện dài λ!",
    answer: "λ ≈ −6,02·10⁻⁷ C/m"
  },
  {
    id: "1.29",
    chapter: 1,
    pattern: "Dạng 4: Công, Điện thế & Hệ thức E–V",
    slideId: "S1-8",
    statement: "Tính điện thế tại một điểm trên trục của một đĩa tròn mang điện tích đều và cách tâm đĩa một khoảng h. Đĩa có bán kính R, mật độ điện mặt σ (chọn gốc điện thế ở vô cùng).",
    svg: SVG(`<ellipse cx="65" cy="70" rx="22" ry="50" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/><ellipse cx="65" cy="70" rx="13" ry="30" fill="none" stroke="#2563eb" stroke-width="2.5"/><line x1="65" y1="70" x2="195" y2="70" stroke="#475569" stroke-dasharray="3,2"/><circle cx="170" cy="70" r="3.5" fill="#0f172a"/><text x="168" y="86" font-weight="700">M</text><line x1="65" y1="40" x2="170" y2="70" stroke="#2563eb" stroke-width="1.5"/><text x="115" y="50" font-size="10.5" font-weight="700" fill="#2563eb">√(x²+h²)</text><text x="118" y="84" font-size="10.5" font-weight="700">h</text><text x="65" y="132" text-anchor="middle" font-size="10.5" fill="#dc2626" font-weight="700">Vành khăn: dS = 2πx dx</text>`, 220, 140, "Hình 1.29: Chia đĩa thành các vành khăn đồng tâm bán kính x, bề rộng dx"),
    hint: "Điện thế là đại lượng VÔ HƯỚNG nên không cần chiếu vectơ! Chia đĩa thành vành khăn bán kính x dày dx: mọi điểm trên vành đều cách M đoạn √(x² + h²).",
    steps: [
      "Chia đĩa tròn thành vô số vành khăn đồng tâm vô cùng mảnh có bán kính x (0 ≤ x ≤ R) và bề rộng dx.",
      "Diện tích của vành khăn là dS = 2πx dx ⇒ điện tích của vành khăn là dq = σ dS = 2πσ x dx.",
      "Mọi phần tử trên cùng một vành khăn đều cách điểm M trên trục một khoảng bằng nhau: r = √(x² + h²).",
      "Do điện thế tuân theo nguyên lý chồng chất đại số (vô hướng, gốc V_∞ = 0), điện thế do vành khăn gây ra tại M là: dV = dq / (4πεε₀ r) = (2πσ x dx) / [4πεε₀ √(x² + h²)] = [σ / (2εε₀)] · x dx / √(x² + h²).",
      "Lấy tích phân trên toàn bộ đĩa từ x = 0 đến x = R (dùng vi phân d(x²+h²) = 2x dx): V = [σ / (2εε₀)] · ∫_0^R x dx / √(x² + h²) = [σ / (2εε₀)] · [√(x² + h²)]_0^R = [σ / (2εε₀)] · [√(R² + h²) − h]."
    ],
    trap: "Nhầm công thức điện thế sang điện trường rồi tự dưng đi nhân thêm cos α = h/√(x²+h²)!",
    answer: "V = [σ / (2εε₀)] · [√(R² + h²) − h]"
  },
  {
    id: "1.32",
    chapter: 1,
    pattern: "Dạng 4: Công, Điện thế & Hệ thức E–V",
    slideId: "S1-8",
    statement: "Tại hai đỉnh C, D của một hình chữ nhật ABCD (các cạnh AB = 4 m, BC = 3 m) đặt hai điện tích điểm q₁ = −3·10⁻⁸ C (tại C) và q₂ = 3·10⁻⁸ C (tại D) trong không khí. Tính hiệu điện thế giữa A và B.",
    svg: SVG(`<rect x="45" y="22" width="130" height="82" fill="#f8fafc" stroke="#475569" stroke-width="2"/><line x1="45" y1="22" x2="175" y2="104" stroke="#94a3b8" stroke-dasharray="3,2"/><line x1="175" y1="22" x2="45" y2="104" stroke="#94a3b8" stroke-dasharray="3,2"/><text x="35" y="18" font-weight="700">A</text><text x="178" y="18" font-weight="700">B</text><circle cx="175" cy="104" r="5" fill="#2563eb"/><text x="180" y="116" font-weight="700" fill="#2563eb">C (q₁=−3·10⁻⁸)</text><circle cx="45" cy="104" r="5" fill="#dc2626"/><text x="5" y="116" font-weight="700" fill="#dc2626">D (q₂=+3·10⁻⁸)</text><text x="110" y="16" font-size="10.5">4 m</text><text x="180" y="64" font-size="10.5">3 m</text>`, 265, 128, "Hình 1.32: Hình chữ nhật ABCD cạnh 4 m × 3 m (đường chéo AC = BD = 5 m)"),
    hint: "Tính riêng V_A và V_B theo công thức cộng đại số giữ nguyên dấu của q₁, q₂, rồi lấy U_AB = V_A − V_B.",
    steps: [
      "Theo định lý Pythagoras, đường chéo hình chữ nhật là AC = BD = √(AB² + BC²) = √(4² + 3²) = 5 m.",
      "Điện thế tổng hợp tại đỉnh A (chú ý AD = BC = 3 m): V_A = k·(q₁ / AC + q₂ / AD) = 9·10⁹ · (−3·10⁻⁸ / 5 + 3·10⁻⁸ / 3) = 270 · (−1/5 + 1/3) = 270 · (2/15) = +36 V.",
      "Điện thế tổng hợp tại đỉnh B (chú ý BC = 3 m, BD = 5 m): V_B = k·(q₁ / BC + q₂ / BD) = 9·10⁹ · (−3·10⁻⁸ / 3 + 3·10⁻⁸ / 5) = 270 · (−1/3 + 1/5) = −36 V.",
      "Hiệu điện thế giữa hai điểm A và B: U_AB = V_A − V_B = 36 − (−36) = 72 V."
    ],
    trap: "Nhầm dấu thành 36 − 36 = 0 V!",
    answer: "U_AB = 72 V"
  },
  {
    id: "1.33",
    chapter: 1,
    pattern: "Dạng 4: Công, Điện thế & Hệ thức E–V",
    slideId: "S1-8",
    statement: "Tính công của lực điện trường khi chuyển dịch điện tích q = 10⁻⁹ C từ điểm C đến điểm D nếu a = 6 cm, Q₁ = (10/3)·10⁻⁹ C, Q₂ = −2·10⁻⁹ C (Hình 1–7).",
    svg: SVG(`<polygon points="30,115 190,115 110,35" fill="none" stroke="#334155" stroke-width="2"/><line x1="110" y1="35" x2="110" y2="115" stroke="#2563eb" stroke-dasharray="4,2" stroke-width="2"/><circle cx="30" cy="115" r="5" fill="#dc2626"/><circle cx="190" cy="115" r="5" fill="#2563eb"/><circle cx="110" cy="115" r="4" fill="#059669"/><circle cx="110" cy="35" r="4" fill="#059669"/><text x="20" y="132" font-weight="700">Q₁</text><text x="184" y="132" font-weight="700">Q₂</text><text x="106" y="132" font-weight="700">C</text><text x="106" y="27" font-weight="700">D</text><text x="66" y="110" font-size="11">a</text><text x="148" y="110" font-size="11">a</text><text x="115" y="78" font-size="11">a</text>`, 230, 145, "Hình 1–7: CQ₁ = CQ₂ = CD = a ⇒ DQ₁ = DQ₂ = a√2"),
    hint: "Tính điện thế tại C (cách đều a) và D (cách đều a√2), rồi dùng A_CD = q(V_C − V_D).",
    steps: [
      "Từ Hình 1–7: C là trung điểm đoạn Q₁Q₂ nên r_C1 = r_C2 = a = 0,06 m. Tam giác DCQ₁ vuông cân tại C nên r_D1 = r_D2 = a√2.",
      "Điện thế tại C: V_C = k·(Q₁ + Q₂) / a.",
      "Điện thế tại D: V_D = k·(Q₁ + Q₂) / (a√2).",
      "Công của lực tĩnh điện khi dịch chuyển q từ C đến D: A_CD = q·(V_C − V_D) = q·[k(Q₁ + Q₂) / a]·(1 − 1/√2).",
      "Thay số (Q₁ + Q₂ = (10/3 − 2)·10⁻⁹ = (4/3)·10⁻⁹ C): A_CD = 10⁻⁹ · 9·10⁹ · (4/3)·10⁻⁹ / 0,06 · (1 − 0,7071) ≈ 5,86·10⁻⁸ J."
    ],
    trap: "Quên giữ dấu âm của Q₂ = −2·10⁻⁹ C khi cộng Q₁ + Q₂!",
    answer: "A_CD ≈ 5,86·10⁻⁸ J"
  },
  {
    id: "1.34",
    chapter: 1,
    pattern: "Dạng 4: Cân bằng lực & Chuyển động hạt",
    slideId: "S1-6",
    statement: "Giữa hai mặt phẳng song song vô hạn mang điện đều mật độ bằng nhau nhưng trái dấu, cách nhau d = 1 cm đặt nằm ngang, có một hạt mang điện khối lượng m = 5·10⁻¹⁴ kg. Khi không có điện trường, do sức cản của không khí, hạt rơi đều với vận tốc v₁. Khi có hiệu điện thế U = 600 V giữa hai bản thì hạt rơi chậm đi với vận tốc v₂ = v₁/2. Tìm điện tích của hạt.",
    svg: SVG(`<rect x="25" y="18" width="180" height="7" fill="#dc2626"/><text x="212" y="25" font-size="11" font-weight="700" fill="#dc2626">+σ</text><rect x="25" y="102" width="180" height="7" fill="#2563eb"/><text x="212" y="109" font-size="11" font-weight="700" fill="#2563eb">−σ</text><circle cx="115" cy="64" r="7" fill="#0f172a"/><line x1="115" y1="64" x2="115" y2="95" stroke="#0f172a" stroke-width="2" marker-end="url(#e134K)"/><text x="122" y="92" font-size="10.5" font-weight="700">P⃗</text><line x1="110" y1="64" x2="110" y2="34" stroke="#dc2626" stroke-width="2" marker-end="url(#e134R)"/><text x="78" y="42" font-size="10.5" font-weight="700" fill="#dc2626">F⃗_đ</text><line x1="120" y1="64" x2="120" y2="34" stroke="#059669" stroke-width="2" marker-end="url(#e134G)"/><text x="125" y="42" font-size="10.5" font-weight="700" fill="#059669">F⃗_c2</text><defs><marker id="e134K" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#0f172a"/></marker><marker id="e134R" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#dc2626"/></marker><marker id="e134G" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#059669"/></marker></defs>`, 245, 120, "Hình 1.34: Hai bản ngang cân bằng P = F_đ + F_c2"),
    hint: "Sức cản không khí tỷ lệ với vận tốc (định luật Stokes F_c = k_c·v). Rơi chậm còn nửa vận tốc ⇒ lực cản giảm 1 nửa bằng P/2!",
    steps: [
      "Khi chưa bật điện trường (U = 0), hạt rơi thẳng đều với vận tốc v₁ ⇒ trọng lực cân bằng lực cản không khí (tỷ lệ vận tốc theo định luật Stokes): P = mg = F_c1 = k_c·v₁. (1)",
      "Khi đặt hiệu điện thế U = 600 V giữa hai bản cách nhau d = 0,01 m, điện trường đều bên trong là E = U / d.",
      "Vì hạt rơi chậm đi với vận tốc đều mới v₂ = v₁/2 ⇒ lực cản mới giảm một nửa: F_c2 = k_c·v₂ = (k_c·v₁)/2 = mg/2. Điều này chứng tỏ lực điện trường F_đ = |q|E hướng thẳng đứng lên trên chống lại trọng lực.",
      "Phương trình cân bằng mới: mg = F_đ + F_c2 = |q|(U/d) + mg/2 ⇒ |q|(U/d) = mg/2 ⇒ |q| = mgd / (2U).",
      "Thay số (m = 5·10⁻¹⁴ kg; d = 0,01 m; U = 600 V; g = 9,81 m/s²): |q| = (5·10⁻¹⁴ · 9,81 · 0,01) / (2 · 600) ≈ 4,09·10⁻¹⁸ C."
    ],
    trap: "Quên sự tỉ lệ bậc nhất của lực cản với vận tốc F_c = k_c·v!",
    answer: "|q| ≈ 4,09·10⁻¹⁸ C"
  },
  {
    id: "1.35",
    chapter: 1,
    pattern: "Dạng 4: Mặt đẳng thế & Công",
    slideId: "S1-7",
    statement: "Có một điện tích điểm q đặt tại tâm O của hai đường tròn đồng tâm bán kính r và R. Qua tâm O vẽ một đường thẳng cắt hai đường tròn tại các điểm A, B, C, D (Hình 1–8). 1) Tính công của lực điện trường khi dịch chuyển một điện tích q₀ từ B đến C và từ A đến D. 2) So sánh công của lực tĩnh điện khi dịch chuyển điện tích q₀ từ A đến C và từ C đến D.",
    svg: SVG(`<circle cx="120" cy="65" r="52" fill="none" stroke="#1e40af" stroke-width="2"/><circle cx="120" cy="65" r="28" fill="none" stroke="#2563eb" stroke-width="2"/><line x1="35" y1="65" x2="205" y2="65" stroke="#334155" stroke-width="1.8"/><circle cx="120" cy="65" r="4" fill="#dc2626"/><text x="115" y="57" font-weight="700" fill="#dc2626">O(q)</text><text x="54" y="59" font-weight="700">A</text><text x="82" y="59" font-weight="700">B</text><text x="150" y="59" font-weight="700">C</text><text x="176" y="59" font-weight="700">D</text>`, 240, 128, "Hình 1–8: Hai đường tròn đồng tâm là hai mặt đẳng thế quanh q"),
    hint: "Các điểm trên cùng vòng tròn đồng tâm có cùng khoảng cách tới q ⇒ cùng điện thế V!",
    steps: [
      "1) Vì điện tích điểm q đặt tại tâm O nên các vòng tròn đồng tâm bán kính r và R chính là các mặt đẳng thế:",
      "• B và C cùng nằm trên vòng tròn bán kính r ⇒ V_B = V_C ⇒ Công A_BC = q₀(V_B − V_C) = 0.",
      "• A và D cùng nằm trên vòng tròn bán kính R ⇒ V_A = V_D ⇒ Công A_AD = q₀(V_A − V_D) = 0.",
      "2) Xét dịch chuyển từ A đến C và từ C đến D: A_AC = q₀(V_A − V_C) và A_CD = q₀(V_C − V_D).",
      "Do V_A = V_D nên A_CD = q₀(V_C − V_A) = −q₀(V_A − V_C) = −A_AC.",
      "Vậy hai công này có ĐỘ LỚN BẰNG NHAU nhưng NGƯỢC DẤU (tổng A_AC + A_CD = A_AD = 0)."
    ],
    trap: "Lao vào viết tích phân lực dọc đường kính đi xuyên qua điểm kì dị O!",
    answer: "1) A_BC = 0, A_AD = 0; 2) A_AC = −A_CD (bằng độ lớn, trái dấu)"
  },
  {
    id: "1.38",
    chapter: 1,
    pattern: "Dạng 3: Định lý O–G & Điện thế bên trong khối đặc",
    slideId: "S1-6",
    statement: "Cho một quả cầu tích điện đều với mật độ điện khối ρ, bán kính a. Tính hiệu điện thế giữa hai điểm cách tâm lần lượt là a/2 và a.",
    svg: SVG(`<circle cx="80" cy="60" r="46" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/><circle cx="80" cy="60" r="23" fill="none" stroke="#2563eb" stroke-dasharray="3,2" stroke-width="1.5"/><circle cx="80" cy="60" r="2.5" fill="#0f172a"/><line x1="80" y1="60" x2="126" y2="60" stroke="#475569"/><circle cx="103" cy="60" r="3.5" fill="#2563eb"/><text x="98" y="50" font-size="10.5" font-weight="700" fill="#2563eb">a/2</text><circle cx="126" cy="60" r="3.5" fill="#dc2626"/><text x="129" y="75" font-size="10.5" font-weight="700" fill="#dc2626">a</text><rect x="158" y="24" width="166" height="72" rx="8" fill="#f8fafc" stroke="#cbd5e1"/><text x="168" y="43" font-size="10.5" font-weight="700">Trong khối đặc (r ≤ a):</text><text x="168" y="62" font-size="10.5" fill="#1d4ed8" font-weight="700">E(r) = ρr / (3εε₀)</text><text x="168" y="81" font-size="10.5" fill="#059669" font-weight="700">U = ∫ E(r) dr từ a/2 → a</text>`, 332, 120, "Hình 1.38: Tích phân cường độ E(r) bên trong khối cầu đặc"),
    hint: "Tìm E(r) bên trong quả cầu đặc bằng O-G trước, sau đó lấy tích phân U = ∫ E(r) dr từ a/2 đến a!",
    steps: [
      "Xét mặt cầu Gauss đồng tâm bán kính r (0 ≤ r ≤ a) nằm bên trong khối cầu đặc. Điện tích nhốt bên trong mặt Gauss là: q_in = ρ · (4/3)πr³.",
      "Áp dụng định lý O–G cho véctơ D⃗: ∮ D⃗·dS⃗ = D·4πr² = q_in = ρ·(4/3)πr³ ⇒ D(r) = ρr / 3 ⇒ E(r) = ρr / (3εε₀).",
      "Mối liên hệ giữa điện thế và cường độ điện trường: dV = −E dr.",
      "Lấy tích phân từ r₁ = a/2 đến r₂ = a: U = V(a/2) − V(a) = ∫_{a/2}^a E(r) dr = [ρ / (3εε₀)] · [r² / 2]_{a/2}^a.",
      "Thế cận vào: U = [ρ / (6εε₀)] · (a² − a²/4) = ρa² / (8εε₀)."
    ],
    trap: "Lấy công thức vỏ cầu V = kQ/r thay cho r = a/2 và r = a!",
    answer: "U = ρa² / (8εε₀)"
  },
  {
    id: "1.39",
    chapter: 1,
    pattern: "Dạng 3: Định lý O–G tụ trụ đồng trục",
    slideId: "S1-6",
    statement: "Người ta đặt hiệu điện thế U = 450 V giữa hai hình trụ dài đồng trục bằng kim loại mỏng bán kính r₁ = 3 cm, r₂ = 10 cm (không khí). Tính: 1) Điện tích trên 1 đơn vị dài λ; 2) Mật độ điện mặt σ₁, σ₂ trên mỗi hình trụ; 3) Cường độ điện trường ở sát mặt trụ trong, trung điểm khoảng cách giữa hai trụ và sát mặt trụ ngoài.",
    svg: SVG(`<circle cx="80" cy="60" r="46" fill="none" stroke="#2563eb" stroke-width="2.5"/><circle cx="80" cy="60" r="18" fill="#fef3c7" stroke="#dc2626" stroke-width="2.5"/><circle cx="80" cy="60" r="2.5" fill="#0f172a"/><line x1="80" y1="60" x2="98" y2="60" stroke="#dc2626" stroke-width="1.5"/><text x="86" y="55" font-size="10" font-weight="700">r₁</text><line x1="80" y1="60" x2="115" y2="29" stroke="#2563eb" stroke-width="1.5"/><text x="103" y="34" font-size="10" font-weight="700" fill="#2563eb">r₂</text><text x="148" y="46" font-size="10.5">r₁ = 3 cm; r₂ = 10 cm</text><text x="148" y="64" font-size="10.5">r_tb = (3 + 10)/2 = 6,5 cm</text><text x="148" y="82" font-size="10.5" fill="#1d4ed8" font-weight="700">U = [λ/(2πε₀)] ln(r₂/r₁)</text>`, 295, 118, "Hình 1.39: Mặt cắt ngang hai mặt trụ kim loại đồng trục"),
    hint: "Từ E(r) = λ/(2πε₀r) tích phân từ r₁ đến r₂ tìm được U = [λ/(2πε₀)] ln(r₂/r₁) ⇒ rút λ, chia 2πr để ra σ, chia 2πε₀r để ra E.",
    steps: [
      "1) Giữa hai trụ (r₁ ≤ r ≤ r₂), điện trường do trụ trong có độ lớn E(r) = λ / (2πε₀r). Tích phân dV = −E dr cho hiệu điện thế: U = ∫_{r₁}^{r₂} [λ/(2πε₀r)] dr = [λ / (2πε₀)] · ln(r₂ / r₁).",
      "Suy ra mật độ điện dài: λ = 2πε₀U / ln(r₂/r₁) = (2 · 3,14 · 8,86·10⁻¹² · 450) / ln(0,10/0,03) ≈ 2,08·10⁻⁸ C/m.",
      "2) Mật độ điện mặt trên mỗi hình trụ (lấy trên chiều dài 1 m có diện tích S = 2πr·1): σ₁ = λ / (2πr₁) ≈ 1,10·10⁻⁷ C/m²; σ₂ = λ / (2πr₂) ≈ 3,31·10⁻⁸ C/m².",
      "3) Cường độ điện trường E(r) = U / [r · ln(r₂/r₁)] (hoặc λ/(2πε₀r)):",
      "• Sát trụ trong (r₁ = 0,03 m): E₁ = 2,08·10⁻⁸ / (2·3,14·8,86·10⁻¹²·0,03) ≈ 12 459 V/m.",
      "• Trung điểm hai trụ (r_tb = (0,03+0,10)/2 = 0,065 m): E_tb ≈ 5 750 V/m.",
      "• Sát trụ ngoài (r₂ = 0,10 m): E₂ ≈ 3 738 V/m."
    ],
    trap: "Quên chia chu vi 2πr khi đổi λ sang mật độ mặt σ!",
    answer: "1) λ ≈ 2,08·10⁻⁸ C/m; 2) σ₁ ≈ 1,10·10⁻⁷, σ₂ ≈ 3,31·10⁻⁸ C/m²; 3) 12,46 kV/m; 5,75 kV/m; 3,74 kV/m"
  },

  // ========== CHƯƠNG 2 (6 BÀI) ==========
  {
    id: "2.1",
    chapter: 2,
    pattern: "Dạng 5: Hệ mặt cầu kim loại đồng tâm",
    slideId: "S2-2",
    statement: "Cho hai mặt cầu kim loại đồng tâm bán kính R₁ = 4 cm, R₂ = 2 cm mang điện tích Q₁ = −(2/3)·10⁻⁹ C, Q₂ = 3·10⁻⁹ C (không khí). Tính E và V tại các điểm cách tâm 1 cm, 2 cm, 3 cm, 4 cm, 5 cm.",
    svg: SVG(`<circle cx="80" cy="62" r="46" fill="none" stroke="#1d4ed8" stroke-width="2"/><circle cx="80" cy="62" r="23" fill="none" stroke="#dc2626" stroke-width="2"/><circle cx="80" cy="62" r="2.5" fill="#0f172a"/><text x="80" y="52" text-anchor="middle" font-size="10" font-weight="700" fill="#dc2626">R₂=2</text><text x="80" y="28" text-anchor="middle" font-size="10" font-weight="700" fill="#1d4ed8">R₁=4</text><rect x="142" y="20" width="194" height="84" rx="8" fill="#fef2f2" stroke="#fecaca"/><text x="152" y="40" font-size="10.5" font-weight="800" fill="#dc2626">⚠️ Đọc kĩ: R₂ (2cm) ở TRONG!</text><text x="152" y="58" font-size="10.5">r &lt; 2: E = 0</text><text x="152" y="75" font-size="10.5">2 &lt; r &lt; 4: bọc Q₂ (+3 nC)</text><text x="152" y="92" font-size="10.5">r &gt; 4: bọc Q₁+Q₂ (+7/3 nC)</text>`, 342, 122, "Hình 2.1: Hai mặt cầu kim loại đồng tâm (chú ý R₂ < R₁!)"),
    hint: "Kiểm tra kĩ R₂ = 2 cm là mặt TRONG, R₁ = 4 cm là mặt NGOÀI! Áp dụng nguyên lý O-G tìm E và cộng đại số tìm V ở từng miền.",
    steps: [
      "Quy ước đúng kích thước: Mặt trong R₂ = 0,02 m (Q₂ = +3·10⁻⁹ C); Mặt ngoài R₁ = 0,04 m (Q₁ = −2/3·10⁻⁹ C). Tổng điện tích Q₁ + Q₂ = (7/3)·10⁻⁹ C.",
      "• Tại r = 1 cm (< R₂): Nằm trong cả hai mặt cầu ⇒ E = 0 V/m; V = k(Q₂/R₂ + Q₁/R₁) = 9·10⁹·(3·10⁻⁹/0,02 − (2/3)·10⁻⁹/0,04) = 1 350 − 150 = 1 200 V.",
      "• Tại r = 2 cm (ngay mặt cầu R₂): sát mặt trong E = 0, sát mặt ngoài E = k|Q₂|/0,02² = 67 500 V/m; V = 1 200 V.",
      "• Tại r = 3 cm (R₂ < r < R₁): Mặt cầu Gauss chỉ bọc Q₂ ⇒ E = k|Q₂|/0,03² = 30 000 V/m; V = k(Q₂/0,03 + Q₁/0,04) = 900 − 150 = 750 V.",
      "• Tại r = 4 cm (ngay mặt cầu R₁): sát trong E = k|Q₂|/0,04² = 16 875 V/m, sát ngoài E = k|Q₁+Q₂|/0,04² = 13 125 V/m; V = 525 V.",
      "• Tại r = 5 cm (> R₁): Mặt cầu Gauss bọc cả Q₁ + Q₂ ⇒ E = k|Q₁+Q₂|/0,05² = 8 400 V/m; V = k(Q₁+Q₂)/0,05 = 420 V."
    ],
    trap: "Đảo lộn chỉ số tưởng R₁ là trong, R₂ là ngoài dẫn tới tính sai toàn bộ!",
    answer: "E: 0 | 67,5k (ngoài) | 30k | 13,125k (ngoài) | 8,4k V/m; V: 1200 | 1200 | 750 | 525 | 420 V"
  },
  {
    id: "2.3",
    chapter: 2,
    pattern: "Dạng 5: Hệ hai quả cầu kim loại",
    slideId: "S2-1",
    statement: "Hai quả cầu kim loại bán kính r = 2,5 cm đặt cách nhau d = 1 m (chân không), điện thế của một quả cầu là V₁ = 1 200 V, của quả cầu kia là V₂ = −1 200 V. Tính điện tích của mỗi quả cầu.",
    svg: SVG(`<circle cx="48" cy="52" r="16" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/><text x="48" y="56" text-anchor="middle" font-size="10.5" font-weight="700" fill="#dc2626">q₁, r</text><circle cx="202" cy="52" r="16" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/><text x="202" y="56" text-anchor="middle" font-size="10.5" font-weight="700" fill="#2563eb">q₂, r</text><line x1="66" y1="52" x2="184" y2="52" stroke="#475569" stroke-dasharray="3,2"/><text x="125" y="45" text-anchor="middle" font-size="10.5" font-weight="700">d = 1 m ≫ r = 2,5 cm</text><text x="48" y="82" text-anchor="middle" font-size="10">V₁ = +1200 V</text><text x="202" y="82" text-anchor="middle" font-size="10">V₂ = −1200 V</text>`, 250, 92, "Hình 2.3: Hai quả cầu nhỏ đặt xa nhau gây điện thế tương hỗ lẫn nhau"),
    hint: "Điện thế trên quả cầu 1 bằng tổng điện thế do chính q₁ gây ra trên bán kính r CỘNG với điện thế do quả cầu 2 (coi như điểm ở cách d = 1 m) gây ra!",
    steps: [
      "Vì khoảng cách d = 1 m ≫ r = 0,025 m, ta coi sự phân bố điện tích trên mỗi quả cầu là đều và có thể xem quả cầu kia như một điện tích điểm đặt tại tâm.",
      "Viết phương trình điện thế của từng quả cầu: V₁ = k·q₁/r + k·q₂/d (1); V₂ = k·q₂/r + k·q₁/d (2).",
      "Cộng (1) và (2): V₁ + V₂ = k(q₁ + q₂)(1/r + 1/d) = 1 200 + (−1 200) = 0 ⇒ q₂ = −q₁.",
      "Thế q₂ = −q₁ vào (1): V₁ = k·q₁·(1/r − 1/d).",
      "Thay số: 1 200 = 9·10⁹ · q₁ · (1/0,025 − 1/1) = 9·10⁹ · q₁ · 39 = 3,51·10¹¹·q₁ ⇒ q₁ ≈ +3,42·10⁻⁹ C; q₂ ≈ −3,42·10⁻⁹ C."
    ],
    trap: "Quên thành phần điện thế do quả cầu đối diện gây ra kq₂/d!",
    answer: "q₁ ≈ +3,42·10⁻⁹ C; q₂ ≈ −3,42·10⁻⁹ C"
  },
  {
    id: "2.4",
    chapter: 2,
    pattern: "Dạng 5: Con lắc quả cầu & Điện thế",
    slideId: "S2-1",
    statement: "Hai quả cầu kim loại giống nhau R = 1 cm, m = 4·10⁻⁵ kg treo ở đầu hai dây dài bằng nhau tiếp xúc nhau. Truyền điện tích xong chúng đẩy lệch góc α, lực căng dây là T = 4,9·10⁻⁴ N. Tính điện thế của các quả cầu (chiều dài dây đến tâm l = 10 cm, không khí).",
    svg: SVG(`<circle cx="115" cy="14" r="3" fill="#0f172a"/><line x1="115" y1="14" x2="115" y2="124" stroke="#94a3b8" stroke-dasharray="3,2"/><line x1="115" y1="14" x2="65" y2="92" stroke="#334155" stroke-width="1.8"/><line x1="115" y1="14" x2="165" y2="92" stroke="#334155" stroke-width="1.8"/><circle cx="65" cy="92" r="8" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><circle cx="165" cy="92" r="8" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><line x1="65" y1="92" x2="165" y2="92" stroke="#2563eb" stroke-dasharray="3,2"/><text x="115" y="114" text-anchor="middle" font-size="10.5" font-weight="700" fill="#2563eb">d = 2l sinα</text><text x="150" y="54" font-size="10.5">l=10cm</text><text x="121" y="52" font-size="10.5">α</text>`, 240, 138, "Hình 2.4: Hình học con lắc tĩnh điện (chú ý cos α = P/T = 0,8)"),
    hint: "Tìm góc lệch từ cos α = mg/T = 0,8 ⇒ sin α = 0,6! Suy ra khoảng cách d = 2l sin α, lực F = P tan α ⇒ điện tích q ⇒ V!",
    steps: [
      "Trọng lượng mỗi quả cầu: P = m·g = 4·10⁻⁵ · 9,8 = 3,92·10⁻⁴ N.",
      "Chiếu phương trình cân bằng T⃗ + P⃗ + F⃗ = 0⃗ lên phương thẳng đứng: T·cos α = P ⇒ cos α = 3,92·10⁻⁴ / 4,9·10⁻⁴ = 0,8 ⇒ sin α = 0,6 và tan α = 3/4 = 0,75.",
      "Khoảng cách giữa tâm hai quả cầu: d = 2l sin α = 2 · 0,1 · 0,6 = 0,12 m.",
      "Chiếu lên phương ngang: F = P tan α = 3,92·10⁻⁴ · 0,75 = 2,94·10⁻⁴ N. Từ định luật Coulomb F = kq²/d² ⇒ q = d·√(F/k) = 0,12·√(2,94·10⁻⁴ / 9·10⁹) ≈ 2,17·10⁻⁸ C.",
      "Điện thế mỗi quả cầu (xét riêng V = kq/R): V = 9·10⁹ · 2,17·10⁻⁸ / 0,01 ≈ 19,5 kV (nếu tính thêm thế tương hỗ kq/d của quả kia: V = kq(1/R + 1/d) ≈ 21,1 kV)."
    ],
    trap: "Quên nhân 2 trong khoảng cách hai quả cầu d = 2l sin α!",
    answer: "V ≈ 19,5 kV (hoặc 21,1 kV nếu tính cả điện thế quả thứ hai)"
  },
  {
    id: "2.10",
    chapter: 2,
    pattern: "Dạng 6: Tụ điện & Chuyển động electron trong tụ",
    slideId: "S2-3",
    statement: "Cho một tụ điện hình trụ bán kính hai bản r = 1,5 cm, R = 3,5 cm. Hiệu điện thế giữa hai bản là U₀ = 2 300 V. Tính vận tốc của một êlectrôn chuyển động theo đường sức từ r₁ = 2,5 cm đến r₂ = 3 cm (v₀ = 0).",
    svg: SVG(`<circle cx="80" cy="60" r="46" fill="none" stroke="#2563eb" stroke-width="2.5"/><circle cx="80" cy="60" r="16" fill="none" stroke="#dc2626" stroke-width="2.5"/><circle cx="80" cy="60" r="2.5" fill="#0f172a"/><circle cx="110" cy="60" r="3" fill="#059669"/><line x1="110" y1="60" x2="122" y2="60" stroke="#059669" stroke-width="2" marker-end="url(#e210G)"/><text x="135" y="45" font-size="10.5">r=1,5; R=3,5 cm</text><text x="135" y="64" font-size="10.5" font-weight="700" fill="#059669">e đi từ 2,5→3 cm</text><text x="135" y="82" font-size="10.5" font-weight="700" fill="#1d4ed8">ΔV = U₀ ln(3/2,5)/ln(3,5/1,5)</text><defs><marker id="e210G" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#059669"/></marker></defs>`, 310, 118, "Hình 2.10: Mặt cắt tụ trụ và quỹ đạo xuyên tâm của electron"),
    hint: "Trong tụ trụ hiệu điện thế giữa 2 bán kính bất kỳ tỷ lệ thuận với ln(r₂/r₁)!",
    steps: [
      "Hiệu điện thế toàn tụ trụ: U₀ = [λ/(2πε₀)]·ln(R/r). Hiệu điện thế giữa hai điểm r₁ = 2,5 cm và r₂ = 3 cm là: ΔV = |V(r₁) − V(r₂)| = [λ/(2πε₀)]·ln(r₂/r₁).",
      "Chia vế theo vế để khử λ/(2πε₀): ΔV = U₀ · [ln(3 / 2,5) / ln(3,5 / 1,5)] = 2 300 · (0,18232 / 0,84730) ≈ 494,9 V.",
      "Áp dụng định lý động năng cho electron (v₀ = 0): ½ m_e v² = |e|·ΔV ⇒ v = √(2|e|·ΔV / m_e).",
      "Thay số: v = √(2 · 1,60·10⁻¹⁹ · 494,9 / (9,1·10⁻³¹)) ≈ 1,32·10⁷ m/s."
    ],
    trap: "Chia tỉ lệ tuyến tính (3−2,5)/(3,5−1,5) thay vì dùng logarit!",
    answer: "v ≈ 1,32·10⁷ m/s"
  },
  {
    id: "2.12",
    chapter: 2,
    pattern: "Dạng 6: Tụ điện & Chuyển động electron trong tụ",
    slideId: "S2-3",
    statement: "Cho một tụ điện cầu bán kính hai bản R₁ = 1 cm, R₂ = 3 cm, hiệu điện thế giữa hai bản U = 2 300 V. Tính vận tốc của êlectrôn đi theo đường sức từ r₁ = 3 cm đến r₂ = 2 cm (v₀ = 0).",
    svg: SVG(`<circle cx="80" cy="60" r="46" fill="none" stroke="#2563eb" stroke-width="2.5"/><circle cx="80" cy="60" r="14" fill="none" stroke="#dc2626" stroke-width="2.5"/><circle cx="126" cy="60" r="3" fill="#059669"/><line x1="126" y1="60" x2="108" y2="60" stroke="#059669" stroke-width="2" marker-end="url(#e212G)"/><text x="138" y="45" font-size="10.5">R₁=1; R₂=3 cm</text><text x="138" y="64" font-size="10.5" font-weight="700" fill="#059669">e đi từ 3→2 cm</text><text x="138" y="82" font-size="10.5" font-weight="700" fill="#1d4ed8">ΔV = U (1/2−1/3)/(1−1/3)</text><defs><marker id="e212G" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#059669"/></marker></defs>`, 310, 118, "Hình 2.12: Tụ cầu R₁ = 1 cm, R₂ = 3 cm"),
    hint: "Trong tụ cầu, hiệu điện thế tỷ lệ với (1/r_nhỏ − 1/r_lớn)!",
    steps: [
      "Hiệu điện thế toàn tụ cầu: U = kQ·(1/R₁ − 1/R₂). Hiệu điện thế trên đoạn đường từ r₁ = 3 cm tới r₂ = 2 cm là: ΔV = kQ·(1/r₂ − 1/r₁).",
      "Chia tỉ lệ khử kQ: ΔV = U · [(1/2 − 1/3) / (1/1 − 1/3)] = 2 300 · [(1/6) / (2/3)] = 2 300 / 4 = 575 V.",
      "Định lý động năng: ½ m_e v² = |e|·ΔV ⇒ v = √(2 · 1,60·10⁻¹⁹ · 575 / (9,1·10⁻³¹)) ≈ 1,42·10⁷ m/s."
    ],
    trap: "Lấy công thức tụ trụ gắn nhầm sang tụ cầu!",
    answer: "v ≈ 1,42·10⁷ m/s"
  },
  {
    id: "2.15",
    chapter: 2,
    pattern: "Dạng 6: Mạch ghép tụ điện",
    slideId: "S2-3",
    statement: "Hiệu điện thế giữa hai điểm A và B bằng U_AB = 6 V (Hình 2–5). Điện dung của tụ thứ nhất C₁ = 2 μF và của tụ thứ hai C₂ = 4 μF. Tính hiệu điện thế và điện tích trên các bản tụ điện.",
    svg: SVG(`<line x1="20" y1="35" x2="75" y2="35" stroke="#334155" stroke-width="2"/><line x1="75" y1="20" x2="75" y2="50" stroke="#1e40af" stroke-width="3"/><line x1="87" y1="20" x2="87" y2="50" stroke="#1e40af" stroke-width="3"/><line x1="87" y1="35" x2="155" y2="35" stroke="#334155" stroke-width="2"/><line x1="155" y1="20" x2="155" y2="50" stroke="#1e40af" stroke-width="3"/><line x1="167" y1="20" x2="167" y2="50" stroke="#1e40af" stroke-width="3"/><line x1="167" y1="35" x2="225" y2="35" stroke="#334155" stroke-width="2"/><circle cx="20" cy="35" r="3.5" fill="#0f172a"/><circle cx="121" cy="35" r="3.5" fill="#0f172a"/><circle cx="225" cy="35" r="3.5" fill="#0f172a"/><text x="16" y="25" font-weight="700">A</text><text x="117" y="25" font-weight="700">D</text><text x="220" y="25" font-weight="700">B</text><text x="73" y="66" font-weight="700" fill="#1e40af">C₁</text><text x="153" y="66" font-weight="700" fill="#1e40af">C₂</text>`, 245, 75, "Hình 2–5: Hai tụ C₁ và C₂ mắc nối tiếp giữa A và B"),
    hint: "Mắc nối tiếp: Q₁ = Q₂ = Q = C_b·U_AB, với C_b = C₁C₂ / (C₁ + C₂).",
    steps: [
      "Do hai tụ C₁ và C₂ mắc nối tiếp nên điện dung tương đương thỏa mãn: 1/C_b = 1/C₁ + 1/C₂ ⇒ C_b = C₁C₂ / (C₁ + C₂) = (2 · 4) / (2 + 4) = 4/3 μF.",
      "Hai tụ nối tiếp có cùng điện tích: Q₁ = Q₂ = Q = C_b · U_AB = (4/3)·10⁻⁶ · 6 = 8·10⁻⁶ C = 8 μC.",
      "Hiệu điện thế trên mỗi tụ: U₁ = Q₁ / C₁ = 8 / 2 = 4 V; U₂ = Q₂ / C₂ = 8 / 4 = 2 V (kiểm tra U₁ + U₂ = 4 + 2 = 6 V = U_AB)."
    ],
    trap: "Quên đặc điểm nối tiếp Q₁ = Q₂ và U₁ + U₂ = U!",
    answer: "Q₁ = Q₂ = 8 μC; U₁ = 4 V; U₂ = 2 V"
  }
];
