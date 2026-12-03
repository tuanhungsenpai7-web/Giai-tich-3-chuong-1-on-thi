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
        formulaOrigin: `Từ <b>Slide 1.2</b> — Quy tắc vị trí điểm triệt tiêu điện trường: hai điện tích TRÁI DẤU thì điểm có E⃗ = 0⃗ phải nằm NGOÀI đoạn nối và gần điện tích có độ lớn nhỏ hơn: ${SOLEQ(`${FR("|q₁|", "r₁²")} = ${FR("|q₂|", "r₂²")}  ⇒  ${FR("r₁", "r₂")} = ${SQ(FR("|q₁|", "|q₂|"))}`)}`,
        mentalModel: "Trái dấu đặt NGOÀI — gần điện tích |q| nhỏ hơn; ở đây q₁ = −4q₂ nên |q₁| LỚN gấp 4 lần |q₂| ⇒ M gần q₂ và xa q₁!",
        question: "Hai điện tích điểm q₁, q₂ (với q₁ = −4q₂, q₁ < 0) đặt tại hai điểm P, Q cách nhau l = 10 cm trong không khí. Điểm M có cường độ điện trường bằng 0 cách q₁ một khoảng là:",
        options: ["20 cm", "10 cm", "15 cm", "26 cm"],
        correct: 0,
        solution: `<b>Bước 1 — Biện luận vị trí M:</b><br/>Vì q₁ và q₂ trái dấu và |q₁| = 4|q₂| > |q₂|, điểm M phải nằm <b>NGOÀI</b> đoạn PQ về phía điện tích có độ lớn bé hơn là q₂.<br/><b>Bước 2 — Thiết lập phương trình khoảng cách:</b><br/>Đặt MQ = r₂ ⇒ MP = r₁ = r₂ + 10 cm.${SOLEQ(`${FR("r₁", "r₂")} = ${SQ(FR("|q₁|", "|q₂|"))} = ${SQ("4")} = 2  ⇒  r₂ + 10 = 2r₂  ⇒  r₂ = 10 cm`)}Vậy khoảng cách tới q₁ là: r₁ = 10 + 10 = <b>20 cm</b> ⇒ Chọn A.`,
        trap: "Trả lời nhầm r₂ = 10 cm trong khi đề hỏi khoảng cách tới q₁!"
      },
      {
        source: "Đề 19 - Câu 2",
        chapter: 1,
        slideId: "S1-6",
        slideTitle: "1.6 O–G Hai bản song song trái dấu",
        miniTestId: "MT1C",
        formulaOrigin: `Từ <b>Slide 1.6</b> — Giữa hai bản tụ phẳng rộng mang điện bằng nhau trái dấu (±σ), hai điện trường ${FR("σ", "2ε₀")} cộng cùng chiều cho ta: ${SOLEQ(`E = ${FR("σ", "ε₀")} = ${FR("Q", "ε₀·S")}`)}`,
        mentalModel: "Giữa 2 bản kim loại phẳng đối nhau: E = σ/ε₀ = Q / (ε₀S)!",
        question: "Hai bản kim loại lớn có diện tích 1,0 m² nằm đối diện nhau cách nhau 5,0 cm mang điện tích bằng nhau trái dấu. Nếu E ở giữa hai bản bằng 55 V/m thì độ lớn điện tích trên mỗi bản là:",
        options: ["0,443·10⁻¹⁰ C", "0,487·10⁻⁹ C", "0,443·10⁻⁹ C", "0,487·10⁻¹⁰ C"],
        correct: 1,
        solution: `Thay số vào công thức điện trường giữa hai bản phẳng đối diện (không chia 2):${SOLEQ(`Q = σ·S = ε₀·E·S = 8,86·10⁻¹² · 55 · 1,0 = 4,873·10⁻¹⁰ C = 0,487·10⁻⁹ C`)}⇒ Chọn đáp án B.`,
        trap: "Nhân/chia nhầm hệ số 2 từ công thức mặt phẳng đơn σ/(2ε₀)!"
      },
      {
        source: "Đề 19 - Câu 3",
        chapter: 1,
        slideId: "S1-6",
        slideTitle: "1.6 Con lắc cạnh mặt phẳng vô hạn",
        miniTestId: "MT1C",
        formulaOrigin: `Từ <b>Slide 1.6 &amp; BT 1.13</b> — Mặt phẳng vô hạn tạo điện trường đều E = ${FR("σ", "2ε₀")}; điều kiện cân bằng con lắc: ${SOLEQ(`tan α = ${FR("q·E", "m·g")}  ⇒  q = ${FR("m·g·tan α", "E")}`)}`,
        mentalModel: "Cân bằng dây treo: tan α = F / (mg) = q·σ / (2ε₀·m·g).",
        question: "Một mặt phẳng vô hạn tích điện đều mật độ σ = 10⁻⁸ C/m² và B là quả cầu nhỏ tích điện cùng dấu khối lượng m = 1 g treo lệch dây góc 15° so với phương thẳng đứng. Điện tích của quả cầu gần nhất giá trị nào?",
        options: ["6,49·10⁻⁶ C", "4,66·10⁻⁶ C", "4,81·10⁻⁶ C", "5,66·10⁻⁶ C"],
        correct: 1,
        solution: `<b>Bước 1 — Tính cường độ điện trường của mặt phẳng:</b>${SOLEQ(`E = ${FR("σ", "2ε₀")} = ${FR("10⁻⁸", "2 · 8,86·10⁻¹²")} ≈ 564,3 V/m`)}<b>Bước 2 — Tính q từ cân bằng dây treo (m = 10⁻³ kg):</b>${SOLEQ(`q = ${FR("m·g·tan 15°", "E")} = ${FR("10⁻³ · 9,81 · 0,26795", "564,3")} ≈ 4,66·10⁻⁶ C`)}⇒ Chọn đáp án B.`,
        trap: "Quên hệ số 1/2 ở công thức mặt phẳng vô hạn σ/(2ε₀)!"
      },
      {
        source: "Đề 19 - Câu 4",
        chapter: 2,
        slideId: "S2-1",
        slideTitle: "2.1 Điện trường sát bản KIM LOẠI",
        miniTestId: "MT2",
        formulaOrigin: `Từ <b>Slide 2.1 &amp; 1.6</b> — Với <b>bản KIM LOẠI rộng</b> tích điện mật độ mặt σ (bên trong E = 0), mặt ngoài gây điện trường đều ngay sát bản là ${FR("σ", "ε₀")} (gấp đôi tấm nhựa mảnh); dừng lại khi thế năng hãm cân bằng động năng: e·E·d = W_đ.`,
        mentalModel: "PHÂN BIỆT: BẢN KIM LOẠI tích điện σ ngoài không khí có E = σ / ε₀ (KHÔNG có số 2)!",
        question: "Một electron được bắn thẳng đến tấm một bản KIM LOẠI rộng có điện tích âm dư với mật độ điện mặt σ = 2,0·10⁻⁶ C/m². Nếu động năng ban đầu bằng 100 eV và nó vừa kịp dừng ngay sát bản thì nó phải được bắn cách bản bao nhiêu?",
        options: ["8,86 mm", "4,43 mm", "0,886 mm", "0,443 mm"],
        correct: 3,
        solution: `<b>Bước 1 — Tính cường độ điện trường bên ngoài bản KIM LOẠI rộng:</b>${SOLEQ(`E = ${FR("σ", "ε₀")} = ${FR("2,0·10⁻⁶", "8,86·10⁻¹²")} ≈ 2,257·10⁵ V/m`)}<b>Bước 2 — Bảo toàn năng lượng: công lực hãm |e|·E·d bằng động năng 100 eV (tức U = 100 V):</b>${SOLEQ(`d = ${FR("100 V", "E")} = ${FR("100", "2,257·10⁵")} ≈ 4,43·10⁻⁴ m = 0,443 mm`)}⇒ Chọn đáp án D.`,
        trap: "Nhầm sang công thức tấm nhựa vô hạn mảnh σ/(2ε₀) sẽ chọn nhầm C. 0,886 mm!"
      },
      {
        source: "Đề 19 - Câu 5",
        chapter: 1,
        slideId: "S1-6",
        slideTitle: "1.6 Hai dây trụ song song (BT 1.22)",
        miniTestId: "MT1C",
        formulaOrigin: `Từ <b>Slide 1.6 &amp; BT 1.22</b> — Tại trung điểm của hai dây dẫn trụ song song tích điện trái dấu, hiệu điện thế hai dây U = ${FR("λ", "πε₀")}ln(${FR("l−r", "r")}) cho cường độ điện trường tại trung điểm: ${SOLEQ(`E_giữa = ${FR("2U", `l·ln(${FR("l − r", "r")})`)}`)}`,
        mentalModel: "E_giữa = 2·U / [l · ln((l − r) / r)].",
        question: "Giữa hai dây dẫn hình trụ song song đặt trong không khí cách nhau l = 20 cm có hiệu điện thế U = 2 000 V. Bán kính mỗi dây r = 1 mm. Cường độ điện trường tại trung điểm hai sợi dây là:",
        options: ["3 780 V/m", "3 980 V/m", "3 880 V/m", "4 000 V/m"],
        correct: 0,
        solution: `Đổi đơn vị đồng nhất: l = 200 mm = 0,20 m; r = 1 mm ⇒ l − r = 199 mm.<br/>Thay vào công thức từ Bài 1.22:${SOLEQ(`E = ${FR("2 · 2 000", "0,20 · ln 199")} = ${FR("20 000", "5,2933")} ≈ 3 778 V/m ≈ 3 780 V/m`)}⇒ Chọn đáp án A.`,
        trap: "Quên hệ số 2 ở tử số (vì tại trung điểm có 2 dây trái dấu đẩy và hút cùng chiều!)."
      },
      {
        source: "Đề 19 - Câu 6",
        chapter: 2,
        slideId: "S2-3",
        slideTitle: "2.3 Tụ điện trụ",
        miniTestId: "MT2",
        formulaOrigin: `Từ <b>Slide 2.3</b> — Trong tụ điện trụ, cường độ điện trường E(r) = ${FR("λ", "2πε₀r")} kết hợp U = ${FR("λ", "2πε₀")}ln(${FR("R₂", "R₁")}) khử λ cho trực tiếp: ${SOLEQ(`E(r) = ${FR("U", `r·ln(${FR("R₂", "R₁")})`)}`)}`,
        mentalModel: "E(r) trong tụ trụ = U / [r · ln(R₂/R₁)].",
        question: "Một tụ điện trụ bán kính mặt trụ trong R₁ = 1 cm và ngoài R₂ = 2 cm, hiệu điện thế giữa hai mặt U = 350 V. Cường độ điện trường tại điểm cách trục đối xứng r = 1,5 cm gần nhất giá trị nào?",
        options: ["32,67 kV/m", "33,66 kV/m", "31,68 kV/m", "36,63 kV/m"],
        correct: 1,
        solution: `Đổi r = 1,5 cm = 0,015 m; ${FR("R₂", "R₁")} = ${FR("2", "1")} = 2.<br/>Thay vào công thức tụ trụ:${SOLEQ(`E(0,015) = ${FR("350", "0,015 · ln 2")} = ${FR("350", "0,015 · 0,69315")} ≈ 33 663 V/m ≈ 33,66 kV/m`)}⇒ Chọn đáp án B.`,
        trap: "Nhẩm nhầm khoảng cách R₂ − R₁ = 1 cm thay cho r·ln(R₂/R₁)!"
      },
      {
        source: "Đề 20251 GK - Câu 15",
        chapter: 2,
        slideId: "S2-3",
        slideTitle: "2.3 Tụ cầu đồng tâm",
        miniTestId: "MT2",
        formulaOrigin: `Từ <b>Slide 2.3</b> — Trong tụ cầu đồng tâm, kết hợp E(r) = ${FR("kQ", "r²")} với U = kQ(${FR("1", "R₁")} − ${FR("1", "R₂")}) khử kQ cho công thức liên hệ trực tiếp: ${SOLEQ(`E(r) = ${FR("U", `r²·(${FR("1", "R₁")} − ${FR("1", "R₂")})`)}`)}`,
        mentalModel: "E(r) = U / [r² · (1/R₁ − 1/R₂)].",
        question: "Một tụ điện cầu có bán kính R₁ = 1 cm và R₂ = 2 cm, hiệu điện thế giữa hai mặt U = 250 V. Cường độ điện trường tại điểm cách tâm r = 1,5 cm là:",
        options: ["24,04 kV/m", "25,22 kV/m", "22,22 kV/m", "25,04 kV/m"],
        correct: 2,
        solution: `<b>Bước 1 — Tính thừa số nghịch đảo bán kính:</b><br/>${FR("1", "R₁")} − ${FR("1", "R₂")} = ${FR("1", "0,01")} − ${FR("1", "0,02")} = 50 m⁻¹.<br/><b>Bước 2 — Tính E tại r = 0,015 m:</b>${SOLEQ(`E = ${FR("250", "0,015² · 50")} = ${FR("250", "0,01125")} = 22 222 V/m = 22,22 kV/m`)}⇒ Chọn đáp án C.`,
        trap: "Dùng công thức tụ phẳng U/d = 250/0,01 = 25 kV/m áp dụng vào tụ cầu!"
      },
      {
        source: "Đề 20251 GK - Câu 8",
        chapter: 1,
        slideId: "S1-1",
        slideTitle: "1.1 Chạm hai quả cầu dẫn",
        miniTestId: "MT1A",
        formulaOrigin: `Từ <b>Slide 1.1</b> — Bảo toàn điện tích khi chạm hai quả cầu dẫn giống hệt nhau rồi tách ra: q'₁ = q'₂ = ${FR("q₁ + q₂", "2")}. Kết hợp dấu lực (hút ⇒ q₁q₂ < 0; đẩy ⇒ q'² > 0) lập hệ tổng &amp; tích.`,
        mentalModel: "Chạm nối dây: q' = (q₁ + q₂)/2; tích ban đầu âm (hút), tích sau dương (đẩy).",
        question: "Hai quả cầu dẫn điện giống nhau giữ cố định cách nhau 50 cm, ban đầu hút nhau lực 0,108 N. Nối chúng bằng dây dẫn rồi bỏ dây đi thì đẩy nhau với lực 0,036 N. Điện tích ban đầu trên hai quả cầu có thể là:",
        options: [
          "q₁ = −3 μC; q₂ = 1 μC",
          "q₁ = 3 μC; q₂ = −1 μC",
          "Cả A và B đều sai",
          "Cả A và B đều thỏa mãn"
        ],
        correct: 3,
        solution: `<b>Bước 1 — Từ lực hút ban đầu tìm tích q₁·q₂ (r = 0,5 m):</b>${SOLEQ(`|q₁·q₂| = ${FR("0,108 · 0,5²", "9·10⁹")} = 3·10⁻¹² C²  ⇒  q₁·q₂ = −3·10⁻¹² C²  (vì hút nhau)`)}<b>Bước 2 — Sau khi chạm nối (q' = ${FR("q₁+q₂", "2")}):</b>${SOLEQ(`|q'| = ${SQ(FR("0,036 · 0,5²", "9·10⁹"))} = 10⁻⁶ C  ⇒  q₁ + q₂ = ±2·10⁻⁶ C`)}Giải hệ tích = −3·10⁻¹² và tổng = ±2·10⁻⁶ thu được <b>CẢ HAI cặp nghiệm</b> (−3 μC; +1 μC) và (+3 μC; −1 μC) đều đúng ⇒ Chọn D.`,
        trap: "Vội khoanh ngay A hoặc B mà bỏ quên cặp nghiệm đối dấu còn lại!"
      },
      {
        source: "Đề 19 - Câu 10 (BT 4.4)",
        chapter: 3,
        slideId: "S3-2",
        slideTitle: "3.2 Triệt tiêu từ trường 3 dây",
        miniTestId: "MT3A",
        formulaOrigin: `Từ <b>Slide 3.2 &amp; BT 4.4</b> — Biện luận hướng nắm tay phải: trên đoạn BC 3 véctơ cùng chiều; trên đoạn AB: H⃗₁ + H⃗₃ ngược chiều H⃗₂: ${SOLEQ(`${FR("1", "x")} + ${FR("2", "12 − x")} = ${FR("1", "6 − x")}`)}`,
        mentalModel: "I₁(⊗) và I₃(⊙) cùng chiều trên AB, đối lập với I₂(⊗) ở giữa.",
        question: "Ba dòng thẳng song song dài vô hạn nằm trên một mặt phẳng cắt đường thẳng ABC tại A(I₁ = I, ⊗), B(I₂ = I, ⊗), C(I₃ = 2I, ⊙) với AB = BC = 6 cm. Trên đoạn AC, điểm M có từ trường bằng 0 cách A bao nhiêu?",
        options: ["3,3 cm", "3,1 cm", "3,8 cm", "4,0 cm"],
        correct: 3,
        solution: `Trên đoạn AB (0 < x < 6 cm), ta có điều kiện H₁ + H₃ = H₂:${SOLEQ(`${FR("1", "x")} + ${FR("2", "12 − x")} = ${FR("1", "6 − x")}  ⇒  ${FR("12 + x", "x(12 − x)")} = ${FR("1", "6 − x")}`)}Nhân chéo rút gọn:<br/>(12 + x)(6 − x) = x(12 − x) ⇔ 72 − 6x = 12x ⇔ 18x = 72 ⇒ <b>x = 4,0 cm</b> ⇒ Chọn D.`,
        trap: "Nhầm hướng từ trường trên đoạn BC hoặc thay nhầm khoảng cách tới C là 6 − x."
      },
      {
        source: "Đề 19 - Câu 11 (BT 4.29)",
        chapter: 3,
        slideId: "S3-6",
        slideTitle: "3.6 Lực từ trên nửa vòng tròn",
        miniTestId: "MT3C",
        formulaOrigin: `Từ <b>Slide 3.6 &amp; BT 4.29</b> — Trong từ trường ĐỀU B⃗, lực từ tác dụng lên dây uốn cong nửa vòng tròn bằng lực tác dụng lên dây cung thẳng nối hai đầu mút L = 2R = ${FR("2s", "π")}: ${SOLEQ(`F = B·I·L = B·I·(2R)`)}`,
        mentalModel: "Lực từ trên cung cong bằng lực trên dây cung thẳng L = 2R = 2s/π!",
        question: "Trong từ trường đều B = 0,4 T vuông góc mặt dây, đặt một dây dẫn uốn thành nửa vòng tròn dài s = 31,4 cm có dòng I = 20 A chạy qua. Lực từ tác dụng lên dây dẫn là:",
        options: ["1,3 N", "1,4 N", "0,8 N", "1,6 N"],
        correct: 3,
        solution: `<b>Bước 1 — Tìm đường kính hiệu dụng L = 2R từ chiều dài cung s = 0,314 m:</b>${SOLEQ(`s = πR  ⇒  R = ${FR("0,314", "3,14")} = 0,10 m  ⇒  L = 2R = 0,20 m`)}<b>Bước 2 — Tính lực từ Ampere (L⃗ ⊥ B⃗):</b>${SOLEQ(`F = B·I·L = 0,4 · 20 · 0,20 = 1,6 N`)}⇒ Chọn đáp án D.`,
        trap: "Thay thẳng chiều dài cung s = 0,314 m vào B·I·s!"
      },
      {
        source: "Đề 19 - Câu 12",
        chapter: 3,
        slideId: "S3-2",
        slideTitle: "3.2 Biot–Savart khung chữ nhật",
        miniTestId: "MT3A",
        formulaOrigin: `Từ <b>Slide 3.2</b> — Cộng cùng chiều 4 đoạn dây thẳng tạo thành khung chữ nhật cạnh a × b (mỗi cạnh b cách tâm a/2 với sin α = ${FR("b", SQ("a²+b²"))}; cạnh a cách b/2 với sin β = ${FR("a", SQ("a²+b²"))}): ${SOLEQ(`H_O = ${FR("2I", "π")}·${FR(SQ("a² + b²"), "a·b")}`)}`,
        mentalModel: "Tâm khung chữ nhật a×b: H_O = (2I/π)·√(a²+b²)/(ab).",
        question: "Một dây dẫn uốn thành hình chữ nhật có các cạnh a = 11 cm, b = 16 cm có dòng điện I = 5 A chạy qua. Cường độ từ trường tại tâm khung dây chữ nhật là:",
        options: ["35,1 A/m", "42,2 A/m", "32,9 A/m", "30,1 A/m"],
        correct: 0,
        solution: `Đổi a = 0,11 m; b = 0,16 m.<br/>Tổng hợp 2 cặp cạnh đối cùng chiều đường sức tại tâm O:${SOLEQ(`H_O = ${FR("2I", "π")}·${FR(SQ("a² + b²"), "a·b")} = ${FR("2 · 5", "3,1416")}·${FR(SQ("0,11² + 0,16²"), "0,11 · 0,16")} ≈ 35,12 A/m`)}⇒ Chọn đáp án A.`,
        trap: "Nhầm mẫu số trong khung chữ nhật là a² + b² thay vì tích a·b."
      },
      {
        source: "Đề 19 - Câu 13",
        chapter: 3,
        slideId: "S3-2",
        slideTitle: "3.2 Hai dây song song tại điểm đối xứng",
        miniTestId: "MT3A",
        formulaOrigin: `Từ <b>Slide 3.2</b> — Hai dòng ngược chiều đặt cách nhau d sinh tại P trên trung trực (cao R) hai véctơ đối xứng độ lớn B₁ = B₂ = ${FR("μ₀I", "2πr")}. Khi chiếu, thành phần ngang triệt tiêu, còn lại dọc trục trung trực nhân 2 cos α = 2·${FR("d/2", "r")}: ${SOLEQ(`B_P = 2·B₁·cos α = ${FR("μ₀·I·d", "2π·r²")}`)}`,
        mentalModel: "Hai dây cách nhau d mang dòng ngược chiều: r² = R² + d²/4 = (4R² + d²)/4, chiếu dọc trung trực ra cos α = (d/2)/r!",
        question: "Hai dây dẫn thẳng dài song song cách nhau đoạn d mang dòng điện bằng nhau I nhưng ngược chiều nhau (tạo tam giác cân đáy d, trung tuyến R từ trung điểm hai dây lên điểm P nằm trên mặt phẳng trung trực của 2 dây). Cảm ứng từ tổng hợp tại P có độ lớn là:",
        svg: SVG(`
          <circle cx="65" cy="126" r="10" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>
          <circle cx="65" cy="126" r="3" fill="#dc2626"/>
          <text x="48" y="130" text-anchor="end" font-size="11" font-weight="800" fill="#dc2626">I (⊙)</text>
          <circle cx="245" cy="126" r="10" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>
          <text x="245" y="130" text-anchor="middle" font-size="13" font-weight="800" fill="#2563eb">×</text>
          <text x="268" y="130" font-size="11" font-weight="800" fill="#2563eb">I (⊗)</text>
          <line x1="75" y1="126" x2="235" y2="126" stroke="#94a3b8" stroke-dasharray="3,2"/>
          <line x1="155" y1="126" x2="155" y2="62" stroke="#64748b" stroke-dasharray="3,2"/>
          <line x1="65" y1="126" x2="155" y2="62" stroke="#94a3b8"/>
          <line x1="245" y1="126" x2="155" y2="62" stroke="#94a3b8"/>
          <circle cx="155" cy="62" r="4" fill="#059669"/>
          <text x="166" y="70" font-size="11.5" font-weight="800" fill="#059669">P</text>
          <line x1="155" y1="62" x2="112" y2="24" stroke="#dc2626" stroke-width="2.2" marker-end="url(#ex4R)"/>
          <text x="98" y="24" text-anchor="end" font-size="11" font-weight="800" fill="#dc2626">B⃗₁</text>
          <line x1="155" y1="62" x2="198" y2="24" stroke="#2563eb" stroke-width="2.2" marker-end="url(#ex4B)"/>
          <text x="206" y="24" font-size="11" font-weight="800" fill="#2563eb">B⃗₂</text>
          <line x1="155" y1="62" x2="155" y2="14" stroke="#059669" stroke-width="2.6" marker-end="url(#ex4G)"/>
          <text x="164" y="18" font-size="11.5" font-weight="800" fill="#059669">B⃗</text>
          <text x="164" y="102" font-size="11" font-weight="700">R</text>
          <text x="108" y="88" text-anchor="end" font-size="10.5" fill="#475569">r</text>
          <text x="155" y="146" text-anchor="middle" font-size="11" font-weight="700">Khoảng cách d = 2·(d/2)</text>
          <defs>
            <marker id="ex4R" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#dc2626"/></marker>
            <marker id="ex4B" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#2563eb"/></marker>
            <marker id="ex4G" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#059669"/></marker>
          </defs>
        `, 310, 156, "Tổng hợp véctơ B⃗₁, B⃗₂ đối xứng tại P trên mặt trung trực"),
        options: [
          "μ₀ I d / [π(R² + d²)]",
          "μ₀ I d / [2π(4R² + d²)]",
          "2 μ₀ I d / [π(4R² + d²)]",
          "μ₀ I R / [π(4R² + d²)]"
        ],
        correct: 2,
        solution: `<b>Bước 1 — Khoảng cách r từ mỗi dây đến P:</b>${SOLEQ(`r² = R² + (${FR("d", "2")})² = ${FR("4R² + d²", "4")}`)}<b>Bước 2 — Chiếu tổng hợp hai véctơ đối xứng lên trung trực (cos α = ${FR("d/2", "r")}):</b>${SOLEQ(`B_P = 2·${FR("μ₀·I", "2πr")}·${FR("d/2", "r")} = ${FR("μ₀·I·d", "2π·r²")} = ${FR("2·μ₀·I·d", "π(4R² + d²)")}`)}⇒ Chọn đáp án C.`,
        trap: "Nhầm r² = R² + d² hoặc lấy nhầm sin α = R/r (gây nhầm sang câu D) — khi 2 dây NGƯỢC chiều thì thành phần dọc trục trung trực cộng lại (cos α = (d/2)/r)!"
      },
      {
        source: "Đề 19 - Câu 14 (BT 4.21)",
        chapter: 3,
        slideId: "S3-4",
        slideTitle: "3.4 Từ thông cực đại khung quay",
        miniTestId: "MT3B",
        formulaOrigin: `Từ <b>Slide 3.4 &amp; BT 4.21</b> — Khi đề cho cường độ từ trường H (A/m) trong không khí, phải đổi qua cảm ứng từ B = μ₀·H rồi mới nhân S: ${SOLEQ(`Φ_max = B·S = μ₀·H·S`)}`,
        mentalModel: "Φ_max = μ₀ · H · S.",
        question: "Một khung dây phẳng diện tích 20 cm² đặt trong từ trường đều có cường độ H = 2·10⁴ A/m, trục quay vuông góc đường sức từ. Từ thông cực đại gửi qua khung dây là:",
        options: ["5,02·10⁻⁵ Wb", "6,21·10⁻⁵ Wb", "5,66·10⁻⁵ Wb", "7,07·10⁻⁵ Wb"],
        correct: 0,
        solution: `Đổi S = 20 cm² = 20·10⁻⁴ m².<br/>Tính từ thông cực đại (đừng quên μ₀ = 4π·10⁻⁷):${SOLEQ(`Φ_max = μ₀·H·S = (4 · 3,14·10⁻⁷ · 2·10⁴) · (20·10⁻⁴) = 5,024·10⁻⁵ Wb ≈ 5,02·10⁻⁵ Wb`)}⇒ Chọn đáp án A.`,
        trap: "Quên nhân μ₀ = 4π·10⁻⁷ khi đề cho H (A/m) thay vì B (Tesla)!"
      },
      {
        source: "Đề 19 - Câu 15 (BT 4.13b)",
        chapter: 3,
        slideId: "S3-3",
        slideTitle: "3.3 Cảm ứng từ trên trục vòng tròn",
        miniTestId: "MT3A",
        formulaOrigin: `Từ <b>Slide 3.3 &amp; BT 4.13</b> — Công thức cảm ứng từ tại điểm trên trục đối xứng của vòng tròn bán kính R cách tâm đoạn h: ${SOLEQ(`B(h) = ${FR("μ₀·I·R²", "2(R² + h²)^(3/2)")}`)}`,
        mentalModel: "B = μ₀ I R² / [2(R² + h²)^(3/2)]. Bộ 3 Pythagoras 9-12-15!",
        question: "Một vòng dây tròn bán kính R = 9 cm mang dòng I = 10 A đặt trong không khí. Cảm ứng từ B tại điểm trên trục vòng dây cách tâm đoạn h = 12 cm là:",
        options: ["9,04·10⁻⁶ T", "15,07·10⁻⁶ T", "13,66·10⁻⁶ T", "10,04·10⁻⁶ T"],
        correct: 1,
        solution: `Đổi R = 0,09 m; h = 0,12 m ⇒ khoảng cách đường sinh r = ${SQ("0,09² + 0,12²")} = 0,15 m.<br/>⇒ (R² + h²)^(3/2) = r³ = 0,15³ = 3,375·10⁻³ m³:${SOLEQ(`B = ${FR("4 · 3,14·10⁻⁷ · 10 · 0,09²", "2 · 3,375·10⁻³")} ≈ 15,07·10⁻⁶ T`)}⇒ Chọn đáp án B.`,
        trap: "Lấy mẫu (R² + h²) mũ 1 hoặc mũ 2 thay vì mũ 3/2!"
      },
      {
        source: "Đề Thầy Phong - Câu 2 (Biến tấu 4.34)",
        chapter: 3,
        slideId: "S3-6",
        slideTitle: "3.6 Lực từ lên dây đặt vuông góc dây thẳng",
        miniTestId: "MT3C",
        formulaOrigin: `Từ <b>Slide 3.6 &amp; 3.2</b> — Thanh dẫn đặt vuông góc dây thẳng I nhưng vẫn vuông góc đường sức từ B⃗(x) = ${FR("μ₀I", "2πx")} (vì B⃗ đâm vuông góc mặt phẳng chứa hai dây!) ⇒ tích phân dF = I₀·B(x) dx từ a đến b.`,
        mentalModel: "dF = B(x)·I₀·dx với B(x) = μ₀I/(2πx) ⇒ tích phân từ a tới b ra ln(b/a)!",
        question: "Một thanh dẫn điện có dòng I₀ chạy qua đặt VUÔNG GÓC với dòng thẳng dài vô hạn cường độ I (đồng phẳng). Hai đầu thanh cách dòng thẳng các khoảng a và b (b > a). Độ lớn lực từ tác dụng lên thanh trong không khí là:",
        svg: SVG(`
          <line x1="50" y1="16" x2="50" y2="112" stroke="#dc2626" stroke-width="3.2"/>
          <text x="38" y="30" text-anchor="end" font-size="11.5" font-weight="800" fill="#dc2626">I</text>
          <line x1="98" y1="58" x2="215" y2="58" stroke="#2563eb" stroke-width="3.2"/>
          <text x="156" y="46" text-anchor="middle" font-size="11.5" font-weight="800" fill="#2563eb">Thanh I₀ →</text>
          <text x="156" y="76" text-anchor="middle" font-size="10.5" font-weight="700" fill="#059669">dF = I₀·B(x)·dx  (B⃗ ⊗)</text>
          <line x1="50" y1="92" x2="98" y2="92" stroke="#475569" stroke-width="1.3"/>
          <text x="74" y="106" text-anchor="middle" font-size="10.5">a</text>
          <line x1="50" y1="112" x2="215" y2="112" stroke="#475569" stroke-width="1.3"/>
          <text x="132" y="124" text-anchor="middle" font-size="10.5">b</text>
        `, 280, 132, "Thanh dòng I₀ đặt vuông góc dây thẳng dài I"),
        options: [
          "(μ₀ I₀ I / 2π) · ln(b/a)",
          "0",
          "(μ₀ I₀ I / 2πb) · (b − a)",
          "(μ₀ I₀ I / 2πa) · (b − a)"
        ],
        correct: 0,
        solution: `Tại mọi điểm trên thanh cách dây đoạn x ∈ [a, b], cảm ứng từ B⃗(x) hướng vuông góc mặt phẳng hình vẽ ⇒ <b>B⃗(x) ⊥ thanh I₀</b>.<br/>Lấy vi phân lực dF = I₀·B(x) dx = ${FR("μ₀·I₀·I", "2πx")} dx (tất cả đều cùng chiều song song dây I) rồi tích phân:${SOLEQ(`F = ${INT("a", "b", FR("μ₀·I₀·I", "2πx") + " dx")} = ${FR("μ₀·I₀·I", "2π")}·ln(${FR("b", "a")})`)}⇒ Chọn đáp án A.`,
        trap: "Tưởng hai dòng vuông góc nhau thì lực = 0 (lực = 0 chỉ khi thanh I⃗₀ ∥ B⃗, nhưng ở đây I⃗₀ ⊥ B⃗!)."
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
        formulaOrigin: `Từ <b>Slide 1.4 &amp; 1.7</b> — Vì trường tĩnh điện là trường thế (${OINT("C", "E⃗·dl⃗")} = 0), đường sức không bao giờ khép kín mà xuất phát từ điện tích (+) hoặc ∞ và kết thúc ở điện tích (−) hoặc ∞ dọc chiều giảm V.`,
        mentalModel: "Đường sức điện trường TĨNH luôn HỞ (từ + ra −), không cắt nhau, không phụ thuộc hạt thử.",
        question: "Phát biểu nào sau đây ĐÚNG về đường sức của trường tĩnh điện?",
        options: [
          "Là những đường cong khép kín giống đường cảm ứng từ.",
          "Có thể cắt nhau tại những điểm có điện trường bằng 0.",
          "Luôn xuất phát từ điện tích dương (hoặc vô cùng), kết thúc ở điện tích âm (hoặc vô cùng) và không khép kín.",
          "Chiều đường sức luôn hướng từ nơi có điện thế thấp sang nơi có điện thế cao."
        ],
        correct: 2,
        solution: `• Lưu số ${OINT("C", "E⃗·dl⃗")} = 0 ⇒ đường sức tĩnh điện <b>không khép kín</b> (loại A).<br/>• Tại mỗi điểm trường có 1 hướng xác định ⇒ đường sức không cắt nhau (loại B).<br/>• Vì E⃗ = −grad V nên đường sức đi theo chiều điện thế <b>giảm</b> (loại D).<br/>⇒ Chọn đáp án C.`,
        trap: "Nhầm đường sức điện tĩnh (hở) sang đường cảm ứng từ (khép kín)."
      },
      {
        source: "Đề cương PH1121 - Q4",
        chapter: 1,
        slideId: "S1-5",
        slideTitle: "1.5 Phân biệt Φ_D và Φ_E",
        miniTestId: "MT1C",
        formulaOrigin: `Từ <b>Slide 1.5</b> — Dạng toán học chuẩn Định lý Ostrogradsky–Gauss cho thông lượng điện cảm và điện thông: ${SOLEQ(`Φ_D = ${OINT("S", "D⃗·dS⃗")} = ∑q_trong   ;     Φ_E = ${OINT("S", "E⃗·dS⃗")} = ${FR("∑q_trong", "εε₀")}`)}`,
        mentalModel: "Φ_D = ∑q_trong (không chứa ε); Φ_E = ∑q_trong / (εε₀).",
        question: "Theo định lý Ostrogradsky–Gauss trong trường tĩnh điện, điện thông Φ_E và thông lượng điện cảm Φ_D gửi qua một mặt kín (S) phụ thuộc yếu tố nào?",
        options: [
          "Cả hai đều phụ thuộc hình dạng và diện tích mặt kín (S).",
          "Φ_D chỉ bằng tổng đại số điện tích tự do bên trong (S), không phụ thuộc môi trường ε hay kích thước mặt kín.",
          "Φ_E không phụ thuộc hằng số điện môi ε của môi trường.",
          "Cả Φ_E và Φ_D đều luôn bằng 0 qua mọi mặt kín."
        ],
        correct: 1,
        solution: `So sánh trực tiếp hai công thức O–G:<br/>• Φ_D = ∑q_trong hoàn toàn chỉ phụ thuộc tổng đại số điện tích tự do bên trong mặt kín, <b>độc lập với ε</b> và kích thước/hình dạng mặt kín.<br/>• Φ_E = ${FR("∑q_trong", "εε₀")} phụ thuộc thêm hằng số điện môi ε.<br/>⇒ Chọn đáp án B.`,
        trap: "Lẫn lộn giữa công thức điện từ Φ_B = 0 với công thức tĩnh điện Φ_D = ∑q."
      },
      {
        source: "Đề cương PH1121 - Q6",
        chapter: 1,
        slideId: "S1-7",
        slideTitle: "1.7 Tính chất thế & Mặt đẳng thế",
        miniTestId: "MT1D",
        formulaOrigin: `Từ <b>Slide 1.7</b> — Mối liên hệ vi phân giữa cường độ điện trường E⃗ và hàm điện thế V(x,y,z) luôn có dấu TRỪ: ${SOLEQ(`E⃗ = −grad V   (E_x = −${FR("∂V", "∂x")})`)}`,
        mentalModel: "E⃗ luôn vuông góc mặt đẳng thế và chỉ về phía V giảm.",
        question: "Chọn câu SAI về mối liên hệ giữa cường độ điện trường E⃗ và điện thế V:",
        options: [
          "Lưu số véctơ cường độ điện trường theo đường cong kín bất kì luôn bằng 0.",
          "Véctơ E⃗ luôn vuông góc với các mặt đẳng thế tại mọi điểm.",
          "Công của lực tĩnh điện dịch chuyển điện tích trên một mặt đẳng thế luôn bằng 0.",
          "Véctơ E⃗ luôn hướng về phía điện thế tăng dần (E⃗ = +grad V)."
        ],
        correct: 3,
        solution: `Hệ thức đúng là <b>E⃗ = −grad V</b>: dấu trừ chứng tỏ véctơ E⃗ luôn hướng về phía điện thế <b>GIẢM dần</b>, vuông góc mặt đẳng thế.<br/>Do đề yêu cầu chọn phát biểu <b>SAI</b> ⇒ Chọn đáp án D.`,
        trap: "Bỏ sót dấu trừ trong công thức E⃗ = −grad V."
      },
      {
        source: "Đề cương PH1121 - Q7 (Sửa lỗi file cũ)",
        chapter: 2,
        slideId: "S2-1",
        slideTitle: "2.1 Tính chất vật dẫn cân bằng",
        miniTestId: "MT2",
        formulaOrigin: `Từ <b>Slide 2.1</b> — Do E⃗_trong = 0⃗ nên dV = −E⃗·dl⃗ = 0 tại mọi điểm bên trong và trên mặt vật dẫn ⇒ toàn bộ vật dẫn là một khối đẳng thế V_trong = V_mặt = hằng số (≠ 0 nếu Q ≠ 0).`,
        mentalModel: "Trong vật dẫn kim loại: E_trong = 0 nhưng V_trong = V_mặt = const ≠ 0!",
        question: "Một vật dẫn kim loại cô lập mang điện tích dương Q ở trạng thái cân bằng tĩnh điện. Kết luận nào sau đây ĐÚNG?",
        options: [
          "Bên trong vật dẫn có E = 0 và V = 0 tại mọi điểm.",
          "Bên trong vật dẫn có E = 0 và điện thế mọi điểm đều bằng nhau và bằng điện thế trên bề mặt (V ≠ 0).",
          "Điện tích Q phân bố đều trong toàn bộ thể tích khối kim loại.",
          "Tại bề mặt vật dẫn, véctơ E⃗ nằm tiếp tuyến với bề mặt."
        ],
        correct: 1,
        solution: `Khi cân bằng tĩnh điện:<br/>• E_trong = 0 ⇒ dV = −E⃗·dl⃗ = 0 ⇒ <b>V_trong = V_mặt = const ≠ 0</b> (loại A).<br/>• Điện tích chỉ tập trung ở bề mặt ngoài (loại C); tại bề mặt thì E⃗ vuông góc bề mặt (loại D).<br/>⇒ Chọn đáp án B.`,
        trap: "Mắc lỗi từ một số tài liệu cũ ghi nhầm V_trong = 0!"
      },
      {
        source: "Đề cương PH1121 - Q8",
        chapter: 2,
        slideId: "S2-2",
        slideTitle: "2.2 Điện hưởng toàn phần",
        miniTestId: "MT2",
        formulaOrigin: `Từ <b>Slide 2.2</b> — Mặt Gauss đi sâu bên trong thành vỏ kim loại có E = 0 ⇒ tổng điện tích bên trong bằng 0: q + q_trong = 0 ⇒ q_trong = −q (điện hưởng toàn phần).`,
        mentalModel: "Bọc kín vật +q thì mặt trong vỏ kim loại hưởng ứng đúng −q (|q'| = |q|).",
        question: "Đặt một quả cầu nhỏ tích điện +q vào bên trong (không chạm vào thành) một vỏ kim loại kín hình cầu rỗng ban đầu trung hòa điện. Khi cân bằng tĩnh điện, điện tích hưởng ứng trên mặt trong và mặt ngoài của vỏ cầu lần lượt là:",
        options: [
          "Nhỏ hơn q về độ lớn (một phần)",
          "Mặt trong −q; mặt ngoài +q",
          "Mặt trong +q; mặt ngoài −q",
          "Mặt trong 0; mặt ngoài +q"
        ],
        correct: 1,
        solution: `Do vỏ kim loại bọc kín +q nên xảy ra hiện tượng <b>điện hưởng toàn phần</b> (định lý Faraday):<br/>• Mặt trong xuất hiện điện tích −q.<br/>• Theo bảo toàn điện tích của vỏ ban đầu trung hòa (q_trong + q_ngoài = 0), mặt ngoài có điện tích <b>+q</b> ⇒ Chọn B.`,
        trap: "Đảo ngược dấu hai mặt hoặc tưởng điện hưởng chỉ xuất hiện khi tiếp xúc nhau."
      },
      {
        source: "Đề cương PH1121 - Q9",
        chapter: 2,
        slideId: "S2-3",
        slideTitle: "2.3 Điện dung & Năng lượng",
        miniTestId: "MT2",
        formulaOrigin: `Từ <b>Slide 2.3 &amp; 2.4</b> — Điện dung C của tụ phẳng chỉ phụ thuộc hình học và chất điện môi C = ${FR("εε₀S", "d")}; còn năng lượng W = ${FR("1", "2")}C·U² tỉ lệ bình phương U.`,
        mentalModel: "Điện dung C chỉ phụ thuộc hình học và chất điện môi, KHÔNG phụ thuộc Q và U!",
        question: "Tăng hiệu điện thế đặt vào hai bản của một tụ điện phẳng không khí lên gấp 2 lần thì điện dung C và năng lượng W của tụ thay đổi thế nào?",
        options: [
          "C tăng 2 lần; W tăng 4 lần",
          "C giảm 2 lần; W tăng 2 lần",
          "C không đổi; W tăng 4 lần",
          "C không đổi; W tăng 2 lần"
        ],
        correct: 2,
        solution: `• C = ${FR("ε₀·S", "d")} chỉ phụ thuộc cấu tạo hình học tụ nên <b>C không đổi</b> khi tăng U.<br/>• Năng lượng W = ${FR("1", "2")}C·U² tỉ lệ thuận với U² ⇒ khi U tăng 2 lần thì W tăng 2² = <b>4 lần</b> ⇒ Chọn C.`,
        trap: "Nhìn công thức định nghĩa C = Q/U rồi ngộ nhận U tăng thì C giảm!"
      },
      {
        source: "Đề cương PH1121 - Q9 (Ngắt nguồn)",
        chapter: 2,
        slideId: "S2-4",
        slideTitle: "2.4 Bẫy Ngắt nguồn vs Giữ nguồn",
        miniTestId: "MT2",
        formulaOrigin: `Từ <b>Slide 2.4</b> — Khi tụ <b>GIỮ NGUỒN</b> (U = U₀ = const), buộc dùng biểu thức W = ${FR("1", "2")}C·U₀² (nghịch biến với khoảng cách d vì C = ${FR("ε₀S", "d")}).`,
        mentalModel: "Giữ nguồn: U = const (W = ½CU²) | Ngắt nguồn: Q = const (W = Q²/2C).",
        question: "Một tụ phẳng vẫn ĐANG NỐI với nguồn điện không đổi U₀. Nếu kéo hai bản tụ ra xa nhau để khoảng cách d tăng gấp đôi thì năng lượng W của tụ sẽ:",
        options: ["Tăng 2 lần", "Giảm 2 lần", "Tăng 4 lần", "Không đổi"],
        correct: 1,
        solution: `Vì tụ vẫn <b>ĐANG NỐI NGUỒN</b> ⇒ U = U₀ = const.<br/>Khi d tăng 2 lần thì C = ${FR("ε₀S", "d")} <b>giảm 2 lần</b> ⇒ W = ${FR("1", "2")}C·U₀² <b>giảm 2 lần</b> ⇒ Chọn B.`,
        trap: "Nhầm sang trường hợp NGẮT NGUỒN (Q = const ⇒ W = Q²/2C tăng 2 lần)!"
      },
      {
        source: "Đề cương PH1121 - Q10",
        chapter: 3,
        slideId: "S3-1",
        slideTitle: "3.1 Dòng điện & Ohm vi phân",
        miniTestId: "MT3A",
        formulaOrigin: `Từ <b>Slide 3.1</b> — Mật độ dòng liên hệ vận tốc trôi j = n|e|v_d ⇒ tốc độ trôi của hạt tải điện rất nhỏ (chỉ ~10⁻⁴ m/s): ${SOLEQ(`v_d = ${FR("I", "n·|e|·S")}`)}`,
        mentalModel: "Trường lạ bên trong nguồn điện đẩy dòng hạt đi ngược chiều trường tĩnh để duy trì mạch kín.",
        question: "Phát biểu nào sau đây SAI về dòng điện không đổi và mật độ dòng điện j⃗?",
        options: [
          "Định luật Ohm dạng vi phân là j⃗ = σ·E⃗ (với σ là độ dẫn điện).",
          "Cường độ dòng điện qua mặt S là thông lượng của véctơ mật độ dòng: I = ∫_S j⃗·dS⃗.",
          "Suất điện động của nguồn bằng lưu số véctơ trường lạ E⃗* dọc theo mạch kín.",
          "Trong kim loại, hạt tải điện chuyển động có hướng với vận tốc trung bình rất lớn gần bằng vận tốc ánh sáng."
        ],
        correct: 3,
        solution: `Các phát biểu A, B, C đều đúng định nghĩa trong bài giảng.<br/>Phát biểu D <b>SAI</b>: vận tốc trôi có hướng của electron trong kim loại cực nhỏ (v_d ≈ 0,1 mm/s), chỉ điện trường mới lan truyền với tốc độ cỡ ánh sáng ⇒ Chọn D.`,
        trap: "Tưởng bật công tắc đèn sáng ngay là do từng electron chạy với vận tốc ánh sáng."
      },
      {
        source: "Đề cương PH1121 - Q11, Q12",
        chapter: 3,
        slideId: "S3-2",
        slideTitle: "3.2 Phân biệt B⃗ và H⃗",
        miniTestId: "MT3A",
        formulaOrigin: `Từ <b>Slide 3.2</b> — Quan hệ vật chất trong môi trường từ đồng chất đẳng hướng độ từ thẩm μ: ${SOLEQ(`B⃗ = μ·μ₀·H⃗`)}`,
        mentalModel: "Trong dòng đối xứng, H chỉ phụ thuộc I và kích thước; B = μμ₀H phụ thuộc môi trường μ.",
        question: "Xét các véctơ cảm ứng từ B⃗ và cường độ từ trường H⃗. Câu nào sau đây ĐÚNG?",
        options: [
          "Đơn vị của H là Tesla (T), của B là A/m.",
          "Trong môi trường đồng chất đẳng hướng, B⃗ = μμ₀·H⃗.",
          "H⃗ luôn vuông góc với B⃗.",
          "Độ lớn B tại tâm vòng dây tròn không phụ thuộc độ từ thẩm μ của môi trường."
        ],
        correct: 1,
        solution: `Trong môi trường đồng chất đẳng hướng, B⃗ và H⃗ luôn cùng hướng và liên hệ bởi <b>B⃗ = μ·μ₀·H⃗</b>.<br/>Đơn vị đúng: B là Tesla (T), còn H là A/m ⇒ Chọn B.`,
        trap: "Đảo ngược đơn vị giữa cảm ứng từ B (T) và cường độ từ trường H (A/m)!"
      },
      {
        source: "Đề cương PH1121 - Q15, Q16",
        chapter: 3,
        slideId: "S3-5",
        slideTitle: "3.5 O–G Từ trường & Ampere",
        miniTestId: "MT3B",
        formulaOrigin: `Từ <b>Slide 3.4 &amp; 3.5</b> — Hai định lý tích phân kinh điển của từ trường dừng: ${SOLEQ(`${OINT("S", "B⃗·dS⃗")} = 0   ;     ${OINT("C", "H⃗·dl⃗")} = ∑I_in ≠ 0`)}`,
        mentalModel: "Từ trường là trường XOÁY: đường sức khép kín ⇒ ∮ B⃗·dS⃗ = 0 nhưng ∮ H⃗·dl⃗ = ∑I ≠ 0!",
        question: "Đặc trưng cơ bản của từ trường không đổi qua hai định lý tích phân kinh điển là:",
        options: [
          "Trường thế (∮ H⃗·dl⃗ = 0); đường cảm ứng từ hở.",
          "Trường xoáy (∮ H⃗·dl⃗ = ∑I_in); thông lượng qua mọi mặt kín bằng 0 (∮ B⃗·dS⃗ = 0).",
          "Định lý Ampere tính được H của mọi hình dạng dây bất kì dù không đối xứng.",
          "Cả đường sức điện tĩnh và cảm ứng từ đều khép kín."
        ],
        correct: 1,
        solution: `Từ trường dừng là <b>trường xoáy</b>: lưu số H⃗ dọc theo đường cong kín bằng tổng đại số các dòng điện xuyên qua (${OINT("C", "H⃗·dl⃗")} = ∑I_in) và các đường sức luôn khép kín (${OINT("S", "B⃗·dS⃗")} = 0) ⇒ Chọn B.`,
        trap: "Chọn nhầm C (định lý Ampere luôn đúng nhưng chỉ giải ra H tường minh được khi có đối xứng cao)."
      },
      {
        source: "Đề cương PH1121 - Q16",
        chapter: 3,
        slideId: "S3-5",
        slideTitle: "3.5 Ống dây & Dây trụ",
        miniTestId: "MT3B",
        formulaOrigin: `Từ <b>Slide 3.5</b> — Cảm ứng từ đều bên trong ống dây Solenoid thẳng dài: ${SOLEQ(`B = μ₀·n·I = μ₀·${FR("N", "l")}·I`)}`,
        mentalModel: "Trong ống dây Solenoid đủ dài, từ trường ĐỀU và B = μ₀nI không phụ thuộc bán kính ống!",
        question: "Nếu giữ nguyên chiều dài l, số vòng dây N và dòng điện I của một ống dây thẳng dài (Solenoid), nhưng tăng ĐƯỜNG KÍNH ống dây lên gấp đôi thì cảm ứng từ B bên trong lòng ống dây sẽ:",
        options: ["Tăng 2 lần", "Tăng 4 lần", "Giảm 2 lần", "Không đổi"],
        correct: 3,
        solution: `Công thức B = μ₀·${FR("N", "l")}·I hoàn toàn <b>không phụ thuộc bán kính/đường kính</b> hay diện tích tiết diện S của ống dây.<br/>Do N, l, I giữ nguyên ⇒ <b>B không đổi</b> ⇒ Chọn D.`,
        trap: "Nhầm sang công thức độ tự cảm L = μ₀(N²/l)·S có chứa tiết diện S!"
      },
      {
        source: "Đề cương PH1121 - Q18",
        chapter: 3,
        slideId: "S3-6",
        slideTitle: "3.6 Tương tác 2 dòng song song",
        miniTestId: "MT3C",
        formulaOrigin: `Từ <b>Slide 3.6</b> — Tổng hợp quy tắc nắm tay phải và quy tắc bàn tay trái cho 2 dây song song mang dòng I₁, I₂: cùng chiều thì hút, ngược chiều thì đẩy.`,
        mentalModel: "Dòng cùng chiều HÚT nhau; dòng ngược chiều ĐẨY nhau!",
        question: "Hai dây dẫn thẳng dài song song đặt gần nhau. Chúng sẽ HÚT nhau nếu dòng điện chạy trong hai dây:",
        options: [
          "Ngược chiều nhau",
          "Cùng chiều nhau",
          "Vuông góc nhau",
          "Chỉ hút khi cả hai đều mang dòng âm"
        ],
        correct: 1,
        solution: `Theo quy tắc lực Ampere giữa hai dòng song song: hai dòng điện chạy <b>CÙNG CHIỀU</b> thì <b>HÚT nhau</b>, chạy ngược chiều thì đẩy nhau ⇒ Chọn B.`,
        trap: "Áp dụng lộn quy tắc điện tích (cùng dấu đẩy nhau) sang dòng điện!"
      },
      {
        source: "Đề cương PH1121 - Q21",
        chapter: 3,
        slideId: "S3-7",
        slideTitle: "3.7 Công của từ lực vs Lorentz",
        miniTestId: "MT3C",
        formulaOrigin: `Từ <b>Slide 3.6 &amp; 3.7</b> — Lực Lorentz f⃗_L = q[v⃗ × B⃗] luôn ⊥ v⃗ ⇒ công dA_L = f⃗_L·v⃗ dt = 0. Còn với dây dẫn mang dòng không đổi dịch chuyển, công từ lực là: ${SOLEQ(`A_từ = I·(Φ₂ − Φ₁)`)}`,
        mentalModel: "Lực Ampere lên mạch dòng điện CÓ sinh công (A = I·ΔΦ); lực Lorentz lên 1 hạt KHÔNG sinh công!",
        question: "So sánh ĐÚNG về công của lực từ tác dụng lên dòng điện (Ampere) và công của lực Lorentz tác dụng lên hạt tích điện chuyển động trong từ trường đều:",
        options: [
          "Cả lực từ lên mạch dòng điện và lực Lorentz đều luôn bằng 0.",
          "Lực từ lên mạch dòng điện CÓ thể sinh công (A = I·ΔΦ); lực Lorentz LUÔN có công bằng 0.",
          "Lực Lorentz sinh công dương khi hạt chuyển động tròn đều.",
          "Lực từ lên mạch điện bằng 0, chỉ lực Lorentz mới sinh công."
        ],
        correct: 1,
        solution: `• Lực Lorentz luôn vuông góc với vận tốc v⃗ nên <b>luôn không sinh công</b> (chỉ làm đổi hướng chứ không đổi độ lớn vận tốc).<br/>• Trái lại, lực từ Ampere tác dụng lên đoạn dây dẫn/khung dây có dòng chạy qua <b>có thể sinh công</b> A = I·(Φ₂ − Φ₁) ⇒ Chọn B.`,
        trap: "Đồng nhất việc lực Lorentz không sinh công với lực Ampere không sinh công."
      },
      {
        source: "Đề cương PH1121 - Q20",
        chapter: 3,
        slideId: "S3-7",
        slideTitle: "3.7 Chuyển động xoắn ốc & Cyclotron",
        miniTestId: "MT3C",
        formulaOrigin: `Từ <b>Slide 3.7</b> — Trong từ trường đều B, các đại lượng quỹ đạo tròn của hạt: ${SOLEQ(`R = ${FR("m·v", "|q|·B")}   ;     T = ${FR("2π·m", "|q|·B")}`)}`,
        mentalModel: "Chu kì quay T = 2πm / (|q|B) KHÔNG phụ thuộc tốc độ v của hạt!",
        question: "Một proton bay vuông góc vào một vùng từ trường đều B với vận tốc đầu v₁, quay theo quỹ đạo tròn bán kính R₁ và chu kì T₁. Nếu tăng vận tốc đầu lên gấp đôi (v₂ = 2v₁) thì bán kính R₂ và chu kì T₂ mới sẽ là:",
        options: [
          "R₂ = 2R₁; T₂ = 2T₁",
          "R₂ = 2R₁; T₂ = T₁",
          "R₂ = 4R₁; T₂ = 2T₁",
          "R₂ = R₁; T₂ = ½ T₁"
        ],
        correct: 1,
        solution: `• Bán kính quỹ đạo R = ${FR("m·v", "|q|·B")} tỉ lệ thuận với v ⇒ v tăng 2 thì <b>R₂ = 2R₁</b>.<br/>• Chu kì quay T = ${FR("2π·m", "|q|·B")} hoàn toàn <b>ĐỘC LẬP với v</b> ⇒ <b>T₂ = T₁</b> (quỹ đạo rộng gấp đôi nhưng hạt chạy nhanh gấp đôi nên thời gian quay hết 1 vòng vẫn bằng nhau) ⇒ Chọn B.`,
        trap: "Tưởng vòng tròn to gấp đôi thì mất thời gian gấp đôi — đây là nguyên lý cốt lõi của máy gia tốc Cyclotron!"
      },
      {
        source: "Đề cương PH1121 - Tổng hợp công thức",
        chapter: 1,
        slideId: "S1-3",
        slideTitle: "1.3 Vòng dây tích điện đều",
        miniTestId: "MT1B",
        formulaOrigin: `Từ <b>Slide 1.3</b> — Chiếu từng vi phân dE⃗ của vòng tròn đều bán kính R lên trục đối xứng x: ${SOLEQ(`E(x) = ${FR("k·|Q|·x", "(x² + R²)^(3/2)")}`)}`,
        mentalModel: "Trên trục vòng dây: tâm (x=0) E=0; đạt đỉnh tại x = R/√2.",
        question: "Một vòng dây tròn mảnh bán kính R mang điện tích Q phân bố đều. Điểm M nằm trên trục đối xứng của vòng dây, cách tâm O khoảng x. Vị trí nào cho độ lớn E lớn nhất?",
        options: ["Tại tâm vòng dây x = 0", "Tại x = R", "Tại x = R / √2", "Tại x = 2R"],
        correct: 2,
        solution: `Khảo sát hàm E(x) = ${FR("k|Q|x", "(x² + R²)^(3/2)")}: lấy đạo hàm theo x:<br/>E'(x) = 0 ⇔ (x² + R²) − 3x² = 0 ⇔ 2x² = R² ⇒ <b>x = ${FR("R", SQ("2"))}</b> ⇒ Chọn C.`,
        trap: "Tưởng gần vòng nhất (tâm x = 0) thì E mạnh nhất, nhưng tại tâm các hướng đối diện tự triệt tiêu hoàn toàn về 0!"
      }
    ]
  }
];
