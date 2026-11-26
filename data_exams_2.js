// Bộ Đề Thi Thử Giữa Kì PH1121 Phần 2: Đề #4 (Vận dụng 9-10) & Đề #5 (Tốc chiến Lý thuyết + Phản xạ nhanh)
window.PH = window.PH || {};

window.PH.EXAMS_PART2 = [
  {
    id: "E4",
    title: "Đề #4: Vận Dụng & Bẫy Kinh Điển HUST (Lọc từ Đề 19 & Đề 20251)",
    badge: "Mục tiêu 9–10 điểm",
    durationMin: 30,
    desc: "15 câu vận dụng phân loại cao (cân bằng điện tích, con lắc mặt phẳng, 3 dây song song, bản kim loại, nửa vòng dây lực từ, Lorentz, tụ cầu) lọc sạch PH1120.",
    questions: [
      {
        source: "Đề 19 - Câu 1",
        chapter: 1,
        slideId: "S1-2",
        slideTitle: "1.2 Triệt tiêu điện trường 2 điểm",
        miniTestId: "MT1B",
        mentalModel: "Trái dấu đặt NGOÀI — gần điện tích |q| nhỏ hơn; ở đây q₁ = −4q₂ nên |q₁| LỚN gấp 4 lần |q₂| ⇒ M gần q₂ và xa q₁!",
        question: "Hai điện tích điểm q₁, q₂ (với q₁ = −4q₂, q₁ < 0) đặt tại hai điểm P, Q cách nhau l = 10 cm trong không khí. Điểm M có cường độ điện trường bằng 0 cách q₁ một khoảng là:",
        options: ["20 cm", "10 cm", "15 cm", "26 cm"],
        correct: 0,
        solution: "Do trái dấu và |q₁| = 4|q₂| > |q₂|, M nằm NGOÀI đoạn PQ về phía q₂. Đặt MQ = r₂ ⇒ MP = r₁ = r₂ + 10. Ta có r₁/r₂ = √(|q₁|/|q₂|) = 2 ⇒ r₂ + 10 = 2r₂ ⇒ r₂ = 10 cm ⇒ cách q₁ khoảng r₁ = 20 cm.",
        trap: "Trả lời nhầm r₂ = 10 cm trong khi đề hỏi khoảng cách tới q₁!"
      },
      {
        source: "Đề 19 - Câu 2",
        chapter: 1,
        slideId: "S1-6",
        slideTitle: "1.6 O–G Hai bản song song trái dấu",
        miniTestId: "MT1C",
        mentalModel: "Giữa 2 bản kim loại phẳng đối nhau: E = σ/ε₀ = Q / (ε₀S)!",
        question: "Hai bản kim loại lớn có diện tích 1,0 m² nằm đối diện nhau cách nhau 5,0 cm mang điện tích bằng nhau trái dấu. Nếu E ở giữa hai bản bằng 55 V/m thì độ lớn điện tích trên mỗi bản là:",
        options: ["0,443·10⁻¹⁰ C", "0,487·10⁻⁹ C", "0,443·10⁻⁹ C", "0,487·10⁻¹⁰ C"],
        correct: 1,
        solution: "Q = σ·S = ε₀·E·S = 8,86·10⁻¹² · 55 · 1,0 = 4,873·10⁻¹⁰ C = 0,487·10⁻⁹ C.",
        trap: "Nhân nhầm hệ số 2 từ mặt phẳng đơn σ/(2ε₀) (giữa 2 bản phải là σ/ε₀)!"
      },
      {
        source: "Đề 19 - Câu 3",
        chapter: 1,
        slideId: "S1-6",
        slideTitle: "1.6 Con lắc cạnh mặt phẳng vô hạn",
        miniTestId: "MT1C",
        mentalModel: "Cân bằng dây treo: tan α = F / (mg) = q·σ / (2ε₀·m·g).",
        question: "Một mặt phẳng vô hạn tích điện đều mật độ σ = 10⁻⁸ C/m² và B là quả cầu nhỏ tích điện cùng dấu khối lượng m = 1 g treo lệch dây góc 15° so với phương thẳng đứng. Điện tích của quả cầu gần nhất giá trị nào?",
        options: ["6,49·10⁻⁶ C", "4,66·10⁻⁶ C", "4,81·10⁻⁶ C", "5,66·10⁻⁶ C"],
        correct: 1,
        solution: "E = σ / (2ε₀) = 10⁻⁸ / (2·8,86·10⁻¹²) = 564,3 V/m. q = m·g·tan(15°) / E = (10⁻³ · 9,81 · 0,26795) / 564,3 ≈ 4,66·10⁻⁶ C.",
        trap: "Quên hệ số 1/2 ở công thức mặt phẳng vô hạn σ/(2ε₀)!"
      },
      {
        source: "Đề 19 - Câu 4",
        chapter: 2,
        slideId: "S2-1",
        slideTitle: "2.1 Điện trường sát bản KIM LOẠI",
        miniTestId: "MT2",
        mentalModel: "PHÂN BIỆT: BẢN KIM LOẠI tích điện σ ngoài không khí có E = σ / ε₀ (KHÔNG có số 2)!",
        question: "Một electron được bắn thẳng đến tấm một bản KIM LOẠI rộng có điện tích âm dư với mật độ điện mặt σ = 2,0·10⁻⁶ C/m². Nếu động năng ban đầu bằng 100 eV và nó vừa kịp dừng ngay sát bản thì nó phải được bắn cách bản bao nhiêu?",
        options: ["8,86 mm", "4,43 mm", "0,886 mm", "0,443 mm"],
        correct: 3,
        solution: "Bản kim loại rộng có E = σ / ε₀ = 2·10⁻⁶ / 8,86·10⁻¹² ≈ 2,257·10⁵ V/m. Bảo toàn năng lượng: e·E·d = 100 eV ⇒ d = 100 / 2,257·10⁵ = 4,43·10⁻⁴ m = 0,443 mm.",
        trap: "Nhầm sang công thức mặt phẳng vô hạn mảnh σ/(2ε₀) sẽ chọn C. 0,886 mm!"
      },
      {
        source: "Đề 19 - Câu 5",
        chapter: 1,
        slideId: "S1-6",
        slideTitle: "1.6 Hai dây trụ song song (BT 1.22)",
        miniTestId: "MT1C",
        mentalModel: "E_giữa = 2·U / [l · ln((l − r) / r)].",
        question: "Giữa hai dây dẫn hình trụ song song đặt trong không khí cách nhau l = 20 cm có hiệu điện thế U = 2 000 V. Bán kính mỗi dây r = 1 mm. Cường độ điện trường tại trung điểm hai sợi dây là:",
        options: ["3 780 V/m", "3 980 V/m", "3 880 V/m", "4 000 V/m"],
        correct: 0,
        solution: "l − r = 199 mm, r = 1 mm ⇒ E = 2·2 000 / [0,20 · ln(199)] = 20 000 / 5,2933 ≈ 3 778 V/m ≈ 3 780 V/m.",
        trap: "Quên hệ số 2 ở tử số (vì tại trung điểm có 2 dây trái dấu đẩy và hút cùng chiều!)."
      },
      {
        source: "Đề 19 - Câu 6",
        chapter: 2,
        slideId: "S2-3",
        slideTitle: "2.3 Tụ điện trụ",
        miniTestId: "MT2",
        mentalModel: "E(r) trong tụ trụ = U / [r · ln(R₂/R₁)].",
        question: "Một tụ điện trụ bán kính mặt trụ trong R₁ = 1 cm và ngoài R₂ = 2 cm, hiệu điện thế giữa hai mặt U = 350 V. Cường độ điện trường tại điểm cách trục đối xứng r = 1,5 cm gần nhất giá trị nào?",
        options: ["32,67 kV/m", "33,66 kV/m", "31,68 kV/m", "36,63 kV/m"],
        correct: 1,
        solution: "E(0,015) = 350 / [0,015 · ln(2/1)] = 350 / (0,015 · 0,69315) ≈ 33 663 V/m ≈ 33,66 kV/m.",
        trap: "Nhẩm nhầm hiệu R₂ − R₁ = 1 cm thay cho r·ln(R₂/R₁)!"
      },
      {
        source: "Đề 20251 GK - Câu 15",
        chapter: 2,
        slideId: "S2-3",
        slideTitle: "2.3 Tụ cầu đồng tâm",
        miniTestId: "MT2",
        mentalModel: "E(r) = U / [r² · (1/R₁ − 1/R₂)].",
        question: "Một tụ điện cầu có bán kính R₁ = 1 cm và R₂ = 2 cm, hiệu điện thế giữa hai mặt U = 250 V. Cường độ điện trường tại điểm cách tâm r = 1,5 cm là:",
        options: ["24,04 kV/m", "25,22 kV/m", "22,22 kV/m", "25,04 kV/m"],
        correct: 2,
        solution: "1/R₁ − 1/R₂ = 1/0,01 − 1/0,02 = 50 m⁻¹. E = 250 / (0,015² · 50) = 250 / 0,01125 = 22 222 V/m = 22,22 kV/m.",
        trap: "Dùng công thức U/d = 250/0,01 = 25 kV/m của tụ phẳng áp dụng vào tụ cầu!"
      },
      {
        source: "Đề 20251 GK - Câu 8",
        chapter: 1,
        slideId: "S1-1",
        slideTitle: "1.1 Chạm hai quả cầu dẫn",
        miniTestId: "MT1A",
        mentalModel: "Chạm nối dây: q' = (q₁ + q₂)/2; tích ban đầu âm (hút), tích sau dương (đẩy).",
        question: "Hai quả cầu dẫn điện giống nhau giữ cố định cách nhau 50 cm, ban đầu hút nhau lực 0,108 N. Nối chúng bằng dây dẫn rồi bỏ dây đi thì đẩy nhau với lực 0,036 N. Điện tích ban đầu trên hai quả cầu có thể là:",
        options: [
          "q₁ = −3 μC; q₂ = 1 μC",
          "q₁ = 3 μC; q₂ = −1 μC",
          "Cả A và B đều sai",
          "Cả A và B đều thỏa mãn"
        ],
        correct: 3,
        solution: "|q₁q₂| = 0,108·0,25/(9·10⁹) = 3·10⁻¹² ⇒ q₁q₂ = −3·10⁻¹². |q'| = √(0,036·0,25/(9·10⁹)) = 10⁻⁶ ⇒ q₁ + q₂ = ±2·10⁻⁶. Hai bộ nghiệm (−3; +1) μC và (+3; −1) μC đều đúng!",
        trap: "Vội khoanh ngay A hoặc B mà quên cặp nghiệm đối dấu còn lại!"
      },
      {
        source: "Đề 19 - Câu 10 (BT 4.4)",
        chapter: 3,
        slideId: "S3-3",
        slideTitle: "3.3 Triệt tiêu từ trường 3 dây",
        miniTestId: "MT3A",
        mentalModel: "I₁(⊗) và I₃(⊙) cùng chiều trên AB, đối lập với I₂(⊗) ở giữa.",
        question: "Ba dòng thẳng song song dài vô hạn nằm trên một mặt phẳng cắt đường thẳng ABC tại A(I₁ = I, ⊗), B(I₂ = I, ⊗), C(I₃ = 2I, ⊙) với AB = BC = 6 cm. Trên đoạn AC, điểm M có từ trường bằng 0 cách A bao nhiêu?",
        options: ["3,3 cm", "3,1 cm", "3,8 cm", "4,0 cm"],
        correct: 3,
        solution: "Trên AB (0 < x < 6 cm): 1/x + 2/(12 − x) = 1/(6 − x) ⇒ (12 + x)(6 − x) = x(12 − x) ⇒ 72 − 6x = 12x ⇒ x = 72/18 = 4,0 cm.",
        trap: "Nhẩm sai hướng lực từ 3 dây dẫn tới chọn phương trình bên đoạn BC."
      },
      {
        source: "Đề 19 - Câu 11 (BT 4.29)",
        chapter: 3,
        slideId: "S3-6",
        slideTitle: "3.6 Lực từ trên nửa vòng tròn",
        miniTestId: "MT3C",
        mentalModel: "Lực từ trên cung cong bằng lực trên dây cung thẳng L = 2R = 2s/π!",
        question: "Trong từ trường đều B = 0,4 T vuông góc mặt dây, đặt một dây dẫn uốn thành nửa vòng tròn dài s = 31,4 cm có dòng I = 20 A chạy qua. Lực từ tác dụng lên dây dẫn là:",
        options: ["1,3 N", "1,4 N", "0,8 N", "1,6 N"],
        correct: 3,
        solution: "Nửa vòng tròn: πR = 0,314 m ⇒ R = 0,1 m ⇒ khoảng cách thẳng 2 đầu mút L = 2R = 0,2 m. F = B·I·L = 0,4 · 20 · 0,2 = 1,6 N.",
        trap: "Thay chiều dài cung 0,314 m vào B·I·s ra 2,51 N (sai bản chất!)."
      },
      {
        source: "Đề 19 - Câu 12",
        chapter: 3,
        slideId: "S3-3",
        slideTitle: "3.3 Biot–Savart khung chữ nhật",
        miniTestId: "MT3A",
        mentalModel: "Tâm khung chữ nhật a×b: H_O = (2I/π)·√(a²+b²)/(ab).",
        question: "Một dây dẫn uốn thành hình chữ nhật có các cạnh a = 11 cm, b = 16 cm có dòng điện I = 5 A chạy qua. Cường độ từ trường tại tâm khung dây chữ nhật là:",
        options: ["35,1 A/m", "42,2 A/m", "32,9 A/m", "30,1 A/m"],
        correct: 0,
        solution: "Tổng hợp 2 cặp cạnh đối: hai cạnh dài b (cách tâm a/2) và hai cạnh dài a (cách tâm b/2) cùng góc nửa nhìn sin θ = b/√(a²+b²) và a/√(a²+b²) ⇒ H_O = 2·[I/(4π·a/2)]·(2b/√(a²+b²)) + 2·[I/(4π·b/2)]·(2a/√(a²+b²)) = (2I / π) · √(a² + b²) / (a·b) = (10 / 3,1416) · √(0,11² + 0,16²) / (0,11·0,16) ≈ 35,12 A/m.",
        trap: "Nhầm mẫu số trong hình chữ nhật là a² + b² thay vì a·b."
      },
      {
        source: "Đề 19 - Câu 13",
        chapter: 3,
        slideId: "S3-3",
        slideTitle: "3.3 Hai dây song song tại điểm đối xứng",
        miniTestId: "MT3A",
        mentalModel: "Hai dây cách nhau d mang dòng ngược chiều: vẽ tam giác cân tới điểm P trên trung trực cách trung điểm đoạn R, chiếu thành phần nằm ngang hoặc thẳng đứng!",
        question: "Hai dây dẫn thẳng dài song song cách nhau đoạn d mang dòng điện bằng nhau I nhưng ngược chiều nhau (tạo tam giác cân đáy d, trung tuyến R từ trung điểm hai dây lên điểm P nằm trên mặt phẳng trung trực của 2 dây). Cảm ứng từ tổng hợp tại P có độ lớn là:",
        svg: SVG(`<circle cx="50" cy="108" r="9" fill="#fee2e2" stroke="#dc2626" stroke-width="1.8"/><text x="50" y="112" text-anchor="middle" font-weight="800">•</text><circle cx="170" cy="108" r="9" fill="#dbeafe" stroke="#2563eb" stroke-width="1.8"/><text x="170" y="112" text-anchor="middle" font-weight="800">×</text><line x1="50" y1="108" x2="170" y2="108" stroke="#94a3b8" stroke-dasharray="3,2"/><line x1="110" y1="108" x2="110" y2="54" stroke="#64748b" stroke-dasharray="3,2"/><line x1="50" y1="108" x2="110" y2="54" stroke="#94a3b8"/><line x1="170" y1="108" x2="110" y2="54" stroke="#94a3b8"/><circle cx="110" cy="54" r="3.5" fill="#059669"/><text x="118" y="62" font-size="10.5" font-weight="700" fill="#059669">P</text><line x1="110" y1="54" x2="80" y2="22" stroke="#dc2626" stroke-width="2" marker-end="url(#ex4R)"/><text x="56" y="24" font-size="10" font-weight="700" fill="#dc2626">B⃗₁</text><line x1="110" y1="54" x2="140" y2="22" stroke="#2563eb" stroke-width="2" marker-end="url(#ex4B)"/><text x="145" y="24" font-size="10" font-weight="700" fill="#2563eb">B⃗₂</text><line x1="110" y1="54" x2="110" y2="12" stroke="#059669" stroke-width="2.5" marker-end="url(#ex4G)"/><text x="116" y="16" font-size="10.5" font-weight="800" fill="#059669">B⃗</text><text x="115" y="88" font-size="10">R</text><text x="72" y="102" font-size="9.5">α</text><text x="110" y="124" text-anchor="middle" font-size="10.5">d</text><defs><marker id="ex4R" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#dc2626"/></marker><marker id="ex4B" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#2563eb"/></marker><marker id="ex4G" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#059669"/></marker></defs>`, 225, 132, "Tổng hợp véctơ B⃗₁, B⃗₂ tại P trên trung trực"),
        options: [
          "μ₀ I d / [π(R² + d²)]",
          "μ₀ I d / [2π(4R² + d²)]",
          "2 μ₀ I d / [π(4R² + d²)]",
          "μ₀ I R / [π(4R² + d²)]"
        ],
        correct: 2,
        solution: "Khoảng cách từ mỗi dây tới P là r = √(R² + (d/2)²) = ½√(4R² + d²). Hai véctơ B₁ = B₂ = μ₀I/(2πr) hướng đối xứng tạo góc với đường ngang nên thành phần nằm ngang triệt tiêu, còn lại theo phương trung trực cộng đôi: B = 2 · [μ₀I / (2πr)] · cos α, với cos α = (d/2)/r. Thay vào: B = μ₀ I d / [2π r²] = 2 μ₀ I d / [π(4R² + d²)]!",
        trap: "Nhầm r² = R² + d² hoặc lấy sin α = R/r (gây nhầm sang câu D) — khi 2 dây NGƯỢC chiều thì thành phần dọc trục trung trực cộng lại (cos α = (d/2)/r)!"
      },
      {
        source: "Đề 19 - Câu 14 (BT 4.21)",
        chapter: 3,
        slideId: "S3-4",
        slideTitle: "3.4 Từ thông cực đại khung quay",
        miniTestId: "MT3B",
        mentalModel: "Φ_max = μ₀ · H · S.",
        question: "Một khung dây phẳng diện tích 20 cm² đặt trong từ trường đều có cường độ H = 2·10⁴ A/m, trục quay vuông góc đường sức từ. Từ thông cực đại gửi qua khung dây là:",
        options: ["5,02·10⁻⁵ Wb", "6,21·10⁻⁵ Wb", "5,66·10⁻⁵ Wb", "7,07·10⁻⁵ Wb"],
        correct: 0,
        solution: "Φ_max = B·S = (4·3,14·10⁻⁷ · 2·10⁴) · (20·10⁻⁴) = 5,024·10⁻⁵ Wb ≈ 5,02·10⁻⁵ Wb.",
        trap: "Quên nhân μ₀ = 4π·10⁻⁷ khi đề cho H (A/m) thay vì B (Tesla)!"
      },
      {
        source: "Đề 19 - Câu 15 (BT 4.13b)",
        chapter: 3,
        slideId: "S3-3",
        slideTitle: "3.3 Cảm ứng từ trên trục vòng tròn",
        miniTestId: "MT3A",
        mentalModel: "B = μ₀ I R² / [2(R² + h²)^(3/2)]. Bộ 3 Pythagoras 9-12-15!",
        question: "Một vòng dây tròn bán kính R = 9 cm mang dòng I = 10 A đặt trong không khí. Cảm ứng từ B tại điểm trên trục vòng dây cách tâm đoạn h = 12 cm là:",
        options: ["9,04·10⁻⁶ T", "15,07·10⁻⁶ T", "13,66·10⁻⁶ T", "10,04·10⁻⁶ T"],
        correct: 1,
        solution: "√(9² + 12²) = 15 cm = 0,15 m ⇒ (R²+h²)^(3/2) = 0,15³ = 3,375·10⁻³. B = (4·3,14·10⁻⁷ · 10 · 0,09²) / (2 · 3,375·10⁻³) = 15,07·10⁻⁶ T.",
        trap: "Lấy mẫu (R² + h²) mũ 1 hoặc mũ 2 thay vì mũ 3/2!"
      },
      {
        source: "Đề Thầy Phong - Câu 2 (Biến tấu 4.34)",
        chapter: 3,
        slideId: "S3-6",
        slideTitle: "3.6 Lực từ lên dây đặt vuông góc dây thẳng",
        miniTestId: "MT3C",
        mentalModel: "dF = B(x)·I₀·dx với B(x) = μ₀I/(2πx) ⇒ tích phân từ a tới b ra ln(b/a)!",
        question: "Một thanh dẫn điện có dòng I₀ chạy qua đặt VUÔNG GÓC với dòng thẳng dài vô hạn cường độ I (đồng phẳng). Hai đầu thanh cách dòng thẳng các khoảng a và b (b > a). Độ lớn lực từ tác dụng lên thanh trong không khí là:",
        svg: SVG(`<line x1="30" y1="12" x2="30" y2="82" stroke="#dc2626" stroke-width="3"/><text x="18" y="25" font-size="11" font-weight="700" fill="#dc2626">I</text><line x1="65" y1="48" x2="155" y2="48" stroke="#2563eb" stroke-width="3"/><text x="110" y="40" text-anchor="middle" font-size="10.5" font-weight="700" fill="#2563eb">I₀ →</text><text x="48" y="64" font-size="10">a</text><text x="95" y="76" font-size="10">b</text>`, 185, 88, "Thanh I₀ vuông góc dây dài vô hạn I"),
        options: [
          "(μ₀ I₀ I / 2π) · ln(b/a)",
          "0",
          "(μ₀ I₀ I / 2πb) · (b − a)",
          "(μ₀ I₀ I / 2πa) · (b − a)"
        ],
        correct: 0,
        solution: "B(x) vuông góc với cả thanh dẫn tại mọi điểm x ∈ [a, b]. Lấy vi phân lực dF = I₀·B(x) dx = [μ₀I₀I / (2πx)] dx (tất cả dF⃗ cùng hướng dọc dây I). Tích phân từ a đến b ra ngay (μ₀I₀I / 2π)·ln(b/a).",
        trap: "Nhầm với thanh song song hay tưởng vuông góc nhau thì lực = 0 (lực = 0 khi I⃗ ∥ B⃗, nhưng ở đây I₀ ⊥ B⃗ vì B⃗ đâm vuông góc mặt giấy!)."
      }
    ]
  },

  {
    id: "E5",
    title: "Đề #5: Tốc Chiến Lý Thuyết & Phản Xạ Bẫy HUST (Ôn 100% Đề Cương)",
    badge: "Ăn Chắc Điểm 8+",
    durationMin: 25,
    desc: "15 câu trắc nghiệm lý thuyết & biến thiên tỉ lệ quét sạch toàn bộ 21 câu đề cương ôn tập PH1121 + CLB HTHT + các bẫy thường trực trong phòng thi.",
    questions: [
      {
        source: "Đề cương PH1121 - Q1, Q3",
        chapter: 1,
        slideId: "S1-4",
        slideTitle: "1.4 Đường sức & Đặc điểm E⃗",
        miniTestId: "MT1B",
        mentalModel: "Đường sức điện trường TĨNH luôn HỞ (từ + ra −), không cắt nhau, không phụ thuộc hạt thử.",
        question: "Phát biểu nào sau đây ĐÚNG về đường sức của trường tĩnh điện?",
        options: [
          "Là những đường cong khép kín giống đường cảm ứng từ.",
          "Có thể cắt nhau tại những điểm có điện trường bằng 0.",
          "Luôn xuất phát từ điện tích dương (hoặc vô cùng), kết thúc ở điện tích âm (hoặc vô cùng) và không khép kín.",
          "Chiều đường sức luôn hướng từ nơi có điện thế thấp sang nơi có điện thế cao."
        ],
        correct: 2,
        solution: "Trường tĩnh điện là trường thế (∮E⃗dl⃗ = 0) nên đường sức KHÔNG khép kín, không cắt nhau, hướng theo chiều điện thế GIẢM.",
        trap: "Nhầm sang đường cảm ứng từ khép kín."
      },
      {
        source: "Đề cương PH1121 - Q4",
        chapter: 1,
        slideId: "S1-5",
        slideTitle: "1.5 Phân biệt Φ_D và Φ_E",
        miniTestId: "MT1C",
        mentalModel: "Φ_D = ∑q_trong (không chứa ε); Φ_E = ∑q_trong / (εε₀).",
        question: "Theo định lý Ostrogradsky–Gauss trong trường tĩnh điện, điện thông Φ_E và thông lượng điện cảm Φ_D gửi qua một mặt kín (S) phụ thuộc yếu tố nào?",
        options: [
          "Cả hai đều phụ thuộc hình dạng và diện tích mặt kín (S).",
          "Φ_D chỉ bằng tổng đại số điện tích tự do bên trong (S), không phụ thuộc môi trường ε hay kích thước mặt kín.",
          "Φ_E không phụ thuộc hằng số điện môi ε của môi trường.",
          "Cả Φ_E và Φ_D đều luôn bằng 0 qua mọi mặt kín."
        ],
        correct: 1,
        solution: "Theo O–G: Φ_D = ∑q_in không phụ thuộc kích thước/hình dạng mặt kín và không phụ thuộc ε; còn Φ_E = ∑q_in/(εε₀) phụ thuộc ε.",
        trap: "Lẫn lộn giữa công thức điện từ Φ_B = 0 với công thức tĩnh điện."
      },
      {
        source: "Đề cương PH1121 - Q6",
        chapter: 1,
        slideId: "S1-7",
        slideTitle: "1.7 Tính chất thế & Mặt đẳng thế",
        miniTestId: "MT1D",
        mentalModel: "E⃗ luôn vuông góc mặt đẳng thế và chỉ về phía V giảm.",
        question: "Chọn câu SAI về mối liên hệ giữa cường độ điện trường E⃗ và điện thế V:",
        options: [
          "Lưu số véctơ cường độ điện trường theo đường cong kín bất kì luôn bằng 0.",
          "Véctơ E⃗ luôn vuông góc với các mặt đẳng thế tại mọi điểm.",
          "Công của lực tĩnh điện dịch chuyển điện tích trên một mặt đẳng thế luôn bằng 0.",
          "Véctơ E⃗ luôn hướng về phía điện thế tăng dần (E⃗ = +grad V)."
        ],
        correct: 3,
        solution: "Hệ thức đúng là E⃗ = −grad V: véctơ E⃗ luôn hướng về phía điện thế GIẢM dần!",
        trap: "Bỏ sót dấu trừ trong công thức E⃗ = −grad V."
      },
      {
        source: "Đề cương PH1121 - Q7 (Sửa lỗi file cũ)",
        chapter: 2,
        slideId: "S2-1",
        slideTitle: "2.1 Tính chất vật dẫn cân bằng",
        miniTestId: "MT2",
        mentalModel: "Trong vật dẫn kim loại: E_trong = 0 nhưng V_trong = V_mặt = const ≠ 0!",
        question: "Một vật dẫn kim loại cô lập mang điện tích dương Q ở trạng thái cân bằng tĩnh điện. Kết luận nào sau đây ĐÚNG?",
        options: [
          "Bên trong vật dẫn có E = 0 và V = 0 tại mọi điểm.",
          "Bên trong vật dẫn có E = 0 và điện thế mọi điểm đều bằng nhau và bằng điện thế trên bề mặt (V ≠ 0).",
          "Điện tích Q phân bố đều trong toàn bộ thể tích khối kim loại.",
          "Tại bề mặt vật dẫn, véctơ E⃗ nằm tiếp tuyến với bề mặt."
        ],
        correct: 1,
        solution: "Khi cân bằng tĩnh điện: E_trong = 0 ⇒ dV = −E⃗dl⃗ = 0 ⇒ V = const = V_bề mặt (khác 0); điện tích chỉ dồn ở mặt ngoài (nhiều nhất chỗ mũi nhọn); sát mặt ngoài E⃗ vuông góc bề mặt.",
        trap: "Mắc lỗi từ tài liệu cũ ghi nhầm V_trong = 0!"
      },
      {
        source: "Đề cương PH1121 - Q8",
        chapter: 2,
        slideId: "S2-2",
        slideTitle: "2.2 Điện hưởng toàn phần",
        miniTestId: "MT2",
        mentalModel: "Bọc kín vật +q thì mặt trong vỏ kim loại hưởng ứng đúng −q (|q'| = |q|).",
        question: "Đặt một quả cầu nhỏ tích điện +q vào bên trong (không chạm vào thành) một vỏ kim loại kín hình cầu rỗng ban đầu trung hòa điện. Khi cân bằng tĩnh điện, điện tích hưởng ứng trên mặt trong và mặt ngoài của vỏ cầu lần lượt là:",
        options: [
          "Nhỏ hơn q về độ lớn (một phần)",
          "Mặt trong −q; mặt ngoài +q",
          "Mặt trong +q; mặt ngoài −q",
          "Mặt trong 0; mặt ngoài +q"
        ],
        correct: 1,
        solution: "Đây là hiện tượng điện hưởng TOÀN PHẦN (định lý Faraday): tổng điện tích mặt trong bằng −q; do bảo toàn điện tích của vỏ trung hòa nên mặt ngoài còn +q.",
        trap: "Đảo ngược dấu hai mặt hoặc tưởng điện hưởng chỉ xuất hiện khi chạm nhau."
      },
      {
        source: "Đề cương PH1121 - Q9",
        chapter: 2,
        slideId: "S2-3",
        slideTitle: "2.3 Điện dung & Năng lượng",
        miniTestId: "MT2",
        mentalModel: "Điện dung C chỉ phụ thuộc hình học và chất điện môi, KHÔNG phụ thuộc Q và U!",
        question: "Tăng hiệu điện thế đặt vào hai bản của một tụ điện phẳng không khí lên gấp 2 lần thì điện dung C và năng lượng W của tụ thay đổi thế nào?",
        options: [
          "C tăng 2 lần; W tăng 4 lần",
          "C giảm 2 lần; W tăng 2 lần",
          "C không đổi; W tăng 4 lần",
          "C không đổi; W tăng 2 lần"
        ],
        correct: 2,
        solution: "C = ε₀S/d chỉ phụ thuộc kích thước tụ ⇒ U tăng 2 thì Q tăng 2 nhưng C KHÔNG ĐỔI. Năng lượng W = ½CU² tăng 2² = 4 lần.",
        trap: "Nhìn công thức C = Q/U tưởng U tăng thì C giảm!"
      },
      {
        source: "Đề cương PH1121 - Q9 (Ngắt nguồn)",
        chapter: 2,
        slideId: "S2-4",
        slideTitle: "2.4 Bẫy Ngắt nguồn vs Giữ nguồn",
        miniTestId: "MT2",
        mentalModel: "Giữ nguồn: U = const (W = ½CU²) | Ngắt nguồn: Q = const (W = Q²/2C).",
        question: "Một tụ phẳng vẫn ĐANG NỐI với nguồn điện không đổi U₀. Nếu kéo hai bản tụ ra xa nhau để khoảng cách d tăng gấp đôi thì năng lượng W của tụ sẽ:",
        options: ["Tăng 2 lần", "Giảm 2 lần", "Tăng 4 lần", "Không đổi"],
        correct: 1,
        solution: "Vẫn nối nguồn ⇒ U = U₀ = const! Khi d tăng 2 lần thì C = ε₀S/d GIẢM 2 lần ⇒ W = ½CU₀² GIẢM 2 lần!",
        trap: "Nhầm sang trường hợp NGẮT NGUỒN (Q = const ⇒ W tăng 2 lần)!"
      },
      {
        source: "Đề cương PH1121 - Q10",
        chapter: 3,
        slideId: "S3-1",
        slideTitle: "3.1 Dòng điện & Ohm vi phân",
        miniTestId: "MT3A",
        mentalModel: "Trường lạ bên trong nguồn điện đẩy dòng hạt đi ngược chiều trường tĩnh để duy trì mạch kín.",
        question: "Phát biểu nào sau đây SAI về dòng điện không đổi và mật độ dòng điện j⃗?",
        options: [
          "Định luật Ohm dạng vi phân là j⃗ = σ·E⃗ (với σ là độ dẫn điện).",
          "Cường độ dòng điện qua mặt S là thông lượng của véctơ mật độ dòng: I = ∫_S j⃗·dS⃗.",
          "Suất điện động của nguồn bằng lưu số véctơ trường lạ E⃗* dọc theo mạch kín.",
          "Trong kim loại, hạt tải điện chuyển động có hướng với vận tốc trung bình rất lớn gần bằng vận tốc ánh sáng."
        ],
        correct: 3,
        solution: "Tốc độ trôi trung bình v_trôi của electron trong dây kim loại rất nhỏ (chỉ khoảng 0,1 mm/s!), còn điện trường lan truyền mới đạt gần tốc độ ánh sáng.",
        trap: "Tưởng bật công tắc đèn sáng ngay là do electron chạy với tốc độ ánh sáng."
      },
      {
        source: "Đề cương PH1121 - Q11, Q12",
        chapter: 3,
        slideId: "S3-2",
        slideTitle: "3.2 Phân biệt B⃗ và H⃗",
        miniTestId: "MT3A",
        mentalModel: "Trong dòng đối xứng, H chỉ phụ thuộc I và kích thước; B = μμ₀H phụ thuộc môi trường μ.",
        question: "Xét các véctơ cảm ứng từ B⃗ và cường độ từ trường H⃗. Câu nào sau đây ĐÚNG?",
        options: [
          "Đơn vị của H là Tesla (T), của B là A/m.",
          "Trong môi trường đồng chất đẳng hướng, B⃗ = μμ₀·H⃗.",
          "H⃗ luôn vuông góc với B⃗.",
          "Độ lớn B tại tâm vòng dây tròn không phụ thuộc độ từ thẩm μ của môi trường."
        ],
        correct: 1,
        solution: "B⃗ = μμ₀H⃗ luôn cùng hướng trong môi trường đẳng hướng. Đơn vị chuẩn: B đo bằng Tesla (T), H đo bằng A/m.",
        trap: "Đổi ngược đơn vị giữa B và H!"
      },
      {
        source: "Đề cương PH1121 - Q15, Q16",
        chapter: 3,
        slideId: "S3-5",
        slideTitle: "3.5 O–G Từ trường & Ampere",
        miniTestId: "MT3B",
        mentalModel: "Từ trường là trường XOÁY: đường sức khép kín ⇒ ∮ B⃗·dS⃗ = 0 nhưng ∮ H⃗·dl⃗ = ∑I ≠ 0!",
        question: "Đặc trưng cơ bản của từ trường không đổi qua hai định lý tích phân kinh điển là:",
        options: [
          "Trường thế (∮ H⃗·dl⃗ = 0); đường cảm ứng từ hở.",
          "Trường xoáy (∮ H⃗·dl⃗ = ∑I_in); thông lượng qua mọi mặt kín bằng 0 (∮ B⃗·dS⃗ = 0).",
          "Định lý Ampere tính được H của mọi hình dạng dây bất kì dù không đối xứng.",
          "Cả đường sức điện tĩnh và cảm ứng từ đều khép kín."
        ],
        correct: 1,
        solution: "Từ trường không phải trường thế mà là TRƯỜNG XOÁY: các đường B⃗ luôn khép kín (nên O–G bằng 0) và lưu số H⃗ dọc theo đường kín bao dòng điện bằng ∑I.",
        trap: "Chọn nhầm C (trên thực tế định lý Ampere chỉ giải ra H dễ dàng khi dòng có tính đối xứng cao như dây thẳng vô hạn, ống dây, toroid)."
      },
      {
        source: "Đề cương PH1121 - Q16",
        chapter: 3,
        slideId: "S3-5",
        slideTitle: "3.5 Ống dây & Dây trụ",
        miniTestId: "MT3B",
        mentalModel: "Trong ống dây Solenoid đủ dài, từ trường ĐỀU và B = μ₀nI không phụ thuộc bán kính ống!",
        question: "Nếu giữ nguyên chiều dài l, số vòng dây N và dòng điện I của một ống dây thẳng dài (Solenoid), nhưng tăng ĐƯỜNG KÍNH ống dây lên gấp đôi thì cảm ứng từ B bên trong lòng ống dây sẽ:",
        options: ["Tăng 2 lần", "Tăng 4 lần", "Giảm 2 lần", "Không đổi"],
        correct: 3,
        solution: "B = μ₀ · (N/l) · I hoàn toàn KHÔNG chứa bán kính R hay diện tích tiết diện S của ống dây ⇒ B không đổi!",
        trap: "Nhầm sang công thức tự cảm L = μ₀(N²/l)S có chứa S!"
      },
      {
        source: "Đề cương PH1121 - Q18",
        chapter: 3,
        slideId: "S3-6",
        slideTitle: "3.6 Tương tác 2 dòng song song",
        miniTestId: "MT3C",
        mentalModel: "Dòng cùng chiều HÚT nhau; dòng ngược chiều ĐẨY nhau!",
        question: "Hai dây dẫn thẳng dài song song đặt gần nhau. Chúng sẽ HÚT nhau nếu dòng điện chạy trong hai dây:",
        options: [
          "Ngược chiều nhau",
          "Cùng chiều nhau",
          "Vuông góc nhau",
          "Chỉ hút khi cả hai đều mang dòng âm"
        ],
        correct: 1,
        solution: "Nhờ quy tắc bàn tay phải + bàn tay trái: 2 dòng điện song song CÙNG CHIỀU thì HÚT nhau; NGƯỢC CHIỀU thì ĐẨY nhau.",
        trap: "Áp dụng lộn quy tắc điện tích (cùng dấu đẩy nhau) sang dòng điện!"
      },
      {
        source: "Đề cương PH1121 - Q21",
        chapter: 3,
        slideId: "S3-7",
        slideTitle: "3.7 Công của từ lực vs Lorentz",
        miniTestId: "MT3C",
        mentalModel: "Lực Ampere lên mạch dòng điện CÓ sinh công (A = I·ΔΦ); lực Lorentz lên 1 hạt KHÔNG sinh công!",
        question: "So sánh ĐÚNG về công của lực từ tác dụng lên dòng điện (Ampere) và công của lực Lorentz tác dụng lên hạt tích điện chuyển động trong từ trường đều:",
        options: [
          "Cả lực từ lên mạch dòng điện và lực Lorentz đều luôn bằng 0.",
          "Lực từ lên mạch dòng điện CÓ thể sinh công (A = I·ΔΦ); lực Lorentz LUÔN có công bằng 0.",
          "Lực Lorentz sinh công dương khi hạt chuyển động tròn đều.",
          "Lực từ lên mạch điện bằng 0, chỉ lực Lorentz mới sinh công."
        ],
        correct: 1,
        solution: "Lực Lorentz f⃗_L = q[v⃗×B⃗] luôn vuông góc vận tốc v⃗ tại mọi thời điểm nên công luôn = 0. Còn với dây dẫn di chuyển trong từ trường, từ lực tác dụng lên mạch dòng điện sinh công A = I(Φ₂ − Φ₁).",
        trap: "Đồng nhất lực Lorentz không sinh công với lực từ tổng hợp không sinh công."
      },
      {
        source: "Đề cương PH1121 - Q20",
        chapter: 3,
        slideId: "S3-7",
        slideTitle: "3.7 Chuyển động xoắn ốc & Cyclotron",
        miniTestId: "MT3C",
        mentalModel: "Chu kì quay T = 2πm / (|q|B) KHÔNG phụ thuộc tốc độ v của hạt!",
        question: "Một proton bay vuông góc vào một vùng từ trường đều B với vận tốc đầu v₁, quay theo quỹ đạo tròn bán kính R₁ và chu kì T₁. Nếu tăng vận tốc đầu lên gấp đôi (v₂ = 2v₁) thì bán kính R₂ và chu kì T₂ mới sẽ là:",
        options: [
          "R₂ = 2R₁; T₂ = 2T₁",
          "R₂ = 2R₁; T₂ = T₁",
          "R₂ = 4R₁; T₂ = 2T₁",
          "R₂ = R₁; T₂ = ½ T₁"
        ],
        correct: 1,
        solution: "R = mv/(|q|B) tỷ lệ thuận với v ⇒ R tăng 2 lần. Chu kì T = 2πm/(|q|B) hoàn toàn ĐỘC LẬP với v ⇒ T KHÔNG ĐỔI (vòng rộng gấp đôi nhưng chạy nhanh gấp đôi nên quay hết 1 vòng đúng bằng thời gian cũ!).",
        trap: "Tưởng vòng tròn to gấp đôi thì mất thời gian gấp đôi — đây là nguyên lý cốt lõi giúp máy gia tốc Cyclotron hoạt động!"
      },
      {
        source: "Đề cương PH1121 - Tổng hợp công thức",
        chapter: 1,
        slideId: "S1-3",
        slideTitle: "1.3 Vòng dây tích điện đều",
        miniTestId: "MT1B",
        mentalModel: "Trên trục vòng dây: tâm (x=0) E=0; đạt đỉnh tại x = R/√2.",
        question: "Một vòng dây tròn mảnh bán kính R mang điện tích Q phân bố đều. Điểm M nằm trên trục đối xứng của vòng dây, cách tâm O khoảng x. Vị trí nào cho độ lớn E lớn nhất?",
        options: ["Tại tâm vòng dây x = 0", "Tại x = R", "Tại x = R / √2", "Tại x = 2R"],
        correct: 2,
        solution: "E(x) = k|Q|x / (x² + R²)^(3/2). Đạo hàm bằng 0 tại x² = R²/2 ⇔ x = R / √2.",
        trap: "Tưởng gần vòng nhất (tâm x = 0) thì E mạnh nhất, nhưng tại tâm các hướng đối diện tự triệt tiêu về 0!"
      }
    ]
  }
];
