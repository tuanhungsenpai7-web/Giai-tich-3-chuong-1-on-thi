// Bộ Đề Thi Thử Giữa Kì PH1121 Phần 1: Đề #1 (2025-1 Mã 01), Đề #2 (2025-1 Mã 02), Đề #3 (Tinh Hoa 20241 + Đề 18)
window.PH = window.PH || {};

window.PH.EXAMS_PART1 = [
  {
    id: "E1",
    title: "Đề #1: Đề Chính Thức 2025-1 PH1121 (Mã đề 01)",
    badge: "Đề Thi Thật 100%",
    durationMin: 30,
    desc: "Khôi phục nguyên bản 15 câu Đề kiểm tra giữa kì chính thức K69/K70 năm học 2025-1 Mã đề 01 (Chuẩn hằng số π=3,14; ε₀=8,86·10⁻¹²; μ₀=4π·10⁻⁷).",
    questions: [
      {
        source: "2025-1 Mã 01 - Câu 1",
        chapter: 1,
        slideId: "S1-1",
        slideTitle: "1.1 Định luật Coulomb",
        miniTestId: "MT1A",
        formulaOrigin: `Từ <b>Slide 1.1</b> — Định luật Coulomb trong điện môi/chân không (ε = 1; k = ${FR("1", "4πε₀")} ≈ 9·10⁹ N·m²/C²): ${SOLEQ(`F = ${FR("|q₁·q₂|", "4πεε₀·r²")} = ${FR("k·|q₁·q₂|", "ε·r²")}`)}`,
        mentalModel: "F = k|q₁q₂|/r² (chân không ε = 1, nhớ đổi cm → m).",
        question: "Hai điện tích điểm q₁ = 4·10⁻⁸ C và q₂ = −2·10⁻⁸ C đặt cách nhau r = 5 cm trong chân không. Độ lớn lực tương tác tĩnh điện giữa chúng là:",
        options: ["1,44·10⁻³ N", "2,88·10⁻³ N", "5,76·10⁻³ N", "1,15·10⁻³ N"],
        correct: 1,
        solution: `<b>Bước 1 — Đổi đơn vị SI:</b><br/>r = 5 cm = 0,05 m ⇒ r² = 2,5·10⁻³ m².<br/><b>Bước 2 — Thay vào định luật Coulomb:</b>${SOLEQ(`F = ${FR("9·10⁹ · |4·10⁻⁸ · (−2·10⁻⁸)|", "0,05²")} = ${FR("7,2·10⁻⁶", "2,5·10⁻³")} = 2,88·10⁻³ N`)}<i>(Nếu bấm theo ε₀ = 8,86·10⁻¹² cho 2,876·10⁻³ N ≈ 2,88·10⁻³ N ⇒ Chọn B).</i>`,
        trap: "Chọn 1,44·10⁻³ N là chia nhầm thêm 2 hoặc lấy r² sai; 1,15·10⁻³ là chia r không bình phương sai bậc."
      },
      {
        source: "2025-1 Mã 01 - Câu 2",
        chapter: 1,
        slideId: "S1-6",
        slideTitle: "1.6 Ứng dụng O–G Mặt phẳng vô hạn",
        miniTestId: "MT1C",
        formulaOrigin: `Từ <b>Slide 1.6</b> — Áp dụng Định lý O–G cho mặt trụ Gauss xuyên qua mặt phẳng vô hạn tích điện đều mật độ σ thu được điện trường ĐỀU: ${SOLEQ(`E = ${FR("σ", "2εε₀")}`)}`,
        mentalModel: "Mặt phẳng rộng vô hạn tạo điện trường ĐỀU E = σ/(2ε₀), không phụ thuộc khoảng cách 10 cm.",
        question: "Một mặt phẳng vô hạn tích điện đều với mật độ điện mặt σ = 1,772·10⁻⁸ C/m² đặt trong chân không. Cường độ điện trường do mặt phẳng này gây ra tại điểm cách nó 10 cm là:",
        options: ["2 000 V/m", "500 V/m", "1 000 V/m", "100 V/m"],
        correct: 2,
        solution: `Do mặt phẳng tích điện rộng vô hạn nên điện trường tại mọi điểm đều như nhau (không phụ thuộc khoảng cách r = 10 cm):${SOLEQ(`E = ${FR("σ", "2ε₀")} = ${FR("1,772·10⁻⁸", "2 · 8,86·10⁻¹²")} = 1 000 V/m`)}⇒ Chọn đáp án C.`,
        trap: "Chọn 2 000 V/m là quên chia hệ số 2 ở mẫu số (nhầm sang bản kim loại phẳng!)."
      },
      {
        source: "2025-1 Mã 01 - Câu 3",
        chapter: 1,
        slideId: "S1-8",
        slideTitle: "1.8 Tính Điện thế V",
        miniTestId: "MT1D",
        formulaOrigin: `Từ <b>Slide 1.8</b> — Điện thế do điện tích điểm Q gây ra ở khoảng cách r (gốc điện thế V_∞ = 0): ${SOLEQ(`V = ${FR("Q", "4πεε₀·r")} = ${FR("k·Q", "ε·r")}`)}`,
        mentalModel: "V = kQ/r (CHÚ Ý: r bậc 1, KHÔNG bình phương!).",
        question: "Điện thế tại một điểm M trong điện trường của một điện tích điểm Q = 5·10⁻⁹ C cách điện tích một khoảng 10 cm là (gốc điện thế ở vô cùng):",
        options: ["900 V", "450 V", "4 500 V", "225 V"],
        correct: 1,
        solution: `Đổi đơn vị: r = 10 cm = 0,1 m.<br/>Thay vào công thức điện thế (r bậc 1):${SOLEQ(`V = ${FR("k·Q", "r")} = ${FR("9·10⁹ · 5·10⁻⁹", "0,1")} = 450 V`)}<i>(Dùng ε₀ = 8,86·10⁻¹² thu được 449,3 V ≈ 450 V ⇒ Chọn B).</i>`,
        trap: "Chọn 4 500 V là bình phương nhầm r = 0,1² thành E = 4 500 V/m thay vì V!"
      },
      {
        source: "2025-1 Mã 01 - Câu 4",
        chapter: 2,
        slideId: "S2-4",
        slideTitle: "2.4 Năng lượng tụ điện",
        miniTestId: "MT2",
        formulaOrigin: `Từ <b>Slide 2.4</b> — Công tích tụ điện lượng dW = u·dq = (q/C) dq tích phân từ 0 đến Q cho năng lượng điện trường trong tụ: ${SOLEQ(`W = ${FR("1", "2")}C·U² = ${FR("Q²", "2C")} = ${FR("1", "2")}Q·U`)}`,
        mentalModel: "W = ½CU² (đổi μF = 10⁻⁶ F).",
        question: "Một tụ điện phẳng có điện dung C = 20 μF được tích điện ở hiệu điện thế U = 100 V. Năng lượng điện trường dự trữ trong tụ điện là:",
        options: ["0,2 J", "2,0 J", "0,01 J", "0,1 J"],
        correct: 3,
        solution: `Đổi đơn vị: C = 20 μF = 20·10⁻⁶ F.<br/>Năng lượng dự trữ trong tụ:${SOLEQ(`W = ${FR("1", "2")}C·U² = ${FR("1", "2")} · (20·10⁻⁶) · 100² = 10⁻⁵ · 10⁴ = 0,1 J`)}⇒ Chọn đáp án D.`,
        trap: "Chọn 0,2 J là quên hệ số 1/2!"
      },
      {
        source: "2025-1 Mã 01 - Câu 5",
        chapter: 1,
        slideId: "S1-7",
        slideTitle: "1.7 Công lực điện A = qEd",
        miniTestId: "MT1D",
        formulaOrigin: `Từ <b>Slide 1.7</b> — Công của lực tĩnh điện trong điện trường ĐỀU khi q dịch chuyển quãng đường hình chiếu d dọc chiều đường sức: ${SOLEQ(`A = q·E⃗·d⃗ = q·E·d`)}`,
        mentalModel: "Công A = qEd PHẢI giữ nguyên dấu âm của q!",
        question: "Công của lực điện trường làm dịch chuyển một điện tích q = −2 μC dọc theo đường sức điện trường một đoạn d = 5 cm trong điện trường đều E = 1 000 V/m là:",
        options: ["10⁻⁴ J", "−10⁻⁴ J", "2·10⁻⁴ J", "−2·10⁻⁴ J"],
        correct: 1,
        solution: `Đổi đơn vị: q = −2·10⁻⁶ C; d = 5 cm = 0,05 m.<br/>Giữ nguyên dấu đại số của điện tích q khi tính công:${SOLEQ(`A = q·E·d = (−2·10⁻⁶) · 1 000 · 0,05 = −10⁻⁴ J`)}⇒ Chọn đáp án B.`,
        trap: "Bỏ dấu âm của q sẽ chọn nhầm đáp án A (+10⁻⁴ J)!"
      },
      {
        source: "2025-1 Mã 01 - Câu 6",
        chapter: 3,
        slideId: "S3-2",
        slideTitle: "3.2 Biot–Savart dây thẳng dài",
        miniTestId: "MT3A",
        formulaOrigin: `Từ <b>Slide 3.2</b> — Định luật Biot–Savart cho đoạn dây thẳng vô hạn (θ₁ = θ₂ = 90°) đặt trong không khí (μ = 1): ${SOLEQ(`B = ${FR("μ₀·I", "2πr")} = 2·10⁻⁷·${FR("I", "r")}`)}`,
        mentalModel: "B = 2·10⁻⁷ · I / r (dây thẳng dài vô hạn không khí).",
        question: "Một dây dẫn thẳng dài vô hạn đặt trong không khí có dòng điện I = 10 A chạy qua. Độ lớn cảm ứng từ tại điểm cách dây dẫn 4 cm là:",
        options: ["2·10⁻⁵ T", "5·10⁻⁵ T", "4·10⁻⁵ T", "2,5·10⁻⁵ T"],
        correct: 1,
        solution: `Đổi đơn vị: r = 4 cm = 0,04 m.<br/>Thay vào công thức cảm ứng từ của dây dẫn thẳng dài vô hạn:${SOLEQ(`B = 2·10⁻⁷·${FR("I", "r")} = 2·10⁻⁷·${FR("10", "0,04")} = 5·10⁻⁵ T`)}⇒ Chọn đáp án B.`,
        trap: "Chọn 2,5·10⁻⁵ T là quên nhân 2 (dùng nhầm 10⁻⁷·I/r)."
      },
      {
        source: "2025-1 Mã 01 - Câu 7",
        chapter: 3,
        slideId: "S3-7",
        slideTitle: "3.7 Lực Lorentz",
        miniTestId: "MT3C",
        formulaOrigin: `Từ <b>Slide 3.7</b> — Lực Lorentz tác dụng lên hạt mang điện q chuyển động với vận tốc v⃗ trong từ trường B⃗: ${SOLEQ(`f⃗_L = q[v⃗ × B⃗]  ⇒  f_L = |q|·v·B·sin α`)}`,
        mentalModel: "f_L = |q|vB sin 90°.",
        question: "Một hạt proton chuyển động với vận tốc v = 2·10⁶ m/s vào trong từ trường đều B = 0,5 T theo phương vuông góc với đường sức từ. Lực Lorentz tác dụng lên proton có độ lớn là (q_p = 1,6·10⁻¹⁹ C):",
        options: ["3,2·10⁻¹³ N", "1,6·10⁻¹³ N", "1,6·10⁻¹² N", "8,0·10⁻¹⁴ N"],
        correct: 1,
        solution: `Với α = (v⃗, B⃗) = 90° (sin 90° = 1):${SOLEQ(`f_L = |q_p|·v·B·sin 90° = 1,6·10⁻¹⁹ · 2·10⁶ · 0,5 · 1 = 1,6·10⁻¹³ N`)}⇒ Chọn đáp án B.`,
        trap: "Chọn 3,2·10⁻¹³ N là quên nhân B = 0,5."
      },
      {
        source: "2025-1 Mã 01 - Câu 8",
        chapter: 2,
        slideId: "S2-1",
        slideTitle: "2.1 Vật dẫn cân bằng tĩnh điện",
        miniTestId: "MT2",
        formulaOrigin: `Từ <b>Slide 2.1</b> — Tính chất 1 của vật dẫn cân bằng tĩnh điện: bên trong khối dẫn không còn sự chuyển dời có hướng của hạt tải điện nên cường độ điện trường triệt tiêu: ${SOLEQ(`E⃗_trong = 0⃗   (với mọi r < R)`)}`,
        mentalModel: "Bên trong quả cầu KIM LOẠI (r < R), E = 0 lập tức!",
        question: "Trong chân không, một quả cầu kim loại bán kính R = 10 cm được tích điện Q = 2·10⁻⁹ C. Cường độ điện trường tại điểm cách tâm quả cầu 5 cm là:",
        options: ["7 200 V/m", "3 600 V/m", "0 V/m", "1 800 V/m"],
        correct: 2,
        solution: `So sánh bán kính khảo sát với bán kính quả cầu kim loại: r = 5 cm < R = 10 cm.<br/>⇒ Điểm nằm <b>BÊN TRONG</b> quả cầu kim loại cân bằng tĩnh điện nên:<br/><b>E = 0 V/m</b> ⇒ Chọn đáp án C.`,
        trap: "Chọn 7 200 V/m là thay mù quáng r = 0,05 m vào công thức ngoài quả cầu kQ/r²!"
      },
      {
        source: "2025-1 Mã 01 - Câu 9",
        chapter: 3,
        slideId: "S3-6",
        slideTitle: "3.6 Tương tác 2 dây song song",
        miniTestId: "MT3C",
        formulaOrigin: `Từ <b>Slide 3.6</b> — Áp dụng Biot–Savart của dây 1 rồi thế vào lực Ampere lên đoạn chiều dài l của dây 2: ${SOLEQ(`${FR("F", "l")} = ${FR("μ₀·I₁·I₂", "2πd")} = 2·10⁻⁷·${FR("I₁·I₂", "d")}`)}`,
        mentalModel: "F/l = 2·10⁻⁷ · I₁I₂ / d.",
        question: "Hai dòng điện thẳng dài vô hạn đặt song song cách nhau 20 cm trong không khí, dòng điện chạy cùng chiều và có cùng cường độ I₁ = I₂ = 5 A. Lực tương tác từ trên một đơn vị chiều dài giữa hai dây là:",
        options: ["5·10⁻⁵ N/m", "2,5·10⁻⁵ N/m", "10⁻⁵ N/m", "2·10⁻⁵ N/m"],
        correct: 1,
        solution: `Đổi đơn vị: d = 20 cm = 0,20 m.<br/>Lực tương tác trên 1 mét chiều dài (l = 1 m):${SOLEQ(`${FR("F", "l")} = 2·10⁻⁷·${FR("I₁·I₂", "d")} = 2·10⁻⁷·${FR("5 · 5", "0,20")} = 2,5·10⁻⁵ N/m`)}⇒ Chọn đáp án B.`,
        trap: "Chọn 5·10⁻⁵ N/m là chia nhầm cho 0,1 hoặc dùng hệ số sai 4·10⁻⁷."
      },
      {
        source: "2025-1 Mã 01 - Câu 10",
        chapter: 3,
        slideId: "S3-6",
        slideTitle: "3.6 Lực từ lên đoạn dây",
        miniTestId: "MT3C",
        formulaOrigin: `Từ <b>Slide 3.6</b> — Định luật Ampere về lực từ tác dụng lên đoạn dây thẳng dài l đặt trong từ trường đều B⃗: ${SOLEQ(`F = B·I·l·sin α`)}`,
        mentalModel: "F = B·I·l·sin α.",
        question: "Một đoạn dây dẫn thẳng dài l = 20 cm có dòng điện I = 5 A chạy qua, đặt trong từ trường đều B = 0,1 T. Góc giữa dây dẫn và đường sức từ là 30°. Lực từ tác dụng lên đoạn dây là:",
        options: ["0,1 N", "0,025 N", "0,05 N", "0,2 N"],
        correct: 2,
        solution: `Đổi đơn vị: l = 20 cm = 0,20 m.<br/>Thay vào công thức lực từ Ampere:${SOLEQ(`F = B·I·l·sin 30° = 0,1 · 5 · 0,20 · 0,5 = 0,05 N`)}⇒ Chọn đáp án C.`,
        trap: "Chọn 0,1 N là quên nhân sin 30° = 0,5."
      },
      {
        source: "2025-1 Mã 01 - Câu 11",
        chapter: 1,
        slideId: "S1-8",
        slideTitle: "1.8 Điện thế đĩa tròn",
        miniTestId: "MT1D",
        formulaOrigin: `Từ <b>Slide 1.8 &amp; BT 1.29</b> — Công thức điện thế trên trục đĩa tròn tích điện đều là V(h) = ${FR("σ", "2ε₀")}(${SQ("R² + h²")} − h). Đặt tại tâm đĩa (h = 0) thu được: ${SOLEQ(`V₀ = ${FR("σ·R", "2ε₀")}`)}`,
        mentalModel: "Tại tâm đĩa tròn: V₀ = σR / (2ε₀).",
        question: "Một đĩa tròn bán kính R = 3 cm tích điện đều với mật độ điện mặt σ = 10⁻⁸ C/m² đặt trong chân không. Điện thế tại tâm của đĩa tròn là (gốc điện thế ở vô cùng):",
        options: ["33,9 V", "16,9 V", "54,2 V", "8,5 V"],
        correct: 1,
        solution: `Đổi R = 3 cm = 0,03 m và dùng ε₀ = 8,86·10⁻¹² C²/(N·m²):${SOLEQ(`V₀ = ${FR("σ·R", "2ε₀")} = ${FR("10⁻⁸ · 0,03", "2 · 8,86·10⁻¹²")} = ${FR("3·10⁻¹⁰", "1,772·10⁻¹¹")} ≈ 16,93 V ≈ 16,9 V`)}⇒ Chọn đáp án B.`,
        trap: "Chọn 33,9 V là thiếu hệ số 2 ở mẫu; 8,5 V là chia thêm 2."
      },
      {
        source: "2025-1 Mã 01 - Câu 12",
        chapter: 1,
        slideId: "S1-3",
        slideTitle: "1.3 Nửa vòng tròn tích điện đều",
        miniTestId: "MT1B",
        formulaOrigin: `Từ <b>Slide 1.3 &amp; BT 1.9</b> — Chia nửa đường tròn bán kính R (dài L = πR, λ = ${FR("Q", "πR")}) thành các phần tử dl = R dα rồi tích phân dE·cos α từ −${FR("π", "2")} đến +${FR("π", "2")}: ${SOLEQ(`E_O = ${FR("λ", "2πε₀R")} = ${FR("Q", "2π²ε₀R²")} = ${FR("2kQ", "πR²")}`)}`,
        mentalModel: "E_O = 2kQ / (πR²).",
        question: "Một thanh mảnh uốn thành nửa đường tròn bán kính R = 10 cm, tích điện đều với tổng điện tích Q = 2·10⁻⁹ C đặt trong chân không. Cường độ điện trường tại tâm của nửa đường tròn có độ lớn là:",
        svg: SVG(`
          <path d="M 125 20 A 48 48 0 0 0 125 116" fill="none" stroke="#dc2626" stroke-width="3.2"/>
          <line x1="45" y1="68" x2="255" y2="68" stroke="#94a3b8" stroke-dasharray="4,2"/>
          <circle cx="125" cy="68" r="4" fill="#0f172a"/>
          <text x="116" y="84" text-anchor="end" font-size="11.5" font-weight="800">O</text>
          <line x1="125" y1="68" x2="92" y2="34" stroke="#475569" stroke-width="1.4"/>
          <text x="98" y="54" text-anchor="end" font-size="11" font-weight="700">R</text>
          <line x1="125" y1="68" x2="205" y2="68" stroke="#2563eb" stroke-width="2.6" marker-end="url(#exE1Q12)"/>
          <text x="212" y="72" font-size="11.5" font-weight="800" fill="#2563eb">E⃗_O = 2kQ/(πR²)</text>
          <defs><marker id="exE1Q12" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#2563eb"/></marker></defs>
        `, 325, 132, "Nửa vòng tròn điện tích Q, bán kính R = 10 cm"),
        options: ["1 148 V/m", "574 V/m", "2 296 V/m", "900 V/m"],
        correct: 0,
        solution: `Đổi R = 10 cm = 0,10 m.<br/>Áp dụng công thức cho nửa đường tròn tích điện đều:${SOLEQ(`E_O = ${FR("Q", "2π²ε₀R²")} = ${FR("2·10⁻⁹", "2 · 3,14² · 8,86·10⁻¹² · 0,10²")} ≈ 1 144 V/m  (dùng k = 9·10⁹ cho 1 146,5 V/m)`)}Khớp gần nhất phương án A (1 148 V/m).`,
        trap: "Chọn 574 V/m là thiếu hệ số 2 từ tích phân cosα dα từ −π/2 đến π/2!"
      },
      {
        source: "2025-1 Mã 01 - Câu 13",
        chapter: 3,
        slideId: "S3-2",
        slideTitle: "3.2 Chồng chất từ trường 2 dây",
        miniTestId: "MT3A",
        formulaOrigin: `Từ <b>Slide 3.2</b> — Nguyên lý chồng chất từ trường cho hai dòng điện thẳng dài vô hạn cách đều trung điểm M đoạn r = a/2: ${SOLEQ(`B₁ = B₂ = 2·10⁻⁷·${FR("I", "r")}   ;     B⃗_M = B⃗₁ + B⃗₂`)}`,
        mentalModel: "Hai dây NGƯỢC CHIỀU ⇒ ở điểm chính giữa B₁ và B₂ CÙNG CHIỀU nên CỘNG ĐÔI!",
        question: "Hai dây dẫn thẳng dài vô hạn đặt song song trong không khí cách nhau khoảng a = 10 cm. Dòng điện chạy trong hai dây ngược chiều nhau và có cùng cường độ I = 10 A. Cảm ứng từ tổng hợp tại điểm nằm trong mặt phẳng chứa hai dây và cách đều hai dây một khoảng 5 cm có độ lớn là:",
        options: ["0 T", "4·10⁻⁵ T", "8·10⁻⁵ T", "2·10⁻⁵ T"],
        correct: 2,
        solution: `<b>Bước 1 — Tính độ lớn thành phần tại trung điểm M (r = 5 cm = 0,05 m):</b>${SOLEQ(`B₁ = B₂ = 2·10⁻⁷·${FR("10", "0,05")} = 4·10⁻⁵ T`)}<b>Bước 2 — Quy tắc nắm tay phải để xác định chiều:</b><br/>Vì hai dòng điện chạy <b>NGƯỢC CHIỀU</b> nhau nên trong vùng nằm giữa hai dây, B⃗₁ và B⃗₂ hướng <b>CÙNG CHIỀU</b> nhau:${SOLEQ(`B_M = B₁ + B₂ = 4·10⁻⁵ + 4·10⁻⁵ = 8·10⁻⁵ T`)}⇒ Chọn đáp án C.`,
        trap: "Khoanh ngay 0 T là cái bẫy lớn nhất của đề (chỉ triệt tiêu khi 2 dòng CÙNG chiều!)."
      },
      {
        source: "2025-1 Mã 01 - Câu 14",
        chapter: 1,
        slideId: "S1-8",
        slideTitle: "1.8 Tăng tốc hạt qua hiệu thế U",
        miniTestId: "MT1D",
        formulaOrigin: `Từ <b>Slide 1.8</b> — Định lý động năng cho hạt mang điện tích q được tăng tốc từ trạng thái nghỉ (v₀ = 0) qua hiệu điện thế U: ${SOLEQ(`${FR("1", "2")}mv² = |q|·U  ⇒  v = ${SQ(FR("2|q|·U", "m"))}`)}`,
        mentalModel: "Định lý động năng: ½mv² = qU ⇒ v = √(2qU/m).",
        question: "Trong công nghệ sơn tĩnh điện, hạt sơn khối lượng m = 10⁻¹⁰ kg tích điện q = 2·10⁻¹³ C được bắn vào vùng điện trường đều giữa súng và bề mặt kim loại với vận tốc đầu coi như bằng 0. Biết hiệu điện thế là 50 kV, bỏ qua trọng lực và sức cản. Vận tốc hạt ngay trước khi đập vào bề mặt là:",
        options: ["10 m/s", "200 m/s", "14,1 m/s", "447 m/s"],
        correct: 2,
        solution: `Đổi đơn vị: U = 50 kV = 50 000 V.<br/>Áp dụng định lý động năng:${SOLEQ(`v = ${SQ(FR("2·q·U", "m"))} = ${SQ(FR("2 · 2·10⁻¹³ · 50 000", "10⁻¹⁰"))} = ${SQ(FR("2·10⁻⁸", "10⁻¹⁰"))} = ${SQ("200")} ≈ 14,14 m/s`)}⇒ Chọn đáp án C.`,
        trap: "Chọn 10 m/s là quên số 2 trong công thức v = √(2qU/m) (√100 = 10)!"
      },
      {
        source: "2025-1 Mã 01 - Câu 15",
        chapter: 3,
        slideId: "S3-2",
        slideTitle: "3.2 Biot–Savart dây tải điện",
        miniTestId: "MT3A",
        formulaOrigin: `Từ <b>Slide 3.2</b> — Cảm ứng từ của đường dây thẳng dài vô hạn không khí B = 2·10⁻⁷·${FR("I", "r")} thỏa mãn điều kiện B ≤ B_max.`,
        mentalModel: "Giải bất phương trình B = 2·10⁻⁷·I/r ≤ 100 μT.",
        question: "Đường dây tải điện thẳng dài mang dòng điện một chiều I = 500 A. Theo quy định an toàn, giới hạn phơi nhiễm từ trường công chúng dưới 100 μT. Để đảm bảo an toàn, khoảng cách tối thiểu từ người dân đến đường dây là:",
        options: ["0,5 m", "1,0 m", "2,0 m", "5,0 m"],
        correct: 1,
        solution: `Đổi đơn vị: B_giới hạn = 100 μT = 100·10⁻⁶ T = 10⁻⁴ T.<br/>Từ điều kiện B = 2·10⁻⁷·${FR("I", "r")} ≤ B_giới hạn suy ra khoảng cách tối thiểu:${SOLEQ(`r_min = 2·10⁻⁷·${FR("I", "B_giới hạn")} = 2·10⁻⁷·${FR("500", "10⁻⁴")} = ${FR("10⁻⁴", "10⁻⁴")} = 1,0 m`)}⇒ Chọn đáp án B.`,
        trap: "Chọn 0,5 m là quên số 2 của công thức μ₀/(2π) = 2·10⁻⁷."
      }
    ]
  },

  {
    id: "E2",
    title: "Đề #2: Đề Chính Thức 2025-1 PH1121 (Mã đề 02)",
    badge: "Đề Thi Thật 100%",
    durationMin: 30,
    desc: "Khôi phục nguyên bản 15 câu Đề chính thức 2025-1 Mã đề 02 (bổ sung Solenoid, Vỏ cầu đồng tâm, Lọc bụi tĩnh điện & Cyclotron). Đã sửa lỗi in trùng A/B câu 12 từ bản giấy.",
    questions: [
      {
        source: "2025-1 Mã 02 - Câu 1",
        chapter: 1,
        slideId: "S0-1",
        slideTitle: "0.1 Hằng số ε₀ vs k trong đề HUST",
        miniTestId: "MT0",
        formulaOrigin: `Từ <b>Slide 0.1 &amp; 1.1</b> — Định luật Coulomb dùng đúng hằng số đề thi HUST (ε₀ = 8,86·10⁻¹²; π = 3,14): ${SOLEQ(`F = ${FR("|q₁·q₂|", "4π·ε₀·r²")}`)}`,
        mentalModel: "Dùng đúng ε₀ = 8,86·10⁻¹² và π = 3,14 cho ra 7,19 N chuẩn xác.",
        question: "Hai điện tích điểm q₁ = 2·10⁻⁶ C và q₂ = −4·10⁻⁶ C đặt cách nhau r = 10 cm trong chân không. Độ lớn lực tương tác giữa chúng là:",
        options: ["720 N", "3,6 N", "7,19 N", "0,72 N"],
        correct: 2,
        solution: `Đổi đơn vị: r = 10 cm = 0,10 m ⇒ r² = 0,01 m².<br/>Tính chính xác theo ε₀ = 8,86·10⁻¹²:${SOLEQ(`F = ${FR("2·10⁻⁶ · 4·10⁻⁶", "4 · 3,14 · 8,86·10⁻¹² · 0,01")} = ${FR("8·10⁻¹²", "1,1128·10⁻¹²")} ≈ 7,189 N ≈ 7,19 N`)}⇒ Chọn đáp án C.`,
        trap: "Chọn 0,72 N là quên bình phương r; chọn 720 N là sai đơn vị cm²."
      },
      {
        source: "2025-1 Mã 02 - Câu 2",
        chapter: 1,
        slideId: "S1-6",
        slideTitle: "1.6 O–G Mặt phẳng vô hạn",
        miniTestId: "MT1C",
        formulaOrigin: `Từ <b>Slide 1.6</b> — Mặt phẳng rộng vô hạn tích điện đều mật độ σ sinh điện trường ĐỀU: ${SOLEQ(`E = ${FR("σ", "2ε₀")}`)}`,
        mentalModel: "Mặt phẳng vô hạn: E = σ/(2ε₀), bất chấp 20 cm hay 2 m!",
        question: "Một mặt phẳng rộng vô hạn tích điện đều mật độ σ = 1,772·10⁻⁸ C/m² đặt trong chân không. Cường độ điện trường tại điểm cách mặt phẳng 20 cm là:",
        options: ["2 000 V/m", "1 000 V/m", "500 V/m", "100 V/m"],
        correct: 1,
        solution: `Do E của mặt phẳng rộng vô hạn không phụ thuộc khoảng cách 20 cm:${SOLEQ(`E = ${FR("σ", "2ε₀")} = ${FR("1,772·10⁻⁸", "2 · 8,86·10⁻¹²")} = 1 000 V/m`)}⇒ Chọn đáp án B.`,
        trap: "Lấy kết quả 1 000 đem chia cho 0,2 hay nhân thêm 2!"
      },
      {
        source: "2025-1 Mã 02 - Câu 3",
        chapter: 1,
        slideId: "S0-1",
        slideTitle: "0.1 & 1.8 Điện thế V (hằng số ε₀)",
        miniTestId: "MT1D",
        formulaOrigin: `Từ <b>Slide 0.1 &amp; 1.8</b> — Công thức điện thế V tại khoảng cách r theo hằng số điện ε₀: ${SOLEQ(`V = ${FR("Q", "4π·ε₀·r")}`)}`,
        mentalModel: "V = Q / (4πε₀r) với ε₀ = 8,86·10⁻¹², π = 3,14.",
        question: "Điện thế tại điểm M trong điện trường của điện tích điểm Q = 5·10⁻⁹ C cách điện tích 10 cm là (gốc ở vô cùng):",
        options: ["449 V", "900 V", "4 500 V", "45 V"],
        correct: 0,
        solution: `Đổi r = 10 cm = 0,10 m.<br/>Bấm với cặp hằng số HUST (π = 3,14; ε₀ = 8,86·10⁻¹²):${SOLEQ(`V = ${FR("5·10⁻⁹", "4 · 3,14 · 8,86·10⁻¹² · 0,10")} = ${FR("5·10⁻⁹", "1,1128·10⁻¹¹")} ≈ 449,3 V ≈ 449 V`)}⇒ Chọn đáp án A.`,
        trap: "Bấm máy thấy 449,3 không hoảng hốt (chính vì đề dùng ε₀ = 8,86·10⁻¹² thay cho k = 9·10⁹)!"
      },
      {
        source: "2025-1 Mã 02 - Câu 4",
        chapter: 2,
        slideId: "S2-4",
        slideTitle: "2.4 Năng lượng tụ điện",
        miniTestId: "MT2",
        formulaOrigin: `Từ <b>Slide 2.4</b> — Năng lượng điện trường dự trữ trong tụ điện: ${SOLEQ(`W = ${FR("1", "2")}C·U²`)}`,
        mentalModel: "W = ½CU².",
        question: "Một tụ điện phẳng có điện dung C = 50 μF được tích điện ở hiệu điện thế U = 20 V. Năng lượng điện trường dự trữ trong tụ điện là:",
        options: ["0,10 mJ", "0,02 J", "0,01 J", "1 J"],
        correct: 2,
        solution: `Đổi đơn vị: C = 50 μF = 50·10⁻⁶ F.<br/>Áp dụng công thức năng lượng tụ:${SOLEQ(`W = ${FR("1", "2")} · 50·10⁻⁶ · 20² = 2,5·10⁻⁵ · 400 = 0,01 J`)}<i>(Ghi chú: đề giấy gốc 2025-1 Mã 02 Câu 4 in nhầm phương án A là 10 mJ — tức cũng bằng 0,01 J — ở đây chỉnh A thành 0,10 mJ để tránh trùng đáp án ⇒ Chọn C).</i>`,
        trap: "Nhầm 10⁻⁶ với 10⁻³ hoặc quên bình phương U = 20 V!"
      },
      {
        source: "2025-1 Mã 02 - Câu 5",
        chapter: 1,
        slideId: "S1-7",
        slideTitle: "1.7 Công lực điện",
        miniTestId: "MT1D",
        formulaOrigin: `Từ <b>Slide 1.7</b> — Công dịch chuyển trong điện trường đều dọc theo đường sức: ${SOLEQ(`A = q·E·d`)}`,
        mentalModel: "q dương chạy xuôi đường sức ⇒ Công DƯƠNG.",
        question: "Một điện tích q = 2·10⁻⁶ C di chuyển dọc theo đường sức của điện trường đều E = 1 000 V/m một đoạn d = 5 cm. Công của lực điện trường là:",
        options: ["10⁻⁴ J", "2·10⁻⁴ J", "10⁻³ J", "0,1 J"],
        correct: 0,
        solution: `Đổi d = 5 cm = 0,05 m.<br/>Thay vào biểu thức công:${SOLEQ(`A = q·E·d = 2·10⁻⁶ · 1 000 · 0,05 = 10⁻⁴ J`)}⇒ Chọn đáp án A.`,
        trap: "Quên đổi 5 cm → 0,05 m."
      },
      {
        source: "2025-1 Mã 02 - Câu 6",
        chapter: 3,
        slideId: "S3-2",
        slideTitle: "3.2 Biot–Savart dây thẳng",
        miniTestId: "MT3A",
        formulaOrigin: `Từ <b>Slide 3.2</b> — Cảm ứng từ của dây dẫn thẳng dài vô hạn không khí: ${SOLEQ(`B = ${FR("μ₀·I", "2πr")} = 2·10⁻⁷·${FR("I", "r")}`)}`,
        mentalModel: "B = 2·10⁻⁷ · I / r.",
        question: "Dòng điện thẳng dài vô hạn có cường độ I = 10 A đặt trong không khí. Độ lớn cảm ứng từ tại điểm cách dây dẫn 5 cm là:",
        options: ["4·10⁻⁵ T", "2·10⁻⁵ T", "4π·10⁻⁵ T", "10⁻⁵ T"],
        correct: 0,
        solution: `Đổi r = 5 cm = 0,05 m:${SOLEQ(`B = 2·10⁻⁷·${FR("10", "0,05")} = 4·10⁻⁵ T`)}⇒ Chọn đáp án A.`,
        trap: "Chọn 4π·10⁻⁵ T là quên rút gọn π với mẫu 2πr!"
      },
      {
        source: "2025-1 Mã 02 - Câu 7",
        chapter: 3,
        slideId: "S3-7",
        slideTitle: "3.7 Lực Lorentz",
        miniTestId: "MT3C",
        formulaOrigin: `Từ <b>Slide 3.7</b> — Lực Lorentz tác dụng lên điện tích chuyển động vuông góc đường sức: ${SOLEQ(`f_L = |q|·v·B·sin 90° = |q|·v·B`)}`,
        mentalModel: "f_L = e·v·B.",
        question: "Một hạt proton bay vào trong từ trường đều B = 0,1 T với vận tốc v = 2·10⁶ m/s theo phương vuông góc đường sức. Lực Lorentz tác dụng lên proton có độ lớn là:",
        options: ["1,6·10⁻¹⁴ N", "3,2·10⁻¹⁴ N", "3,2·10⁻¹³ N", "1,6·10⁻¹³ N"],
        correct: 1,
        solution: `Thay q_p = +1,60·10⁻¹⁹ C vào công thức lực Lorentz:${SOLEQ(`f_L = 1,60·10⁻¹⁹ · 2·10⁶ · 0,1 = 3,2·10⁻¹⁴ N`)}⇒ Chọn đáp án B.`,
        trap: "Nhầm bậc 10 thành 3,2·10⁻¹³ N."
      },
      {
        source: "2025-1 Mã 02 - Câu 8",
        chapter: 2,
        slideId: "S2-1",
        slideTitle: "2.1 Vật dẫn cân bằng",
        miniTestId: "MT2",
        formulaOrigin: `Từ <b>Slide 2.1</b> — Bên trong vật dẫn cân bằng tĩnh điện, mọi điểm đều không có điện trường: ${SOLEQ(`E_trong = 0   (r < R)`)}`,
        mentalModel: "Bên trong vật dẫn kim loại: E = 0!",
        question: "Một quả cầu kim loại bán kính R = 20 cm tích điện Q = 4·10⁻⁸ C. Cường độ điện trường tại điểm cách tâm quả cầu 10 cm là:",
        options: ["36 000 V/m", "18 000 V/m", "9 000 V/m", "0 V/m"],
        correct: 3,
        solution: `Do r = 10 cm < R = 20 cm, điểm khảo sát nằm <b>BÊN TRONG</b> khối kim loại cân bằng tĩnh điện:<br/>⇒ <b>E = 0 V/m</b> ⇒ Chọn đáp án D.`,
        trap: "Tính thẳng 9·10⁹·4·10⁻⁸ / 0,1² = 36 000 V/m mà không kiểm tra điều kiện r < R!"
      },
      {
        source: "2025-1 Mã 02 - Câu 9",
        chapter: 3,
        slideId: "S3-6",
        slideTitle: "3.6 Lực 2 dây song song",
        miniTestId: "MT3C",
        formulaOrigin: `Từ <b>Slide 3.6</b> — Lực từ trên đoạn dài l giữa hai dòng thẳng song song đặt cách nhau d: ${SOLEQ(`F = 2·10⁻⁷·${FR("I₁·I₂·l", "d")}`)}`,
        mentalModel: "F/l = 2·10⁻⁷ · I₁I₂ / d.",
        question: "Hai dây dẫn thẳng dài song song cách nhau 20 cm trong không khí, có dòng điện cùng chiều I₁ = I₂ = 5 A chạy qua. Lực từ tác dụng lên mỗi mét chiều dài của dây là:",
        options: ["2,5·10⁻⁵ N", "5·10⁻⁵ N", "10⁻⁵ N", "2·10⁻⁵ N"],
        correct: 0,
        solution: `Với l = 1 m và d = 0,20 m:${SOLEQ(`F = 2·10⁻⁷·${FR("5 · 5 · 1", "0,20")} = 2,5·10⁻⁵ N`)}⇒ Chọn đáp án A.`,
        trap: "Dùng sai hệ số 4·10⁻⁷ ra 5·10⁻⁵ N."
      },
      {
        source: "2025-1 Mã 02 - Câu 10",
        chapter: 3,
        slideId: "S3-5",
        slideTitle: "3.5 Ống dây Solenoid (Ampere)",
        miniTestId: "MT3B",
        formulaOrigin: `Từ <b>Slide 3.5</b> — Áp dụng Định lý Ampere cho khung chữ nhật cắt cạnh lòng ống dây thẳng dài (Solenoid) có n = ${FR("N", "l")} vòng/m: ${SOLEQ(`B = μ₀·n·I = μ₀·${FR("N", "l")}·I`)}`,
        mentalModel: "B = μ₀ · (N / l) · I — nhớ đổi l sang mét!",
        question: "Một ống dây dài 50 cm gồm 1 000 vòng dây. Dòng điện chạy qua ống dây là 2 A. Độ lớn cảm ứng từ trong lòng ống dây là:",
        options: ["4π·10⁻³ T", "2π·10⁻³ T", "16π·10⁻⁴ T", "8π·10⁻⁴ T"],
        correct: 2,
        solution: `<b>Bước 1 — Tính mật độ vòng dây n (vòng/m):</b><br/>l = 50 cm = 0,5 m ⇒ n = ${FR("N", "l")} = ${FR("1 000", "0,5")} = 2 000 vòng/m.<br/><b>Bước 2 — Tính cảm ứng từ:</b>${SOLEQ(`B = μ₀·n·I = 4π·10⁻⁷ · 2 000 · 2 = 16π·10⁻⁴ T`)}⇒ Chọn đáp án C.`,
        trap: "Quên chia cho 0,5 ra 8π·10⁻⁴ T, hoặc tính nhầm 16·10⁻⁴ thành 4·10⁻³!"
      },
      {
        source: "2025-1 Mã 02 - Câu 11",
        chapter: 2,
        slideId: "S2-2",
        slideTitle: "2.2 Điện thế vỏ cầu đồng tâm",
        miniTestId: "MT2",
        formulaOrigin: `Từ <b>Slide 2.1 &amp; 2.2</b> — Bên trong vỏ cầu kim loại bán kính R mang điện Q, điện thế có giá trị không đổi bằng ${FR("kQ", "R")}. Do tâm O nằm bên trong cả hai vỏ cầu đồng tâm:${SOLEQ(`V_O = V₁ + V₂ = k·(${FR("Q₁", "R₁")} + ${FR("Q₂", "R₂")})`)}`,
        mentalModel: "Tâm nằm TRONG cả 2 mặt cầu ⇒ V = k(Q₁/R₁ + Q₂/R₂).",
        question: "Hai quả cầu kim loại đồng tâm đặt trong không khí. Quả cầu trong bán kính R₁ = 10 cm tích điện Q₁ = 10⁻⁹ C, quả cầu ngoài bán kính R₂ = 20 cm tích điện Q₂ = 10⁻⁹ C. Điện thế tại tâm của hai quả cầu là:",
        options: ["90 V", "135 V", "45 V", "0 V"],
        correct: 1,
        solution: `Đổi R₁ = 0,10 m; R₂ = 0,20 m.<br/>Cộng đại số điện thế do cả hai mặt cầu gây ra tại tâm O:${SOLEQ(`V_O = 9·10⁹·(${FR("10⁻⁹", "0,10")} + ${FR("10⁻⁹", "0,20")}) = 90 + 45 = 135 V`)}⇒ Chọn đáp án B.`,
        trap: "Khoanh 0 V vì nhầm E_tâm = 0 với điện thế V_O!"
      },
      {
        source: "2025-1 Mã 02 - Câu 12",
        chapter: 3,
        slideId: "S3-3",
        slideTitle: "3.3 Tâm vòng dây tròn",
        miniTestId: "MT3A",
        formulaOrigin: `Từ <b>Slide 3.3</b> — Áp dụng Biot–Savart tại tâm O của vòng dây tròn bán kính R mang dòng I (không khí μ = 1): ${SOLEQ(`B = ${FR("μ₀·I", "2R")}`)}`,
        mentalModel: "Tâm vòng dây: B = μ₀I / (2R).",
        question: "Một vòng dây tròn bán kính R = 5 cm có dòng điện I = 5 A chạy qua. Tại tâm vòng dây, cảm ứng từ có độ lớn là:",
        options: ["2π·10⁻⁵ T", "4π·10⁻⁵ T", "10⁻⁴ T", "2·10⁻⁵ T"],
        correct: 0,
        solution: `Đổi R = 5 cm = 0,05 m.<br/>Thay vào công thức tại tâm vòng dây:${SOLEQ(`B = ${FR("μ₀·I", "2R")} = ${FR("4π·10⁻⁷ · 5", "2 · 0,05")} = ${FR("20π·10⁻⁷", "0,10")} = 2π·10⁻⁵ T`)}<i>(Lưu ý đề giấy gốc Mã 02 in lỗi đánh máy lặp A và B cùng là 2π·10⁻⁵ T ⇒ Chọn A).</i>`,
        trap: "Làm mất hằng số π trong biểu thức tâm vòng dây tròn!"
      },
      {
        source: "2025-1 Mã 02 - Câu 13",
        chapter: 1,
        slideId: "S1-8",
        slideTitle: "1.8 Tăng tốc electron",
        miniTestId: "MT1D",
        formulaOrigin: `Từ <b>Slide 1.8</b> — Định lý động năng tăng tốc từ đứng yên qua hiệu thế U: ${SOLEQ(`${FR("1", "2")}m_e v² = |e|·U  ⇒  v = ${SQ(FR("2eU", "m_e"))}`)}`,
        mentalModel: "v = √(2eU / m_e).",
        question: "Một electron được gia tốc từ trạng thái nghỉ bởi hiệu điện thế U = 100 V trong chân không. Vận tốc của electron sau khi được gia tốc là:",
        options: ["5,93·10⁶ m/s", "2,96·10⁶ m/s", "8,4·10⁵ m/s", "1,18·10⁷ m/s"],
        correct: 0,
        solution: `Thay hằng số electron (e = 1,60·10⁻¹⁹ C; m_e = 9,1·10⁻³¹ kg):${SOLEQ(`v = ${SQ(FR("2 · 1,60·10⁻¹⁹ · 100", "9,1·10⁻³¹"))} ≈ 5,93·10⁶ m/s`)}⇒ Chọn đáp án A.`,
        trap: "Quên khai căn bậc hai hoặc chia đôi ra 2,96·10⁶ m/s."
      },
      {
        source: "2025-1 Mã 02 - Câu 14",
        chapter: 1,
        slideId: "S1-8",
        slideTitle: "1.8 Hạt bay ngang trong tụ phẳng",
        miniTestId: "MT1D",
        formulaOrigin: `Từ <b>Slide 1.8</b> — Chuyển động ném ngang trong tụ điện phẳng: chuyển động đều dọc trục Ox (t = ${FR("L", "v₀")}) kết hợp nhanh dần đều vuông góc bản Oy (a = ${FR("|q|·U", "m·d")}): ${SOLEQ(`y = ${FR("1", "2")}·${FR("|q|·U", "m·d")}·(${FR("L", "v₀")})²`)}`,
        mentalModel: "y = ½ · (qU/(md)) · (L/v₀)².",
        question: "Trong hệ thống lọc bụi tĩnh điện, hạt bụi khối lượng m = 10⁻¹⁰ kg, q = 10⁻¹³ C bay vào giữa hai bản tụ phẳng với v₀ = 10 m/s song song hai bản. Hai bản dài L = 20 cm, cách nhau d = 10 cm, hiệu điện thế 20 kV. Độ lệch theo phương vuông góc bản khi vừa bay ra khỏi tụ là:",
        options: ["4 cm", "2 cm", "8 cm", "10 cm"],
        correct: 0,
        solution: `<b>Bước 1 — Tính gia tốc hướng vào bản &amp; thời gian bay qua tụ:</b><br/>L = 0,2 m; d = 0,1 m; U = 20 000 V.${SOLEQ(`a = ${FR("q·U", "m·d")} = ${FR("10⁻¹³ · 20 000", "10⁻¹⁰ · 0,1")} = 200 m/s²   ;     t = ${FR("L", "v₀")} = ${FR("0,2", "10")} = 0,02 s`)}<b>Bước 2 — Tính độ lệch đứng y:</b>${SOLEQ(`y = ${FR("1", "2")}a·t² = 0,5 · 200 · 0,02² = 0,04 m = 4 cm`)}⇒ Chọn đáp án A.`,
        trap: "Quên hệ số 1/2 làm chọn nhầm 8 cm!"
      },
      {
        source: "2025-1 Mã 02 - Câu 15",
        chapter: 3,
        slideId: "S3-7",
        slideTitle: "3.7 Tần số Cyclotron",
        miniTestId: "MT3C",
        formulaOrigin: `Từ <b>Slide 3.7</b> — Lực Lorentz gây chuyển động tròn chu kì T = ${FR("2πm", "|q|B")}. Tần số cộng hưởng Cyclotron là nghịch đảo của T: ${SOLEQ(`f = ${FR("1", "T")} = ${FR("|q|·B", "2π·m_p")}`)}`,
        mentalModel: "f = e·B / (2π·m_p).",
        question: "Máy gia tốc Cyclotron dùng từ trường đều B = 1,5 T gia tốc proton (m_p = 1,67·10⁻²⁷ kg; e = 1,60·10⁻¹⁹ C). Tần số điện trường xoay chiều duy trì cộng hưởng (tần số Cyclotron) là:",
        options: ["15,2 MHz", "22,9 MHz", "11,5 MHz", "45,8 MHz"],
        correct: 1,
        solution: `Thay khối lượng và điện tích proton vào công thức tần số Cyclotron:${SOLEQ(`f = ${FR("e·B", "2π·m_p")} = ${FR("1,60·10⁻¹⁹ · 1,5", "2 · 3,14 · 1,67·10⁻²⁷")} ≈ 22,88·10⁶ Hz ≈ 22,9 MHz`)}⇒ Chọn đáp án B.`,
        trap: "Quên nhân 2 ở mẫu (2πm) sẽ chọn 45,8 MHz!"
      }
    ]
  },

  {
    id: "E3",
    title: "Đề #3: Tổng Hợp Tinh Hoa PH1121 (20241 GK + Đề Số 18)",
    badge: "Lọc Chuẩn PH1121",
    durationMin: 30,
    desc: "Tuyển chọn 15 câu kinh điển từ Đề GK 20241 & Đề Số 18 GK 20201 (Đã loại câu quả cầu điện môi PH1120, sửa đơn vị eV câu 6, tập trung vào vỏ cầu đồng tâm, tụ trụ/cầu, dây trụ, góc vuông & khung vuông cạnh dây).",
    questions: [
      {
        source: "20241 GK & Đề 18 - Câu 1",
        chapter: 2,
        slideId: "S2-2",
        slideTitle: "2.2 Vỏ cầu đồng tâm đánh số ngược",
        miniTestId: "MT2",
        formulaOrigin: `Từ <b>Slide 2.2</b> — Với 2 vỏ cầu đồng tâm R₂ < r < R₁: Mặt Gauss qua r chỉ bọc vỏ trong Q₂ nên E(r) = ${FR("Q₂", "4πε₀r²")}; còn điện thế cộng cả vỏ trong (ngoài bán kính r) và vỏ ngoài (hằng số trong vỏ R₁): ${SOLEQ(`V(r) = k·(${FR("Q₂", "r")} + ${FR("Q₁", "R₁")})`)}`,
        mentalModel: "CHÚ Ý: R₁ = 8 cm > R₂ = 4 cm! Điểm r = 6 cm nằm giữa 2 vỏ cầu.",
        question: "Cho hai mặt cầu kim loại đồng tâm bán kính R₁ = 8 cm, R₂ = 4 cm mang điện tích Q₁ = −10⁻⁹ C và Q₂ = 3·10⁻⁹ C trong chân không. Cường độ điện trường E và điện thế V tại điểm cách tâm r = 6 cm là:",
        svg: SVG(`
          <circle cx="76" cy="68" r="52" fill="none" stroke="#2563eb" stroke-width="2.4"/>
          <circle cx="76" cy="68" r="38" fill="none" stroke="#059669" stroke-dasharray="4,2" stroke-width="1.8"/>
          <circle cx="76" cy="68" r="24" fill="none" stroke="#dc2626" stroke-width="2.4"/>
          <circle cx="76" cy="68" r="3" fill="#0f172a"/>
          <text x="148" y="42" font-size="11" fill="#dc2626" font-weight="700">R₂ = 4 cm (Mặt trong: Q₂)</text>
          <text x="148" y="68" font-size="11" fill="#059669" font-weight="800">r = 6 cm (Điểm xét)</text>
          <text x="148" y="94" font-size="11" fill="#2563eb" font-weight="700">R₁ = 8 cm (Mặt ngoài: Q₁)</text>
        `, 320, 134, "Cảnh giác: R₁ > R₂ nên r = 6 cm chỉ bọc Q₂"),
        options: ["E = 7 485 V/m; V = 337 V", "E = 7 485 V/m; V = 561 V", "E = 4 998 V/m; V = 337 V", "E = 4 990 V/m; V = 561 V"],
        correct: 0,
        solution: `Vì R₂ = 4 cm < r = 6 cm < R₁ = 8 cm:<br/>• <b>Tính E:</b> Mặt Gauss bán kính r = 0,06 m chỉ bọc điện tích mặt trong Q₂:${SOLEQ(`E = ${FR("Q₂", "4πε₀·r²")} = ${FR("3·10⁻⁹", "4 · 3,14 · 8,86·10⁻¹² · 0,06²")} ≈ 7 488 V/m ≈ 7 485 V/m`)}• <b>Tính V:</b> Cộng thế ngoài vỏ trong và thế hằng trong vỏ ngoài:${SOLEQ(`V = ${FR("1", "4πε₀")}·(${FR("Q₂", "0,06")} + ${FR("Q₁", "0,08")}) ≈ 8,988·10⁹·(${FR("3·10⁻⁹", "0,06")} − ${FR("10⁻⁹", "0,08")}) ≈ 337 V`)}⇒ Chọn đáp án A.`,
        trap: "Cố tình đọc ngược R₁=8 cm là mặt cầu trong sẽ sai hoàn toàn!"
      },
      {
        source: "Đề 18 - Câu 2 (20241 Q10)",
        chapter: 2,
        slideId: "S2-1",
        slideTitle: "2.1 Điện thế 2 quả cầu kim loại",
        miniTestId: "MT2",
        formulaOrigin: `Từ <b>Slide 2.1 &amp; BT 2.3</b> — Do d = 1 m hữu hạn nên điện thế của quả cầu 1 gồm phần tự thân (${FR("kq₁", "R")}) cộng thêm thế tương hỗ từ quả cầu 2 (${FR("kq₂", "d")}): ${SOLEQ(`V₁ = ${FR("1", "4πε₀")}·(${FR("q₁", "R")} + ${FR("q₂", "d")})`)}`,
        mentalModel: "V₁ = k(q₁/R + q₂/d) — phải cộng thêm điện thế do quả cầu kia đặt cách d = 1 m!",
        question: "Hai quả cầu kim loại bán kính R = 5 cm đặt cách nhau d = 1 m trong chân không, q₁ = 5,9·10⁻⁹ C, q₂ = −5,9·10⁻⁹ C. Điện thế của quả cầu thứ nhất là:",
        options: ["100 V", "1 004 V", "2 008 V", "200 V"],
        correct: 1,
        solution: `Đổi R = 0,05 m; d = 1 m.<br/>Tính theo hằng số ε₀ = 8,86·10⁻¹²:${SOLEQ(`V₁ = ${FR("5,9·10⁻⁹", "4 · 3,14 · 8,86·10⁻¹²")}·(${FR("1", "0,05")} − ${FR("1", "1")}) = 53,02 · 19 ≈ 1 007 V`)}<i>(Với ε₀ = 8,85·10⁻¹² và π = 3,1416 cho 1 006 V — gần nhất đáp án B. 1 004 V).</i>`,
        trap: "Quên trừ 1/d (= 1) sẽ bấm ra ~1 060 V thay vì ~1 004–1 007 V."
      },
      {
        source: "Đề 18 - Câu 3",
        chapter: 2,
        slideId: "S2-3",
        slideTitle: "2.3 Chuyển động e trong tụ trụ",
        miniTestId: "MT2",
        formulaOrigin: `Từ <b>Slide 2.3 &amp; BT 2.10</b> — Liên hệ tỉ lệ logarit giữa hiệu thế đoạn [r₁, r₂] và hiệu thế U toàn tụ trụ: ${SOLEQ(`${FR("ΔV", "U")} = ${FR("ln(r₂/r₁)", "ln(R₂/R₁)")}   ;     ΔV = ${FR("m_e v²", "2e")}`)}`,
        mentalModel: "Từ ½m_e v² = e·ΔV tìm ΔV, sau đó dùng tỉ lệ logarit ΔV / U = ln(6/3) / ln(8/2) = ½!",
        question: "Cho một tụ điện hình trụ bán kính 2 bản R₁ = 2 cm, R₂ = 8 cm. Vận tốc một electron sau khi đi theo đường sức từ r₁ = 3 cm đến r₂ = 6 cm là 1,375·10⁷ m/s (v₀ = 0, chân không). Hiệu điện thế U giữa hai bản tụ là:",
        options: ["525 V", "1 575 V", "1 075 V", "2 005 V"],
        correct: 2,
        solution: `<b>Bước 1 — Tính hiệu điện thế ΔV giữa r₁ = 3 cm và r₂ = 6 cm từ động năng:</b>${SOLEQ(`ΔV = ${FR("m_e·v²", "2e")} = ${FR("9,1·10⁻³¹ · (1,375·10⁷)²", "2 · 1,60·10⁻¹⁹")} ≈ 537,6 V`)}<b>Bước 2 — Quy đổi ra hiệu điện thế toàn tụ U:</b>${SOLEQ(`${FR("ΔV", "U")} = ${FR("ln(6/3)", "ln(8/2)")} = ${FR("ln 2", "ln 4")} = ${FR("1", "2")}  ⇒  U = 2·ΔV = 2 · 537,6 ≈ 1 075 V`)}⇒ Chọn đáp án C.`,
        trap: "Khoanh 525 V vì quên bước quy đổi ngược từ ΔV (giữa 3 cm và 6 cm) ra hiệu điện thế U toàn tụ!"
      },
      {
        source: "Đề 18 - Câu 4",
        chapter: 2,
        slideId: "S2-3",
        slideTitle: "2.3 Chuyển động e trong tụ cầu",
        miniTestId: "MT2",
        formulaOrigin: `Từ <b>Slide 2.3 &amp; BT 2.12</b> — Trong tụ cầu đồng tâm, hiệu điện thế tỉ lệ với hiệu nghịch đảo bán kính: ${SOLEQ(`${FR("ΔV", "U")} = ${FR("1/r₂ − 1/r₁", "1/R₁ − 1/R₂")}   ;     v = ${SQ(FR("2e·ΔV", "m_e"))}`)}`,
        mentalModel: "Trong tụ cầu, ΔV / U = (1/2 − 1/3) / (1/1 − 1/4).",
        question: "Cho một tụ điện cầu bán kính 2 bản R₁ = 1 cm, R₂ = 4 cm, hiệu điện thế giữa hai bản U = 4 380 V. Vận tốc electron đi từ r₁ = 3 cm đến r₂ = 2 cm (từ nghỉ) là:",
        options: ["1,25·10⁷ m/s", "1,85·10⁷ m/s", "3,75·10⁷ m/s", "0,65·10⁷ m/s"],
        correct: 1,
        solution: `<b>Bước 1 — Tính ΔV trên đoạn từ r₁ = 3 cm đến r₂ = 2 cm:</b>${SOLEQ(`ΔV = U·${FR("1/2 − 1/3", "1/1 − 1/4")} = 4 380 · ${FR("1/6", "3/4")} = 4 380 · ${FR("2", "9")} ≈ 973,3 V`)}<b>Bước 2 — Tính vận tốc electron từ định lý động năng:</b>${SOLEQ(`v = ${SQ(FR("2 · 1,60·10⁻¹⁹ · 973,3", "9,1·10⁻³¹"))} ≈ 1,85·10⁷ m/s`)}⇒ Chọn đáp án B.`,
        trap: "Dùng công thức logarit của tụ trụ áp sang tụ cầu."
      },
      {
        source: "Đề 18 - Câu 5",
        chapter: 1,
        slideId: "S1-6",
        slideTitle: "1.6 Hiệu điện thế mặt phẳng vô hạn",
        miniTestId: "MT1C",
        formulaOrigin: `Từ <b>Slide 1.6 &amp; 1.7</b> — Điện trường của mặt phẳng rộng vô hạn là đều E = ${FR("σ", "2ε₀")}; hiệu điện thế giữa hai điểm cách r_A, r_B là: ${SOLEQ(`U_AB = E·(r_B − r_A) = ${FR("σ", "2ε₀")}(r_B − r_A)`)}`,
        mentalModel: "U_AB = E · (r_B − r_A) với E = σ / (2ε₀).",
        question: "Một mặt phẳng rộng vô hạn tích điện đều mật độ mặt σ = 3·10⁻⁵ C/m² trong chân không. Hiệu điện thế giữa hai điểm A và B cách mặt phẳng lần lượt r_A = 10 cm, r_B = 20 cm là:",
        options: ["3,74·10⁵ V", "1,17·10⁵ V", "1,69·10⁵ V", "4,20·10⁴ V"],
        correct: 2,
        solution: `<b>Bước 1 — Tính cường độ điện trường đều của mặt phẳng vô hạn:</b>${SOLEQ(`E = ${FR("σ", "2ε₀")} = ${FR("3·10⁻⁵", "2 · 8,86·10⁻¹²")} ≈ 1,693·10⁶ V/m`)}<b>Bước 2 — Tính hiệu điện thế U_AB (r_B − r_A = 0,20 − 0,10 = 0,10 m):</b>${SOLEQ(`U_AB = E·(r_B − r_A) = 1,693·10⁶ · 0,10 ≈ 1,69·10⁵ V`)}⇒ Chọn đáp án C.`,
        trap: "Quên nhân khoảng cách 0,10 m hoặc quên số 2 ở mẫu 2ε₀."
      },
      {
        source: "Đề 18 - Câu 6 (đã chuẩn đơn vị eV)",
        chapter: 1,
        slideId: "S1-7",
        slideTitle: "1.7 Công theo đơn vị eV",
        miniTestId: "MT1D",
        formulaOrigin: `Từ <b>Slide 0.1 &amp; 1.7</b> — Theo định nghĩa eV: 1 hạt điện tích q = +e đi qua hiệu điện thế U (V) thu được công đúng bằng U tính theo đơn vị eV: ${SOLEQ(`A = e·U_AB  (J)  =  U_AB  (eV)`)}`,
        mentalModel: "Khi điện tích bằng +e mà dịch chuyển qua hiệu điện thế U (Vôn) thì công bằng đúng U (eV)!",
        question: "Trong bài toán trên (σ = 3·10⁻⁵ C/m²), công của lực điện khi một hạt proton di chuyển từ A (10 cm) đến B (20 cm) tính theo đơn vị eV là:",
        options: ["3,74·10⁵ eV", "1,17·10⁵ eV", "1,69·10⁵ eV", "4,20·10⁴ eV"],
        correct: 2,
        solution: `Từ câu 5, hiệu điện thế giữa hai điểm là U_AB = 1,69·10⁵ V.<br/>Vì proton mang điện tích đúng bằng +e nên khi dịch chuyển qua hiệu thế U_AB:${SOLEQ(`A = q_p·U_AB = e · 1,69·10⁵ V = 1,69·10⁵ eV`)}<i>(Tương đương 2,71·10⁻¹⁴ J ⇒ Chọn đáp án C).</i>`,
        trap: "Không đổi được mối liên hệ 1 eV = 1·e·(1 V) nên nhân rồi chia mất thời gian."
      },
      {
        source: "20241 GK - Câu 2 & Đề 18 - Câu 8",
        chapter: 1,
        slideId: "S1-8",
        slideTitle: "1.8 Công trên hình chữ nhật",
        miniTestId: "MT1D",
        formulaOrigin: `Từ <b>Slide 1.7 &amp; 1.8</b> — Tâm O đối xứng nên cách đều C, D (OC = OD) ⇒ V_O = ${FR("k(q₁ + q₂)", "OC")} = 0; công dịch chuyển từ O đến B là A_OB = q(V_O − V_B).`,
        mentalModel: "V_O = 0 do đối xứng; tính V_B từ cạnh 6 m và đường chéo 10 m.",
        question: "Tại hai đỉnh C, D của hình chữ nhật ABCD (AB = 8 m, BC = 6 m) trong không khí đặt q₁ = −10⁻⁸ C (tại C) và q₂ = 10⁻⁸ C (tại D). O là tâm đối xứng. Công dịch chuyển q = 10⁻⁹ C từ O đến B là:",
        svg: SVG(`
          <rect x="45" y="24" width="160" height="86" fill="#f8fafc" stroke="#475569" stroke-width="2"/>
          <line x1="45" y1="24" x2="205" y2="110" stroke="#94a3b8" stroke-dasharray="3,2"/>
          <line x1="205" y1="24" x2="45" y2="110" stroke="#94a3b8" stroke-dasharray="3,2"/>
          <circle cx="125" cy="67" r="4" fill="#059669"/>
          <text x="125" y="56" text-anchor="middle" font-size="11.5" font-weight="800" fill="#059669">O</text>
          <text x="36" y="20" text-anchor="end" font-size="11.5" font-weight="700">A</text>
          <text x="212" y="20" font-size="11.5" font-weight="800">B</text>
          <circle cx="205" cy="110" r="5" fill="#2563eb"/>
          <text x="214" y="124" font-size="11" font-weight="700" fill="#2563eb">C (q₁ = −10⁻⁸)</text>
          <circle cx="45" cy="110" r="5" fill="#dc2626"/>
          <text x="45" y="126" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">D (q₂ = +10⁻⁸)</text>
          <text x="125" y="16" text-anchor="middle" font-size="10.5" font-weight="700">AB = 8 m</text>
          <text x="214" y="68" font-size="10.5" font-weight="700">6 m</text>
        `, 315, 138, "Hình chữ nhật ABCD 8 m × 6 m (đường chéo BD = 10 m)"),
        options: ["1,2·10⁻⁸ J", "7,2·10⁻⁸ J", "1,5·10⁻⁸ J", "0,6·10⁻⁸ J"],
        correct: 3,
        solution: `<b>Bước 1 — Tìm điện thế tại tâm O và đỉnh B:</b><br/>• Do OC = OD và q₁ + q₂ = 0 ⇒ V_O = 0 V.<br/>• Đường chéo BD = ${SQ("8² + 6²")} = 10 m; cạnh BC = 6 m:${SOLEQ(`V_B = 9·10⁹·(${FR("−10⁻⁸", "6")} + ${FR("10⁻⁸", "10")}) = 90·(−${FR("1", "6")} + ${FR("1", "10")}) = −6 V`)}<b>Bước 2 — Tính công A_OB:</b>${SOLEQ(`A_OB = q·(V_O − V_B) = 10⁻⁹ · (0 − (−6)) = 6·10⁻⁹ J = 0,6·10⁻⁸ J`)}⇒ Chọn đáp án D.`,
        trap: "Tính ra hiệu điện thế U_OB = 6 V rồi quên nhân q = 10⁻⁹ C!"
      },
      {
        source: "20241 GK - Câu 3",
        chapter: 1,
        slideId: "S1-4",
        slideTitle: "1.4 Đọc mật độ đường sức",
        miniTestId: "MT1B",
        formulaOrigin: `Từ <b>Slide 1.4</b> — Quy ước hình học về mật độ đường sức điện trường: độ lớn E tỉ lệ thuận với số đường sức xuyên qua đơn vị diện tích vuông góc (nơi mau dày ⇒ E lớn).`,
        mentalModel: "Chỗ nào các đường sức khép sát nhau (dày hơn) thì E mạnh hơn.",
        question: "Trên hình vẽ các đường sức điện trường bên dưới, thứ tự TĂNG DẦN của cường độ điện trường tại 4 điểm 1, 2, 3, 4 là:",
        svg: SVG(`
          <path d="M 30 62 Q 140 24 275 34" fill="none" stroke="#1e40af" stroke-width="2.2" marker-end="url(#exE3)"/>
          <path d="M 30 76 Q 145 50 275 74" fill="none" stroke="#1e40af" stroke-width="2.2" marker-end="url(#exE3)"/>
          <path d="M 30 90 Q 145 78 275 112" fill="none" stroke="#1e40af" stroke-width="2.2" marker-end="url(#exE3)"/>
          <circle cx="48" cy="80" r="4" fill="#dc2626"/>
          <text x="56" y="96" font-size="11.5" font-weight="800" fill="#dc2626">4</text>
          <circle cx="102" cy="52" r="4" fill="#dc2626"/>
          <text x="98" y="42" font-size="11.5" font-weight="800" fill="#dc2626">3</text>
          <circle cx="168" cy="64" r="4" fill="#dc2626"/>
          <text x="166" y="54" font-size="11.5" font-weight="800" fill="#dc2626">1</text>
          <circle cx="242" cy="96" r="4" fill="#dc2626"/>
          <text x="248" y="114" font-size="11.5" font-weight="800" fill="#dc2626">2</text>
          <defs><marker id="exE3" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#1e40af"/></marker></defs>
        `, 300, 128, "Hình vẽ Đề 20241 Câu 3 — Mật độ đường sức thưa dần từ trái sang phải"),
        options: ["2, 3, 4, 1", "2, 1, 3, 4", "1, 4, 3, 2", "4, 3, 1, 2"],
        correct: 1,
        solution: `Quan sát khoảng cách giữa các đường sức: thưa nhất tại điểm 2 (yếu nhất) → điểm 1 → điểm 3 → sát nhất tại điểm 4 (mạnh nhất).<br/>Vậy thứ tự <b>TĂNG DẦN</b> của cường độ điện trường là: <b>2, 1, 3, 4</b> ⇒ Chọn B.`,
        trap: "Đọc ngược đề hỏi 'tăng dần' thành 'giảm dần' (4, 3, 1, 2)!"
      },
      {
        source: "20241 GK - Câu 4",
        chapter: 3,
        slideId: "S3-4",
        slideTitle: "3.4 Định lý O–G từ trường",
        miniTestId: "MT3B",
        formulaOrigin: `Từ <b>Slide 3.4</b> — Do đường cảm ứng từ luôn khép kín (không có từ tích đơn cực), số đường sức đi vào mặt kín bất kì luôn bằng số đường đi ra: ${SOLEQ(`${OINT("S", "B⃗·dS⃗")} = 0`)}`,
        mentalModel: "O–G từ trường: tích phân mặt kín B⃗·dS⃗ = 0.",
        question: "Công thức nào sau đây mô tả ĐÚNG định lý O–G đối với từ trường tĩnh?",
        options: ["∮_S B⃗·dS⃗ = 0", "∮_C H⃗·dl⃗ = ∑ Iᵢ", "∮_S D⃗·dS⃗ = ∑ qᵢ", "∮_C E⃗·dl⃗ = 0"],
        correct: 0,
        solution: `Tích phân từ thông qua một mặt kín bất kì luôn triệt tiêu: ${OINT("S", "B⃗·dS⃗")} = 0, phản ánh bản chất khép kín của đường sức từ.<br/><i>(Câu B là định lý Ampere; C là O–G điện trường; D là trường thế tĩnh điện)</i> ⇒ Chọn đáp án A.`,
        trap: "Nhầm định lý O–G mặt kín sang định lý Ampere về lưu số đường kín (câu B)."
      },
      {
        source: "Đề 18 - Câu 10",
        chapter: 1,
        slideId: "S1-6",
        slideTitle: "1.6 Mật độ mặt trụ đồng trục",
        miniTestId: "MT1C",
        formulaOrigin: `Từ <b>Slide 1.6 &amp; BT 1.39</b> — Từ hiệu thế trụ U = ${FR("λ", "2πε₀")}ln(${FR("r₂", "r₁")}) rút ra mật độ dài λ, sau đó chia chu vi mặt trụ trong 2πr₁ thu được mật độ điện mặt: ${SOLEQ(`σ₁ = ${FR("λ", "2πr₁")} = ${FR("ε₀·U", "r₁·ln(r₂/r₁)")}`)}`,
        mentalModel: "λ = 2πε₀U / ln(r₂/r₁), suy ra σ₁ = λ / (2πr₁) = ε₀U / [r₁·ln(r₂/r₁)].",
        question: "Người ta đặt hiệu điện thế U = 1 000 V giữa hai mặt trụ dài đồng trục bằng kim loại mỏng bán kính r₁ = 5 cm, r₂ = 15 cm (hai mặt trụ trái dấu, không khí). Độ lớn mật độ điện mặt trên mặt trụ trong là:",
        options: ["5,4·10⁻⁸ C/m²", "1,6·10⁻⁹ C/m²", "5,4·10⁻¹⁰ C/m²", "1,6·10⁻⁷ C/m²"],
        correct: 3,
        solution: `Đổi đơn vị: r₁ = 5 cm = 0,05 m; r₂ = 15 cm = 0,15 m ⇒ ${FR("r₂", "r₁")} = 3.<br/>Thay vào biểu thức mật độ điện mặt trên mặt trụ trong:${SOLEQ(`σ₁ = ${FR("ε₀·U", "r₁·ln(r₂/r₁)")} = ${FR("8,86·10⁻¹² · 1 000", "0,05 · ln 3")} = ${FR("8,86·10⁻⁹", "0,05493")} ≈ 1,61·10⁻⁷ C/m²`)}⇒ Chọn đáp án D.`,
        trap: "Quên đổi r₁ = 5 cm → 0,05 m sẽ ra 1,6·10⁻⁹ C/m² (bẫy đáp án B!)."
      },
      {
        source: "20241 GK - Câu 5 & Đề 18 - Câu 11",
        chapter: 3,
        slideId: "S3-5",
        slideTitle: "3.5 Dây trụ đặc (Ampere)",
        miniTestId: "MT3B",
        formulaOrigin: `Từ <b>Slide 3.5 &amp; BT 4.23</b> — Áp dụng Định lý Ampere ∮H⃗·dl⃗ = H·2πr = ∑I_in. Với điểm xét ở NGOÀI dây trụ đặc (r > R), toàn bộ dòng điện I nằm trong vòng Ampere: ${SOLEQ(`H = ${FR("I", "2πr")}   (với r ≥ R)`)}`,
        mentalModel: "Kiểm tra r = 5 cm > R = 3 cm ⇒ nằm NGOÀI dây nên H = I / (2πr).",
        question: "Cho một dòng điện I = 10 A chạy qua dây dẫn đặc hình trụ bán kính R = 3 cm (phân bố đều). Cường độ từ trường tại điểm M cách trục dây r = 5 cm là:",
        options: ["3 180,0 A/m", "17,7 A/m", "31,8 A/m", "1 770,0 A/m"],
        correct: 2,
        solution: `Vì r = 5 cm > R = 3 cm, điểm M nằm <b>BÊN NGOÀI</b> dây dẫn trụ đặc.<br/>Đổi r = 0,05 m và thay vào Định lý Ampere:${SOLEQ(`H_M = ${FR("I", "2πr")} = ${FR("10", "2 · 3,14 · 0,05")} ≈ 31,85 A/m ≈ 31,8 A/m`)}⇒ Chọn đáp án C.`,
        trap: "Áp dụng nhầm công thức trong dây r < R hoặc tính B rồi ghi đơn vị H!"
      },
      {
        source: "20241 GK - Câu 6 & Đề 18 - Câu 12",
        chapter: 3,
        slideId: "S3-4",
        slideTitle: "3.4 Từ thông khung vuông cạnh dây",
        miniTestId: "MT3B",
        formulaOrigin: `Từ <b>Slide 3.4 &amp; BT 4.20</b> — Thái khung vuông cạnh l đặt cách dây thẳng đoạn r thành các dải dS = l dx rồi tích phân từ r tới r + l: ${SOLEQ(`Φ = ${INT("r", "r+l", FR("μ₀Il", "2πx") + " dx")} = ${FR("μ₀·I·l", "2π")}·ln(${FR("r + l", "r")})`)}`,
        mentalModel: "Φ = (μ₀·I·l / 2π) · ln((r + l) / r).",
        question: "Một khung dây hình vuông MNPQ cạnh l = 5 cm đặt cạnh dây thẳng dài vô hạn AB cường độ I (đồng phẳng, cạnh MN song song và cách dây r = 1 cm). Từ thông qua khung bằng 1,79·10⁻⁷ Wb. Tìm I:",
        svg: SVG(`
          <line x1="48" y1="14" x2="48" y2="112" stroke="#dc2626" stroke-width="3.2"/>
          <text x="36" y="28" text-anchor="end" font-size="11.5" font-weight="800" fill="#dc2626">I</text>
          <rect x="92" y="26" width="84" height="76" fill="#eff6ff" stroke="#1d4ed8" stroke-width="2.2"/>
          <line x1="48" y1="64" x2="92" y2="64" stroke="#475569" stroke-dasharray="3,2"/>
          <text x="70" y="57" text-anchor="middle" font-size="10.5" font-weight="700">r = 1 cm</text>
          <text x="134" y="116" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">Cạnh l = 5 cm (→ r+l = 6 cm)</text>
        `, 265, 126, "Khung vuông MNPQ đặt đồng phẳng cách dây khoảng r = 1 cm"),
        options: ["20 A", "10 A", "5 A", "15 A"],
        correct: 1,
        solution: `Đổi l = 5 cm = 0,05 m; r = 1 cm ⇒ r + l = 6 cm.<br/>Thay vào công thức từ thông khung vuông:${SOLEQ(`Φ = 2·10⁻⁷·I·0,05·ln(${FR("6", "1")}) = 1,79·10⁻⁷  ⇒  I = ${FR("1,79·10⁻⁷", "10⁻⁸ · 1,7918")} ≈ 10 A`)}⇒ Chọn đáp án B.`,
        trap: "Lấy nhầm cận tích phân ln(5/1) thay vì ln((1 + 5)/1) = ln 6!"
      },
      {
        source: "Đề 18 - Câu 13",
        chapter: 3,
        slideId: "S3-3",
        slideTitle: "3.3 Hai vòng dây ngược chiều",
        miniTestId: "MT3A",
        formulaOrigin: `Từ <b>Slide 3.3 &amp; BT 4.17</b> — Tại tâm O₁ của vòng 1, cộng/trừ từ trường của chính vòng 1 (H₁ = ${FR("I", "2a")}) và từ trường trên trục do vòng 2 cách b gây ra: ${SOLEQ(`H₂ = ${FR("I·a²", "2(a² + b²)^(3/2)")}`)}`,
        mentalModel: "Tại tâm O₁: lấy H₁ (chính vòng 1) TRỪ đi H₂ (do vòng 2 ngược chiều cách b gây ra trên trục).",
        question: "Hai vòng dây giống nhau bán kính a = 20 cm đặt đồng trục, cách nhau b = 20 cm trong chân không, mang dòng bằng nhau I₁ = I₂ = 10 A nhưng NGƯỢC CHIỀU. Độ lớn H tại tâm O₁ của vòng 1 là:",
        svg: SVG(`
          <ellipse cx="64" cy="62" rx="14" ry="42" fill="none" stroke="#dc2626" stroke-width="2.4"/>
          <ellipse cx="204" cy="62" rx="14" ry="42" fill="none" stroke="#2563eb" stroke-width="2.4"/>
          <line x1="28" y1="62" x2="255" y2="62" stroke="#64748b" stroke-dasharray="3,2"/>
          <circle cx="64" cy="62" r="3.5" fill="#dc2626"/>
          <text x="64" y="116" text-anchor="middle" font-size="11" font-weight="800" fill="#dc2626">O₁ (xét)</text>
          <circle cx="204" cy="62" r="3.5" fill="#2563eb"/>
          <text x="204" y="116" text-anchor="middle" font-size="11" font-weight="800" fill="#2563eb">O₂</text>
          <text x="134" y="54" text-anchor="middle" font-size="11" font-weight="700">b = 20 cm = a</text>
        `, 280, 128, "Hai vòng đồng trục mang dòng NGƯỢC CHIỀU ⇒ trừ đại số tại O₁"),
        options: ["16,2 A/m", "33,8 A/m", "0 A/m", "35,8 A/m"],
        correct: 0,
        solution: `<b>Bước 1 — Tính hai thành phần tại O₁ (a = b = 0,20 m):</b>${SOLEQ(`H₁ = ${FR("I", "2a")} = ${FR("10", "0,40")} = 25 A/m   ;     H₂ = ${FR("I·a²", "2(a² + b²)^(3/2)")} = ${FR("25", "2^(3/2)")} ≈ 8,84 A/m`)}<b>Bước 2 — Hai dòng ngược chiều ⇒ H⃗₁ ↑↓ H⃗₂:</b>${SOLEQ(`H(O₁) = H₁ − H₂ = 25 − 8,84 = 16,16 A/m ≈ 16,2 A/m`)}⇒ Chọn đáp án A.`,
        trap: "Khoanh 33,8 A/m nếu cộng thay vì trừ do đọc thiếu chữ 'ngược chiều'!"
      },
      {
        source: "20241 GK - Câu 7 & Đề 18 - Câu 14",
        chapter: 3,
        slideId: "S3-2",
        slideTitle: "3.2 Dây gấp góc vuông tại O",
        miniTestId: "MT3A",
        formulaOrigin: `Từ <b>Slide 3.2 &amp; BT 4.10</b> — Dây gấp góc vuông chia làm 2 tia nửa vô hạn cách điểm phân giác M đoạn d = OM·sin 45° = ${FR("OM", SQ("2"))}. Với mỗi tia: α₁ = 45°, α₂ = 90°: ${SOLEQ(`H = 2·${FR("I", "4πd")}(sin 45° + sin 90°)`)}`,
        mentalModel: "Hai tia nửa vô hạn cách M đoạn d = OM/√2, góc α₁ = 45°, α₂ = 90°, cộng cùng chiều.",
        question: "Dây dẫn thẳng dài vô hạn uốn thành góc vuông xOy có dòng I = 10 A chạy qua trong chân không. Độ lớn H tại điểm M nằm trên phân giác góc xOy cách O đoạn OM = 10 cm là:",
        svg: SVG(`
          <line x1="190" y1="104" x2="190" y2="18" stroke="#dc2626" stroke-width="2.6"/>
          <line x1="190" y1="104" x2="55" y2="104" stroke="#dc2626" stroke-width="2.6"/>
          <line x1="190" y1="104" x2="96" y2="20" stroke="#64748b" stroke-dasharray="4,2"/>
          <circle cx="110" cy="34" r="4" fill="#2563eb"/>
          <text x="98" y="34" text-anchor="end" font-size="11.5" font-weight="800" fill="#2563eb">M (OM = 10 cm)</text>
          <text x="196" y="118" font-size="11" font-weight="800">O</text>
          <text x="198" y="28" font-size="11" font-weight="700" fill="#dc2626">y (I = 10 A)</text>
          <text x="42" y="108" text-anchor="end" font-size="11" font-weight="700" fill="#dc2626">x</text>
        `, 265, 128, "Điểm M nằm trên tia phân giác góc vuông xOy"),
        options: ["22,5 A/m", "38,4 A/m", "8,0 A/m", "15,9 A/m"],
        correct: 1,
        solution: `Khoảng cách từ M đến từng cạnh góc vuông là d = ${FR("0,10", SQ("2"))} m.<br/>Hai tia nửa vô hạn tạo tại M hai véctơ cùng chiều (α₁ = 45°; α₂ = 90°):${SOLEQ(`H_M = 2·${FR("10", `4 · 3,14 · ${FR("0,10", SQ("2"))}`)}·(1 + ${FR(SQ("2"), "2")}) ≈ 38,4 A/m`)}⇒ Chọn đáp án B.`,
        trap: "Lấy d = 10 cm thay vì 10/√2 cm hoặc thiếu số 1 (từ đầu ra ∞ góc 90°)."
      },
      {
        source: "20241 GK - Câu 9 & Đề 18 - Câu 15",
        chapter: 3,
        slideId: "S3-2",
        slideTitle: "3.2 Hai dây thẳng ngược chiều",
        miniTestId: "MT3A",
        formulaOrigin: `Từ <b>Slide 3.2</b> — Độ lớn do mỗi dây vô hạn tại trung điểm cách đều r = ${FR("AB", "2")} là B₁ = B₂ = 2·10⁻⁷·${FR("I", "r")}. Hai dòng ngược chiều ⊙ và ⊗ sinh hai véctơ CÙNG CHIỀU tại trung điểm M.`,
        mentalModel: "I₁ (⊙) và I₂ (⊗) ngược chiều ⇒ tại trung điểm M, hai véctơ B⃗ CÙNG HƯỚNG LÊN.",
        question: "Hai dòng điện thẳng dài vô hạn song song vuông góc mặt giấy tại A(I₁ = 10 A, hướng ra ⊙) và B(I₂ = 10 A, hướng vào ⊗), cách nhau AB = 10 cm trong chân không. Độ lớn B tại trung điểm M của AB là:",
        svg: SVG(`
          <circle cx="55" cy="54" r="11" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>
          <circle cx="55" cy="54" r="3.2" fill="#dc2626"/>
          <text x="55" y="82" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">A: I₁ (⊙ ra)</text>
          <circle cx="225" cy="54" r="11" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>
          <text x="225" y="58" text-anchor="middle" font-size="13" font-weight="800" fill="#2563eb">×</text>
          <text x="225" y="82" text-anchor="middle" font-size="11" font-weight="700" fill="#2563eb">B: I₂ (⊗ vào)</text>
          <line x1="66" y1="54" x2="214" y2="54" stroke="#94a3b8" stroke-dasharray="3,2"/>
          <circle cx="140" cy="54" r="4" fill="#059669"/>
          <text x="128" y="46" text-anchor="end" font-size="11" font-weight="800" fill="#059669">M</text>
          <line x1="140" y1="54" x2="140" y2="14" stroke="#059669" stroke-width="2.4" marker-end="url(#exE3Q15)"/>
          <text x="150" y="28" font-size="11" font-weight="800" fill="#059669">B⃗₁ + B⃗₂</text>
          <defs><marker id="exE3Q15" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#059669"/></marker></defs>
        `, 280, 98, "Hai dòng thẳng ⊙ và ⊗ ngược chiều ⇒ B⃗₁, B⃗₂ cùng hướng lên tại M"),
        options: ["0 T", "6,0·10⁻⁵ T", "8,0·10⁻⁵ T", "2,0·10⁻⁵ T"],
        correct: 2,
        solution: `Khoảng cách r = 5 cm = 0,05 m ⇒ mỗi dây gây ra:${SOLEQ(`B₁ = B₂ = 2·10⁻⁷·${FR("10", "0,05")} = 4·10⁻⁵ T`)}Vì I₁(⊙) và I₂(⊗) ngược chiều nhau nên tại trung điểm M, cả B⃗₁ và B⃗₂ đều hướng thẳng đứng lên trên:${SOLEQ(`B_M = B₁ + B₂ = 8·10⁻⁵ T`)}⇒ Chọn đáp án C.`,
        trap: "Chọn 0 T vì không phân biệt kí hiệu ⊙ (ra) và ⊗ (vào) ngược chiều!"
      }
    ]
  }
];
