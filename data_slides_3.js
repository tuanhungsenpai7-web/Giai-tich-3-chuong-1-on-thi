// Chương 3: Từ trường không đổi + Tổng kết Giữa kì (PH1121 — PHẦN 3)
window.PH = window.PH || {};
window.PH.SLIDES_PART3 = [
  {
    id: "S3-1",
    chapter: 3,
    chapterName: "Chương 3: Từ Trường Không Đổi",
    title: "3.1 Dòng Điện Không Đổi, Vận Tốc Trôi & Nguồn Điện ℰ",
    subtitle: "Vì sao electron trôi rất chậm (mm/s) mà đèn sáng tức thì, mật độ dòng J⃗ và suất điện động lực lạ ℰ",
    estMin: 8,
    exRefs: [],
    content: `
      <div class="lecture-lead">
        <div class="lecture-lead-title">🐌 Hiểu bản chất: Electron trôi cực chậm nhưng tín hiệu điện truyền với tốc độ ánh sáng!</div>
        <p>Khi bật công tắc đèn, hàng tỷ electron có sẵn trong dây đều đồng loạt dịch chuyển ngay lập tức khi điện trường <code>E⃗</code> lan truyền gần bằng vận tốc ánh sáng (dù tốc độ trôi trung bình <code>v_d</code> của mỗi hạt chỉ khoảng 0,25 mm/s). Để duy trì dòng chạy khép kín mãi không tắt, nguồn điện (pin) dùng <b>lực lạ E⃗*</b> bơm điện tích ngược dốc điện thế từ cực (−) lên cực (+).</p>
      </div>

      ${SVG(`
        <defs>
          <marker id="arrR31" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#dc2626"/></marker>
          <marker id="arrB31" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#2563eb"/></marker>
          <marker id="arrG31" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#047857"/></marker>
        </defs>
        <g font-family="Segoe UI, sans-serif" fill="#0f172a">
          <rect x="8" y="8" width="370" height="172" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
          <text x="193" y="28" text-anchor="middle" font-size="11.5" font-weight="700">1. Chuyển động trôi của e⁻ trong dây tiết diện S</text>
          <rect x="28" y="64" width="218" height="44" rx="22" fill="#fed7aa" stroke="#ea580c" stroke-width="2"/>
          <ellipse cx="246" cy="86" rx="9" ry="22" fill="#fdba74" stroke="#ea580c" stroke-width="1.6"/>
          <text x="260" y="90" font-size="11.5" font-weight="700" fill="#c2410c">S</text>
          <circle cx="70" cy="80" r="5" fill="#2563eb"/><text x="67" y="83" font-size="8.5" fill="#fff">−</text>
          <circle cx="122" cy="92" r="5" fill="#2563eb"/><text x="119" y="95" font-size="8.5" fill="#fff">−</text>
          <circle cx="176" cy="80" r="5" fill="#2563eb"/><text x="173" y="83" font-size="8.5" fill="#fff">−</text>
          <line x1="126" y1="74" x2="88" y2="74" stroke="#2563eb" stroke-width="2" marker-end="url(#arrB31)"/>
          <text x="90" y="62" font-size="10.5" font-weight="700" fill="#2563eb">v_d (e⁻ trôi)</text>
          <line x1="278" y1="86" x2="352" y2="86" stroke="#dc2626" stroke-width="2.5" marker-end="url(#arrR31)"/>
          <text x="315" y="76" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">I, J⃗, E⃗</text>
          <text x="193" y="148" text-anchor="middle" font-size="10.5" fill="#475569">Chiều dòng I, J⃗ luôn NGƯỢC chiều trôi electron</text>

          <rect x="390" y="8" width="370" height="172" rx="10" fill="#f0fdf4" stroke="#bbf7d0"/>
          <text x="575" y="28" text-anchor="middle" font-size="11.5" font-weight="700" fill="#047857">2. Bên trong Nguồn (Pin): Lực lạ bơm ngược dốc</text>
          <rect x="466" y="62" width="218" height="62" rx="8" fill="#dcfce7" stroke="#047857" stroke-width="2"/>
          <text x="476" y="98" font-size="14" font-weight="800" fill="#2563eb">(−)</text>
          <text x="652" y="98" font-size="14" font-weight="800" fill="#dc2626">(+)</text>
          <line x1="522" y1="82" x2="626" y2="82" stroke="#047857" stroke-width="2.2" marker-end="url(#arrG31)"/>
          <text x="574" y="74" text-anchor="middle" font-size="10.5" font-weight="700" fill="#047857">E⃗* (lực lạ)</text>
          <line x1="626" y1="106" x2="522" y2="106" stroke="#dc2626" stroke-width="2" stroke-dasharray="3,2" marker-end="url(#arrR31)"/>
          <text x="574" y="118" text-anchor="middle" font-size="10" font-weight="700" fill="#dc2626">E⃗_tĩnh (+ → −)</text>
          <text x="575" y="152" text-anchor="middle" font-size="10.5" font-weight="700" fill="#065f46">Suất điện động: ℰ = ∮ E⃗*·dl⃗ = A_lạ / q</text>
        </g>
      `, 768, 188, "Cơ chế vận tốc trôi trong dây kim loại và vai trò bơm điện tích của lực lạ E⃗* trong nguồn")}

      ${THEOREM(
        "Cường độ, Mật độ Dòng, Định luật Ohm Vi phân & Suất điện động ℰ",
        "Mật độ dòng điện J⃗ đặc trưng cho dòng chuyển dời có hướng của các hạt tải trên một đơn vị tiết diện thẳng vuông góc. Tại mọi điểm trong vật dẫn, mật độ dòng tỉ lệ thuận với cường độ điện trường theo độ dẫn điện σ.",
        "I = n|e|S v<sub>d</sub> ⇒ v<sub>d</sub> = " + FR("I", "n|e|S") + " &nbsp;|&nbsp; J = " + FR("I", "S") + " = σE = " + FR("E", "ρ") + " &nbsp;|&nbsp; ℰ = " + OINT("", VC("E") + "*·d" + VC("l"))
      )}

      ${SYMBOLS([
        ["I", "Cường độ dòng điện không đổi qua tiết diện dây (I = dq/dt)", "A (Ampe)"],
        ["J", "Độ lớn véctơ mật độ dòng điện (hướng theo dòng điện dương)", "A/m² — tính bằng J = I / S"],
        ["S", "Diện tích tiết diện ngang của dây dẫn", "m² — ⚠️ HAY GÀI 1 mm² = 10⁻⁶ m² (KHÔNG phải 10⁻³!)"],
        ["n", "Mật độ hạt tải tự do (số electron tự do trong 1 m³ kim loại)", "m⁻³ (hạt/m³), kết hợp |e| = 1,60·10⁻¹⁹ C"],
        ["v_d", "Vận tốc trôi trung bình của electron dọc dây dẫn", "m/s (thường rất nhỏ cỡ 10⁻⁴ m/s)"],
        ["ℰ", "Suất điện động của nguồn điện sinh ra bởi lực lạ", "V (Vôn) — định luật Ohm toàn mạch: I = ℰ/(R + r)"]
      ])}

      ${GUIDE(
        "Phần này dùng để giải các câu Mật độ dòng, Vận tốc trôi & Lý thuyết Suất điện động trong Đề GK",
        "Áp dụng khi đề cho tiết diện S (mm²), mật độ hạt n (m⁻³) tìm vận tốc trôi v_d hoặc hỏi ý nghĩa lực lạ của nguồn điện.",
        [
          "<b>Bước 1 (Đổi mm² → m²):</b> Lấy <code>S(mm²) × 10⁻⁶ = S(m²)</code> ngay từ dòng đầu tiên.",
          "<b>Bước 2 (Tính v_d hay J):</b> Bấm <code>J = I/S</code> và <code>v_d = I / (n|e|S)</code>.",
          "<b>Bước 3 (Câu lý thuyết nguồn):</b> Trường tĩnh điện không duy trì nổi mạch kín vì ∮E⃗·dl⃗ = 0; phải có lực lạ tạo ℰ ≠ 0."
        ]
      )}

      ${TRICK("Bẫy đổi đơn vị hay đánh lừa nhất ở bài Dòng điện!", "Tiết diện dây đồng S hay cho theo <b>mm²</b>: nhớ <b>1 mm² = 10⁻⁶ m²</b> (1 mm = 10⁻³ m nên bình phương thành 10⁻⁶)! Hạt electron mang điện tích |e| = 1,60·10⁻¹⁹ C.")}

      <div class="ex-pair">
        ${EX("Ví dụ 3.1A — Tính vận tốc trôi trong dây đồng", `<p>Dây đồng tiết diện <code>S = 1 mm² = 10⁻⁶ m²</code>, mật độ <code>n = 8·10²⁸ m⁻³</code> mang dòng <code>I = 3,2 A</code>.<br/>→ <code>v_d = ${FR("3,2", "8·10²⁸ · 1,6·10⁻¹⁹ · 10⁻⁶")} = <b>2,5·10⁻⁴ m/s</b></code> = 0,25 mm/s.</p>`)}
        ${EX("Ví dụ 3.1B — Tại sao mạch không có pin không có dòng lâu dài?", `<p>Do trường tĩnh điện bảo toàn <code>∮ E⃗_tĩnh·dl⃗ = 0</code> nên không sinh công dương sau mỗi vòng khép kín; bắt buộc phải có lực lạ <code>E⃗*</code> duy trì <code>ℰ = ∮ E⃗*·dl⃗</code>.</p>`)}
      </div>
    `
  },
  {
    id: "S3-2",
    chapter: 3,
    chapterName: "Chương 3: Từ Trường Không Đổi",
    title: "3.2 Định Luật Biot–Savart–Laplace & Quy Tắc Nắm Tay Phải ⊙ / ⊗",
    subtitle: "Cảm ứng từ đoạn dây thẳng hữu hạn/vô hạn, mẹo nắm tay phải không nhầm và phân biệt H⃗ với B⃗",
    estMin: 9,
    exRefs: ["4.4", "4.5", "4.9"],
    content: `
      <div class="lecture-lead">
        <div class="lecture-lead-title">🧭 Nguồn gốc từ trường: Mọi phần tử dòng điện I·dl⃗ đều sinh ra từ trường quanh nó!</div>
        <p>Ở Chương 1, nguồn sinh điện trường là điện tích đứng yên. Sang Chương 3, nguồn sinh từ trường là <b>phần tử dòng điện I·dl⃗</b> theo định luật Biot–Savart–Laplace. Để tổng hợp nhiều dòng điện trong mặt phẳng, hãy nhớ quy ước mũi tên: <b>dấu chấm (⊙)</b> là đầu nhọn đi RA khỏi màn hình hướng về mắt bạn, <b>dấu nhân (⊗)</b> là đuôi lông vũ cắm VÀO trang giấy!</p>
      </div>

      ${SVG(`
        <defs>
          <marker id="arrR32" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#dc2626"/></marker>
        </defs>
        <g font-family="Segoe UI, sans-serif" fill="#0f172a">
          <rect x="8" y="8" width="460" height="186" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
          <text x="238" y="28" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1d4ed8">1. Hình học Đoạn dây thẳng AB &amp; Quy tắc ⊙ / ⊗</text>
          <line x1="150" y1="44" x2="150" y2="174" stroke="#ea580c" stroke-width="4.5"/>
          <line x1="150" y1="114" x2="150" y2="86" stroke="#dc2626" stroke-width="2.2" marker-end="url(#arrR32)"/>
          <text x="132" y="106" font-size="12" font-weight="800" fill="#c2410c">I</text>
          <text x="136" y="46" font-size="11" font-weight="700">A</text>
          <text x="136" y="182" font-size="11" font-weight="700">B</text>

          <circle cx="58" cy="112" r="12" fill="#dcfce7" stroke="#047857" stroke-width="2"/>
          <circle cx="58" cy="112" r="3.5" fill="#047857"/>
          <text x="58" y="142" text-anchor="middle" font-size="11" font-weight="800" fill="#047857">Trái: RA (⊙)</text>

          <line x1="150" y1="112" x2="318" y2="112" stroke="#0f172a" stroke-width="1.6" stroke-dasharray="4,3"/>
          <text x="220" y="106" font-size="11.5" font-weight="700">h</text>
          <line x1="150" y1="46" x2="318" y2="108" stroke="#2563eb" stroke-width="1.5"/>
          <line x1="150" y1="172" x2="318" y2="116" stroke="#2563eb" stroke-width="1.5"/>
          <text x="258" y="95" font-size="11" font-weight="700" fill="#2563eb">α₁</text>
          <text x="258" y="139" font-size="11" font-weight="700" fill="#2563eb">α₂</text>

          <circle cx="330" cy="112" r="12" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>
          <line x1="323" y1="105" x2="337" y2="119" stroke="#dc2626" stroke-width="2"/>
          <line x1="337" y1="105" x2="323" y2="119" stroke="#dc2626" stroke-width="2"/>
          <text x="352" y="116" font-size="11.5" font-weight="800" fill="#dc2626">M: VÀO (⊗)</text>

          <rect x="480" y="8" width="280" height="186" rx="10" fill="#eff6ff" stroke="#93c5fd"/>
          <text x="620" y="28" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e40af">2. Công thức nhanh &amp; Bẫy 2 góc</text>
          <text x="496" y="56" font-size="11" font-weight="700">• Đoạn hữu hạn (góc từ h):</text>
          <text x="506" y="76" font-size="11" font-weight="800" fill="#1d4ed8">B = [μ₀μI / (4πh)](sinα₁ + sinα₂)</text>
          <text x="496" y="104" font-size="11" font-weight="700">• Dây vô tận (α₁ = α₂ = 90°):</text>
          <text x="506" y="124" font-size="11.5" font-weight="800" fill="#dc2626">B = μ₀μI / (2πh) | H = I / (2πh)</text>
          <text x="496" y="152" font-size="10.5" fill="#475569">• M nằm trên kéo dài AB ⇒ B = 0</text>
          <text x="496" y="172" font-size="10.5" fill="#92400e">• Đường cao rơi NGOÀI: |sinα₁ − sinα₂|</text>
        </g>
      `, 768, 202, "Định luật Biot–Savart–Laplace cho đoạn dây thẳng và quy tắc bàn tay phải ⊙ / ⊗")}

      ${THEOREM(
        "Định luật Biot–Savart–Laplace & Liên hệ B⃗ = μ₀μH⃗",
        "Cảm ứng từ vi phân dB⃗ do phần tử dòng I·dl⃗ sinh ra tại điểm M vuông góc với mặt phẳng chứa phần tử dòng và véctơ khoảng cách r⃗; độ lớn tỉ lệ thuận với I, dl, sinθ và tỉ lệ nghịch với r².",
        "d" + VC("B") + " = " + FR("μ₀μ", "4π") + " " + FR("I·d" + VC("l") + " × " + VC("r"), "r³") + " &nbsp;&nbsp;|&nbsp;&nbsp; B<sub>đoạn</sub> = " + FR("μ₀μ I", "4π h") + "(sin α₁ + sin α₂) &nbsp;&nbsp;|&nbsp;&nbsp; B<sub>vô tận</sub> = " + FR("μ₀μ I", "2π h")
      )}

      ${SYMBOLS([
        [VC("B") + ", B", "Véctơ cảm ứng từ tại điểm M (phụ thuộc môi trường μ)", "T (Tesla) — trong không khí/chân không lấy μ ≈ 1, μ₀ = 4π·10⁻⁷ H/m"],
        [VC("H") + ", H", "Véctơ cường độ từ trường (CHỈ phụ thuộc dòng điện, KHÔNG chứa μ)", "A/m — với dây vô tận H = I/(2πh), liên hệ B = μ₀μH"],
        ["h", "Khoảng cách VUÔNG GÓC từ điểm xét M xuống đường thẳng chứa đoạn dây", "m — nhớ đổi cm → m; đây KHÔNG phải đoạn chéo tới đầu mút dây!"],
        ["α₁, α₂", "Hai góc giữa đường vuông góc h và hai tia nối M tới hai đầu dây A, B", "độ / rad — vuông cân tại tâm hình vuông thì α₁ = α₂ = 45°"],
        ["μ₀, μ", "Hằng số từ chân không μ₀ = 4π·10⁻⁷ H/m; độ từ thẩm tỉ đối μ", "Nhớ cụm bấm nhanh: μ₀/(2π) = 2·10⁻⁷ và μ₀/(4π) = 10⁻⁷"]
      ])}

      ${GUIDE(
        "Phần này dùng để giải Bài 4.4, 4.5, 4.9, 4.10 & mọi câu Dây thẳng / Hình vuông Đề GK",
        "Áp dụng ngay khi có một hay nhiều dây dẫn thẳng (hữu hạn hoặc vô tận) tạo từ trường tại điểm M.",
        [
          "<b>Bước 1 (Dùng Tay Phải xác định ⊙ hay ⊗):</b> Ngón cái dọc chiều I; bên nào 4 ngón đâm vào giấy là ⊗, chĩa ra mắt là ⊙ (hoặc vẽ vuông góc r⃗).",
          "<b>Bước 2 (Tính từng độ lớn B_i hoặc H_i):</b> Dây vô tận dùng <code>2·10⁻⁷·I/h</code>; đoạn hữu hạn hạ đường cao h tìm α₁, α₂; nếu điểm M thẳng hàng với dây thì cho bằng <b>0</b> luôn!",
          "<b>Bước 3 (Cộng véctơ):</b> Cùng hướng (cùng ⊗ hoặc ⊙) ⇒ cộng <code>B₁ + B₂</code>; Ngược hướng ⇒ trừ <code>|B₁ − B₂|</code>; Hai dây vuông góc tại 1 điểm ⇒ Pythagore <code>√(B₁² + B₂²)</code>."
        ]
      )}

      <div class="derivation-box">
        <div class="derivation-title">⚖️ So sánh góc α trong đoạn dây thẳng: Khi nào CỘNG, khi nào TRỪ?</div>
        <p>• Nếu chân đường cao H rơi <b>TRONG</b> đoạn dây AB: tổng góc quét ⇒ <code>(sin α₁ + sin α₂)</code>.<br/>
        • Nếu chân đường cao H rơi <b>NGOÀI</b> đoạn dây AB: hiệu góc ⇒ <code>|sin α₁ − sin α₂|</code>.<br/>
        • Nếu đoạn dây là <b>nửa đường thẳng kéo dài từ đầu vuông góc</b> (Bài 4.10): <code>α₁ = 0°, α₂ = 90° ⇒ B = μ₀I/(4πh)</code>.</p>
      </div>

      ${TRAP("Cảnh báo Cực Nguy Hiểm: Đừng lẫn H với B khi đề thêm môi trường μ!", "Liên hệ: <b>B⃗ = μ₀·μ·H⃗</b>. Dây vô tận có B = μ₀μI/(2πr), nhưng <b>H = I/(2πr) — HOÀN TOÀN KHÔNG DÍNH ĐẾN μ!</b> Đề cho thêm lõi μ ≠ 1 mà hỏi H thì giữ nguyên I/(2πr)!")}

      <div class="ex-pair">
        ${EX("Ví dụ 3.2A — Tam giác vuông dây vô tận", `<p>Hai dây thẳng dài song song cùng chiều <code>I₁ = I₂ = 10 A</code>. Điểm M cách mỗi dây <code>r₁ = r₂ = 10 cm</code> tạo góc vuông ∠M = 90°.<br/>→ <code>B₁ = B₂ = ${FR("2·10⁻⁷ · 10", "0,1")} = 2·10⁻⁵ T</code>. Do B⃗₁ ⊥ B⃗₂ nên B_M = √(B₁² + B₂²) = 2√2·10⁻⁵ ≈ <b>2,83·10⁻⁵ T</b>.</p>`)}
        ${EX("Ví dụ 3.2B — Khung hình vuông cạnh a tại tâm O", `<p>Bốn cạnh hình vuông cạnh a mang dòng I chạy khép kín cùng chiều kim đồng hồ. Tính B tại tâm O?<br/>→ Mỗi cạnh cách tâm <code>h = a/2</code>, góc nhìn <code>α₁ = α₂ = 45°</code> ⇒ B₁ = ${FR("μ₀I", "4π(a/2)")}(sin45°+sin45°) = ${FR("μ₀I√2", "2πa")}. Cả 4 cạnh cùng đẩy B⃗ vào (⊗) ⇒ B_O = 4B₁ = <b>${FR("2√2 μ₀I", "πa")}</b>.</p>`)}
      </div>
    `
  },
  {
    id: "S3-3",
    chapter: 3,
    chapterName: "Chương 3: Từ Trường Không Đổi",
    title: "3.3 Vòng Dây Tròn, Cung Tròn & Bộ Mô Phỏng Từ Trường Live",
    subtitle: "Quy tắc bàn tay phải cho dòng tròn, công thức tâm vòng / trục vòng dây & cách tách dây uốn cung",
    estMin: 9,
    exRefs: ["4.10", "4.13"],
    content: `
      <div class="lecture-lead">
        <div class="lecture-lead-title">⭕ Khi dây dẫn uốn tròn: Khum 4 ngón tay theo I, ngón cái chỉ chiều B⃗ xuyên qua tâm!</div>
        <p>Với dây dẫn uốn tròn hoặc hình cung góc ở tâm <code>φ</code>, hai nhánh dây thẳng nối vào có phương đi qua đúng tâm O luôn tạo góc <code>θ = 0°/180°</code> ⇒ <b>không gây từ trường tại tâm O</b>! Bạn chỉ cần cộng phần đóng góp của cung tròn theo đúng tỷ lệ góc <code>φ / (2π)</code> của một vòng tròn hoàn chỉnh.</p>
      </div>

      ${SVG(`
        <defs>
          <marker id="arrR33" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#dc2626"/></marker>
        </defs>
        <g font-family="Segoe UI, sans-serif" fill="#0f172a">
          <rect x="8" y="8" width="370" height="190" rx="10" fill="#eff6ff" stroke="#bfdbfe"/>
          <text x="193" y="28" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e40af">1. Vòng tròn R &amp; điểm M trên trục cách tâm x</text>
          <ellipse cx="88" cy="108" rx="22" ry="50" fill="none" stroke="#ea580c" stroke-width="3.5"/>
          <line x1="88" y1="108" x2="88" y2="58" stroke="#64748b" stroke-dasharray="3,2"/>
          <text x="72" y="84" font-size="11" font-weight="700">R</text>
          <line x1="56" y1="108" x2="316" y2="108" stroke="#334155" stroke-dasharray="4,3"/>
          <circle cx="220" cy="108" r="4.5" fill="#dc2626"/>
          <line x1="220" y1="108" x2="278" y2="108" stroke="#dc2626" stroke-width="2.6" marker-end="url(#arrR33)"/>
          <text x="284" y="112" font-size="11.5" font-weight="800" fill="#dc2626">B⃗(x)</text>
          <text x="154" y="124" font-size="11" font-weight="700">x</text>
          <text x="193" y="176" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1d4ed8">Tâm (x=0): B = μ₀μNI/(2R) [KHÔNG có π dưới mẫu!]</text>

          <rect x="390" y="8" width="370" height="190" rx="10" fill="#fffbeb" stroke="#fde68a"/>
          <text x="575" y="28" text-anchor="middle" font-size="11.5" font-weight="700" fill="#b45309">2. Dây dài uốn cung tròn (2 nhánh thẳng qua tâm O)</text>
          <line x1="428" y1="122" x2="520" y2="122" stroke="#ea580c" stroke-width="3.5"/>
          <line x1="450" y1="122" x2="482" y2="122" stroke="#dc2626" stroke-width="2" marker-end="url(#arrR33)"/>
          <path d="M 520,122 A 44,44 0 1,1 608,122" fill="none" stroke="#ea580c" stroke-width="3.5"/>
          <line x1="608" y1="122" x2="718" y2="122" stroke="#ea580c" stroke-width="3.5"/>
          <line x1="636" y1="122" x2="668" y2="122" stroke="#dc2626" stroke-width="2" marker-end="url(#arrR33)"/>
          <circle cx="564" cy="122" r="11" fill="#fee2e2" stroke="#dc2626" stroke-width="1.8"/>
          <line x1="558" y1="116" x2="570" y2="128" stroke="#dc2626" stroke-width="1.8"/>
          <line x1="570" y1="116" x2="558" y2="128" stroke="#dc2626" stroke-width="1.8"/>
          <text x="564" y="148" text-anchor="middle" font-size="11" font-weight="800" fill="#dc2626">O (⊗)</text>
          <text x="575" y="176" text-anchor="middle" font-size="11" font-weight="700" fill="#047857">2 nhánh thẳng qua O ⇒ = 0 | Chỉ còn B_cung = μ₀Iφ/(4πR)</text>
        </g>
      `, 768, 206, "Cảm ứng từ vòng tròn trên trục & phương pháp tách nhánh dây dài uốn cung tròn")}

      ${THEOREM(
        "Cảm ứng từ Vòng dây Tròn, Trục vòng dây & Cung tròn góc φ",
        "Véctơ cảm ứng từ tại tâm hay trên trục vòng tròn luôn vuông góc mặt phẳng vòng dây. Với cung tròn góc φ (rad), độ lớn bằng phần tỉ lệ φ/(2π) của một vòng tròn hoàn chỉnh.",
        "B<sub>tâm</sub> = " + FR("μ₀μ N I", "2 R") + " &nbsp;|&nbsp; B<sub>cung</sub>(φ) = " + FR("μ₀μ I · φ", "4π R") + " &nbsp;|&nbsp; B(x) = " + FR("μ₀μ I R²", "2(R² + x²)<sup>3/2</sup>")
      )}

      ${SYMBOLS([
        ["N", "Số vòng dây quấn chồng khít cùng bán kính R", "vòng (chú ý: nếu dây uốn N = 1 vòng thì bỏ N)"],
        ["R", "Bán kính vòng tròn hoặc cung tròn", "m (đổi cm → m; chú ý công thức tâm vòng có 2R, KHÔNG có π dưới mẫu!)"],
        ["φ", "Góc ở tâm chắn cung tròn", "rad — nửa vòng thay φ = π (được μ₀I/4R); 1/4 vòng thay φ = π/2"],
        ["x", "Khoảng cách từ tâm vòng dọc theo trục vuông góc đến điểm M", "m — tại tâm x = 0 tự rút gọn về B = μ₀μI/(2R)"]
      ])}

      ${GUIDE(
        "Phần này dùng để giải Bài 4.10, 4.13, 4.14 & câu Vòng tròn / Dây uốn cung Đề GK",
        "Áp dụng khi gặp vòng tròn nhiều vòng, điểm trên trục vòng tròn cách tâm x, hoặc dây dài có đoạn uốn cong thành cung tròn.",
        [
          "<b>Bước 1 (Tách từng mảnh dây):</b> Phân chia hình vẽ thành các đoạn thẳng + các cung tròn.",
          "<b>Bước 2 (Loại ngay đoạn thừa):</b> Mọi đoạn thẳng có đường kéo dài đi xuyên qua điểm xét O đều có <b>B = 0</b>! Đoạn tiếp tuyến nửa vô tận góp một nửa dây vô tận: <code>μ₀I/(4πR)</code>.",
          "<b>Bước 3 (Cộng hoặc trừ véctơ từng mảnh):</b> Dùng quy tắc khum tay phải xác định chiều ⊙/⊗ của từng cung rồi cộng/trừ cùng chiều hay ngược chiều."
        ]
      )}

      <div class="derivation-box">
        <div class="derivation-title">⚖️ Nhắc lại 2 trường hợp nhánh thẳng rất hay gặp trong bài dây uốn:</div>
        <p>• Nhánh thẳng hướng <i>xuyên qua tâm O</i>: <code>B = 0</code>.<br/>
        • Nhánh thẳng nửa vô hạn bắt đầu <i>tiếp tuyến</i> với vòng tròn tại đầu A (góc α₁ = 0°, α₂ = 90°): <code>B = ${FR("μ₀I", "4πR")}</code>.</p>
      </div>

      <div class="ex-pair">
        ${EX("Ví dụ 3.3A — Khung dây tròn nhiều vòng", `<p>Khung tròn bán kính <code>R = 5 cm</code> gồm <code>N = 10</code> vòng mang dòng <code>I = 0,5 A</code>. Tính cảm ứng từ tại tâm?<br/>→ Nhớ mẫu KHÔNG có π: B = ${FR("4π·10⁻⁷ · 10 · 0,5", "2 · 0,05")} = <b>2π·10⁻⁵ T</b> ≈ 6,28·10⁻⁵ T.</p>`)}
        ${EX("Ví dụ 3.3B — Dây dài uốn nửa vòng tròn tâm O", `<p>Dây dài vô hạn uốn nửa vòng tròn <code>R = 10 cm</code>, hai nhánh thẳng hướng tâm O, <code>I = 10 A</code>.<br/>→ Hai nhánh thẳng qua tâm O triệt tiêu (= 0). Chỉ còn nửa vòng (φ = π): B = ½·${FR("μ₀I", "2R")} = ${FR("4π·10⁻⁷ · 10", "4 · 0,1")} = <b>π·10⁻⁵ T</b>.</p>`)}
      </div>

      <div class="sim-box" data-sim="mag-field">
        <h4>🧭 MÔ PHỎNG TỪ TRƯỜNG DÂY THẲNG, VÒNG TRÒN &amp; SOLENOID</h4>
        <div class="sim-controls">
          <div class="sim-ctrl">
            <label>Cấu hình nguồn từ:</label>
            <select id="sim-mag-mode">
              <option value="wires">2 Dây thẳng // (M ở trung điểm — kéo I₂ âm để đảo chiều)</option>
              <option value="loop">Vòng dây tròn (bán kính R = d)</option>
              <option value="solenoid">Ống dây Solenoid (N = 1000 vòng, dài l = d)</option>
            </select>
          </div>
          <div class="sim-ctrl"><label>I₁ (A): <span id="sim-mi1-val">5</span></label><input type="range" id="sim-mi1" min="1" max="20" value="5"/></div>
          <div class="sim-ctrl"><label>I₂ (A): <span id="sim-mi2-val">-5</span></label><input type="range" id="sim-mi2" min="-20" max="20" value="-5"/></div>
          <div class="sim-ctrl"><label>Kích thước d (cm): <span id="sim-md-val">10</span></label><input type="range" id="sim-md" min="2" max="50" value="10"/></div>
        </div>
        <div class="sim-canvas-wrap" id="sim-mag-svg"></div>
        <div class="sim-output" id="sim-mag-out">Đang mô phỏng từ trường...</div>
      </div>
    `
  },
  {
    id: "S3-MT3A",
    chapter: 3,
    chapterName: "Chương 3: Từ Trường Không Đổi",
    title: "🎯 MINI-TEST 3A — DÒNG ĐIỆN, BIOT–SAVART & CỘNG TỪ TRƯỜNG (6 CÂU)",
    subtitle: "Luyện nhuần nhuyễn mọi phép tính B và H cho dây thẳng, vòng tròn, cung tròn và môi trường μ",
    estMin: 10,
    isMiniTest: true,
    miniTestId: "MT3A",
    exRefs: ["4.4", "4.5", "4.9", "4.10"],
    questions: [
      {
        id: "MT3A-1",
        slideId: "S3-1",
        typeLabel: "Kiểu 1: Vận tốc trôi của electron trong dây dẫn",
        formulaOrigin: `Từ <b>Slide 3.1</b> — Liên hệ cường độ dòng điện, mật độ hạt tải n, tiết diện dây S và vận tốc trôi v_d: ${SOLEQ(`I = n·|e|·v_d·S  ⇒  v_d = ${FR("I", "n·|e|·S")}`)}`,
        question: "Một dây đồng tiết diện S = 1 mm² có mật độ electron tự do n = 8·10²⁸ m⁻³ mang dòng điện không đổi I = 3,2 A. Quãng đường trôi trung bình mà electron đi được dọc theo dây sau t = 4000 s là:",
        options: ["0,25 m", "1,0 m", "4,0 m", "100 m"],
        correct: 1,
        mentalModel: "Vận tốc trôi v_d = I / (n·|e|·S); quãng đường trôi L = v_d·t. Cẩn thận đổi 1 mm² = 10⁻⁶ m².",
        steps: [
          `Đổi tiết diện sang chuẩn SI: S = 1 mm² = 10⁻⁶ m².`,
          `Tính vận tốc trôi có hướng của electron:${SOLEQ(`v_d = ${FR("3,2", "8·10²⁸ · 1,60·10⁻¹⁹ · 10⁻⁶")} = 2,5·10⁻⁴ m/s`)}`,
          `Quãng đường đi sau t = 4 000 s: L = v_d·t = 2,5·10⁻⁴ · 4 000 = 1,0 m.`
        ],
        trapAnalysis: [
          "Chọn 100 m hoặc sai lũy thừa 10: đổi nhầm 1 mm² = 10⁻³ m²!"
        ],
        quickTip: "Nhẩm nhanh: n|e|S ≈ 8·10²⁸ × 1,6·10⁻¹⁹ × 10⁻⁶ = 1,28·10⁴!"
      },
      {
        id: "MT3A-2",
        slideId: "S3-2",
        typeLabel: "Kiểu 2: Cộng véc-tơ 2 dây thẳng // ngược chiều",
        formulaOrigin: `Từ <b>Slide 3.2</b> — Cảm ứng từ dây thẳng vô hạn không khí B = ${FR("μ₀I", "2πr")} = 2·10⁻⁷·${FR("I", "r")}. Tại trung điểm giữa hai dây NGƯỢC CHIỀU, quy tắc nắm tay phải cho B⃗₁ và B⃗₂ CÙNG HƯỚNG.`,
        question: "Hai dây dẫn thẳng rất dài đặt song song cách nhau d = 10 cm trong không khí, mang hai dòng điện cùng độ lớn I₁ = I₂ = 10 A chạy NGƯỢC CHIỀU nhau. Độ lớn cảm ứng từ tổng hợp tại trung điểm M là:",
        options: ["0", "4·10⁻⁵ T", "8·10⁻⁵ T", "2·10⁻⁵ T"],
        correct: 2,
        mentalModel: "Với điểm nằm GIỮA hai dây song song: 2 dòng NGƯỢC chiều tạo ra 2 đường sức CÙNG HƯỚNG ở chính giữa ⇒ CỘNG DỒN!",
        steps: [
          `Khoảng cách từ mỗi dây tới trung điểm: r = ${FR("d", "2")} = 5 cm = 0,05 m.<br/>Cảm ứng từ thành phần do từng dây gây ra:${SOLEQ(`B₁ = B₂ = 2·10⁻⁷·${FR("10", "0,05")} = 4·10⁻⁵ T`)}`,
          `Do hai dòng ngược chiều ở hai phía điểm M ⇒ B⃗₁ ↑↑ B⃗₂ ⇒ B_M = B₁ + B₂ = 8·10⁻⁵ T.`
        ],
        trapAnalysis: [
          "Chọn 0: bẫy nhầm hai dòng ngược chiều thì trừ nhau tại điểm nằm giữa!"
        ],
        quickTip: "Ở GIỮA 2 dây: Cùng chiều thì TRỪ (triệt tiêu), Ngược chiều thì CỘNG!"
      },
      {
        id: "MT3A-3",
        slideId: "S3-3",
        typeLabel: "Kiểu 3: Cảm ứng từ tại tâm vòng dây tròn nhiều vòng",
        formulaOrigin: `Từ <b>Slide 3.3</b> — Áp dụng Biot–Savart tại tâm cuộn tròn gồm N vòng dây bán kính R: ${SOLEQ(`B_tâm = ${FR("μ₀·N·I", "2R")}`)}`,
        question: "Một khung dây tròn bán kính R = 5 cm gồm N = 10 vòng dây đặt trong không khí, mang dòng điện I = 0,5 A. Cảm ứng từ tại tâm vòng dây có độ lớn bằng:",
        options: ["2π·10⁻⁵ T", "2·10⁻⁵ T", "π·10⁻⁵ T", "4π·10⁻⁵ T"],
        correct: 0,
        mentalModel: "Công thức tâm vòng dây: B = μ₀·N·I / (2R). Kết quả luôn còn sót chữ π từ μ₀ = 4π·10⁻⁷!",
        steps: [
          `Đổi bán kính vòng dây: R = 5 cm = 0,05 m.`,
          `Thay vào công thức tâm khung dây tròn N vòng:${SOLEQ(`B = ${FR("4π·10⁻⁷ · 10 · 0,5", "2 · 0,05")} = 2π·10⁻⁵ T`)}`
        ],
        trapAnalysis: [
          "Chọn 2·10⁻⁵ T: chia nhầm cho 2πR như dây thẳng dẫn đến triệt tiêu mất chữ π!"
        ],
        quickTip: "Tâm vòng tròn KHÔNG có π ở mẫu (2R) ⇒ đáp án luôn giữ π!"
      },
      {
        id: "MT3A-4",
        slideId: "S3-3",
        typeLabel: "Kiểu 4: Dây thẳng dài uốn cung nửa vòng tròn",
        formulaOrigin: `Từ <b>Slide 3.2 &amp; 3.3</b> — Nhánh thẳng có đường kéo dài đi qua O không gây từ trường (sin θ = 0); cung tròn góc φ (rad) gây cảm ứng từ tỉ lệ với tỉ số ${FR("φ", "2π")}: ${SOLEQ(`B_cung = ${FR("μ₀·I·φ", "4πR")}`)}`,
        question: "Một dây dẫn rất dài đặt trong không khí có đoạn giữa uốn thành nửa vòng tròn bán kính R = 10 cm tâm O (hai nhánh thẳng kéo dài hướng xuyên qua O). Dòng điện I = 10 A. Cảm ứng từ tại O xấp xỉ bằng:",
        options: ["3,14·10⁻⁵ T", "6,28·10⁻⁵ T", "2,00·10⁻⁵ T", "1,57·10⁻⁵ T"],
        correct: 0,
        mentalModel: "Hai nhánh thẳng hướng qua O có góc θ = 0° ⇒ B_thẳng = 0. Chỉ còn nửa vòng tròn đóng góp ½·(μ₀I / 2R).",
        steps: [
          `Hai đoạn dây thẳng có đường kéo dài đi qua đúng tâm O ⇒ sin θ = 0 ⇒ B_thẳng = 0.`,
          `Chỉ còn nửa vòng tròn (φ = π rad; R = 0,10 m) đóng góp:${SOLEQ(`B = ${FR("1", "2")}·${FR("4π·10⁻⁷ · 10", "2 · 0,10")} = π·10⁻⁵ ≈ 3,14·10⁻⁵ T`)}`
        ],
        trapAnalysis: [
          "Chọn 6,28·10⁻⁵ T: quên nhân ½ cho nửa vòng tròn (bấm nhầm nguyên cả vòng 2π)!"
        ],
        quickTip: "Cung góc φ(rad) ⇒ lấy đúng φ/(2π) của cả vòng tròn!"
      },
      {
        id: "MT3A-5",
        slideId: "S3-2",
        typeLabel: "Kiểu 5: Chồng chất từ trường hợp góc 90° (Pythagore)",
        formulaOrigin: `Từ <b>Slide 3.2</b> — Vì cảm ứng từ dây thẳng B⃗ vuông góc bán kính r⃗ nên khi r⃗₁ ⊥ r⃗₂ thì B⃗₁ ⊥ B⃗₂: ${SOLEQ(`B = ${SQ("B₁² + B₂²")}`)}`,
        question: "Hai dây dẫn thẳng dài vô hạn đặt song song mang hai dòng điện I₁ = I₂ = 10 A trong không khí. Điểm M tạo với hai dây thành tam giác vuông cân tại M có cạnh góc vuông r₁ = r₂ = 10 cm. Cảm ứng từ tổng hợp tại M gần đúng bằng:",
        options: ["2,83·10⁻⁵ T", "4,00·10⁻⁵ T", "0", "2,00·10⁻⁵ T"],
        correct: 0,
        mentalModel: "Hai cạnh góc vuông r₁ ⊥ r₂ ⇒ hai véc-tơ B⃗₁ và B⃗₂ cũng vuông góc với nhau ⇒ dùng Pythagore √(B₁² + B₂²).",
        steps: [
          `Tính thành phần do mỗi dây gây ra ở khoảng cách r = 0,10 m:${SOLEQ(`B₁ = B₂ = 2·10⁻⁷·${FR("10", "0,10")} = 2·10⁻⁵ T`)}`,
          `Vì r⃗₁ ⊥ r⃗₂ ⇒ B⃗₁ ⊥ B⃗₂, suy ra hợp lực theo định lý Pythagoras:${SOLEQ(`B = ${SQ("B₁² + B₂²")} = 2${SQ("2")}·10⁻⁵ ≈ 2,83·10⁻⁵ T`)}`
        ],
        trapAnalysis: [
          "Chọn 4,00·10⁻⁵ T: cộng đại số B₁ + B₂ mà quên góc vuông 90°!"
        ],
        quickTip: "Hai véc-tơ bằng nhau vuông góc 90° ⇒ nhân ngay với √2 ≈ 1,414!"
      },
      {
        id: "MT3A-6",
        slideId: "S3-2",
        typeLabel: "Kiểu 6: Phân biệt H và B khi đưa lõi vật liệu từ μ vào ống dây",
        formulaOrigin: `Từ <b>Slide 3.2 &amp; 3.5</b> — Cường độ từ trường phụ thuộc trực tiếp vào nguồn dòng tự do (H = nI), còn cảm ứng từ phụ thuộc môi trường từ hóa (B = μ₀μH).`,
        question: "Trong lòng một ống dây điện dài mang dòng điện không đổi I, ta lồng vào một lõi vật liệu từ đồng chất có độ từ thẩm tương đối μ = 4. Cường độ từ trường H và cảm ứng từ B trong lòng ống thay đổi thế nào?",
        options: ["H không đổi; B tăng 4", "H tăng 4; B tăng 4", "H giảm 4; B không đổi", "H không đổi; B giảm 4"],
        correct: 0,
        mentalModel: "H = n·I chỉ phụ thuộc dòng dẫn I và số vòng n (KHÔNG chứa μ). Còn B = μ₀·μ·H tăng theo μ!",
        steps: [
          `Cường độ từ trường H = n·I chỉ phụ thuộc mật độ vòng n và cường độ dòng I ⇒ khi lồng lõi vật liệu từ thì <b>H không đổi</b>.`,
          `Cảm ứng từ B = μ₀·μ·H tỉ lệ thuận với độ từ thẩm μ ⇒ <b>B tăng gấp μ = 4 lần</b>.`
        ],
        trapAnalysis: [
          "Chọn cả hai cùng tăng 4 hoặc H giảm 4: nhầm quy luật của E = D/(ε₀ε) trong điện môi với B = μ₀μH trong từ trường!"
        ],
        quickTip: "Trong ống dây: H theo nguồn dòng (H = nI), còn B nhân thêm lõi μ!"
      }
    ]
  },
  {
    id: "S3-4",
    chapter: 3,
    chapterName: "Chương 3: Từ Trường Không Đổi",
    title: "3.4 O–G Từ Trường & Tuyệt Chiêu Tính Từ Thông Φ_m",
    subtitle: "Tại sao ∮B⃗·dS⃗ = 0 (trường xoáy), bẫy góc mặt khung 90° − θ và tích phân dải cạnh dây thẳng (Bài 4.20)",
    estMin: 8,
    exRefs: ["4.20", "4.21"],
    content: `
      <div class="lecture-lead">
        <div class="lecture-lead-title">🧲 Vì sao bẻ đôi thanh nam châm không bao giờ tách riêng được 1 cực?</div>
        <p>Điện trường có hạt điện tích đứng riêng nên đường sức hở. Ngược lại, <b>Từ trường không có từ tích đơn cực</b> — mọi đường sức từ B⃗ đều khép kín! Đường sức chui vào một mặt kín bao nhiêu tia thì chui ra đúng bấy nhiêu tia nên từ thông qua mọi mặt kín luôn bằng 0. Khi tính <b>Từ thông Φ_m</b> qua mặt hở, cần chú ý góc chuẩn là với pháp tuyến n⃗, và biết cắt dải hẹp <code>dS = l·dr</code> khi khung đặt cạnh dây thẳng!</p>
      </div>

      ${SVG(`
        <defs>
          <marker id="arrR34" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#dc2626"/></marker>
          <marker id="arrG34" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#047857"/></marker>
        </defs>
        <g font-family="Segoe UI, sans-serif" fill="#0f172a">
          <rect x="8" y="8" width="370" height="190" rx="10" fill="#eff6ff" stroke="#bfdbfe"/>
          <text x="193" y="28" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e40af">1. Bẫy góc: α (với n⃗) ≠ θ (với mặt khung)</text>
          <polygon points="80,132 238,162 256,124 98,94" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/>
          <line x1="168" y1="128" x2="188" y2="56" stroke="#047857" stroke-width="2.5" marker-end="url(#arrG34)"/>
          <text x="194" y="64" font-size="12" font-weight="800" fill="#047857">n⃗</text>
          <line x1="168" y1="128" x2="254" y2="82" stroke="#dc2626" stroke-width="2.6" marker-end="url(#arrR34)"/>
          <text x="260" y="86" font-size="12" font-weight="800" fill="#dc2626">B⃗</text>
          <text x="190" y="96" font-size="11" font-weight="800">α</text>
          <text x="224" y="122" font-size="11" font-weight="700" fill="#dc2626">θ</text>
          <text x="193" y="182" text-anchor="middle" font-size="11" font-weight="800" fill="#1e40af">Φ = B·S·cos α = B·S·sin θ (khi cho góc θ hợp mặt khung!)</text>

          <rect x="390" y="8" width="370" height="190" rx="10" fill="#fffbeb" stroke="#fde68a"/>
          <text x="575" y="28" text-anchor="middle" font-size="11.5" font-weight="700" fill="#b45309">2. Tích phân cắt dải dS = l·dr cạnh dây thẳng</text>
          <line x1="436" y1="48" x2="436" y2="174" stroke="#ea580c" stroke-width="4"/>
          <line x1="436" y1="112" x2="436" y2="84" stroke="#dc2626" stroke-width="2" marker-end="url(#arrR34)"/>
          <text x="418" y="96" font-size="12" font-weight="800" fill="#c2410c">I</text>
          <rect x="492" y="66" width="124" height="78" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>
          <rect x="544" y="66" width="14" height="78" fill="#f59e0b" opacity="0.55" stroke="#92400e"/>
          <text x="551" y="156" text-anchor="middle" font-size="10.5" font-weight="800" fill="#92400e">dr</text>
          <text x="624" y="108" font-size="11" font-weight="700">l</text>
          <line x1="436" y1="58" x2="492" y2="58" stroke="#334155" stroke-width="1.3"/>
          <text x="464" y="53" text-anchor="middle" font-size="10.5" font-weight="700">r₁</text>
          <text x="668" y="96" font-size="11" font-weight="700" fill="#047857">Φ = [μ₀Il/(2π)]</text>
          <text x="668" y="114" font-size="11" font-weight="800" fill="#047857">× ln((r₁+b)/r₁)</text>
          <text x="575" y="182" text-anchor="middle" font-size="10.5" fill="#475569">Chú ý r₂ = r₁ + b (cạnh xa nhất)</text>
        </g>
      `, 768, 206, "Bẫy góc pháp tuyến α vs mặt khung θ và kĩ thuật cắt dải dS = l·dr gần dây thẳng")}

      ${THEOREM(
        "Định lý O–G Từ trường & Định nghĩa Từ thông Φ_m",
        "Từ thông gửi qua một mặt kín bất kì luôn bằng 0 vì các đường sức cảm ứng từ là những đường cong khép kín (không tồn tại từ tích đơn cực). Với mặt hở đặt trong từ trường đều hoặc biến thiên, từ thông là tích phân của B⃗·dS⃗.",
        OINT("(S)", VC("B") + "·d" + VC("S")) + " = 0 &nbsp;&nbsp;|&nbsp;&nbsp; Đều: Φ<sub>m</sub> = N·B·S·cos α &nbsp;&nbsp;|&nbsp;&nbsp; Cạnh dây: Φ<sub>m</sub> = " + FR("μ₀ I l", "2π") + " ln(" + FR("r₁ + b", "r₁") + ")"
      )}

      ${SYMBOLS([
        ["Φ_m", "Từ thông gửi qua khung dây (hoặc N vòng dây)", "Wb (Weber) — nhớ 1 Wb = 1 T·m²"],
        ["S, N", "Diện tích 1 vòng dây và số vòng dây", "S: m² (1 cm² = 10⁻⁴ m²!); N: số vòng"],
        ["α, θ", "α = góc hợp bởi B⃗ và pháp tuyến n⃗; θ = góc hợp bởi B⃗ và MẶT PHẲNG khung", "độ/rad — α = 90° − θ ⇒ cos α = sin θ!"],
        ["r₁, r₂", "Khoảng cách từ dây thẳng đến cạnh gần (r₁) và cạnh xa (r₂ = r₁ + b)", "m (hoặc cùng cm trong hàm ln(r₂/r₁))"]
      ])}

      ${GUIDE(
        "Phần này dùng để giải Bài 4.20, 4.21 & câu Từ thông khung nghiêng / cạnh dây trong Đề GK",
        "Áp dụng khi đề cho khung dây diện tích S đặt nghiêng trong từ trường đều (hoặc quay với tốc độ góc ω), hay khung chữ nhật đặt đồng phẳng cạnh dây thẳng dài.",
        [
          "<b>Bước 1 (Đổi S sang m² & phân biệt góc):</b> Đổi <code>cm² → 10⁻⁴ m²</code>. Kiểm tra kĩ từ ngữ: 'hợp với <i>pháp tuyến</i>' dùng <code>cos</code>; 'hợp với <i>mặt phẳng khung</i>' dùng <code>sin</code>!",
          "<b>Bước 2 (Khung quay đều — Bài 4.21):</b> Đổi H sang B = μ₀H; ω = 2πn (rad/s) ⇒ <code>Φ(t) = B·S·cos(ωt + φ₀)</code>.",
          "<b>Bước 3 (Khung đặt cạnh dây thẳng — Bài 4.20):</b> Áp dụng ngay <code>Φ = (μ₀·I·l / 2π) · ln((r₁ + b) / r₁)</code>, KHÔNG quên cộng r₁ + b cho cạnh xa!"
        ]
      )}

      ${TRAP("Cảnh báo Hai Cú Lừa Kinh Điển: Góc 30° & Đơn vị cm²!", "• <b>1 cm² = 10⁻⁴ m²</b> (thiếu là sai lệch 100 lần!).<br/>• 'Hợp với mặt phẳng khung góc 30°' ⇒ góc với pháp tuyến là 60° ⇒ phải bấm <b>sin 30° = cos 60° = 0,5</b>!")}

      <div class="ex-pair">
        ${EX("Ví dụ 3.4A — Khung nghiêng trong từ trường đều", `<p>Khung phẳng <code>S = 100 cm² = 0,01 m²</code> đặt trong <code>B = 1 T</code> sao cho đường sức hợp với <b>mặt phẳng khung</b> góc <code>θ = 30°</code>.<br/>→ Góc với pháp tuyến α = 60° ⇒ Φ_m = 1 · 0,01 · cos 60° = <b>5·10⁻³ Wb</b>.</p>`)}
        ${EX("Ví dụ 3.4B — Khung vuông cạnh dây thẳng (Dạng 4.20)", `<p>Dây dòng <code>I = 20 A</code>. Khung dài <code>a = 20 cm</code>, rộng <code>b = 10 cm</code>, cạnh gần cách dây <code>r₁ = 5 cm</code> (r₂ = 15 cm).<br/>→ Φ_m = ${FR("4π·10⁻⁷ · 20 · 0,2", "2π")} · ln(${FR("15", "5")}) = 8·10⁻⁷ · ln 3 ≈ <b>8,79·10⁻⁷ Wb</b>.</p>`)}
      </div>
    `
  },
  {
    id: "S3-5",
    chapter: 3,
    chapterName: "Chương 3: Từ Trường Không Đổi",
    title: "3.5 Định Luật Ampere: Solenoid, Toroid & Dây Trụ Đặc/Rỗng",
    subtitle: "Ứng dụng đường cong kín Ampere suy ra từ trường ống dây dài, hình xuyến, lõi dây trụ r < R và cáp đồng trục",
    estMin: 9,
    exRefs: ["4.23", "4.24"],
    content: `
      <div class="lecture-lead">
        <div class="lecture-lead-title">⭕ Từ trường là Trường Xoáy: Lưu số đường kín H⃗ phụ thuộc tổng dòng điện xuyên qua nó!</div>
        <p>Giống như Gauss dùng "mặt kín S" cho đối xứng điện, <b>Định luật Ampere (định lý dòng toàn phần)</b> cho phép ta chọn một <b>đường cong kín (C)</b> ôm quanh hệ dòng điện đối xứng để rút thẳng công thức <code>H</code> hoặc <code>B</code> của ống dây Solenoid, cuộn xuyến Toroid, hay lõi trong của dây trụ đặc r &lt; R!</p>
      </div>

      ${SVG(`
        <defs>
          <marker id="arrR35" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#dc2626"/></marker>
          <marker id="arrG35" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#334155"/></marker>
        </defs>
        <g font-family="Segoe UI, sans-serif" fill="#0f172a">
          <rect x="8" y="8" width="242" height="190" rx="10" fill="#eff6ff" stroke="#bfdbfe"/>
          <text x="129" y="28" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e40af">1. Solenoid (n = N/l vòng/m)</text>
          <line x1="28" y1="68" x2="230" y2="68" stroke="#334155" stroke-width="1.5"/>
          <line x1="28" y1="112" x2="230" y2="112" stroke="#334155" stroke-width="1.5"/>
          <circle cx="52" cy="64" r="3.5" fill="#dc2626"/><circle cx="82" cy="64" r="3.5" fill="#dc2626"/><circle cx="112" cy="64" r="3.5" fill="#dc2626"/><circle cx="142" cy="64" r="3.5" fill="#dc2626"/><circle cx="172" cy="64" r="3.5" fill="#dc2626"/><circle cx="202" cy="64" r="3.5" fill="#dc2626"/>
          <circle cx="52" cy="116" r="3.5" fill="#2563eb"/><circle cx="82" cy="116" r="3.5" fill="#2563eb"/><circle cx="112" cy="116" r="3.5" fill="#2563eb"/><circle cx="142" cy="116" r="3.5" fill="#2563eb"/><circle cx="172" cy="116" r="3.5" fill="#2563eb"/><circle cx="202" cy="116" r="3.5" fill="#2563eb"/>
          <rect x="66" y="48" width="110" height="42" fill="none" stroke="#047857" stroke-width="1.8" stroke-dasharray="3,2"/>
          <line x1="42" y1="90" x2="216" y2="90" stroke="#dc2626" stroke-width="2.4" marker-end="url(#arrR35)"/>
          <text x="129" y="148" text-anchor="middle" font-size="11" font-weight="800" fill="#1d4ed8">B = μ₀μnI | H = nI</text>
          <text x="129" y="170" text-anchor="middle" font-size="10" fill="#475569">(Không phụ thuộc bán kính ống!)</text>

          <rect x="262" y="8" width="242" height="190" rx="10" fill="#f0fdf4" stroke="#bbf7d0"/>
          <text x="383" y="28" text-anchor="middle" font-size="11.5" font-weight="700" fill="#047857">2. Hình xuyến Toroid (N vòng)</text>
          <circle cx="383" cy="96" r="44" fill="none" stroke="#1e293b" stroke-width="2.2"/>
          <circle cx="383" cy="96" r="18" fill="#fff" stroke="#1e293b" stroke-width="1.8"/>
          <circle cx="383" cy="96" r="31" fill="none" stroke="#dc2626" stroke-width="2" stroke-dasharray="4,2"/>
          <text x="383" y="160" text-anchor="middle" font-size="11" font-weight="800" fill="#047857">B = μ₀μNI / (2πr)</text>
          <text x="383" y="180" text-anchor="middle" font-size="10" fill="#475569">Ngoài lõi xuyến: B = 0</text>

          <rect x="516" y="8" width="244" height="190" rx="10" fill="#fffbeb" stroke="#fde68a"/>
          <text x="638" y="28" text-anchor="middle" font-size="11.5" font-weight="700" fill="#b45309">3. Đồ thị H(r) dây trụ ĐẶC (R)</text>
          <line x1="548" y1="148" x2="738" y2="148" stroke="#334155" stroke-width="1.5" marker-end="url(#arrG35)"/>
          <line x1="556" y1="158" x2="556" y2="48" stroke="#334155" stroke-width="1.5" marker-end="url(#arrG35)"/>
          <text x="540" y="56" font-size="11" font-weight="800" fill="#dc2626">H</text>
          <text x="734" y="164" font-size="11">r</text>
          <line x1="556" y1="148" x2="628" y2="68" stroke="#dc2626" stroke-width="2.6"/>
          <path d="M 628,68 Q 664,122 728,140" fill="none" stroke="#dc2626" stroke-width="2.6"/>
          <line x1="628" y1="68" x2="628" y2="148" stroke="#94a3b8" stroke-dasharray="3,2"/>
          <text x="628" y="165" text-anchor="middle" font-size="11" font-weight="700">R</text>
          <text x="588" y="96" font-size="10.5" font-weight="700" fill="#047857">∝ r</text>
          <text x="676" y="96" font-size="10.5" font-weight="700" fill="#dc2626">∝ 1/r</text>
          <text x="638" y="186" text-anchor="middle" font-size="10.5" fill="#78350f">Trong: Ir/(2πR²) | Ngoài: I/(2πr)</text>
        </g>
      `, 768, 206, "Ba ứng dụng cốt lõi của Định lý Ampere: Solenoid, Toroid và đồ thị H(r) dây trụ đặc")}

      ${THEOREM(
        "Định lý Ampere (Định lý Dòng toàn phần)",
        "Lưu số của véctơ cường độ từ trường H⃗ dọc theo một đường cong kín bất kì (C) bằng tổng đại số các dòng điện xuyên qua diện tích giới hạn bởi đường cong (C) đó.",
        OINT("(C)", VC("H") + "·d" + VC("l")) + " = ∑I<sub>trong</sub> &nbsp;|&nbsp; Solenoid: B = μ₀μnI &nbsp;|&nbsp; Trụ đặc (r &lt; R): H = " + FR("I r", "2π R²")
      )}

      ${SYMBOLS([
        ["∑I_trong", "Tổng đại số các dòng điện xuyên qua vòng kín (C)", "A — dòng cùng chiều nắm tay phải lấy dấu (+), ngược chiều lấy (−)"],
        ["n = N / l", "Mật độ vòng dây trên 1 mét chiều dài ống Solenoid", "vòng/m — nhớ đổi l từ cm → m trước khi lấy N/l!"],
        ["R_tb", "Bán kính trung bình cuộn dây hình xuyến Toroid (R₁+R₂)/2", "m — ngoài phần lõi xuyến Toroid thì B = 0"],
        ["R, r", "Bán kính tiết diện dây trụ đặc (R) và khoảng cách điểm xét (r)", "m — dây trụ RỖNG thì toàn bộ ruột r &lt; R có I_trong = 0 ⇒ H = 0!"]
      ])}

      ${GUIDE(
        "Phần này dùng để giải Bài 4.23 (dây trụ đặc), 4.24 (cáp đồng trục) & câu Solenoid Đề GK",
        "Áp dụng khi gặp ống dây dài Solenoid, cuộn xuyến Toroid, dây trụ đặc r &lt; R hay r &gt; R, hoặc cáp đồng trục gồm 2 dòng ngược chiều.",
        [
          "<b>Bước 1 (Ống dây Solenoid):</b> Đổi chiều dài l sang mét ⇒ bấm mật độ <code>n = N/l</code> ⇒ <code>H = nI</code>, <code>B = μ₀μnI</code> (B hoàn toàn KHÔNG phụ thuộc đường kính ống!).",
          "<b>Bước 2 (Dây trụ đặc — kiểm tra r vs R):</b> Nếu <code>r &lt; R</code> (TRONG dây) ⇒ <code>H = I·r/(2πR²)</code>. Nếu <code>r ≥ R</code> (NGOÀI dây) ⇒ <code>H = I/(2πr)</code>.",
          "<b>Bước 3 (Cáp đồng trục — Bài 4.24):</b> Bên ngoài ống (r &gt; R₂) vòng (C) bọc cả dòng đi +I và về −I nên ∑I = 0 ⇒ <b>B = 0</b>!"
        ]
      )}

      <div class="derivation-box">
        <div class="derivation-title">📜 Chứng minh nhanh Lõi dây trụ đặc (r &lt; R) bằng vòng (C):</div>
        <p>Vòng tròn bán kính <code>r &lt; R</code> chỉ hứng phần diện tích <code>πr²</code> trên tổng <code>πR²</code> nên <code>I_trong = I·(r²/R²)</code>. Thay vào <code>H·2πr = I·(r²/R²)</code> rút gọn ngay ra <b><code>H = I·r / (2πR²)</code></b> (tăng tuyến tính bậc nhất theo r từ 0 lên cực đại tại vỏ r = R)!</p>
      </div>

      ${TRICK("Mẹo xét dấu dòng điện & Dây trụ rỗng", "Khum 4 ngón tay phải theo hướng tích phân vòng (C): dòng đâm xuyên cùng chiều ngón cái lấy <b>+</b>, ngược lấy <b>−</b>. Nếu đề cho ống kim loại <b>RỖNG</b> thì ở mọi r &lt; R trong lòng ống có ∑I_trong = 0 ⇒ <b>H = B = 0</b>!")}

      <div class="ex-pair">
        ${EX("Ví dụ 3.5A — H trong & ngoài dây trụ đặc (Dạng 4.23)", `<p>Dây trụ đặc bán kính <code>R = 2 cm</code> mang dòng <code>I = 6 A</code> đều. Tính H tại <code>r₁ = 1 cm</code> (trong) và <code>r₂ = 4 cm</code> (ngoài):<br/>• r₁ = 0,01 m &lt; R: H₁ = ${FR("6 · 0,01", "2π · 0,02²")} ≈ <b>23,9 A/m</b>.<br/>• r₂ = 0,04 m &gt; R: H₂ = ${FR("6", "2π · 0,04")} ≈ <b>23,9 A/m</b>.</p>`)}
        ${EX("Ví dụ 3.5B — Cuộn xuyến Toroid", `<p>Cuộn xuyến <code>N = 500</code> vòng, bán kính trung bình <code>R = 10 cm = 0,1 m</code>, dòng <code>I = 2 A</code>.<br/>→ B = ${FR("4π·10⁻⁷ · 500 · 2", "2π · 0,1")} = <b>2·10⁻³ T = 2 mT</b> (ngoài lõi xuyến B = 0).</p>`)}
      </div>
    `
  },
  {
    id: "S3-MT3B",
    chapter: 3,
    chapterName: "Chương 3: Từ Trường Không Đổi",
    title: "🎯 MINI-TEST 3B — TỪ THÔNG & ĐỊNH LUẬT AMPERE (5 CÂU)",
    subtitle: "Luyện tập từ thông qua mặt nghiêng, Solenoid và đường cong Ampere",
    estMin: 9,
    isMiniTest: true,
    miniTestId: "MT3B",
    exRefs: ["4.14", "4.17", "4.20"],
    questions: [
      {
        id: "MT3B-1",
        slideId: "S3-4",
        typeLabel: "Kiểu 1: Định lý O–G Từ trường & Tính chất xoáy",
        formulaOrigin: `Từ <b>Slide 3.4</b> — Vì đường cảm ứng từ khép kín (không tồn tại từ tích đơn cực), thông lượng từ qua mặt kín S bất kì luôn bằng không: ${SOLEQ(`${OINT("S", "B⃗·dS⃗")} = 0`)}`,
        question: "Biểu thức toán học nào diễn tả Định lý Ostrogradsky–Gauss đối với từ trường (phản ánh không có từ tích đơn cực)?",
        options: ["∮_S B⃗·dS⃗ = 0", "∮_C B⃗·dl⃗ = 0", "∮_S B⃗·dS⃗ = μ₀∑I", "∮_C H⃗·dl⃗ = ∑I"],
        correct: 0,
        mentalModel: "Đường sức từ luôn khép kín (không có điểm bắt đầu hay kết thúc) ⇒ thông lượng từ qua mọi mặt kín S bất kỳ luôn = 0.",
        steps: [
          `Định lý O–G cho từ trường viết trên MẶT KÍN (S) khẳng định không tồn tại từ tích đơn cực:${SOLEQ(`${OINT("S", "B⃗·dS⃗")} = 0`)}`
        ],
        trapAnalysis: [
          "Chọn ∮_C H⃗·dl⃗ = ∑I: đó là Định lý dòng toàn phần (Ampere) trên đường cong kín C, không phải mặt kín S!"
        ],
        quickTip: "Mặt kín S ⇒ O-G (= 0); Đường kín C ⇒ Ampere (= ∑I)!"
      },
      {
        id: "MT3B-2",
        slideId: "S3-5",
        typeLabel: "Kiểu 2: Cảm ứng từ bên trong Ống dây thẳng dài",
        formulaOrigin: `Từ <b>Slide 3.5</b> — Định lý Ampere trên khung chữ nhật cắt cạnh lòng ống dây thẳng dài (Solenoid) cho kết quả: ${SOLEQ(`B = μ₀·n·I = μ₀·${FR("N", "l")}·I`)}`,
        question: "Một ống dây thẳng rất dài dài l = 50 cm được quấn đều N = 1000 vòng dây, mang dòng điện I = 2 A (lõi không khí). Cảm ứng từ bên trong ống dây bằng:",
        options: ["4π·10⁻⁴ T", "8π·10⁻⁴ T", "16π·10⁻⁴ T", "2π·10⁻⁴ T"],
        correct: 2,
        mentalModel: "Trong lòng solenoid: B = μ₀·n·I, với n = N/l (số vòng trên 1 mét chiều dài, phải đổi l sang mét!).",
        steps: [
          `Tính mật độ vòng dây trên 1 m chiều dài (l = 0,5 m):<br/>n = ${FR("N", "l")} = ${FR("1 000", "0,5")} = 2 000 vòng/m.`,
          `Thay vào công thức từ trường ống dây:${SOLEQ(`B = μ₀·n·I = 4π·10⁻⁷ · 2 000 · 2 = 16π·10⁻⁴ T`)}`
        ],
        trapAnalysis: [
          "Chọn 8π·10⁻⁴ T: quên chia cho l = 0,5 m mà dùng thẳng N = 1000!"
        ],
        quickTip: "n luôn là N/l (đổi l ra mét trước)!"
      },
      {
        id: "MT3B-3",
        slideId: "S3-4",
        typeLabel: "Kiểu 3: Từ thông & Bẫy góc hợp với Mặt phẳng khung",
        formulaOrigin: `Từ <b>Slide 3.4</b> — Trong công thức từ thông Φ_m = B·S·cos α, góc α là góc hợp giữa đường sức B⃗ và PHÁP TUYẾN n⃗ (α = 90° − góc hợp với mặt khung).`,
        question: "Một khung dây dẫn phẳng diện tích S = 100 cm² đặt trong từ trường đều B = 1 T. Véc-tơ cảm ứng từ B⃗ hợp với MẶT PHẲNG KHUNG một góc 30°. Từ thông qua khung bằng:",
        options: ["8,66·10⁻³ Wb", "5·10⁻³ Wb", "50 Wb", "0"],
        correct: 1,
        mentalModel: "Cẩn thận đọc chữ 'mặt phẳng khung': góc với pháp tuyến n⃗ là α = 90° − 30° = 60°, và nhớ đổi cm² → 10⁻⁴ m².",
        steps: [
          `Đổi diện tích chuẩn SI: S = 100 cm² = 100·10⁻⁴ = 0,01 m².`,
          `Xác định góc với pháp tuyến n⃗: α = 90° − 30° = 60°.`,
          `Tính từ thông qua khung:${SOLEQ(`Φ_m = B·S·cos α = 1 · 0,01 · cos(60°) = 5·10⁻³ Wb`)}`
        ],
        trapAnalysis: [
          "Chọn 8,66·10⁻³ Wb: bấm nhầm cos(30°) mà quên trừ 90°!",
          "Chọn 50 Wb: quên đổi cm² sang m²!"
        ],
        quickTip: "'Hợp với MẶT khung' ⇒ lấy sinθ; 'Hợp với PHÁP TUYẾN' ⇒ lấy cosθ!"
      },
      {
        id: "MT3B-4",
        slideId: "S3-5",
        typeLabel: "Kiểu 4: Dây trụ đặc tại r₁ < R và r₂ > R",
        formulaOrigin: `Từ <b>Slide 3.5 &amp; BT 4.23</b> — Áp dụng Định lý Ampere ∮H⃗·dl⃗ = H·2πr = ∑I_in cho dây trụ đặc phân bố đều: ${SOLEQ(`r < R: H = ${FR("I·r", "2πR²")}   ;     r ≥ R: H = ${FR("I", "2πr")}`)}`,
        question: "Một dây dẫn hình trụ thẳng dài đặc bán kính R = 2 cm mang dòng điện I = 6 A phân bố đều trên tiết diện. Cường độ từ trường H tại r₁ = 1 cm (trong dây) và r₂ = 4 cm (ngoài dây) lần lượt bằng:",
        options: ["23,9 A/m và 23,9 A/m", "47,7 A/m và 23,9 A/m", "0 và 23,9 A/m", "11,9 A/m và 47,7 A/m"],
        correct: 0,
        mentalModel: "Bên trong dây đặc (r < R): H = I·r / (2πR²). Bên ngoài dây (r > R): H = I / (2πr).",
        steps: [
          `Tại r₁ = 0,01 m < R (bên trong dây đặc):${SOLEQ(`H₁ = ${FR("I·r₁", "2πR²")} = ${FR("6 · 0,01", "2π · 0,02²")} = ${FR("75", "π")} ≈ 23,9 A/m`)}`,
          `Tại r₂ = 0,04 m > R (bên ngoài dây đặc):${SOLEQ(`H₂ = ${FR("I", "2πr₂")} = ${FR("6", "2π · 0,04")} = ${FR("75", "π")} ≈ 23,9 A/m`)}`
        ],
        trapAnalysis: [
          "Chọn 0 và 23,9 A/m: nhầm dây trụ đặc với dây ống rỗng hoặc nhầm sang E trong kim loại!"
        ],
        quickTip: "Với dây trụ đặc: H đạt đỉnh nhọn ngay tại r = R, và H(R/2) = H(2R)!"
      },
      {
        id: "MT3B-5",
        slideId: "S3-5",
        typeLabel: "Kiểu 5: Định lý dòng toàn phần tổng đại số ∑I",
        formulaOrigin: `Từ <b>Slide 3.5</b> — Lưu số của cường độ từ trường dọc đường cong kín (C) bằng tổng đại số dòng xuyên qua (quy ước chiều thuận nắm tay phải là +): ${SOLEQ(`${OINT("C", "H⃗·dl⃗")} = ∑I_xuyên`)}`,
        question: "Lưu số của véc-tơ cường độ từ trường dọc theo một đường cong kín (C) là ∮_C H⃗·dl⃗ = +6 A. Biết (C) bao quanh ba dây dẫn dài mang dòng I₁ = 5 A (cùng chiều quy ước), I₂ = 9 A (ngược chiều) và I₃ (cùng chiều). Giá trị I₃ bằng:",
        options: ["4 A", "10 A", "20 A", "8 A"],
        correct: 1,
        mentalModel: "Lưu số bằng tổng đại số dòng điện lọt qua (C): dòng thuận lấy (+), dòng ngược lấy (−).",
        steps: [
          `Viết phương trình lưu số theo định lý dòng toàn phần Ampere:${SOLEQ(`+I₁ − I₂ + I₃ = +6`)}`,
          `Thay số (I₁ = 5 A; I₂ = 9 A): 5 − 9 + I₃ = 6 ⇒ <b>I₃ = 10 A</b>.`
        ],
        trapAnalysis: [
          "Chọn 8 A hoặc 20 A: cộng hết các dòng (+5 + 9) mà quên dấu trừ của dòng ngược chiều I₂."
        ],
        quickTip: "Cùng chiều nắm tay phải quanh (C) lấy (+), ngược lấy (−)!"
      }
    ]
  },
  {
    id: "S3-6",
    chapter: 3,
    chapterName: "Chương 3: Từ Trường Không Đổi",
    title: "3.6 Lực Ampère, Hai Dây Song Song & Công Quay Khung Dây",
    subtitle: "Tay trái tìm lực từ, tại sao 2 dòng cùng chiều HÚT nhau và công lực từ A = I(Φ₂ − Φ₁)",
    estMin: 9,
    exRefs: ["4.33", "4.34", "4.35", "4.37", "4.39"],
    content: `
      <div class="lecture-lead">
        <div class="lecture-lead-title">✋ Nguyên tắc vàng: Tay PHẢI tìm Trường B⃗ — Tay TRÁI hứng Lực F⃗!</div>
        <p>Muốn tìm chiều <b>Lực Ampère F⃗</b> tác dụng lên đoạn dây mang dòng trong từ trường <code>B⃗</code>: đặt bàn <b>Tay TRÁI</b> hứng đường sức B⃗ đâm vào lòng bàn tay, chiều cổ tay đến 4 ngón chỉ dòng điện I, ngón cái choãi 90° chỉ lực F⃗. Áp dụng ngay cho 2 dây song song thấy: <b>Hai dòng CÙNG CHIỀU thì HÚT nhau</b>, còn ngược chiều thì đẩy nhau!</p>
      </div>

      ${SVG(`
        <defs>
          <marker id="arrR36" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#dc2626"/></marker>
          <marker id="arrB36" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#2563eb"/></marker>
          <marker id="arrG36" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#047857"/></marker>
        </defs>
        <g font-family="Segoe UI, sans-serif" fill="#0f172a">
          <rect x="8" y="8" width="370" height="190" rx="10" fill="#eff6ff" stroke="#bfdbfe"/>
          <text x="193" y="28" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e40af">1. Hai dòng song song CÙNG CHIỀU → HÚT nhau</text>
          <line x1="92" y1="54" x2="92" y2="156" stroke="#ea580c" stroke-width="4"/>
          <line x1="92" y1="112" x2="92" y2="76" stroke="#dc2626" stroke-width="2.2" marker-end="url(#arrR36)"/>
          <text x="72" y="96" font-size="12" font-weight="800" fill="#c2410c">I₁</text>
          <line x1="220" y1="54" x2="220" y2="156" stroke="#ea580c" stroke-width="4"/>
          <line x1="220" y1="112" x2="220" y2="76" stroke="#dc2626" stroke-width="2.2" marker-end="url(#arrR36)"/>
          <text x="230" y="96" font-size="12" font-weight="800" fill="#c2410c">I₂</text>
          <circle cx="220" cy="136" r="9" fill="#fee2e2" stroke="#dc2626"/>
          <line x1="215" y1="131" x2="225" y2="141" stroke="#dc2626"/><line x1="225" y1="131" x2="215" y2="141" stroke="#dc2626"/>
          <text x="236" y="140" font-size="10.5" font-weight="700" fill="#dc2626">B₁(⊗)</text>
          <line x1="92" y1="106" x2="136" y2="106" stroke="#047857" stroke-width="2.6" marker-end="url(#arrG36)"/>
          <line x1="220" y1="106" x2="176" y2="106" stroke="#047857" stroke-width="2.6" marker-end="url(#arrG36)"/>
          <text x="156" y="96" text-anchor="middle" font-size="11" font-weight="800" fill="#047857">F⃗_hút</text>
          <text x="193" y="178" text-anchor="middle" font-size="11" font-weight="800">F / l = μ₀μ I₁ I₂ / (2πd) | Ngược chiều ⇒ Đẩy!</text>

          <rect x="390" y="8" width="370" height="190" rx="10" fill="#fffbeb" stroke="#fde68a"/>
          <text x="575" y="28" text-anchor="middle" font-size="11.5" font-weight="700" fill="#b45309">2. Ngẫu lực xoay khung &amp; Công quay A_từ</text>
          <line x1="428" y1="78" x2="626" y2="78" stroke="#2563eb" stroke-width="1.5" stroke-dasharray="4,2" marker-end="url(#arrB36)"/>
          <line x1="428" y1="116" x2="626" y2="116" stroke="#2563eb" stroke-width="1.5" stroke-dasharray="4,2" marker-end="url(#arrB36)"/>
          <text x="618" y="68" font-size="11.5" font-weight="800" fill="#2563eb">B⃗</text>
          <line x1="498" y1="68" x2="546" y2="144" stroke="#ea580c" stroke-width="4.5"/>
          <circle cx="498" cy="68" r="5" fill="#dc2626"/>
          <circle cx="546" cy="144" r="5" fill="#2563eb"/>
          <line x1="522" y1="106" x2="574" y2="82" stroke="#047857" stroke-width="2.4" marker-end="url(#arrG36)"/>
          <text x="580" y="92" font-size="11" font-weight="800" fill="#047857">p⃗_m</text>
          <line x1="498" y1="68" x2="498" y2="44" stroke="#dc2626" stroke-width="2.2" marker-end="url(#arrR36)"/>
          <line x1="546" y1="144" x2="546" y2="168" stroke="#dc2626" stroke-width="2.2" marker-end="url(#arrR36)"/>
          <text x="688" y="96" text-anchor="middle" font-size="10.5" font-weight="700" fill="#78350f">Cân bằng bền:</text>
          <text x="688" y="118" text-anchor="middle" font-size="11.5" font-weight="800" fill="#047857">p⃗_m ↑↑ B⃗</text>
          <text x="688" y="138" text-anchor="middle" font-size="10.5" font-weight="700" fill="#047857">(Φ đạt cực đại)</text>
          <text x="575" y="182" text-anchor="middle" font-size="11" font-weight="800" fill="#b45309">A_từ = I(Φ₂ − Φ₁) = −ΔW_t</text>
        </g>
      `, 768, 206, "Tương tác hút/đẩy giữa 2 dòng thẳng song song và mô-men xoay khung dây trong từ trường")}

      ${THEOREM(
        "Lực Ampère, Tương tác Hai dòng Song song & Công dịch chuyển Khung dây",
        "Đoạn dây mang dòng I đặt trong từ trường chịu lực từ vuông góc cả phần tử dòng và cảm ứng từ. Khi khung dây mang dòng I dịch chuyển hay quay từ vị trí từ thông Φ₁ sang Φ₂, công của lực từ bằng tích cường độ dòng với độ biến thiên từ thông (Sau trừ Đầu).",
        "F = I·B·l·sin α &nbsp;|&nbsp; " + FR("F", "l") + " = " + FR("μ₀μ I₁ I₂", "2π d") + " &nbsp;|&nbsp; A<sub>từ</sub> = I·(Φ₂ − Φ₁) &nbsp;|&nbsp; W<sub>t</sub> = −p<sub>m</sub>B cos θ"
      )}

      ${SYMBOLS([
        ["F, f = F/l", "Lực từ tác dụng lên đoạn dây (N) hoặc trên 1 m chiều dài (N/m)", "Chú ý với dây cung tròn bất kì (như Bài E4 Q11): l là CHIỀU DÀI DÂY CUNG (khoảng cách thẳng 2 đầu mút!), KHÔNG phải độ dài cung tròn!"],
        ["p_m = N·I·S", "Độ lớn mô-men từ của khung dây gồm N vòng diện tích S", "A·m² — cân bằng bền khi p⃗_m ↑↑ B⃗ (θ = 0°, W_t = −p_m·B min)"],
        ["Φ₁, Φ₂", "Từ thông gửi qua khung ở vị trí ĐẦU (1) và vị trí CUỐI (2)", "Wb — CHÚ Ý công lực từ A = I(Φ₂ − Φ₁) lấy Sau trừ Đầu (ngược công lực điện q(V₁−V₂))!"],
        ["A<sub>ngoại lực</sub>", "Công cần thực hiện để thắng từ lực (kéo dây ra xa hoặc quay 180°)", "J — bằng |A_từ| = I·|ΔΦ| (ví dụ quay 180° làm Φ đảo dấu ⇒ |ΔΦ| = 2Φ!)"]
      ])}

      ${GUIDE(
        "Phần này dùng để giải Bài 4.33, 4.34, 4.35, 4.37, 4.39 & câu Lực dây // / Công quay khung Đề GK",
        "Áp dụng khi tính lực giữa 2 dây song song, lực lên dây cong đều nằm trong mặt phẳng vuông góc B⃗, công kéo khung cạnh dây hoặc công quay khung 90°/180°.",
        [
          "<b>Bước 1 (Tính lực 2 dây // hoặc khung cạnh dây thẳng):</b> Bấm <code>F/l = 2·10⁻⁷·I₁I₂/d</code>. Nếu <i>khung chữ nhật</i> đặt cạnh dây thẳng (Bài 4.34): hai cạnh vuông góc dây triệt tiêu nhau, hợp lực = <code>|F₁ − F₂|</code> với r₁ = b − a/2 và r₂ = b + a/2!",
          "<b>Bước 2 (Nếu dây cong phẳng trong từ trường ĐỀU B⃗):</b> Bỏ qua hình dạng uốn cong, nối thẳng hai đầu mút A, B lấy độ dài dây cung L_AB rồi thay vào <code>F = I·B·L_AB·sin α</code>!",
          "<b>Bước 3 (Công quay khung hay công dịch dây):</b> Tính Φ₁ và Φ₂ ⇒ <code>A_từ = I·(Φ₂ − Φ₁)</code> (hoặc <code>A_ngoại lực = ∫ F(x) dx</code> như Bài 4.35 tách dây ra gấp đôi <code>r₀ → 2r₀</code> cho ra <code>ln 2</code>!)."
        ]
      )}

      ${TRAP("Cảnh báo Bẫy Ngược chiều Điện vs Từ & Lực dây cong!", "1) Hai dòng điện <b>CÙNG CHIỀU thì HÚT nhau</b> (ngược hẳn Coulomb cùng dấu ĐẨY!).<br/>2) Lực từ lên dây cong trong từ trường đều chỉ tính theo khoảng cách thẳng giữa hai đầu mút (ví dụ nửa vòng bán kính R có dây cung = 2R)!<br/>3) Công quay khung: <code>A_từ = I(Φ₂ − Φ₁)</code> (nếu quay 180° thì <b>|ΔΦ| = 2Φ</b>!).")}

      <div class="ex-pair">
        ${EX("Ví dụ 3.6A — Lực hút hai dây song song", `<p>Hai dây thẳng rất dài song song cách nhau <code>d = 20 cm = 0,2 m</code> mang dòng cùng chiều <code>I₁ = I₂ = 5 A</code>.<br/>→ f = ${FR("2·10⁻⁷ · 5 · 5", "0,2")} = <b>2,5·10⁻⁵ N/m</b>. Cùng chiều nên hai dây <b>HÚT nhau</b>.</p>`)}
        ${EX("Ví dụ 3.6B — Công quay khung về cân bằng bền (Dạng 4.37/4.39)", `<p>Khung 1 vòng <code>S = 150 cm² = 0,015 m²</code> dòng <code>I = 2 A</code> trong <code>B = 0,5 T</code> quay từ song song B⃗ (Φ₁ = 0) về vuông góc B⃗ (Φ₂ = B·S = 0,0075 Wb).<br/>→ <code>A_từ = I(Φ₂ − Φ₁) = 2 · (0,0075 − 0) = <b>0,015 J</b></code>.</p>`)}
      </div>
    `
  },
  {
    id: "S3-7",
    chapter: 3,
    chapterName: "Chương 3: Từ Trường Không Đổi",
    title: "3.7 Lực Lorentz, Bẫy Đổi Chiều Electron & Cyclotron",
    subtitle: "Tại sao lực Lorentz KHÔNG BAO GIỜ sinh công (A = 0), bán kính R = mv/(|q|B) & bộ lọc vận tốc v = E/B",
    estMin: 10,
    exRefs: ["4.42", "4.44", "4.46"],
    content: `
      <div class="lecture-lead">
        <div class="lecture-lead-title">🌀 Lực Lorentz chỉ bẻ cong quỹ đạo hạt mà KHÔNG làm thay đổi tốc độ (A_L = 0)!</div>
        <p>Hạt mang điện <code>q</code> bay với vận tốc <code>v⃗</code> trong từ trường <code>B⃗</code> chịu lực Lorentz <code>F⃗_L = q(v⃗ × B⃗)</code> <b>LUÔN VUÔNG GÓC với vận tốc v⃗</b>. Do đó lực từ chỉ đóng vai trò lực hướng tâm quay tròn hạt chứ không bao giờ sinh công (động năng và độ lớn vận tốc luôn giữ nguyên). Đặc biệt: chu kỳ quay <code>T</code> và tần số <code>f</code> hoàn toàn độc lập với vận tốc!</p>
      </div>

      ${SVG(`
        <defs>
          <marker id="arrR37" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#dc2626"/></marker>
          <marker id="arrB37" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#2563eb"/></marker>
          <marker id="arrG37" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#0f172a"/></marker>
        </defs>
        <g font-family="Segoe UI, sans-serif" fill="#0f172a">
          <rect x="8" y="8" width="370" height="190" rx="10" fill="#eff6ff" stroke="#bfdbfe"/>
          <text x="193" y="28" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e40af">1. Hạt (+) vs Electron (e⁻) rẽ NGƯỢC trong B⃗(⊗)</text>
          <text x="42" y="54" font-size="11" fill="#64748b">⊗   ⊗   ⊗   ⊗   ⊗</text>
          <text x="42" y="160" font-size="11" fill="#64748b">⊗   ⊗   ⊗   ⊗   ⊗</text>
          <circle cx="136" cy="96" r="36" fill="none" stroke="#dc2626" stroke-width="2.2" stroke-dasharray="4,2"/>
          <circle cx="136" cy="132" r="5" fill="#dc2626"/><text x="136" y="135" text-anchor="middle" font-size="8.5" font-weight="800" fill="#fff">+</text>
          <line x1="136" y1="132" x2="184" y2="132" stroke="#0f172a" stroke-width="2" marker-end="url(#arrG37)"/>
          <text x="190" y="136" font-size="11" font-weight="700">v⃗</text>
          <line x1="136" y1="132" x2="136" y2="98" stroke="#dc2626" stroke-width="2.2" marker-end="url(#arrR37)"/>
          <text x="144" y="106" font-size="10.5" font-weight="800" fill="#dc2626">F⃗_L (+)</text>
          <line x1="136" y1="132" x2="136" y2="168" stroke="#2563eb" stroke-width="2.2" marker-end="url(#arrB37)"/>
          <text x="144" y="164" font-size="10.5" font-weight="800" fill="#2563eb">F⃗_L (e⁻ đảo!)</text>
          <rect x="236" y="64" width="130" height="74" rx="7" fill="#fff" stroke="#bfdbfe"/>
          <text x="301" y="86" text-anchor="middle" font-size="10.5" font-weight="700">F_L ⊥ v⃗ luôn đúng</text>
          <text x="301" y="106" text-anchor="middle" font-size="10.5" font-weight="800" fill="#047857">⇒ A_L = 0 J</text>
          <text x="301" y="126" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1d4ed8">v = const</text>

          <rect x="390" y="8" width="370" height="190" rx="10" fill="#fffbeb" stroke="#fde68a"/>
          <text x="575" y="28" text-anchor="middle" font-size="11.5" font-weight="700" fill="#b45309">2. Máy gia tốc Cyclotron (Hộp D &amp; khe E⃗)</text>
          <path d="M 516,56 A 50,50 0 0,0 516,156 Z" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
          <path d="M 528,56 A 50,50 0 0,1 528,156 Z" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
          <path d="M 522,106 C 536,106 536,92 522,92 C 504,92 504,120 522,120 C 546,120 546,78 522,78 C 492,78 492,134 522,134 C 558,134 558,66 522,66" fill="none" stroke="#dc2626" stroke-width="1.8"/>
          <text x="480" y="110" font-size="10" font-weight="800" fill="#b45309">D₁</text>
          <text x="556" y="110" font-size="10" font-weight="800" fill="#b45309">D₂</text>
          <text x="668" y="84" text-anchor="middle" font-size="10.5" font-weight="700" fill="#78350f">• Hộp D che E: quay R</text>
          <text x="668" y="106" text-anchor="middle" font-size="10.5" font-weight="700" fill="#047857">• Khe hở E: tăng tốc</text>
          <text x="668" y="128" text-anchor="middle" font-size="10.5" font-weight="800" fill="#1d4ed8">f = |q|B / (2πm) = const</text>
          <text x="575" y="182" text-anchor="middle" font-size="10.5" fill="#92400e">Động năng max: K_max = q²B²R_max² / (2m)</text>
        </g>
      `, 768, 206, "Chiều lực Lorentz trên hạt + vs e⁻ và cơ chế đồng bộ tần số Cyclotron")}

      ${THEOREM(
        "Lực Lorentz & Chuyển động Hạt Tích điện trong Từ trường Đều",
        "Hạt tích điện chuyển động trong từ trường đều chịu lực Lorentz vuông góc với mặt phẳng (v⃗, B⃗). Khi bay vuông góc đường sức, hạt chuyển động tròn đều với chu kì và tần số không phụ thuộc vào vận tốc hay bán kính.",
        "F<sub>L</sub> = |q|vB sin α &nbsp;|&nbsp; R = " + FR("m v", "|q| B") + " &nbsp;|&nbsp; T = " + FR("2π m", "|q| B") + " &nbsp;|&nbsp; f = " + FR("|q| B", "2π m")
      )}

      ${SYMBOLS([
        ["F_L", "Độ lớn lực từ Lorentz tác dụng lên 1 hạt điện tích chuyển động", "N — công lực Lorentz LUÔN BẰNG 0 vì F⃗_L ⊥ v⃗"],
        ["q, m", "Điện tích (|e| = 1,60·10⁻¹⁹ C) và khối lượng hạt (m_e = 9,1·10⁻³¹ kg; m_p = 1,67·10⁻²⁷ kg)", "C, kg — với electron âm (q &lt; 0) PHẢI đảo ngược ngón cái tay trái!"],
        ["R", "Bán kính quỹ đạo tròn khi v⃗ ⊥ B⃗", "m — v càng lớn thì R càng giãn tỉ lệ thuận để giữ nguyên T và f"],
        ["h", "Bước xoắn ốc khi hạt bay xiên góc α với B⃗", "m — h = v_∥·T = (v cos α)·T, còn bán kính xoắn dùng v_⊥ = v sin α"],
        ["v = E/B", "Vận tốc đi thẳng không lệch qua bộ lọc vận tốc (E⃗ ⊥ B⃗)", "m/s — cân bằng |q|E = |q|vB"]
      ])}

      ${GUIDE(
        "Phần này dùng để giải Bài 4.42, 4.44, 4.46 & câu Lực Lorentz / Electron / Cyclotron Đề GK",
        "Áp dụng khi gặp electron hay proton bay vào từ trường đều B⃗, máy gia tốc Cyclotron, hạt bay xiên quỹ đạo xoắn ốc hoặc bộ lọc vận tốc E⃗ ⊥ B⃗.",
        [
          "<b>Bước 1 (Xác định quỹ đạo & hướng rẽ):</b> Xòe Tay Trái hứng B⃗, 4 ngón theo v⃗. Với hạt + theo ngón cái; với <b>electron (q &lt; 0) LẬT NGƯỢC 180°</b>!",
          "<b>Bước 2 (Câu hỏi về Công / Động năng):</b> Hạt chuyển động CHỈ trong từ trường B⃗ ⇒ chốt ngay <b>A = 0 J</b>, <b>W_đ = const</b>!",
          "<b>Bước 3 (Tính R, f hay Cyclotron):</b> Bấm <code>R = mv/(|q|B)</code>, <code>f = |q|B/(2πm)</code>; bộ lọc vận tốc E⃗ ⊥ B⃗ cho ngay <code>v = E/B</code>."
        ]
      )}

      ${TRAP("Bẫy Tay Trái với ELECTRON (q < 0) & Công lực Lorentz!", "Đề 20241 &amp; 2025-1 cực thích hỏi chiều lệch của <b>electron</b> hoặc công của lực Lorentz! Nhớ: (1) Với electron PHẢI đảo ngược ngón cái tay trái; (2) Công lực từ lên hạt chuyển động luôn bằng <b>0</b>!")}

      <div class="ex-pair">
        ${EX("Ví dụ 3.7A — Tần số Cyclotron gia tốc Proton (Dạng 4.44)", `<p>Máy Cyclotron dùng <code>B = 1,5 T</code> gia tốc proton (<code>m = 1,67·10⁻²⁷ kg; q = 1,6·10⁻¹⁹ C</code>). Tính tần số f?<br/>→ f = ${FR("1,6·10⁻¹⁹ · 1,5", "2π · 1,67·10⁻²⁷")} ≈ <b>22,9 MHz</b> (f giữ cố định bất kể hạt nhanh dần lên!).</p>`)}
        ${EX("Ví dụ 3.7B — Bộ lọc vận tốc E ⊥ B (Dạng 4.46)", `<p>Electron bay thẳng qua bộ lọc có <code>E = 400 V/m</code> và <code>B = 2·10⁻⁴ T</code>. Tắt E đi, tính bán kính R?<br/>→ Vận tốc <code>v = E/B = 400 / 2·10⁻⁴ = 2·10⁶ m/s</code> ⇒ R = ${FR("9,1·10⁻³¹ · 2·10⁶", "1,6·10⁻¹⁹ · 2·10⁻⁴")} ≈ <b>5,7 cm</b>.</p>`)}
      </div>

      <div class="sim-box" data-sim="lorentz-cyc">
        <h4>🌀 MÔ PHỎNG QUỸ ĐẠO LORENTZ &amp; CYCLOTRON LIVE</h4>
        <div class="sim-controls">
          <div class="sim-ctrl">
            <label>Loại hạt mang điện:</label>
            <select id="sim-lor-part">
              <option value="electron">Electron (e⁻, q &lt; 0 — rẽ ngược!)</option>
              <option value="proton">Proton (p⁺, q &gt; 0)</option>
            </select>
          </div>
          <div class="sim-ctrl"><label>Từ trường B (T): <span id="sim-lor-B-val">1.0</span></label><input type="range" id="sim-lor-B" min="0.2" max="3.0" step="0.1" value="1.0"/></div>
          <div class="sim-ctrl"><label>Vận tốc v (10⁶ m/s): <span id="sim-lor-v-val">2.0</span></label><input type="range" id="sim-lor-v" min="1" max="8" step="0.5" value="2.0"/></div>
        </div>
        <div class="sim-canvas-wrap" id="sim-lor-svg"></div>
        <div class="sim-output" id="sim-lor-out">Đang mô phỏng quỹ đạo hạt...</div>
      </div>
    `
  },
  {
    id: "S3-MT3C",
    chapter: 3,
    chapterName: "Chương 3: Từ Trường Không Đổi",
    title: "🎯 MINI-TEST 3C — LỰC AMPÈRE, LORENTZ & CYCLOTRON (6 CÂU)",
    subtitle: "Chốt hạ Chương 3 để tự tin chinh phục trọn vẹn 5 Đề thi thử Giữa kì PH1121",
    estMin: 10,
    isMiniTest: true,
    miniTestId: "MT3C",
    exRefs: ["4.24", "4.33", "4.42", "4.46"],
    questions: [
      {
        id: "MT3C-1",
        slideId: "S3-6",
        typeLabel: "Kiểu 1: Lực từ Ampère lên đoạn dây hợp góc α",
        formulaOrigin: `Từ <b>Slide 3.6</b> — Định luật Ampere về lực từ tác dụng lên đoạn dây dẫn mang dòng I đặt trong từ trường đều B⃗: ${SOLEQ(`F = B·I·l·sin α`)}`,
        question: "Một đoạn dây dẫn thẳng dài l = 20 cm mang dòng điện I = 5 A đặt trong từ trường đều B = 0,1 T sao cho dây hợp với véc-tơ cảm ứng từ B⃗ góc α = 30°. Độ lớn lực từ tác dụng lên đoạn dây là:",
        options: ["0,10 N", "0,087 N", "0,05 N", "0,025 N"],
        correct: 2,
        mentalModel: "Lực từ Ampère F = I·B·l·sin α (α là góc giữa dây dẫn và véc-tơ B⃗).",
        steps: [
          `Đổi đơn vị: l = 20 cm = 0,20 m.`,
          `Áp dụng công thức lực Ampere:${SOLEQ(`F = I·B·l·sin 30° = 5 · 0,1 · 0,20 · 0,5 = 0,05 N`)}`
        ],
        trapAnalysis: [
          "Chọn 0,087 N: bấm nhầm cos(30°) thay vì sin(30°)!"
        ],
        quickTip: "Lực Ampère F = IBl·sin α (dùng SIN) còn Từ thông Φ = BScos α (dùng COS)!"
      },
      {
        id: "MT3C-2",
        slideId: "S3-6",
        typeLabel: "Kiểu 2: Lực tương tác giữa 2 dây thẳng dài song song",
        formulaOrigin: `Từ <b>Slide 3.6</b> — Lực tương tác giữa hai dòng điện thẳng dài song song cách d trong không khí trên mỗi mét chiều dài (l = 1 m): ${SOLEQ(`${FR("F", "l")} = 2·10⁻⁷·${FR("I₁·I₂", "d")}`)}`,
        question: "Hai dây dẫn thẳng rất dài đặt song song cách nhau d = 20 cm trong không khí, mang hai dòng điện CÙNG CHIỀU I₁ = 5 A và I₂ = 5 A. Lực tương tác trên mỗi mét chiều dài dây và tính chất tương tác là:",
        options: ["2,5·10⁻⁵ N/m; Đẩy", "2,5·10⁻⁵ N/m; Hút", "5,0·10⁻⁵ N/m; Hút", "1,25·10⁻⁵ N/m; Đẩy"],
        correct: 1,
        mentalModel: "f = F/L = 2·10⁻⁷ · I₁I₂ / d. Hai dòng CÙNG chiều thì HÚT nhau, NGƯỢC chiều thì ĐẨY nhau!",
        steps: [
          `Đổi khoảng cách d = 20 cm = 0,20 m và tính mật độ lực:${SOLEQ(`f = ${FR("F", "L")} = 2·10⁻⁷·${FR("5 · 5", "0,20")} = 2,5·10⁻⁵ N/m`)}`,
          `Vì hai dòng điện chạy <b>CÙNG CHIỀU</b> nên lực tương tác giữa hai dây là <b>lực HÚT</b>.`
        ],
        trapAnalysis: [
          "Chọn 2,5·10⁻⁵ N/m; Đẩy: nhớ lộn quy tắc điện tích cùng dấu đẩy nhau sang dòng điện!"
        ],
        quickTip: "Dòng điện: Cùng chiều HÚT — Ngược chiều ĐẨY!"
      },
      {
        id: "MT3C-3",
        slideId: "S3-6",
        typeLabel: "Kiểu 3: Công lực từ làm quay khung dây",
        formulaOrigin: `Từ <b>Slide 3.6</b> — Công của lực từ khi khung dây mang dòng không đổi I di chuyển/quay làm từ thông đổi từ Φ₁ sang Φ₂: ${SOLEQ(`A_từ = I·(Φ₂ − Φ₁)`)}`,
        question: "Một khung dây dẫn phẳng diện tích S = 150 cm² (1 vòng) mang dòng I = 2 A đặt trong từ trường đều B = 0,5 T. Khi khung tự quay từ vị trí song song B⃗ (Φ₁ = 0) về vị trí cân bằng bền (Φ₂ = B·S), công của lực từ thực hiện bằng:",
        options: ["0,015 J", "0,030 J", "0", "−0,015 J"],
        correct: 0,
        mentalModel: "Công của lực từ A_từ = I·(Φ₂ − Φ₁) (từ thông SAU trừ ĐẦU).",
        steps: [
          `Đổi S = 150 cm² = 0,015 m² ⇒ từ thông vị trí cân bằng bền:<br/>Φ₂ = B·S = 0,5 · 0,015 = 0,0075 Wb.`,
          `Tính công lực từ (chú ý lấy Φ₂ − Φ₁):${SOLEQ(`A = I·(Φ₂ − Φ₁) = 2 · (0,0075 − 0) = 0,015 J`)}`
        ],
        trapAnalysis: [
          "Chọn −0,015 J: lấy ngược công thức (Φ₁ − Φ₂) của lực điện!"
        ],
        quickTip: "Khung tự xoay về cân bằng bền ⇒ lực từ giúp ích ⇒ công dương (+)!"
      },
      {
        id: "MT3C-4",
        slideId: "S3-7",
        typeLabel: "Kiểu 4: Lực Lorentz & Bẫy Công A_L = 0",
        formulaOrigin: `Từ <b>Slide 3.7</b> — Lực Lorentz f⃗_L = q[v⃗ × B⃗] luôn vuông góc với véctơ vận tốc v⃗ ⇒ không sinh công (dA_L = f⃗_L·ds⃗ = 0).`,
        question: "Một proton (q = +1,6·10⁻¹⁹ C) bay với vận tốc v = 2·10⁶ m/s vuông góc với từ trường đều B = 0,5 T. Độ lớn lực Lorentz f_L và công A của lực Lorentz sau nửa vòng tròn là:",
        options: ["1,6·10⁻¹³ N; A=0 J", "1,6·10⁻¹³ N; A=2π·10⁻¹⁴ J", "3,2·10⁻¹³ N; A=0 J", "0,8·10⁻¹³ N; A=1,6·10⁻¹³ J"],
        correct: 0,
        mentalModel: "f_L = |q|·v·B·sin α, và do F⃗_L ⊥ v⃗ mọi lúc nên công lực từ lên hạt mang điện LUÔN = 0!",
        steps: [
          `Tính độ lớn lực Lorentz khi v⃗ ⊥ B⃗:${SOLEQ(`f_L = |q|·v·B·sin 90° = 1,60·10⁻¹⁹ · 2·10⁶ · 0,5 = 1,6·10⁻¹³ N`)}`,
          `Do lực Lorentz luôn vuông góc với vận tốc v⃗ (và chuyển dời vi phân ds⃗) tại mọi thời điểm ⇒ <b>A = 0 J</b>.`
        ],
        trapAnalysis: [
          "Chọn A ≠ 0: nhầm công thức A = F·s = F·(πR) dù lực vuông góc đường đi!"
        ],
        quickTip: "Mọi lực hướng tâm nói chung và Lực Lorentz nói riêng đều có công A = 0!"
      },
      {
        id: "MT3C-5",
        slideId: "S3-7",
        typeLabel: "Kiểu 5: Tần số máy gia tốc Cyclotron",
        formulaOrigin: `Từ <b>Slide 3.7</b> — Chu kì quay tròn T = ${FR("2π·m", "|q|·B")} không phụ thuộc vận tốc v. Tần số cộng hưởng Cyclotron f = 1/T bằng: ${SOLEQ(`f = ${FR("|q|·B", "2π·m")}`)}`,
        question: "Một máy gia tốc Cyclotron sử dụng từ trường đều B = 1,5 T để gia tốc proton (m = 1,67·10⁻²⁷ kg; q = 1,6·10⁻¹⁹ C). Tần số dòng xoay chiều đặt vào hai hộp chữ D phải bằng:",
        options: ["11,4 MHz", "22,9 MHz", "45,8 MHz", "15,2 MHz"],
        correct: 1,
        mentalModel: "Tần số cộng hưởng cyclotron f = |q|·B / (2π·m), hoàn toàn không phụ thuộc bán kính hay vận tốc.",
        steps: [
          `Thay số trực tiếp vào công thức tần số Cyclotron:${SOLEQ(`f = ${FR("1,6·10⁻¹⁹ · 1,5", "2π · 1,67·10⁻²⁷")} ≈ 2,287·10⁷ Hz = 22,9 MHz`)}`
        ],
        trapAnalysis: [
          "Chọn 45,8 MHz hoặc 11,4 MHz: quên số 2 ở mẫu 2πm hoặc chia nhầm đôi!"
        ],
        quickTip: "Cyclotron luôn đổi cực mỗi NỬA chu kỳ T/2 ⇒ tần số nguồn đúng bằng tần số quay f = |q|B/(2πm)!"
      },
      {
        id: "MT3C-6",
        slideId: "S3-7",
        typeLabel: "Kiểu 6: Bộ lọc vận tốc E ⊥ B & Quỹ đạo khi tắt E",
        formulaOrigin: `Từ <b>Slide 3.7</b> — Qua bộ lọc vận tốc E ⊥ B bay thẳng cân bằng qE = qvB ⇒ v = ${FR("E", "B")}; sau đó trong riêng từ trường lực Lorentz giữ quỹ đạo tròn bán kính R = ${FR("m_e v", "|e|B")}.`,
        question: "Kết hợp điện trường đều E = 400 V/m và từ trường B = 2·10⁻⁴ T vuông góc với nhau để lọc electron bay thẳng xuyên qua. Ngay sau khi tắt E (chỉ còn lại từ trường B vuông góc vận tốc), quỹ đạo của electron (m_e = 9,1·10⁻³¹ kg; |e| = 1,6·10⁻¹⁹ C) là:",
        options: ["Đường tròn, R ≈ 5,7 cm", "Đường thẳng tiếp tục đi thẳng", "Parabol, gia tốc hướng lên", "Đường tròn, R ≈ 11,4 cm"],
        correct: 0,
        mentalModel: "Qua bộ lọc E ⊥ B ⇒ v = E/B. Chỉ còn từ trường vuông góc v⃗ ⇒ hạt chuyển động tròn với R = mv/(|e|B).",
        steps: [
          `Xác định vận tốc của hạt lọt thẳng qua bộ lọc E ⊥ B:${SOLEQ(`v = ${FR("E", "B")} = ${FR("400", "2·10⁻⁴")} = 2·10⁶ m/s`)}`,
          `Khi tắt E chỉ còn từ trường B ⊥ v⃗, electron chuyển động tròn đều với bán kính:${SOLEQ(`R = ${FR("m_e·v", "|e|·B")} = ${FR("9,1·10⁻³¹ · 2·10⁶", "1,6·10⁻¹⁹ · 2·10⁻⁴")} = 0,0569 m ≈ 5,7 cm`)}`
        ],
        trapAnalysis: [
          "Chọn Parabol: parabol chỉ xảy ra trong điện trường đều, còn trong từ trường đều là ĐƯỜNG TRÒN!"
        ],
        quickTip: "Bộ lọc vận tốc ⇒ chốt ngay v = E/B rồi cắm vào R = mv/(|q|B)!"
      }
    ]
  },
  {
    id: "S4-1",
    chapter: 4,
    chapterName: "Tổng Kết & Phao Thi Cấp Tốc",
    title: "Bản Đồ Đối Xứng Điện – Từ Toàn Tập 3 Chương (Ôn Nhanh 5 Phút)",
    subtitle: "Đặt Chương 1 (Điện) cạnh Chương 3 (Từ) để thuộc trọn 100% công thức theo cặp song sinh",
    estMin: 6,
    exRefs: [],
    content: `
      <div class="lecture-lead">
        <div class="lecture-lead-title">🪞 Nhìn toàn cảnh từ trên cao: Học Từ trường chỉ như soi gương lại Điện trường!</div>
        <p>Bạn đã đi trọn vẹn toàn bộ chương trình Giữa kì PH1121! Trước khi bấm qua tab <b>5 Đề thi thử 15 câu/30 phút</b>, hãy xem bảng đối xứng song sinh này một lần — nhớ cột Trái là suy thẳng ra được cột Phải mà không cần học vẹt!</p>
      </div>

      <table class="data-table">
        <thead>
          <tr><th>Chủ đề</th><th>ĐIỆN TRƯỜNG TĨNH (Ch.1 &amp; Ch.2)</th><th>TỪ TRƯỜNG KHÔNG ĐỔI (Ch.3)</th></tr>
        </thead>
        <tbody>
          <tr>
            <td><b>Định luật nguồn</b></td>
            <td>Coulomb: E = k|q|/(εr²), k = 1/(4πε₀) = 9·10⁹</td>
            <td>Biot–Savart: dB⃗ = (μ₀μ/4π)(I·dl⃗×r⃗)/r³, μ₀ = 4π·10⁻⁷</td>
          </tr>
          <tr>
            <td><b>Vật thẳng vô tận</b></td>
            <td>Dây tích điện λ: E = ${FR("λ", "2πε₀εr")}</td>
            <td>Dây dòng điện I: B = ${FR("μ₀μI", "2πr")}; H = ${FR("I", "2πr")}</td>
          </tr>
          <tr>
            <td><b>Đường sức &amp; O–G</b></td>
            <td>Mở (có điểm đầu/cuối): ${OINT("S", "E⃗·dS⃗ = ∑q_trong / ε₀")}</td>
            <td>Khép kín (không có cực đơn): ${OINT("S", "B⃗·dS⃗ = 0")}</td>
          </tr>
          <tr>
            <td><b>Lưu số đường kín C</b></td>
            <td>Trường thế bảo toàn: ${OINT("C", "E⃗·dl⃗ = 0")}</td>
            <td>Định luật Ampere (xoáy): ${OINT("C", "H⃗·dl⃗ = ∑I_trong")}</td>
          </tr>
          <tr>
            <td><b>Bên trong Quả cầu / Dây trụ</b></td>
            <td>Kim loại: E = 0, V = kQ/R. Đặc đều ρ: E ∝ r</td>
            <td>Dây trụ đặc: r &lt; R ⇒ H = Ir/(2πR²) ∝ r; r ≥ R ⇒ H ∝ 1/r</td>
          </tr>
          <tr>
            <td><b>Mặt phẳng / Vòng / Ống</b></td>
            <td>Mặt phẳng σ: E = σ/(2ε₀ε); Tụ phẳng: E = σ/(ε₀ε)</td>
            <td>Tâm vòng: B = μ₀μNI/(2R); Solenoid: B = μ₀μnI</td>
          </tr>
          <tr>
            <td><b>Lực tác dụng &amp; Công</b></td>
            <td>F⃗ = qE⃗ ⇒ Công A_điện = q(V₁ − V₂)</td>
            <td>F⃗_L = q(v⃗×B⃗) ⇒ luôn ⊥ v⃗ ⇒ <b>Công A_từ = 0!</b></td>
          </tr>
          <tr>
            <td><b>Năng lượng / Tương tác</b></td>
            <td>Tụ: W = ½CU² = Q²/(2C); w_e = ½ε₀εE²</td>
            <td>Khung: M = p_m·B·sinθ, Công quay A_từ = I(Φ₂ − Φ₁)</td>
          </tr>
        </tbody>
      </table>

      <div class="callout callout-mind" style="margin-top:12px;">
        <div class="callout-title">💡 Checklist 15 giây trước khi khoanh đáp án</div>
        <div>1) Soi đơn vị: cm → 10⁻², cm² → 10⁻⁴, mm² → 10⁻⁶, μC → 10⁻⁶, nC → 10⁻⁹.<br/>
        2) Soi hạt mang điện ÂM (e⁻, q &lt; 0): đảo chiều E⃗ ra F⃗_điện, đảo chiều ngón cái ra F⃗_Lorentz, giữ nguyên dấu âm cho V.<br/>
        3) Giữ đúng phạm vi PH1121: tuyệt đối không dính bẫy Điện môi hay Sắt từ trễ B–H của PH1120!</div>
      </div>
    `
  },
  {
    id: "S4-2",
    chapter: 4,
    chapterName: "Tổng Kết & Phao Thi Cấp Tốc",
    title: "Top 12 Bẫy Chết Người Trong Đề Giữa Kì PH1121 (Đọc Trước Khi Bấm Thi)",
    subtitle: "Đúc kết trực tiếp từ Đề 2025-1 Mã 01/02, Đề 20241, Đề 18, Đề 19 — giúp bạn giữ trọn điểm từng câu",
    estMin: 6,
    exRefs: [],
    content: `
      <div class="lecture-lead">
        <div class="lecture-lead-title">🛡️ 80% câu mất điểm oan là do dính đúng 1 trong 12 cái bẫy này!</div>
        <p>Trước khi bước vào làm 5 đề thi thử 15 câu, hãy lướt qua 12 cái bẫy kinh điển dưới đây để luyện mắt nhìn thấu ý đồ gài bẫy của người ra đề PH1121!</p>
      </div>

      <div class="grid-2">
        <div>
          <div class="callout callout-trap"><div class="callout-title">Bẫy #1: Thấy E = 0 trong kim loại rồi suy ra V = 0!</div>Bên trong kim loại cân bằng tĩnh điện thì E = 0, nhưng cả khối đẳng thế với <b>V_trong = V_vỏ = kQ/R ≠ 0</b>!</div>
          <div class="callout callout-trap"><div class="callout-title">Bẫy #2: Đổi sai đơn vị diện tích (mm², cm²)</div>1 mm² = 10⁻⁶ m² (không phải 10⁻³!); 1 cm² = 10⁻⁴ m² (không phải 10⁻²!). Sai một bước là lệch đáp án 100 lần!</div>
          <div class="callout callout-trap"><div class="callout-title">Bẫy #3: Quên đảo chiều lực lên ELECTRON (q &lt; 0)</div>• Electron chịu lực điện ngược chiều E⃗.<br/>• Electron chịu lực Lorentz <b>ngược chiều ngón cái tay trái</b>!</div>
          <div class="callout callout-trap"><div class="callout-title">Bẫy #4: Tính góc Từ thông Φ_m (mặt khung vs pháp tuyến)</div>Công thức Φ_m = BS·cos α dùng góc với pháp tuyến n⃗. Nếu đề ghi 'hợp với mặt phẳng khung góc 30°' phải bấm <b>cos 60°</b>!</div>
          <div class="callout callout-trap"><div class="callout-title">Bẫy #5: Nhầm chỉ số R₁ / R₂ khi nối 2 quả cầu (Đề 20241!)</div>Nối dây khiến q₁' = (q₁+q₂)·R₁/(R₁+R₂) — cầu TO giữ nhiều điện hơn, nhưng cầu NHỎ có mật độ σ ∝ 1/R đặc hơn!</div>
          <div class="callout callout-trap"><div class="callout-title">Bẫy #6: Nhầm Còn nguồn (U=const) với Ngắt nguồn (Q=const)</div>Còn nguồn dùng W = ½CU². Ngắt nguồn dùng W = Q²/(2C). Kéo bản tụ xa ra: còn pin thì W giảm 2, ngắt pin thì W tăng 2!</div>
        </div>
        <div>
          <div class="callout callout-trap"><div class="callout-title">Bẫy #7: Ngược dấu Công lực điện và Công lực từ</div>• Điện trường: A_điện = q(<b>V₁ − V₂</b>) (Đầu trừ Cuối).<br/>• Từ trường: A_từ = I(<b>Φ₂ − Φ₁</b>) (Sau trừ Đầu).</div>
          <div class="callout callout-trap"><div class="callout-title">Bẫy #8: Vị trí E = 0 của hai điện tích điểm</div>Cùng dấu ⇒ nằm GIỮA hai điện tích. Trái dấu ⇒ nằm NGOÀI đoạn nối, gần điện tích bé hơn về trị tuyệt đối!</div>
          <div class="callout callout-trap"><div class="callout-title">Bẫy #9: Cộng đại số độ lớn thay vì cộng Véc-tơ</div>Cường độ E⃗ và Cảm ứng từ B⃗ bắt buộc cộng theo quy tắc hình bình hành (Pythagore √ hoặc 2cos(α/2)). Chỉ có V mới cộng đại số!</div>
          <div class="callout callout-trap"><div class="callout-title">Bẫy #10: Thêm lõi từ μ vào ống dây (H vs B)</div>Cường độ từ trường H = nI <b>HOÀN TOÀN KHÔNG ĐỔI</b> khi đưa lõi μ vào; chỉ có B = μ₀μH mới tăng gấp μ lần!</div>
          <div class="callout callout-trap"><div class="callout-title">Bẫy #11: Tính nhầm Công lực Lorentz A ≠ 0 khi quay tròn</div>Dù lực Lorentz f_L khá lớn, do F⃗_L ⊥ v⃗ mọi điểm nên công lực Lorentz luôn bằng <b>0 J</b>!</div>
          <div class="callout callout-trap"><div class="callout-title">Bẫy #12: Vỏ cầu nối đất &amp; Dây trụ rỗng</div>• Vỏ cầu bọc +q nối đất ⇒ trong −q, ngoài = 0.<br/>• Dây trụ rỗng mang dòng ở vỏ ⇒ lõi rỗng bên trong có H = B = 0!</div>
        </div>
      </div>
    `
  }
];
