// Chặng 0 (Nền tảng & Lọc chuẩn PH1121) + Chương 1 (Điện trường tĩnh) — Bài giảng SÂU SẮC, LỜI VĂN DỄ HIỂU cho người mất gốc + 5 Mini-Test
window.PH = window.PH || {};

window.PH.SLIDES_PART1 = [
  // ================= CHẶNG 0 =================
  {
    id: "S0-0",
    chapter: 0,
    chapterName: "Chặng 0: Cấp Cứu Nền Tảng",
    title: "Bản Đồ Chiến Lược & Lọc Chuẩn PH1121 (Loại Bỏ Phần PH1120)",
    subtitle: "Hiểu rõ mình cần học gì, bỏ gì từ slide sưu tầm, và tại sao một người mất gốc vẫn có thể lấy 8–10 điểm Giữa kì",
    estMin: 7,
    exRefs: [],
    content: `
      <div class="lecture-lead">
        <div class="lecture-lead-title">💬 Lời nói đầu dành riêng cho bạn (nếu bạn đang thấy mình "mất gốc hoàn toàn Vật lí")</div>
        <p>Đừng hoảng sợ khi nhìn thấy đống ký hiệu tích phân, véctơ hay tên định luật dài ngoằng như <i>Ostrogradsky–Gauss</i> hay <i>Biot–Savart–Laplace</i>! Thực tế khi đi thi Giữa kì môn <b>Vật lí đại cương 2 (mã PH1121)</b> ở Bách Khoa, bạn <b>KHÔNG hề phải chứng minh công thức hàn lâm</b> như trên giảng đường. Thời gian thi chỉ có <b>30 phút cho 15 câu trắc nghiệm</b> — tức trung bình 2 phút/câu.</p>
        <p>Muốn làm chủ trong thời gian ngắn nhất, bí quyết không phải là ngồi cày 200 trang giáo trình, mà là hiểu đúng <b>câu chuyện vật lí đằng sau từng công thức</b> (để không học vẹt), nhận ra <b>bộ khung chỉ gồm khoảng 15 công thức cốt lõi</b> cho cả 3 chương đầu, và quan trọng nhất: <b>KHÔNG học nhầm những chương đã bị cắt khỏi mã rút gọn PH1121</b>.</p>
      </div>

      ${SVG(`
        <g font-family="Segoe UI, sans-serif" font-size="11.5" fill="#0f172a">
          <rect x="8" y="10" width="165" height="92" rx="10" fill="#ecfeff" stroke="#0891b2" stroke-width="2"/>
          <text x="90" y="30" text-anchor="middle" font-weight="800" fill="#0e7490">CHẶNG 0 (25p)</text>
          <text x="90" y="49" text-anchor="middle">Đổi đơn vị, Hằng số</text>
          <text x="90" y="65" text-anchor="middle">4 quy tắc Vectơ</text>
          <text x="90" y="82" text-anchor="middle" font-weight="700" fill="#b45309">🎯 Mini-Test 0</text>
          <line x1="173" y1="56" x2="195" y2="56" stroke="#64748b" stroke-width="2" marker-end="url(#arrS0)"/>
          <rect x="197" y="10" width="180" height="92" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>
          <text x="287" y="30" text-anchor="middle" font-weight="800" fill="#1d4ed8">CHƯƠNG 1 (~85p)</text>
          <text x="287" y="49" text-anchor="middle">Coulomb, E⃗, Vật liên tục</text>
          <text x="287" y="65" text-anchor="middle">O–G, Công &amp; Điện thế V</text>
          <text x="287" y="82" text-anchor="middle" font-weight="700" fill="#b45309">🎯 MT 1A–1D + 18 BT</text>
          <line x1="377" y1="56" x2="399" y2="56" stroke="#64748b" stroke-width="2" marker-end="url(#arrS0)"/>
          <rect x="401" y="10" width="168" height="92" rx="10" fill="#fffbeb" stroke="#d97706" stroke-width="2"/>
          <text x="485" y="30" text-anchor="middle" font-weight="800" fill="#b45309">CHƯƠNG 2 (~50p)</text>
          <text x="485" y="49" text-anchor="middle">Vật dẫn, Điện hưởng</text>
          <text x="485" y="65" text-anchor="middle">Tụ điện &amp; Năng lượng</text>
          <text x="485" y="82" text-anchor="middle" font-weight="700" fill="#b45309">🎯 MT 2 + 6 BT</text>
          <line x1="569" y1="56" x2="591" y2="56" stroke="#64748b" stroke-width="2" marker-end="url(#arrS0)"/>
          <rect x="593" y="10" width="180" height="92" rx="10" fill="#f5f3ff" stroke="#7c3aed" stroke-width="2"/>
          <text x="683" y="30" text-anchor="middle" font-weight="800" fill="#6d28d9">CHƯƠNG 3 (~90p)</text>
          <text x="683" y="49" text-anchor="middle">Biot–Savart, Ampere</text>
          <text x="683" y="65" text-anchor="middle">Từ thông, Lực từ, Lorentz</text>
          <text x="683" y="82" text-anchor="middle" font-weight="700" fill="#b45309">🎯 MT 3A–3C + 20 BT</text>
        </g>
        <defs><marker id="arrS0" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#64748b"/></marker></defs>
      `, 782, 112, "Sơ đồ lộ trình 4 chặng ôn tập Giữa kì PH1121")}

      <div class="card">
        <h4>✂️ Vì Sao Slide Sưu Tầm Lại Dài Hơn Thực Tế? Bảng Lược Bỏ Chuẩn Đề Cương PH1121</h4>
        <p>Bộ slide phổ biến ở Bách Khoa (như bài giảng PGS.TS Đỗ Ngọc Uẩn hay sách Bài tập Lương Duyên Bình) được viết cho hệ chuẩn <b>PH1120 (3 tín chỉ)</b>. Ngành của bạn học <b>PH1121 (2 tín chỉ — hệ rút gọn)</b> nên cần đối chiếu như sau:</p>
        <table class="data-table">
          <thead><tr><th>Mục trong Slide Thầy Uẩn / Sách BT</th><th>Quy chế ở PH1121</th><th>Bạn cần xử lý thế nào?</th></tr></thead>
          <tbody>
            <tr><td><b>Chương 1: Trường tĩnh điện</b><br/><small>(Slide Thầy Uẩn tr. 6–41)</small></td><td><span class="tag tag-ch">HỌC (Bỏ 2 mục con)</span></td><td>✅ Học hết Coulomb, E⃗, O–G, Công &amp; Điện thế.<br/>❌ <b>BỎ Lưỡng cực điện</b> (<code>tr. 12–13, 39–41</code>) và <b>BỎ chứng minh định lý O–G</b> bằng góc khối (<code>tr. 21–24</code> — chỉ cần thuộc kết quả tích phân!).</td></tr>
            <tr><td><b>Chương 2: Vật dẫn</b><br/><small>(Slide Thầy Uẩn tr. 42–56)</small></td><td><span class="tag tag-ex">HỌC TRỌN VẸN</span></td><td>✅ Vật dẫn cân bằng tĩnh điện, hiện tượng điện hưởng, 3 loại tụ điện (phẳng, trụ, cầu) và năng lượng điện trường.</td></tr>
            <tr><td><b>Chương 3 (Sách cũ): Điện môi</b><br/><small>(Slide Thầy Uẩn tr. 57–71)</small></td><td><span class="tag tag-mt">BỎ TOÀN CHƯƠNG</span></td><td>❌ <b>LƯỢC BỎ HOÀN TOÀN</b> (véctơ phân cực P⃗_e, điện tích liên kết σ', độ cảm điện χ_e, bài toán quả cầu điện môi). <i>Khi học PH1121 bạn chỉ gặp hằng số ε đồng chất trong công thức Coulomb hoặc tụ điện.</i></td></tr>
            <tr><td><b>Chương 4 (Sách cũ): Từ trường không đổi</b><br/><small>(Slide Thầy Uẩn tr. 72–111)</small></td><td><span class="tag tag-ch">CHÍNH LÀ CHƯƠNG 3</span></td><td>✅ Toàn bộ phần này đổi số thành <b>Chương 3</b> trong đề cương PH1121! Chú ý bài tập định hướng trong tờ đề vẫn đánh số <code>4.4 → 4.46</code> theo số chương sách cũ.</td></tr>
            <tr><td><b>Chương 6 (Sách cũ): Vật liệu từ</b><br/><small>(Slide Thầy Uẩn tr. 128–146)</small></td><td><span class="tag tag-mt">BỎ TOÀN CHƯƠNG</span></td><td>❌ <b>LƯỢC BỎ HOÀN TOÀN</b> (thuận từ, nghịch từ, sắt từ, đường cong từ trễ).</td></tr>
          </tbody>
        </table>
      </div>

      ${MINDFLOW([
        { title: "Đọc từ trực giác đời thường", desc: "Mỗi slide đều bắt đầu bằng một ví dụ hình ảnh thực tế trước khi viết công thức." },
        { title: "Hiểu nguồn gốc công thức", desc: "Biết công thức từ đâu chui ra để lỡ quên vẫn tự suy lại được trong 15 giây." },
        { title: "Chốt hạ bằng Mini-Test & Đề thật", desc: "Học đến đâu luyện ngay Mini-Test sát đề 2025-1 đến đó, không chờ nước đến chân." }
      ])}
    `
  },
  {
    id: "S0-1",
    chapter: 0,
    chapterName: "Chặng 0: Cấp Cứu Nền Tảng",
    title: "Cấp Cứu Đơn Vị SI, Tiền Tố & Bí Mật Hằng Số HUST",
    subtitle: "Cách không bao giờ chết oan vì đổi nhầm cm² sang m² hay lệch 0,01 N khi bấm máy",
    estMin: 8,
    exRefs: [],
    content: `
      <div class="lecture-lead">
        <div class="lecture-lead-title">💡 Tại sao bước đổi đơn vị lại quan trọng nhất với người mới học?</div>
        <p>Ở phổ thông ta hay thấy số đẹp, nhưng đề thi Đại học Bách Khoa luôn gài số liệu kiểu thực tế: khoảng cách ghi <code>5 cm</code>, diện tích bản tụ ghi <code>100 cm²</code>, mật độ mặt ghi <code>4·10⁻⁹ C/cm²</code>, hạt nhân có động năng <code>500 eV</code>, máy quay <code>120 vòng/phút</code>. Chỉ cần bạn quên đổi một đại lượng về <b>hệ chuẩn quốc tế SI (mét, kilôgam, giây, Culông, Vôn, Tesla)</b>, kết quả bấm máy sẽ lệch đi 100 hoặc 10 000 lần — và trớ trêu là <b>người ra đề luôn tính sẵn con số sai đó để đặt vào 1 trong 3 đáp án nhiễu A/B/C/D!</b></p>
      </div>

      ${SVG(`
        <g font-family="Segoe UI, sans-serif" font-size="11.5" fill="#0f172a">
          <rect x="10" y="10" width="740" height="82" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
          <text x="380" y="29" text-anchor="middle" font-weight="800" fill="#1e40af">THANG TIỀN TỐ SI (MỖI BƯỚC NHẢY 10³ = 1 000 LẦN)</text>
          <rect x="28" y="42" width="102" height="36" rx="7" fill="#fee2e2" stroke="#ef4444"/><text x="79" y="59" text-anchor="middle" font-weight="800">p (pico) = 10⁻¹²</text><text x="79" y="73" text-anchor="middle" font-size="10">pC, pF</text>
          <rect x="148" y="42" width="102" height="36" rx="7" fill="#fef3c7" stroke="#f59e0b"/><text x="199" y="59" text-anchor="middle" font-weight="800">n (nano) = 10⁻⁹</text><text x="199" y="73" text-anchor="middle" font-size="10">nC, nF, nm</text>
          <rect x="268" y="42" width="108" height="36" rx="7" fill="#dcfce7" stroke="#10b981"/><text x="322" y="59" text-anchor="middle" font-weight="800">μ (micro) = 10⁻⁶</text><text x="322" y="73" text-anchor="middle" font-size="10">μC, μF, μT</text>
          <rect x="394" y="42" width="102" height="36" rx="7" fill="#dbeafe" stroke="#3b82f6"/><text x="445" y="59" text-anchor="middle" font-weight="800">m (mili) = 10⁻³</text><text x="445" y="73" text-anchor="middle" font-size="10">mm, mC, mT</text>
          <rect x="514" y="42" width="102" height="36" rx="7" fill="#e0e7ff" stroke="#6366f1"/><text x="565" y="59" text-anchor="middle" font-weight="800">k (kilo) = 10³</text><text x="565" y="73" text-anchor="middle" font-size="10">kV, km, kV/m</text>
          <rect x="634" y="42" width="102" height="36" rx="7" fill="#f3e8ff" stroke="#9333ea"/><text x="685" y="59" text-anchor="middle" font-weight="800">M (Mega) = 10⁶</text><text x="685" y="73" text-anchor="middle" font-size="10">MHz, MV</text>
        </g>
      `, 760, 100, "Thang tiền tố SI: nhớ theo cụm p(-12), n(-9), μ(-6), m(-3)")}

      <div class="derivation-box">
        <div class="derivation-title">🧭 Giải thích cơ chế đổi 4 đơn vị hay nhầm nhất (học hiểu 1 lần nhớ cả đời):</div>
        <ol>
          <li><b>Tại sao 1 cm² lại bằng 10⁻⁴ m² (không phải 10⁻²)?</b> Hãy tưởng tượng 1 hình vuông cạnh <code>1 cm = 0,01 m = 10⁻² m</code>. Diện tích hình vuông đó là <code>cạnh × cạnh = 10⁻² × 10⁻² = <b>10⁻⁴ m²</b></code>! Tương tự thể tích <code>1 cm³ = 10⁻⁶ m³</code>.</li>
          <li><b>Tại sao 1 C/cm² lại đổi thành 10⁺⁴ C/m² (lớn lên 10 000 lần)?</b> Bởi vì <code>cm²</code> nằm ở <b>dưới mẫu số</b>! Trên 1 cm² bé xíu mà đã chứa tới <code>4·10⁻⁹ C</code>, thì trên cả tấm thảm <code>1 m²</code> (gồm 10 000 ô vuông 1 cm² ghép lại) phải chứa gấp 10 000 lần: <code>4·10⁻⁹ × 10⁴ = 4·10⁻⁵ C/m²</code>! Tương tự <code>800 V/cm = 800 / 10⁻² = 80 000 V/m</code>.</li>
          <li><b>Tại sao 1 eV (electron-vôn) bằng 1,60·10⁻¹⁹ Jun?</b> Một electron mang điện tích có độ lớn <code>e = 1,60·10⁻¹⁹ C</code> chạy qua hiệu điện thế <code>1 V</code> thu được công đúng bằng <code>A = |q|U = 1,60·10⁻¹⁹ · 1 = 1,60·10⁻¹⁹ J</code>. Người ta đặt tên gọn lượng năng lượng tí hon đó là <code>1 eV</code>!</li>
          <li><b>Tại sao tốc độ quay n (vòng/phút) đổi sang ω lại nhân 2π chia 60?</b> Một vòng tròn là góc <code>2π</code> radian; 1 phút có <code>60</code> giây. Vậy quay <code>n</code> vòng trong 1 phút nghĩa là quay được góc <code>n·2π</code> radian trong <code>60</code> giây ⇒ 1 giây quay được <code>ω = 2πn / 60 (rad/s)</code>.</li>
        </ol>
      </div>

      ${FIX("Bí mật hằng số ε₀ = 8,86·10⁻¹² vs k = 9·10⁹ trên đề thi thật HUST!", `
        <p>Ở cấp 3 ta quen viết <code>k = 9·10⁹</code>, nhưng mở đầu <b>Đề kiểm tra giữa kì 2025-1 PH1121</b> chỉ cho: <code>π = 3,14; ε₀ = 8,86·10⁻¹² C²/(N·m²); μ₀ = 4π·10⁻⁷ H/m</code>. Nếu bạn bấm máy trực tiếp:</p>
        <p>${FR("1", "4πε₀")} = ${FR("1", "4 · 3,14 · 8,86·10⁻¹²")} = <b>8,986·10⁹</b> (lệch nhẹ 0,15% so với 9·10⁹)!</p>
        <p>Đó là lý do vì sao ở Mã đề 02 Câu 1, đáp án chuẩn lại là <code>7,19 N</code> (bấm từ 8,986·10⁹) chứ không phải <code>7,20 N</code>; hay Câu 3 Mã 02 ghi <code>449 V</code> trong khi Mã 01 lại ghi <code>450 V</code>! Đi thi bạn cứ bấm chuẩn theo <code>1/(4πε₀)</code> trước rồi nhìn đáp án gần nhất — không bao giờ có cả 449 và 450 cùng đứng cạnh nhau để bẫy bạn đâu.</p>
      `)}
    `
  },
  {
    id: "S0-2",
    chapter: 0,
    chapterName: "Chặng 0: Cấp Cứu Nền Tảng",
    title: "Cấp Cứu Vectơ & 3 Công Thức Tích Phân Dùng Cho Cả Kỳ",
    subtitle: "Cách cộng lực bằng mắt thường + Bí mật tại sao tích phân Vật lí chỉ xoay quanh đúng 3 biểu thức",
    estMin: 9,
    exRefs: [],
    content: `
      <div class="lecture-lead">
        <div class="lecture-lead-title">💡 Hiểu một lần về "Đại lượng có hướng" (Vectơ) vs "Đại lượng vô hướng" (Số thường)</div>
        <p>Sai lầm số 1 của người yếu Vật lí là thấy hai số 300 và 400 liền cộng thẳng ra 700! Trong điện từ học, phải chia rạch ròi 2 phe:</p>
        <ul>
          <li><b>Phe VECTƠ (phải vẽ mũi tên &amp; tổng hợp hình học):</b> Lực tĩnh điện ${VC("F")}, Cường độ điện trường ${VC("E")}, Cảm ứng từ ${VC("B")}, Cường độ từ trường ${VC("H")}.</li>
          <li><b>Phe VÔ HƯỚNG (chỉ là 1 con số có dấu +/−, cộng đại số bình thường!):</b> Điện tích <code>q</code>, Công <code>A</code>, Điện thế <code>V</code>, Thông lượng <code>Φ</code>, Năng lượng <code>W</code>.</li>
        </ul>
      </div>

      ${SVG(`
        <g font-family="Segoe UI, sans-serif" font-size="12" fill="#0f172a">
          <rect x="8" y="10" width="175" height="100" rx="9" fill="#f8fafc" stroke="#cbd5e1"/>
          <text x="95" y="29" text-anchor="middle" font-weight="700">1. Cùng chiều (α = 0°)</text>
          <line x1="25" y1="58" x2="88" y2="58" stroke="#2563eb" stroke-width="3" marker-end="url(#aB)"/>
          <line x1="92" y1="58" x2="155" y2="58" stroke="#dc2626" stroke-width="3" marker-end="url(#aR)"/>
          <text x="95" y="92" text-anchor="middle" font-weight="800" fill="#1d4ed8">F = F₁ + F₂</text>
          <rect x="195" y="10" width="175" height="100" rx="9" fill="#f8fafc" stroke="#cbd5e1"/>
          <text x="282" y="29" text-anchor="middle" font-weight="700">2. Ngược chiều (180°)</text>
          <line x1="282" y1="58" x2="222" y2="58" stroke="#2563eb" stroke-width="3" marker-end="url(#aB)"/>
          <line x1="282" y1="58" x2="348" y2="58" stroke="#dc2626" stroke-width="3" marker-end="url(#aR)"/>
          <text x="282" y="92" text-anchor="middle" font-weight="800" fill="#1d4ed8">F = |F₁ − F₂|</text>
          <rect x="382" y="10" width="175" height="100" rx="9" fill="#f8fafc" stroke="#cbd5e1"/>
          <text x="469" y="29" text-anchor="middle" font-weight="700">3. Vuông góc (90°)</text>
          <line x1="428" y1="74" x2="500" y2="74" stroke="#2563eb" stroke-width="2.5"/>
          <line x1="428" y1="74" x2="428" y2="38" stroke="#dc2626" stroke-width="2.5"/>
          <line x1="428" y1="74" x2="500" y2="38" stroke="#059669" stroke-width="2.5" stroke-dasharray="4,2"/>
          <text x="469" y="97" text-anchor="middle" font-weight="800" fill="#1d4ed8">F = √(F₁² + F₂²)</text>
          <rect x="569" y="10" width="185" height="100" rx="9" fill="#eff6ff" stroke="#3b82f6"/>
          <text x="661" y="29" text-anchor="middle" font-weight="700">4. Hai vectơ BẰNG nhau</text>
          <line x1="615" y1="58" x2="685" y2="41" stroke="#2563eb" stroke-width="2.5"/>
          <line x1="615" y1="58" x2="685" y2="75" stroke="#2563eb" stroke-width="2.5"/>
          <line x1="615" y1="58" x2="715" y2="58" stroke="#059669" stroke-width="3"/>
          <text x="661" y="97" text-anchor="middle" font-weight="800" fill="#059669">F = 2F₁·cos(α/2)</text>
        </g>
        <defs><marker id="aB" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#2563eb"/></marker><marker id="aR" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#dc2626"/></marker></defs>
      `, 762, 120, "4 quy tắc tổng hợp 2 véctơ chiếm 95% bài tập thi trắc nghiệm")}

      <div class="derivation-box">
        <div class="derivation-title">∫ Giải ngố Tích phân Vật lí: Tại sao chỉ cần biết đúng 3 công thức?</div>
        <p>Trong giải tích có hàng chục phép đổi biến, nhưng ở VLĐC 2 hình học vật thể chỉ là dây thẳng, cung tròn, vòng tròn hoặc hình chữ nhật. Khi chia nhỏ vật thành các mẩu vô cùng bé rồi cộng lại (đó chính là ý nghĩa của dấu <b>∫ = Tổng liên tục</b>!), mọi bài toán đều rút về 1 trong 3 tích phân ăn sẵn sau:</p>
        <ol>
          <li><b>Tích phân cung tròn (cho Nửa vòng tròn Ch.1):</b> Chiếu lên trục đối xứng cho ra cos α với góc α quét từ <code>−π/2</code> (đầu dưới) tới <code>+π/2</code> (đầu trên):<br/>
          ${INT("-π/2", "π/2", "cos α dα")} = <code>sin(π/2) − sin(−π/2) = 1 − (−1) = <b>2</b></code>.</li>
          <li><b>Phép thế lượng giác cho Đoạn dây thẳng (cả Ch.1 lẫn Ch.3 Biot–Savart):</b> Vì khoảng cách <code>r = √(x² + a²)</code> rất xấu, ta nhìn vào tam giác vuông cạnh góc vuông <code>a</code> và <code>x</code> dưới góc <code>α</code>: đặt <code>x = a·tan α</code> ⇒ <code>dx = ${FR("a dα", "cos²α")}</code> và <code>${FR("1", "r²")} = ${FR("cos²α", "a²")}</code>. Hai thằng <code>cos²α</code> tự triệt tiêu nhau sạch sẽ, chỉ còn mỗi <code>∫ cos α dα = sin α₂ − sin α₁</code>!</li>
          <li><b>Tích phân Logarit (Công quanh dây thẳng, tụ trụ, từ thông khung cạnh dây):</b> Khi đại lượng giảm tỉ lệ nghịch khoảng cách <code>1/r</code>, ta lấy:<br/>
          ${INT("r₁", "r₂", FR("dr", "r"))} = <code>ln(r₂) − ln(r₁) = <b>ln(${FR("r₂", "r₁")})</b></code> (r₁ gần, r₂ xa).</li>
        </ol>
      </div>

      <div class="ex-pair">
        ${EX("Ví dụ 1: Cộng vectơ nhanh cho điểm M", `<p>Tại điểm M có hai cảm ứng từ <code>B₁ = B₂ = 4·10⁻⁵ T</code> hợp với nhau góc <code>120°</code>.<br/>• Không cần bấm căn dài dòng! Hai véctơ bằng nhau hợp góc <code>120°</code> tạo 2 cạnh của tam giác đều ⇒ <code>B_tổng = 2·B₁·cos(60°) = B₁ = <b>4·10⁻⁵ T</b></code>! (Tương tự: góc 60° ra B₁√3; góc 90° ra B₁√2).</p>`)}
        ${EX("Ví dụ 2: Tích phân Logarit không cần đổi cm → m", `<p>Tính I = ${INT("1 cm", "6 cm", FR("dr", "r"))}?<br/>• Nhờ tỉ số bên trong hàm <code>ln(r₂/r₁)</code>, đơn vị trên tử và dưới mẫu tự triệt tiêu: <code>ln(6/1) = ln 6 ≈ <b>1,7918</b></code>! (Nếu cẩn thận đổi <code>0,06 / 0,01</code> cũng ra đúng 6!).</p>`)}
      </div>
    `
  },
  {
    id: "S0-MT0",
    chapter: 0,
    chapterName: "Chặng 0: Cấp Cứu Nền Tảng",
    title: "🎯 MINI-TEST 0: Sàng Lọc Nền Tảng Toán, Đơn Vị & Hằng Số",
    subtitle: "5 câu kiểm tra 5 bẫy nền tảng hay mất điểm nhất trước khi bước vào Chương 1",
    estMin: 6,
    isMiniTest: true,
    miniTestId: "MT0",
    questions: [
      {
        id: "MT0-1",
        slideId: "S0-1",
        typeLabel: "Kiểu 1: Đổi đơn vị diện tích & mật độ mặt",
        formulaOrigin: `Từ <b>Slide 0.1</b> — Quy tắc đổi đơn vị diện tích nằm ở MẪU SỐ: 1 cm² = (10⁻² m)² = 10⁻⁴ m² ⇒ ${SOLEQ(`1 ${FR("C", "cm²")} = ${FR("1 C", "10⁻⁴ m²")} = 10⁴ ${FR("C", "m²")}`)}`,
        question: "Một mặt phẳng có mật độ điện mặt σ = 4·10⁻⁹ C/cm². Khi đổi sang đơn vị chuẩn SI (C/m²), giá trị của σ bằng bao nhiêu?",
        options: ["4·10⁻⁵ C/m²", "4·10⁻¹³ C/m²", "4·10⁻⁷ C/m²", "4·10⁻¹¹ C/m²"],
        correct: 0,
        mentalModel: "1 cm² nằm ở MẪU SỐ: 1 C/cm² = 1 C / (10⁻⁴ m²) = 10⁴ C/m²!",
        steps: [
          `Đổi diện tích chuẩn SI: 1 cm² = (10⁻² m)² = 10⁻⁴ m².`,
          `Thay vào mẫu số của mật độ điện mặt:${SOLEQ(`σ = ${FR("4·10⁻⁹ C", "1 cm²")} = ${FR("4·10⁻⁹ C", "10⁻⁴ m²")} = 4·10⁻⁵ C/m²`)}`
        ],
        trapAnalysis: [
          "Chọn 4·10⁻¹³ C/m²: nhân nhầm 10⁻⁴ lên tử số thay vì chia cho 10⁻⁴!",
          "Chọn 4·10⁻⁷ C/m²: đổi nhầm 1 cm² = 10⁻² m²."
        ],
        quickTip: "Từ .../cm² sang .../m² luôn TĂNG LÊN 10 000 lần (cộng thêm +4 vào số mũ)!"
      },
      {
        id: "MT0-2",
        slideId: "S0-1",
        typeLabel: "Kiểu 2: Bẫy ε₀ = 8,86·10⁻¹² vs k = 9·10⁹ (2025-1 Mã 02)",
        formulaOrigin: `Từ <b>Slide 0.1 &amp; 1.1</b> — Trong đề thi HUST sử dụng hằng số điện ε₀ = 8,86·10⁻¹² và π = 3,14: ${SOLEQ(`F = ${FR("|q₁·q₂|", "4π·ε₀·r²")}`)}`,
        question: "[Trích Đề chính thức 2025-1 Mã 02 - Câu 1] Hai điện tích điểm q₁ = 2·10⁻⁶ C và q₂ = −4·10⁻⁶ C đặt cách nhau r = 10 cm trong chân không. Độ lớn lực tương tác giữa chúng là (π = 3,14; ε₀ = 8,86·10⁻¹²):",
        options: ["720 N", "3,6 N", "7,19 N", "0,72 N"],
        correct: 2,
        mentalModel: "Đề 2025-1 không cho k = 9·10⁹ mà cho ε₀ = 8,86·10⁻¹² nên ưu tiên công thức 1/(4πε₀) ≈ 8,986·10⁹.",
        steps: [
          `Đổi đơn vị chuẩn: r = 10 cm = 0,10 m ⇒ r² = 0,01 m².`,
          `Thay trực tiếp cặp hằng số HUST vào định luật Coulomb:${SOLEQ(`F = ${FR("|q₁·q₂|", "4π·ε₀·r²")} = ${FR("2·10⁻⁶ · 4·10⁻⁶", "4 · 3,14 · 8,86·10⁻¹² · 0,01")} ≈ 7,189 N ≈ 7,19 N`)}`
        ],
        trapAnalysis: [
          "Chọn 0,72 N: QUÊN bình phương r (chia cho 0,1 thay vì 0,01) — bẫy số 1 phòng thi!",
          "Chọn 720 N: sai đổi đơn vị cm sang m."
        ],
        quickTip: "Thấy đáp án lẻ 7,19 N (sát 7,20 N) là dấu hiệu chắc chắn người ra đề bấm từ ε₀ = 8,86·10⁻¹²!"
      },
      {
        id: "MT0-3",
        slideId: "S0-2",
        typeLabel: "Kiểu 3: Cộng 2 vectơ góc đặc biệt",
        formulaOrigin: `Từ <b>Slide 0.2</b> — Quy tắc hình bình hành tổng hợp hai véctơ bất kì và trường hợp hai véctơ bằng nhau (E₁ = E₂) hợp góc α: ${SOLEQ(`E = ${SQ("E₁² + E₂² + 2E₁E₂ cos α")} = 2·E₁·cos(${FR("α", "2")})`)}`,
        question: "Hai véctơ E⃗₁ và E⃗₂ tại điểm M có cùng độ lớn E₁ = E₂ = 400 V/m và hợp với nhau góc α = 120°. Độ lớn véctơ tổng hợp E⃗ = E⃗₁ + E⃗₂ bằng:",
        options: ["800 V/m", "400√3 V/m", "400√2 V/m", "400 V/m"],
        correct: 3,
        mentalModel: "Hai véctơ bằng nhau hợp góc 120° tạo 2 cạnh tam giác đều ⇒ hợp lực đúng bằng 1 cạnh: E = E₁!",
        steps: [
          `Áp dụng công thức cộng 2 véctơ bằng nhau:${SOLEQ(`E = 2·E₁·cos(${FR("α", "2")}) = 2 · 400 · cos(60°) = 800 · 0,5 = 400 V/m`)}`
        ],
        trapAnalysis: [
          "Chọn 400√3 V/m: nhầm sang góc 60°.",
          "Chọn 400√2 V/m: nhầm sang góc 90°."
        ],
        quickTip: "E₁ = E₂ = a: góc 60° → a√3 | góc 90° → a√2 | góc 120° → a."
      },
      {
        id: "MT0-4",
        slideId: "S0-1",
        typeLabel: "Kiểu 4: Đổi tốc độ quay & eV sang đơn vị SI",
        formulaOrigin: `Từ <b>Slide 0.1</b> — Liên hệ tần số quay f (vòng/s = RPM/60), tốc độ góc ω = 2πf và quy đổi năng lượng hạt vi mô: ${SOLEQ(`ω = ${FR("2π·n", "60")}   ;     1 eV = 1,60·10⁻¹⁹ J`)}`,
        question: "Một khung dây quay 300 vòng/phút; cùng lúc một hạt electron mang động năng 200 eV. Giá trị ω (rad/s) và động năng W (J) chuẩn SI lần lượt là:",
        options: ["10π rad/s; 3,2·10⁻¹⁷ J", "300 rad/s; 200 J", "5π rad/s; 3,2·10⁻¹⁹ J", "20π rad/s; 1,6·10⁻¹⁷ J"],
        correct: 0,
        mentalModel: "Vòng/phút → chia 60 thành vòng/s, rồi nhân 2π thành rad/s. Động năng eV → nhân 1,60·10⁻¹⁹ thành Jun.",
        steps: [
          `Đổi tần số và tính tốc độ góc:<br/>f = ${FR("300", "60")} = 5 vòng/s ⇒ ω = 2πf = 2π · 5 = 10π rad/s.`,
          `Đổi động năng sang Jun:${SOLEQ(`W = 200 · 1,60·10⁻¹⁹ = 3,2·10⁻¹⁷ J`)}`
        ],
        trapAnalysis: [
          "Chọn 300 rad/s: thay thẳng số vòng/phút vào ω!",
          "Chọn 5π rad/s: dùng nhầm ω = πf."
        ],
        quickTip: "Mẹo nhẩm: 60 vòng/phút = 2π rad/s (tỉ lệ thuận: 300/60 = 5 ⇒ 5×2π = 10π rad/s)."
      },
      {
        id: "MT0-5",
        slideId: "S0-2",
        typeLabel: "Kiểu 5: Tư duy tích phân đối xứng nửa vòng dây",
        formulaOrigin: `Từ <b>Slide 0.2 &amp; 1.3</b> — Vì E⃗ là đại lượng véctơ nên PHẢI phân tích theo trục đối xứng: hai nửa trên/dưới trục Ox triệt tiêu dE_y, giữ lại ${SOLEQ(`E = ${INT("−π/2", "π/2", "dE·cos α")}`)}`,
        question: "Để tính điện trường tại tâm O của nửa vòng dây tròn tích điện đều +Q (đặt ở nửa trái Oy, đối xứng qua trục Ox), thành phần vi phân nào bị triệt tiêu và biểu thức tích phân đúng là gì?" + SVG(`
          <path d="M 125 22 A 50 50 0 0 0 125 122" fill="none" stroke="#dc2626" stroke-width="3.2"/>
          <line x1="35" y1="72" x2="255" y2="72" stroke="#64748b" stroke-width="1.5" stroke-dasharray="4,2"/>
          <circle cx="125" cy="72" r="4" fill="#0f172a"/>
          <text x="116" y="88" text-anchor="end" font-size="11.5" font-weight="800">O</text>
          <line x1="125" y1="72" x2="188" y2="108" stroke="#2563eb" stroke-width="2.2" marker-end="url(#mt05B)"/>
          <text x="195" y="114" font-size="11.5" font-weight="800" fill="#2563eb">dE⃗</text>
          <line x1="125" y1="72" x2="188" y2="36" stroke="#059669" stroke-width="2.2" marker-end="url(#mt05G)"/>
          <text x="195" y="40" font-size="11.5" font-weight="800" fill="#059669">dE⃗'</text>
          <line x1="125" y1="72" x2="215" y2="72" stroke="#dc2626" stroke-width="2.4" marker-end="url(#mt05R)"/>
          <text x="224" y="64" font-size="11" font-weight="800" fill="#dc2626">Ox (còn dE_x)</text>
          <defs>
            <marker id="mt05B" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#2563eb"/></marker>
            <marker id="mt05G" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#059669"/></marker>
            <marker id="mt05R" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#dc2626"/></marker>
          </defs>
        `, 315, 138, "Hai phần tử đối xứng qua trục Ox cho dE⃗ và dE⃗' có thành phần đứng triệt tiêu"),
        options: [
          "Triệt tiêu dE_x; còn E = ∫ dE·sinα",
          "Triệt tiêu dE_y; còn E = ∫ dE·cosα",
          "Không thành phần nào triệt tiêu; E = ∫ dE",
          "Triệt tiêu cả hai chiều nên E = 0"
        ],
        correct: 1,
        mentalModel: "Vật đối xứng qua trục Ox ⇒ hai thành phần dọc Oy ngược chiều tự triệt tiêu; chỉ còn thành phần chiếu lên trục đối xứng Ox!",
        steps: [
          `Hai phần tử đối xứng phía trên và dưới trục Ox sinh ra hai véctơ dE⃗ và dE⃗' đối xứng nhau qua Ox.`,
          `Thành phần thẳng đứng dE_y ngược chiều, cùng độ lớn ⇒ tự triệt tiêu (∑dE_y = 0).`,
          `Thành phần dọc trục Ox cùng hướng sang phải ⇒ lấy tích phân E = ${INT("−π/2", "π/2", "dE·cos α")}.`
        ],
        trapAnalysis: [
          "Chọn E = ∫ dE: bẫy cộng đại số thiếu chiếu vectơ từ slide gốc bị lỗi!"
        ],
        quickTip: "Đối xứng qua trục nào → kết quả NẰM TRÊN TRỤC ĐÓ (nhân cos góc kẹp với trục đối xứng)!"
      }
    ]
  },

  // ================= CHƯƠNG 1 =================
  {
    id: "S1-1",
    chapter: 1,
    chapterName: "Chương 1: Điện Trường Tĩnh",
    title: "1.1 Điện Tích, Định Luật Coulomb & Chạm Hai Quả Cầu",
    subtitle: "Hiểu bản chất lực tĩnh điện, ý nghĩa từng kí hiệu và 2 dạng bài tập nền tảng trong đề PH1121",
    estMin: 9,
    exRefs: ["1.5", "1.9"],
    content: `
      <div class="lecture-lead">
        <div class="lecture-lead-title">🎈 Trực giác vật lí: Điện tích tương tác qua khoảng không như thế nào?</div>
        <p>Khi cọ thước nhựa vào tóc khô rồi đưa lại gần mẩu giấy, mẩu giấy bị hút bật lên dù hai vật không chạm nhau. Khác với lực hấp dẫn (chỉ biết hút giữa mọi khối lượng), các hạt mang <b>điện tích q</b> có hai trạng thái <b>dương (+)</b> và <b>âm (−)</b> với quy tắc vàng: <b>"Cùng dấu ĐẨY nhau — Trái dấu HÚT nhau"</b>. Độ lớn lực này tỉ lệ nghịch với bình phương khoảng cách <code>r²</code> và giảm đi <code>ε</code> lần khi nhúng trong môi trường điện môi (dầu, nước, thủy tinh).</p>
      </div>

      ${SVG(`
        <g font-family="Segoe UI, sans-serif" font-size="11.5" fill="#0f172a">
          <rect x="8" y="8" width="244" height="156" rx="9" fill="#f8fafc" stroke="#cbd5e1"/>
          <text x="130" y="28" text-anchor="middle" font-weight="700">1. Định luật Coulomb</text>
          <circle cx="72" cy="68" r="12" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/><text x="72" y="72" text-anchor="middle" font-weight="800" fill="#dc2626">+</text>
          <circle cx="188" cy="68" r="12" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/><text x="188" y="72" text-anchor="middle" font-weight="800" fill="#dc2626">+</text>
          <line x1="58" y1="68" x2="22" y2="68" stroke="#dc2626" stroke-width="2.5" marker-end="url(#aR1)"/>
          <line x1="202" y1="68" x2="238" y2="68" stroke="#dc2626" stroke-width="2.5" marker-end="url(#aR1)"/>
          <text x="130" y="72" text-anchor="middle" font-size="10.5" font-weight="600">Cùng dấu: ĐẨY</text>
          <circle cx="72" cy="118" r="12" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/><text x="72" y="122" text-anchor="middle" font-weight="800" fill="#dc2626">+</text>
          <circle cx="188" cy="118" r="12" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/><text x="188" y="122" text-anchor="middle" font-weight="800" fill="#2563eb">−</text>
          <line x1="85" y1="118" x2="117" y2="118" stroke="#2563eb" stroke-width="2.5" marker-end="url(#aB1)"/>
          <line x1="175" y1="118" x2="143" y2="118" stroke="#2563eb" stroke-width="2.5" marker-end="url(#aB1)"/>
          <text x="130" y="146" text-anchor="middle" font-size="10.5" font-weight="600">Trái dấu: HÚT</text>

          <rect x="262" y="8" width="242" height="156" rx="9" fill="#eff6ff" stroke="#93c5fd"/>
          <text x="383" y="28" text-anchor="middle" font-weight="700">2. Chạm 2 cầu GIỐNG NHAU</text>
          <circle cx="320" cy="64" r="16" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><text x="320" y="68" text-anchor="middle" font-weight="700">q₁</text>
          <circle cx="446" cy="64" r="16" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/><text x="446" y="68" text-anchor="middle" font-weight="700">q₂</text>
          <path d="M 337 64 Q 383 42 429 64" fill="none" stroke="#059669" stroke-width="2" stroke-dasharray="4,2"/>
          <text x="383" y="45" text-anchor="middle" font-size="10.5" fill="#059669" font-weight="700">Nối dây / Chạm</text>
          <text x="383" y="106" text-anchor="middle" font-weight="800" fill="#1d4ed8">q'₁ = q'₂ = (q₁ + q₂) / 2</text>
          <text x="383" y="128" text-anchor="middle" font-size="10.5" fill="#475569">⚠️ Giữ DẤU +/− khi cộng</text>
          <text x="383" y="146" text-anchor="middle" font-size="10.5" fill="#059669" font-weight="700">Sau chạm: cùng dấu ⇒ ĐẨY</text>

          <rect x="514" y="8" width="246" height="156" rx="9" fill="#fffbeb" stroke="#fcd34d"/>
          <text x="637" y="28" text-anchor="middle" font-weight="700">3. Con lắc nhúng dầu (Bài 1.5)</text>
          <circle cx="622" cy="40" r="3" fill="#0f172a"/>
          <line x1="622" y1="40" x2="577" y2="108" stroke="#334155" stroke-width="1.8"/>
          <line x1="622" y1="40" x2="667" y2="108" stroke="#334155" stroke-width="1.8"/>
          <line x1="622" y1="40" x2="622" y2="124" stroke="#94a3b8" stroke-dasharray="3,2"/>
          <circle cx="577" cy="108" r="9" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
          <circle cx="667" cy="108" r="9" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
          <line x1="667" y1="108" x2="707" y2="108" stroke="#dc2626" stroke-width="2" marker-end="url(#aR1)"/><text x="712" y="112" font-size="10.5" fill="#dc2626" font-weight="700">F/ε</text>
          <line x1="667" y1="108" x2="667" y2="146" stroke="#0f172a" stroke-width="2" marker-end="url(#aK1)"/><text x="676" y="148" font-size="10.5" font-weight="700">P</text>
          <line x1="667" y1="108" x2="667" y2="74" stroke="#059669" stroke-width="2" marker-end="url(#aG1)"/><text x="676" y="82" font-size="10.5" fill="#059669" font-weight="700">F_A</text>
        </g>
        <defs><marker id="aR1" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#dc2626"/></marker><marker id="aB1" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#2563eb"/></marker><marker id="aK1" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#0f172a"/></marker><marker id="aG1" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#059669"/></marker></defs>
      `, 768, 172, "Ba mô hình ứng dụng trực tiếp Định luật Coulomb")}

      ${THEOREM(
        "Định luật Coulomb & Định luật Bảo toàn điện tích",
        "Lực tương tác tĩnh điện giữa hai điện tích điểm đứng yên trong điện môi đồng chất tỉ lệ thuận với tích độ lớn hai điện tích và tỉ lệ nghịch với bình phương khoảng cách giữa chúng.",
        "F = " + FR("|q₁ · q₂|", "4πεε₀ r²") + " = " + FR("k · |q₁q₂|", "ε · r²") + " &nbsp;&nbsp;|&nbsp;&nbsp; Chạm 2 cầu giống nhau: q' = " + FR("q₁ + q₂", "2")
      )}

      ${SYMBOLS([
        ["F", "Độ lớn lực hút hoặc đẩy tĩnh điện giữa hai điện tích điểm", "N (Niutơn) — là đại lượng véctơ " + VC("F") + " hướng dọc đường nối 2 điện tích"],
        ["q₁, q₂", "Giá trị đại số của hai điện tích điểm (có thể âm hoặc dương)", "C (Culông) — bấm độ lớn lấy |q₁q₂|; khi chạm cầu chia đôi PHẢI giữ nguyên dấu"],
        ["r", "Khoảng cách giữa hai điện tích (hoặc hai tâm quả cầu)", "m (mét) — bắt buộc đổi từ cm → m rồi BÌNH PHƯƠNG r²"],
        ["ε", "Hằng số điện môi tương đối của môi trường (không khí/chân không: ε = 1)", "Không đơn vị — nhúng vào điện môi ε thì lực F giảm ε lần"],
        ["ε₀, k", "Hằng số điện môi chân không ε₀ = 8,86·10⁻¹²; hệ số k = 1/(4πε₀) ≈ 9·10⁹", "ε₀: C²/(N·m²); k: N·m²/C² (đề 2025-1 hay bấm thẳng từ ε₀ = 8,86·10⁻¹²)"]
      ])}

      ${GUIDE(
        "Phần này dùng để giải Câu 1 Đề thi GK, Bài 1.5 (con lắc dầu) & Bài toán chạm 2 quả cầu",
        "Dùng ngay khi đề cho 2 điện tích điểm cách r, cho 2 quả cầu chạm/nối dây rồi tách ra, hoặc con lắc mang điện nhúng trong chất lỏng điện môi.",
        [
          "<b>Bước 1 (Chuẩn hóa SI):</b> Đổi r từ cm → m, μC → 10⁻⁶ C, nC → 10⁻⁹ C; xác định môi trường chân không (ε = 1) hay điện môi (ε > 1).",
          "<b>Bước 2 (Xác định loại toán):</b> Tính trực tiếp lực ⇒ lấy |q₁q₂| bỏ dấu. Nếu cho <i>chạm nhau / nối dây</i> 2 quả cầu GIỐNG NHAU ⇒ cộng CÓ DẤU <code>q' = (q₁+q₂)/2</code> rồi áp dụng hệ thức Vi-ét. Nếu <i>con lắc cân bằng</i> ⇒ vẽ tam giác lực <code>tan α = F / P'</code>.",
          "<b>Bước 3 (Kiểm tra hướng & bẫy):</b> Sau khi chạm nhau hai quả cầu luôn cùng dấu nên CHẮC CHẮN ĐẨY; nhúng dầu nhớ trừ thêm lực đẩy Archimedes <code>P' = (ρ − ρ₁)Vg</code>."
        ]
      )}

      <div class="derivation-box">
        <div class="derivation-title">📖 Giải nghĩa 2 biến tấu kinh điển (Đừng học vẹt — hãy hiểu bản chất!):</div>
        <ol>
          <li><b>Tại sao chạm 2 quả cầu kim loại giống nhau lại chia đôi điện tích <code>q' = (q₁+q₂)/2</code>?</b><br/>
          Trong kim loại có vô số electron tự do. Khi cho chạm nhau (hoặc nối dây), điện tích chảy cho đến khi hai quả cầu cân bằng hoàn toàn. Nhờ định luật <b>Bảo toàn điện tích</b> trong hệ cô lập, tổng điện tích trước và sau giữ nguyên dấu: <code>q' + q' = q₁ + q₂ ⇒ q' = (q₁ + q₂)/2</code>. Vì sau chạm cả hai mang điện y hệt nhau nên <b>luôn ĐẨY nhau</b>!</li>
          <li><b>Tại sao nhúng vào dầu giữ nguyên góc α lại tính bằng lực đẩy Archimedes?</b><br/>
          Trong dầu có hằng số điện môi <code>ε</code>, lực tĩnh điện giảm còn <code>F/ε</code>. Lực đẩy Archimedes nâng quả cầu lên nên trọng lượng hiệu dụng còn <code>P' = (ρ − ρ₁)Vg</code>. Để góc <code>tan α</code> không đổi: <code>${FR("F", "ρVg")} = ${FR("F/ε", "(ρ − ρ₁)Vg")} ⇒ ρ = ${FR("ερ₁", "ε − 1")}</code>.</li>
        </ol>
      </div>

      ${TRAP("Hai lỗi mất điểm oan ở Câu 1 Đề Giữa kì!", "1) Quên bình phương r (chia 0,1 thay vì 0,01) — Đề 2025-1 Mã 02 cài sẵn đáp án bẫy 0,72 N!<br/>2) Quên giữ dấu trừ khi chạm hai quả cầu trái dấu (+8 μC chạm −2 μC phải ra +3 μC, KHÔNG phải +5 μC!).")}

      <div class="ex-pair">
        ${EX("Ví dụ 1 (Đề thật 2025-1 Mã 01 Câu 1): Thay số chuẩn", `<p>Cho <code>q₁ = 4·10⁻⁸ C</code>, <code>q₂ = −2·10⁻⁸ C</code> đặt cách nhau <code>r = 5 cm</code> trong chân không.<br/><b>Bước 1:</b> Đổi <code>r = 0,05 m</code> (⇒ <code>r² = 0,0025 m²</code>).<br/><b>Bước 2:</b> Lấy trị tuyệt đối tính độ lớn: <code>F = 9·10⁹ · (4·10⁻⁸ · 2·10⁻⁸) / 0,0025 = <b>2,88·10⁻³ N</b></code> (lực hút vì trái dấu).</p>`)}
        ${EX("Ví dụ 2 (Đề 20251 GK Câu 8): Chạm 2 quả cầu", `<p>Hai quả cầu kim loại giống nhau cách <code>0,5 m</code> ban đầu <b>hút</b> với lực <code>0,108 N</code>. Nối dây rồi bỏ đi thì <b>đẩy</b> với lực <code>0,036 N</code>. Tìm q₁, q₂?<br/>• Ban đầu hút (trái dấu): <code>|q₁q₂| = 0,108·0,5² / (9·10⁹) = 3·10⁻¹² ⇒ q₁q₂ = −3·10⁻¹²</code>.<br/>• Sau nối dây: <code>(q')² = 0,036·0,5² / (9·10⁹) = 10⁻¹² ⇒ q' = ±10⁻⁶ ⇒ q₁ + q₂ = ±2·10⁻⁶ C</code>.<br/>• Giải tổng &amp; tích được 2 cặp: <b>(−3 μC; +1 μC)</b> hoặc <b>(+3 μC; −1 μC)</b>.</p>`)}
      </div>
    `
  },
  {
    id: "S1-2",
    chapter: 1,
    chapterName: "Chương 1: Điện Trường Tĩnh",
    title: "1.2 Nguyên Lý Chồng Chất Lực & Vị Trí Cân Bằng Điện Tích",
    subtitle: "Học cách tổng hợp lực trên đa giác và định vị điểm cân bằng (E⃗ = 0⃗) trong 5 giây",
    estMin: 9,
    exRefs: ["1.11", "1.12", "1.13", "1.18"],
    content: `
      <div class="lecture-lead">
        <div class="lecture-lead-title">⚖️ Nguyên lý chồng chất là gì và giải quyết bài toán nào?</div>
        <p>Khi có nhiều điện tích nguồn <code>q₁, q₂, ..., qₙ</code> cùng tác dụng lên điện tích thử <code>q₀</code>, từng điện tích tác dụng một cách độc lập như thể các điện tích khác vắng mặt, rồi ta <b>cộng véctơ</b> tất cả lại. Điểm cốt lõi: mọi đại lượng <b>lực</b> và <b>cường độ điện trường</b> đều mang hướng nên tuyệt đối KHÔNG được cộng đại số khi chúng chưa cùng phương!</p>
      </div>

      ${SVG(`
        <g font-family="Segoe UI, sans-serif" font-size="11.5" fill="#0f172a">
          <rect x="8" y="8" width="372" height="176" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
          <text x="194" y="28" text-anchor="middle" font-weight="700">1. Chồng chất lực lên q₄ tại đỉnh D hình vuông</text>
          <rect x="52" y="72" width="80" height="80" fill="#fff" stroke="#475569" stroke-width="2"/>
          <line x1="52" y1="152" x2="132" y2="72" stroke="#cbd5e1" stroke-dasharray="3,2"/>
          <circle cx="52" cy="72" r="5" fill="#dc2626"/><text x="38" y="62" font-weight="700">A(+q)</text>
          <circle cx="52" cy="152" r="5" fill="#dc2626"/><text x="34" y="170" font-weight="700">B(+q)</text>
          <circle cx="132" cy="152" r="5" fill="#dc2626"/><text x="138" y="168" font-weight="700">C(+q)</text>
          <circle cx="132" cy="72" r="6" fill="#d97706"/><text x="141" y="86" font-weight="800" fill="#b45309">D</text>
          <line x1="132" y1="72" x2="188" y2="72" stroke="#2563eb" stroke-width="2.2" marker-end="url(#aB2)"/><text x="192" y="76" fill="#2563eb" font-weight="700">F⃗_AD</text>
          <line x1="132" y1="72" x2="132" y2="44" stroke="#2563eb" stroke-width="2.2" marker-end="url(#aB2)"/><text x="138" y="52" fill="#2563eb" font-weight="700">F⃗_CD</text>
          <line x1="132" y1="72" x2="196" y2="44" stroke="#059669" stroke-width="2.8" marker-end="url(#aG2)"/><text x="202" y="52" fill="#059669" font-weight="800">F⃗_tổng</text>
          <rect x="242" y="68" width="128" height="104" rx="7" fill="#fff" stroke="#cbd5e1"/>
          <text x="252" y="86" font-weight="700">F_AD = F_CD = F₀</text>
          <text x="252" y="106" fill="#2563eb" font-weight="700">⇒ F_AC = F₀√2</text>
          <text x="252" y="126" fill="#dc2626" font-weight="700">+ F_BD = F₀ / 2</text>
          <text x="252" y="150" fill="#059669" font-weight="800">F = (√2 + 0,5)F₀</text>

          <rect x="392" y="8" width="368" height="176" rx="10" fill="#eff6ff" stroke="#93c5fd"/>
          <text x="576" y="28" text-anchor="middle" font-weight="700">2. Vị trí đặt q₃ để Cân Bằng (hoặc tìm E = 0)</text>
          <line x1="418" y1="74" x2="732" y2="74" stroke="#94a3b8" stroke-width="2"/>
          <circle cx="485" cy="74" r="10" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/><text x="485" y="78" text-anchor="middle" font-weight="800" fill="#dc2626">+</text>
          <circle cx="660" cy="74" r="8" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/><text x="660" y="78" text-anchor="middle" font-weight="800" fill="#dc2626">+</text>
          <circle cx="595" cy="74" r="5" fill="#059669"/>
          <text x="576" y="56" text-anchor="middle" font-weight="800" fill="#059669">Cùng dấu: TRONG đoạn nối (gần bé)</text>
          <line x1="418" y1="138" x2="732" y2="138" stroke="#94a3b8" stroke-width="2"/>
          <circle cx="495" cy="138" r="10" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/><text x="495" y="142" text-anchor="middle" font-weight="800" fill="#dc2626">+</text>
          <circle cx="610" cy="138" r="7" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/><text x="610" y="142" text-anchor="middle" font-weight="800" fill="#2563eb">−</text>
          <circle cx="695" cy="138" r="5" fill="#059669"/>
          <text x="576" y="168" text-anchor="middle" font-weight="800" fill="#059669">Trái dấu: NGOÀI đoạn nối (gần bé)</text>
        </g>
        <defs><marker id="aB2" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#2563eb"/></marker><marker id="aG2" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#059669"/></marker></defs>
      `, 768, 192, "Chồng chất véctơ tại đỉnh hình vuông & Quy tắc tìm điểm triệt tiêu / cân bằng")}

      ${THEOREM(
        "Nguyên lý Chồng chất & Điều kiện Cân bằng Tĩnh điện",
        "Lực (hoặc cường độ điện trường) tổng hợp do hệ điện tích điểm gây ra tại một điểm bằng tổng véctơ các lực (hoặc cường độ điện trường) thành phần do từng điện tích gây ra độc lập.",
        VC("F") + " = ∑ " + VC("F") + "<sub>i</sub> &nbsp;&nbsp;|&nbsp;&nbsp; " + VC("E") + " = ∑ " + VC("E") + "<sub>i</sub> &nbsp;&nbsp;|&nbsp;&nbsp; Cân bằng 2 điểm: " + FR("r₁", "r₂") + " = " + SQ(FR("|q₁|", "|q₂|"))
      )}

      ${SYMBOLS([
        [VC("F") + "<sub>i</sub>, " + VC("E") + "<sub>i</sub>", "Véctơ lực (N) và cường độ điện trường (V/m) thành phần thứ i", "Phải cộng theo quy tắc hình bình hành, KHÔNG cộng độ lớn thô"],
        ["r₁, r₂", "Khoảng cách từ điểm khảo sát M đến hai điện tích nguồn q₁ và q₂", "m (hoặc cùng đơn vị cm nếu lập tỉ số r₁/r₂ với r₁ ± r₂ = a)"],
        ["a", "Khoảng cách cố định giữa hai điện tích q₁ và q₂ (hoặc cạnh hình vuông/lục giác)", "m (hoặc cm khi giải phương trình tỉ số r₁ ± r₂ = a)"],
        ["F₀, E₀", "Lực (hoặc điện trường) chuẩn ứng với một cạnh k|q₁q₂|/a² hoặc k|q|/a²", "Dùng đặt nhân tử chung rút gọn cực nhanh các bài đa giác đối xứng"]
      ])}

      ${GUIDE(
        "Phần này dùng để giải Bài 1.11, 1.12, 1.13, 1.18 & câu điểm E⃗ = 0 / đa giác trong Đề GK",
        "Áp dụng mỗi khi hệ có ≥ 2 điện tích điểm: tìm hợp lực tại đỉnh hình vuông/tam giác, tâm lục giác, hoặc tìm tọa độ điểm cân bằng.",
        [
          "<b>Bước 1 (Khoanh vùng khi tìm điểm cân bằng / E⃗ = 0⃗):</b> Kiểm tra dấu q₁, q₂. Nếu <i>cùng dấu</i> ⇒ nằm TRONG đoạn (r₁ + r₂ = a). Nếu <i>trái dấu</i> ⇒ nằm NGOÀI đoạn (|r₁ − r₂| = a) và luôn đứng gần |q| BÉ hơn.",
          "<b>Bước 2 (Thiết lập phương trình):</b> Cho E₁ = E₂ ⇒ <code>r₁/r₂ = √(|q₁|/|q₂|)</code> kết hợp r₁ ± r₂ = a giải ra r₁, r₂.",
          "<b>Bước 3 (Với đa giác — hình vuông, lục giác):</b> Ghép các cặp đối xứng qua tâm trước (cùng dấu triệt tiêu = 0; trái dấu cộng đôi 2E₀) hoặc ghép cặp vuông góc (F₀√2) rồi cộng đường chéo (F₀/2)."
        ]
      )}

      <div class="derivation-box">
        <div class="derivation-title">🎯 Giải thích TẠI SAO quy tắc cân bằng luôn là "Cùng = Trong, Trái = Ngoài, Gần thằng bé":</div>
        <ul>
          <li>Để ${VC("F")}₁ và ${VC("F")}₂ triệt tiêu thì chúng phải ngược chiều trên đường nối q₁q₂: cùng dấu thì nằm giữa mới bị 2 bên đẩy ngược nhau; trái dấu thì nằm ngoài mới có 1 lực hút và 1 lực đẩy ngược chiều.</li>
          <li>Sau đó <code>|q₁|/r₁² = |q₂|/r₂²</code>: điện tích nhỏ |q| muốn tạo lực bằng điện tích lớn thì khoảng cách r phải nhỏ tương ứng ⇒ luôn gần điện tích bé: <b><code>${FR("r₁", "r₂")} = ${SQ(FR("|q₁|", "|q₂|"))}</code></b>.</li>
        </ul>
      </div>

      ${FIX("Lỗi thiếu dấu véctơ ở Slide Chương 1.pptx sưu tầm!", "Slide gốc viết " + VC("E") + " = Σ E<sub>i</sub> dễ khiến người học cộng đại số sai. Phải luôn viết dạng véctơ: " + VC("E") + " = Σ " + VC("E") + "<sub>i</sub>!")}

      <div class="ex-pair">
        ${EX("Ví dụ 1: Tìm vị trí E = 0 trong 15 giây", `<p><code>q₁ = +4 μC</code>, <code>q₂ = −1 μC</code> cách nhau <code>a = 12 cm</code>. Đặt q₃ ở đâu để cân bằng?<br/>• Thấy <b>trái dấu</b> ⇒ nằm <b>NGOÀI</b>, gần thằng bé là <code>q₂</code>.<br/>• Tỉ lệ <code>r₁/r₂ = √(4/1) = 2 ⇒ r₁ = 2r₂</code>. Mà <code>r₁ − r₂ = 12 ⇒ r₂ = <b>12 cm</b></code> (cách q₂ 12 cm, cách q₁ 24 cm).</p>`)}
        ${EX("Ví dụ 2: Hợp lực ở đỉnh hình vuông", `<p>Đặt 3 điện tích +q ở A, B, C của hình vuông cạnh a; hỏi lực lên +q ở D?<br/>• Hai lực cạnh A, C độ lớn <code>F₀ = kq²/a²</code> vuông góc nhau ⇒ ghép đường chéo ra <code>F₀√2</code> hướng dọc BD.<br/>• Điện tích B trên đường chéo BD cách <code>a√2</code> đẩy lực <code>F_BD = F₀/2</code> CÙNG CHIỀU ⇒ Tổng = <code><b>(√2 + 0,5)·F₀</b></code>!</p>`)}
      </div>

      <div class="sim-box" data-sim="coulomb-eq">
        <h4>🔬 Mô Phỏng Tương Tác Trực Quan: Điểm Cân Bằng / E = 0 Giữa q₁ và q₂</h4>
        <div class="sim-controls">
          <div class="sim-ctrl"><label>q₁ (μC): <span id="sim-q1-val">+4</span></label><input type="range" id="sim-q1" min="-9" max="9" step="1" value="4" /></div>
          <div class="sim-ctrl"><label>q₂ (μC): <span id="sim-q2-val">+1</span></label><input type="range" id="sim-q2" min="-9" max="9" step="1" value="1" /></div>
          <div class="sim-ctrl"><label>Khoảng cách a (cm): <span id="sim-a-val">30</span></label><input type="range" id="sim-a" min="10" max="60" step="5" value="30" /></div>
        </div>
        <div id="sim-coulomb-out" class="sim-output"></div>
        <div class="sim-canvas-wrap" id="sim-coulomb-svg"></div>
      </div>
    `
  },
  {
    id: "S1-MT1",
    chapter: 1,
    chapterName: "Chương 1: Điện Trường Tĩnh",
    title: "🎯 MINI-TEST 1A: Thành Thạo Coulomb & Chồng Chất Lực",
    subtitle: "5 dạng hỏi kinh điển nhất từ đề thi thật và bài tập định hướng 1.5 – 1.13",
    estMin: 7,
    isMiniTest: true,
    miniTestId: "MT1A",
    questions: [
      {
        id: "MT1A-1",
        slideId: "S1-1",
        typeLabel: "Kiểu 1: Lý thuyết bản chất",
        formulaOrigin: `Từ <b>Slide 1.1</b> — Nội dung cơ bản định luật Coulomb về lực tương tác tĩnh điện giữa hai điện tích điểm đứng yên và nguyên lý bảo toàn điện tích.`,
        question: "[Trích Đề 20251 GK - Câu 1] Phát biểu nào sau đây là SAI?",
        options: [
          "Tương tác giữa các điện tích điểm đứng yên tuân theo định luật Faraday.",
          "Điện tích của một hệ cô lập luôn không đổi.",
          "Điện tích của electron có độ lớn bằng điện tích nguyên tố.",
          "Hai điện tích cùng dấu thì đẩy nhau, trái dấu thì hút nhau."
        ],
        correct: 0,
        mentalModel: "Tĩnh điện tuân theo định luật COULOMB; Faraday là định luật cảm ứng điện từ.",
        steps: [
          `Các phát biểu B (định luật bảo toàn điện tích), C (e = 1,60·10⁻¹⁹ C) và D đều đúng bản chất vật lí.`,
          `Định luật mô tả lực tương tác tĩnh điện phải là <b>Định luật Coulomb</b> (không phải Faraday) ⇒ <b>Phát biểu A SAI</b>.`
        ],
        trapAnalysis: ["Chọn B: bảo toàn điện tích là định luật đúng cho mọi hệ cô lập về điện."],
        quickTip: "Gặp tên định luật ở chương sau (Faraday) gài vào phần tĩnh điện → khoanh ngay là SAI!"
      },
      {
        id: "MT1A-2",
        slideId: "S1-1",
        typeLabel: "Kiểu 2: Thay đổi tỷ lệ biến thiên",
        formulaOrigin: `Từ <b>Slide 1.1</b> — Lực tương tác tỉ lệ thuận tích điện tích và tỉ lệ nghịch BÌNH PHƯƠNG khoảng cách: ${SOLEQ(`F = ${FR("k·|q₁·q₂|", "r²")}  ⇒  F ∝ ${FR("|q₁·q₂|", "r²")}`)}`,
        question: "Hai điện tích điểm q₁, q₂ đặt cách nhau r hút nhau lực F. Nếu tăng mỗi điện tích lên 3 lần (3q₁, 3q₂) đồng thời tăng khoảng cách lên 3 lần (3r) thì lực mới bằng:",
        options: ["9F", "3F", "F/3", "F"],
        correct: 3,
        mentalModel: "F ∝ |q₁·q₂| / r².",
        steps: [
          `Lập tỉ số lực mới và lực ban đầu:${SOLEQ(`${FR("F'", "F")} = ${FR("3 · 3", "3²")} = ${FR("9", "9")} = 1  ⇒  F' = F`)}`
        ],
        trapAnalysis: ["Chọn 3F: quên bình phương số 3 ở mẫu số r²!"],
        quickTip: "Nhân hệ số ở tử chia BÌNH PHƯƠNG hệ số ở mẫu: (3×3)/3² = 1."
      },
      {
        id: "MT1A-3",
        slideId: "S1-1",
        typeLabel: "Kiểu 3: Chạm hai quả cầu giống nhau",
        formulaOrigin: `Từ <b>Slide 1.1</b> — Chạm hai quả cầu kim loại giống nhau chia đều tổng điện tích đại số q' = ${FR("q₁ + q₂", "2")}; hai vật cùng dấu sau chạm luôn ĐẨY nhau.`,
        question: "Hai quả cầu kim loại nhỏ giống hệt nhau mang q₁ = +8 μC và q₂ = −2 μC đặt cách nhau r hút nhau lực F₁. Cho chạm nhau rồi đưa về chỗ cũ thì lực mới F₂ thế nào?",
        options: [
          "Đẩy nhau, F₂ = (9/16) F₁",
          "Đẩy nhau, F₂ = (25/16) F₁",
          "Hút nhau, F₂ = (9/16) F₁",
          "Đẩy nhau, F₂ = (3/4) F₁"
        ],
        correct: 0,
        mentalModel: "Chạm 2 quả cầu giống nhau: q' = (q₁ + q₂)/2 (cùng dấu ⇒ chắc chắn ĐẨY nhau!).",
        steps: [
          `Tích độ lớn ban đầu: |q₁·q₂| = 8 · 2 = 16 (μC)².`,
          `Sau khi chạm rồi tách ra, mỗi quả cầu mang điện tích bằng nhau:<br/>q' = ${FR("+8 + (−2)", "2")} = +3 μC ⇒ <b>ĐẨY nhau</b>.`,
          `Tỉ số lực lúc sau và lúc đầu:${SOLEQ(`${FR("F₂", "F₁")} = ${FR("(q')²", "|q₁·q₂|")} = ${FR("3²", "16")} = ${FR("9", "16")}`)}`
        ],
        trapAnalysis: [
          "Chọn 25/16: lấy (8+2)/2 = 5 thay vì cộng đại số giữ dấu −2!",
          "Chọn Hút nhau: sau khi chạm 2 quả cầu giống nhau luôn mang cùng điện tích nên không bao giờ hút!"
        ],
        quickTip: "Sau chạm 2 quả cầu giống nhau: loại thẳng mọi đáp án có chữ 'Hút nhau'!"
      },
      {
        id: "MT1A-4",
        slideId: "S1-2",
        typeLabel: "Kiểu 4: Cân bằng điện tích thứ 3",
        formulaOrigin: `Từ <b>Slide 1.2</b> — Quy tắc cân bằng hai lực đối kháng: cùng dấu nằm TRONG đoạn nối, trái dấu nằm NGOÀI và gần điện tích có độ lớn bé hơn: ${SOLEQ(`${FR("r₁", "r₂")} = ${SQ(FR("|q₁|", "|q₂|"))}`)}`,
        question: "Hai điện tích q₁ = +4·10⁻⁸ C và q₂ = −10⁻⁸ C đặt cố định tại A, B cách nhau AB = 12 cm. Đặt điện tích q₃ ở đâu để q₃ cân bằng?",
        options: [
          "Giữa A và B, cách B 4 cm",
          "Ngoài AB, về phía A cách A 12 cm",
          "Ngoài AB, về phía B cách B 12 cm",
          "Tại trung điểm AB"
        ],
        correct: 2,
        mentalModel: "Trái dấu đặt NGOÀI — Gần điện tích có |q| BÉ hơn (B).",
        steps: [
          `Vì q₁ = +4·10⁻⁸ C và q₂ = −10⁻⁸ C <b>trái dấu</b> nhau, lại có |q₂| < |q₁| nên vị trí cân bằng nằm <b>NGOÀI đoạn AB về phía B</b>.`,
          `Đặt r₂ = x ⇒ r₁ = x + 12:${SOLEQ(`${FR("r₁", "r₂")} = ${SQ(FR("4·10⁻⁸", "10⁻⁸"))} = 2  ⇒  ${FR("x + 12", "x")} = 2  ⇒  x = 12 cm`)}`
        ],
        trapAnalysis: ["Chọn giữa AB cách B 4 cm: nhầm sang bài toán 2 điện tích CÙNG dấu!"],
        quickTip: "Cùng dấu = TRONG | Trái dấu = NGOÀI | Luôn gần |q| BÉ!"
      },
      {
        id: "MT1A-5",
        slideId: "S1-2",
        typeLabel: "Kiểu 5: Tổng hợp lực tại đỉnh hình vuông",
        formulaOrigin: `Từ <b>Slide 1.2 &amp; 0.2</b> — Hợp hai lực vuông góc trên cạnh hình vuông tạo lực hướng chéo F₀${SQ("2")}, cùng hướng với lực đẩy của điện tích ở đỉnh đối diện (khoảng cách a${SQ("2")} cho F_BD = ${FR("F₀", "2")}).`,
        question: "Đặt 3 điện tích bằng nhau q > 0 tại 3 đỉnh A, B, C của hình vuông ABCD cạnh a trong không khí. Hợp lực tác dụng lên điện tích q đặt tại đỉnh thứ tư D là:" + SVG(`
          <rect x="44" y="48" width="78" height="78" fill="#f8fafc" stroke="#475569" stroke-width="2"/>
          <line x1="44" y1="126" x2="122" y2="48" stroke="#94a3b8" stroke-dasharray="3,2"/>
          <circle cx="44" cy="48" r="4.5" fill="#dc2626"/><text x="34" y="44" text-anchor="end" font-size="11" font-weight="800" fill="#dc2626">A (+q)</text>
          <circle cx="44" cy="126" r="4.5" fill="#dc2626"/><text x="34" y="138" text-anchor="end" font-size="11" font-weight="800" fill="#dc2626">B (+q)</text>
          <circle cx="122" cy="126" r="4.5" fill="#dc2626"/><text x="132" y="138" font-size="11" font-weight="800" fill="#dc2626">C (+q)</text>
          <circle cx="122" cy="48" r="5" fill="#d97706"/><text x="112" y="40" text-anchor="end" font-size="11" font-weight="800">D</text>
          <line x1="122" y1="48" x2="180" y2="48" stroke="#2563eb" stroke-width="2.2" marker-end="url(#mt15B)"/>
          <text x="188" y="52" font-size="11" font-weight="800" fill="#2563eb">F⃗_AD</text>
          <line x1="122" y1="48" x2="122" y2="12" stroke="#2563eb" stroke-width="2.2" marker-end="url(#mt15B)"/>
          <text x="130" y="20" font-size="11" font-weight="800" fill="#2563eb">F⃗_CD</text>
          <line x1="122" y1="48" x2="180" y2="14" stroke="#059669" stroke-width="2.5" marker-end="url(#mt15G)"/>
          <text x="188" y="20" font-size="11" font-weight="800" fill="#059669">F⃗_AC + F⃗_BD</text>
          <defs>
            <marker id="mt15B" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#2563eb"/></marker>
            <marker id="mt15G" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#059669"/></marker>
          </defs>
        `, 290, 148, "Sơ đồ các véctơ lực đẩy tác dụng tại đỉnh D của hình vuông cạnh a"),
        options: [
          "(√2 + 1/2) · kq² / a²",
          "(√2 + 1) · kq² / a²",
          "(2 + 1/2) · kq² / a²",
          "(√2 − 1/2) · kq² / a²"
        ],
        correct: 0,
        mentalModel: "A và C vuông góc tạo đường chéo F₀√2; cộng thẳng với B ở khoảng cách a√2 cho lực F₀/2.",
        steps: [
          `Đặt F₀ = ${FR("kq²", "a²")}. Do F⃗_AD ⊥ F⃗_CD nên hợp lực hướng theo đường chéo BD độ lớn F_AC = F₀${SQ("2")}.`,
          `Điện tích tại B cách D đoạn BD = a${SQ("2")} ⇒ F_BD = ${FR("kq²", `(a${SQ("2")})²`)} = ${FR("F₀", "2")}, cùng chiều F⃗_AC.`,
          `Cộng trực tiếp hai véctơ cùng chiều:${SOLEQ(`F_D = (${SQ("2")} + ${FR("1", "2")})·${FR("kq²", "a²")}`)}`
        ],
        trapAnalysis: ["Chọn (√2 + 1): quên bình phương đường chéo (a√2)² = 2a²!"],
        quickTip: "Hình vuông 4 điện tích giống nhau: hệ số luôn là √2 + 0,5 ≈ 1,914."
      }
    ]
  },
  {
    id: "S1-3",
    chapter: 1,
    chapterName: "Chương 1: Điện Trường Tĩnh",
    title: "1.3 Vật Tích Điện Liên Tục & Phương Pháp Tích Phân 4 Bước",
    subtitle: "Cách chia nhỏ dq → dùng đối xứng triệt tiêu → tích phân ra 4 công thức đóng khung hay thi nhất",
    estMin: 11,
    exRefs: ["1.9", "1.17", "1.18", "1.19", "1.26", "1.29"],
    content: `
      <div class="lecture-lead">
        <div class="lecture-lead-title">🎂 Vì sao phải dùng tích phân khi gặp dây, vòng tròn, đĩa tròn?</div>
        <p>Công thức Coulomb <code>E = k|q|/r²</code> chỉ đúng cho một <b>điện tích điểm</b>. Khi điện tích rải đều dọc một thanh thẳng hoặc vòng tròn, mỗi phần tử nằm ở khoảng cách và hướng khác nhau tới điểm xét M. Ta phải <b>chia vật thành các phần tử siêu nhỏ <code>dq</code></b> (coi như điểm), tìm <code>dE⃗</code>, triệt tiêu các thành phần đối xứng rồi tích phân cộng các thành phần còn lại.</p>
      </div>

      ${SVG(`
        <g font-family="Segoe UI, sans-serif" font-size="11.5" fill="#0f172a">
          <rect x="8" y="8" width="370" height="106" rx="9" fill="#f8fafc" stroke="#cbd5e1"/>
          <text x="193" y="26" text-anchor="middle" font-weight="700">1. Đoạn dây thẳng (λ, α₁, α₂)</text>
          <line x1="36" y1="44" x2="176" y2="44" stroke="#dc2626" stroke-width="3.5"/>
          <line x1="106" y1="44" x2="106" y2="96" stroke="#475569" stroke-dasharray="3,2"/>
          <line x1="36" y1="44" x2="106" y2="96" stroke="#2563eb" stroke-width="1.3"/>
          <line x1="176" y1="44" x2="106" y2="96" stroke="#2563eb" stroke-width="1.3"/>
          <circle cx="106" cy="96" r="3" fill="#0f172a"/>
          <text x="86" y="72" font-size="10">α₁</text><text x="116" y="72" font-size="10">α₂</text>
          <text x="112" y="88" font-size="10" font-weight="700">a</text>
          <text x="275" y="64" text-anchor="middle" fill="#1d4ed8" font-weight="700">E_⊥ = [λ/(4πε₀a)]</text>
          <text x="275" y="82" text-anchor="middle" fill="#1d4ed8" font-weight="700">× (sin α₁ + sin α₂)</text>

          <rect x="390" y="8" width="370" height="106" rx="9" fill="#eff6ff" stroke="#93c5fd"/>
          <text x="575" y="26" text-anchor="middle" font-weight="700">2. Nửa vòng tròn (Q, R) tại tâm O</text>
          <path d="M 465 38 A 34 34 0 0 0 465 106" fill="none" stroke="#dc2626" stroke-width="3.5"/>
          <line x1="418" y1="72" x2="532" y2="72" stroke="#64748b" stroke-dasharray="3,2"/>
          <circle cx="465" cy="72" r="3" fill="#0f172a"/>
          <line x1="465" y1="72" x2="512" y2="72" stroke="#059669" stroke-width="2.5" marker-end="url(#aG3)"/>
          <text x="518" y="66" font-weight="800" fill="#059669">E_O</text>
          <text x="642" y="66" text-anchor="middle" fill="#1d4ed8" font-weight="700">E_O = 2k|Q| / (πR²)</text>
          <text x="642" y="85" text-anchor="middle" fill="#475569" font-size="10.5">= |Q| / (2π²ε₀R²)</text>

          <rect x="8" y="124" width="370" height="108" rx="9" fill="#f8fafc" stroke="#cbd5e1"/>
          <text x="193" y="142" text-anchor="middle" font-weight="700">3. Cả vòng dây (Q, R) trên trục x</text>
          <ellipse cx="62" cy="186" rx="13" ry="34" fill="none" stroke="#dc2626" stroke-width="3"/>
          <line x1="62" y1="186" x2="188" y2="186" stroke="#64748b" stroke-dasharray="3,2"/>
          <line x1="62" y1="152" x2="146" y2="186" stroke="#2563eb" stroke-width="1.3"/>
          <circle cx="146" cy="186" r="3" fill="#0f172a"/><text x="144" y="202" font-size="10" font-weight="700">M</text>
          <line x1="146" y1="186" x2="185" y2="186" stroke="#059669" stroke-width="2.5" marker-end="url(#aG3)"/>
          <text x="104" y="180" font-size="10" font-weight="700">x</text>
          <text x="275" y="176" text-anchor="middle" fill="#1d4ed8" font-weight="700">E = k|Q|x / (x²+R²)³/²</text>
          <text x="275" y="196" text-anchor="middle" fill="#059669" font-size="10.5" font-weight="700">Cực đại tại x = R/√2</text>

          <rect x="390" y="124" width="370" height="108" rx="9" fill="#fffbeb" stroke="#fcd34d"/>
          <text x="575" y="142" text-anchor="middle" font-weight="700">4. Đĩa tròn đều (R, σ) trên trục x</text>
          <ellipse cx="454" cy="186" rx="17" ry="36" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>
          <ellipse cx="454" cy="186" rx="9" ry="20" fill="none" stroke="#2563eb" stroke-width="2"/>
          <line x1="454" y1="186" x2="562" y2="186" stroke="#64748b" stroke-dasharray="3,2"/>
          <circle cx="536" cy="186" r="3" fill="#0f172a"/><text x="534" y="202" font-size="10" font-weight="700">M</text>
          <text x="488" y="160" font-size="9.5" fill="#2563eb" font-weight="700">dq = σ·2πr dr</text>
          <text x="655" y="176" text-anchor="middle" fill="#b45309" font-weight="700">E = (|σ|/2ε₀)(1 − x/√(x²+R²))</text>
          <text x="655" y="196" text-anchor="middle" fill="#1d4ed8" font-weight="700">Tâm đĩa: V₀ = σR / (2ε₀)</text>
        </g>
        <defs><marker id="aG3" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#059669"/></marker></defs>
      `, 768, 240, "4 mô hình tích phân vật tích điện liên tục kinh điển (khung 2×2 phóng đại rõ nét)")}

      ${THEOREM(
        "Nguyên lý Chồng chất cho Hệ Tích điện Liên tục",
        "Điện trường tổng hợp do một vật mang điện phân bố liên tục gây ra tại điểm M bằng tích phân véctơ các điện trường nguyên tố dE⃗ do từng phần tử điện tích dq gây ra.",
        VC("E") + " = ∫ d" + VC("E") + " = ∫ " + FR("dq", "4πεε₀ r³") + VC("r") + " &nbsp;&nbsp;|&nbsp;&nbsp; dq = λ dl = σ dS = ρ dV"
      )}

      ${SYMBOLS([
        ["λ = dQ/dl", "Mật độ điện dài trên dây mảnh", "C/m — dây đều thì λ = Q/L (nửa vòng tròn L = πR ⇒ λ = Q/(πR))"],
        ["σ = dQ/dS", "Mật độ điện mặt trên đĩa, vỏ cầu, bản tụ", "C/m² — chú ý đổi 1 C/cm² = 10⁺⁴ C/m²"],
        ["α₁, α₂", "Hai góc nhìn từ chân đường cao M tới hai đầu đoạn dây", "rad (hoặc độ) — tia nửa vô hạn α₁ = 0°, α₂ = 90°; vô hạn α₁ = α₂ = 90°"],
        ["a, R, x", "Khoảng cách vuông góc a tới dây; bán kính R; khoảng cách x trên trục", "m (bắt buộc đổi cm → m trước khi bình phương R², x²)"]
      ])}

      ${GUIDE(
        "Phần này dùng để giải Bài 1.9, 1.17, 1.18, 1.19, 1.29 & câu Dây/Vòng tròn Đề GK",
        "Dùng khi gặp vật dài có hình dạng (đoạn dây thẳng, nửa vòng dây, vòng dây tròn, đĩa tròn tích điện đều).",
        [
          "<b>Bước 1 (Chia phần tử):</b> Viết <code>dq = λ dl</code> (với dây/cung) hoặc <code>dq = σ·2πr dr</code> (với vành đĩa).",
          "<b>Bước 2 (Triệt tiêu đối xứng):</b> Xác định thành phần vuông góc trục đối xứng tự triệt tiêu khi ghép từng cặp, chỉ tích phân thành phần dọc trục.",
          "<b>Bước 3 (Áp dụng ngay kết quả bảng chuẩn trong phòng thi trắc nghiệm):</b> Nắm chắc 4 công thức đóng khung bên dưới để bấm máy trong 20 giây."
        ]
      )}

      <div class="derivation-box">
        <div class="derivation-title">🪜 Ví dụ cách tự thiết lập công thức (hiểu 4 dòng này giải được ngay Bài 1.9 &amp; 1.17):</div>
        <ol>
          <li><b>Nửa vòng tròn tâm O (bán kính R, điện tích Q):</b> Chiều dài <code>πR</code> ⇒ <code>λ = Q/(πR)</code>. Phần tử <code>dl = R dα</code> mang <code>dq = λ·R dα = (Q/π) dα</code>.</li>
          <li>Thành phần dọc đối xứng là <code>dE·cos α = [kQ/(πR²)] cos α dα</code>. Tích phân <code>α</code> từ <code>−π/2</code> tới <code>+π/2</code> ra <b><code>E_O = 2k|Q| / (πR²)</code></b>!</li>
        </ol>
      </div>

      ${FIX("Lỗi thiếu dấu véctơ trong slide Chương 1.pptx sưu tầm!", "Slide 16 sưu tầm viết <code>E = ∫(dQ / 4πεε₀r²)</code> khiến người mới học tính thiếu cos α. Phải luôn viết " + VC("E") + " = ∫ d" + VC("E") + "!")}

      <table class="data-table">
        <thead><tr><th>Hình Dạng Vật Mang Điện</th><th>Vị Trí Khảo Sát</th><th>Công Thức Đóng Khung (Chân không ε=1)</th></tr></thead>
        <tbody>
          <tr><td><b>1. Đoạn dây thẳng</b> (λ)</td><td>Cách dây a, góc 2 đầu α₁, α₂</td><td><code>E_⊥ = ${FR("λ", "4πε₀a")}(sin α₁ + sin α₂)</code> • Vô hạn: <code>E = ${FR("λ", "2πε₀a")}</code></td></tr>
          <tr><td><b>2. Nửa vòng tròn</b> (R, Q)</td><td>Tại <b>tâm O</b></td><td><code>E_O = ${FR("2k|Q|", "πR²")} = ${FR("|Q|", "2π²ε₀R²")}</code></td></tr>
          <tr><td><b>3. Cả vòng dây tròn</b> (R, Q)</td><td>Trên trục cách tâm đoạn x</td><td><code>E = ${FR("k|Q|x", "(x² + R²)<sup>3/2</sup>")}</code> ⚡ Cực đại tại <b><code>x = R / √2</code></b></td></tr>
          <tr><td><b>4. Đĩa tròn đều</b> (R, σ)</td><td>Trên trục cách tâm đoạn x</td><td><code>E = ${FR("|σ|", "2ε₀")}(1 − ${FR("x", SQ("x² + R²"))})</code></td></tr>
        </tbody>
      </table>

      <div class="ex-pair">
        ${EX("Ví dụ 1 (Đề thật 2025-1 Mã 01 Câu 12): Nửa vòng dây", `<p>Thanh mảnh uốn thành nửa đường tròn <code>R = 10 cm = 0,1 m</code>, <code>Q = 2·10⁻⁹ C</code>. Tính E tại tâm?<br/>→ Dùng dòng #2: <code>E_O = 2·9·10⁹·2·10⁻⁹ / (3,14 · 0,1²) = 36 / 0,0314 ≈ <b>1 146,5 V/m</b></code> (chọn <code>1 148 V/m</code>)!</p>`)}
        ${EX("Ví dụ 2: Cực đại trên trục vòng dây tròn (Bài 1.19)", `<p>Tại tâm (<code>x = 0</code>), các điểm đối xứng triệt tiêu ⇒ <code>E = 0</code>. Cho đạo hàm <code>dE/dx = 0 ⇒ x² + R² − 3x² = 0 ⇒ <b>x = R/√2 ≈ 0,707R</b></code>!</p>`)}
      </div>
    `
  },
  {
    id: "S1-4",
    chapter: 1,
    chapterName: "Chương 1: Điện Trường Tĩnh",
    title: "1.4 Cường Độ Điện Trường E⃗, Đường Sức & Lực F⃗ = qE⃗",
    subtitle: "Hiểu đúng bản chất: Điện trường thuộc về 'nguồn Q', đường sức mau E lớn, xuôi chiều V giảm",
    estMin: 7,
    exRefs: ["1.24", "1.32"],
    content: `
      <div class="lecture-lead">
        <div class="lecture-lead-title">🌬️ Ví dụ cơn gió để hiểu bản chất Cường độ điện trường E⃗</div>
        <p>Nguồn điện tích <code>Q</code> tạo quanh nó một điện trường giống như chiếc quạt thổi gió mạnh hay yếu tùy vị trí. Sức gió tại điểm M thuộc về chiếc quạt và khoảng cách tới quạt, không phụ thuộc chiếc lá hay hòn đá bạn mang tới thử! Cũng vậy, tỷ số lực điện trên điện tích thử dương <code>${VC("E")} = ${FR(VC("F"), "q₀")}</code> là đặc trưng riêng của trường tại M.</p>
      </div>

      ${SVG(`
        <g font-family="Segoe UI, sans-serif" font-size="11.5" fill="#0f172a">
          <rect x="8" y="8" width="370" height="156" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
          <text x="193" y="28" text-anchor="middle" font-weight="700">1. Đường sức nguồn +Q &amp; Chiều lực F⃗ = qE⃗</text>
          <circle cx="84" cy="84" r="14" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/><text x="84" y="89" text-anchor="middle" font-weight="800" fill="#dc2626">+Q</text>
          <line x1="100" y1="84" x2="146" y2="84" stroke="#dc2626" stroke-width="2" marker-end="url(#aR4)"/>
          <line x1="68" y1="84" x2="22" y2="84" stroke="#dc2626" stroke-width="2" marker-end="url(#aR4)"/>
          <line x1="84" y1="68" x2="84" y2="38" stroke="#dc2626" stroke-width="2" marker-end="url(#aR4)"/>
          <line x1="84" y1="100" x2="84" y2="130" stroke="#dc2626" stroke-width="2" marker-end="url(#aR4)"/>
          <text x="84" y="150" text-anchor="middle" font-size="10.5" fill="#dc2626" font-weight="700">Q &gt; 0 phóng ra</text>
          <line x1="176" y1="70" x2="352" y2="70" stroke="#64748b" stroke-width="2" marker-end="url(#aK4)"/>
          <circle cx="222" cy="70" r="9" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/><text x="222" y="74" text-anchor="middle" font-weight="800" fill="#dc2626">+</text>
          <line x1="234" y1="70" x2="294" y2="70" stroke="#dc2626" stroke-width="3" marker-end="url(#aR4)"/><text x="260" y="56" font-size="10.5" font-weight="700" fill="#dc2626">q &gt; 0: F⃗ ↑↑ E⃗</text>
          <line x1="176" y1="120" x2="352" y2="120" stroke="#64748b" stroke-width="2" marker-end="url(#aK4)"/>
          <circle cx="296" cy="120" r="9" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/><text x="296" y="124" text-anchor="middle" font-weight="800" fill="#2563eb">−</text>
          <line x1="284" y1="120" x2="218" y2="120" stroke="#2563eb" stroke-width="3" marker-end="url(#aB4)"/><text x="245" y="106" font-size="10.5" font-weight="700" fill="#2563eb">q &lt; 0: F⃗ ↑↓ E⃗</text>

          <rect x="390" y="8" width="370" height="156" rx="10" fill="#eff6ff" stroke="#93c5fd"/>
          <text x="575" y="28" text-anchor="middle" font-weight="700">2. Đọc hình đường sức (Câu tủ GK)</text>
          <path d="M 418 72 Q 565 54 720 40" fill="none" stroke="#2563eb" stroke-width="2" marker-end="url(#aB4)"/>
          <path d="M 418 90 Q 565 90 720 90" fill="none" stroke="#2563eb" stroke-width="2" marker-end="url(#aB4)"/>
          <path d="M 418 108 Q 565 126 720 140" fill="none" stroke="#2563eb" stroke-width="2" marker-end="url(#aB4)"/>
          <circle cx="452" cy="90" r="5" fill="#dc2626"/><text x="444" y="80" font-weight="800" fill="#dc2626">A (Mau)</text>
          <circle cx="662" cy="90" r="5" fill="#059669"/><text x="646" y="80" font-weight="800" fill="#059669">B (Thưa)</text>
          <text x="575" y="152" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1e40af">Mau hơn ⇒ E_A &gt; E_B | Xuôi chiều ⇒ V_A &gt; V_B</text>
        </g>
        <defs><marker id="aR4" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#dc2626"/></marker><marker id="aB4" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#2563eb"/></marker><marker id="aK4" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#64748b"/></marker></defs>
      `, 768, 172, "Chiều lực F⃗ lên điện tích thử và quy tắc đọc đường sức điện trường")}

      ${THEOREM(
        "Định nghĩa Cường độ Điện trường & Nguyên lý Đường sức tĩnh điện",
        "Cường độ điện trường tại một điểm được đo bằng lực tĩnh điện tác dụng lên một đơn vị điện tích dương đặt tại điểm đó. Đường sức tĩnh điện luôn hở, xuất phát từ điện tích dương (hoặc vô cực), tận cùng ở điện tích âm (hoặc vô cực) và không bao giờ cắt nhau.",
        VC("E") + " = " + FR(VC("F"), "q₀") + " &nbsp;&nbsp;|&nbsp;&nbsp; E<sub>điểm</sub> = " + FR("k|Q|", "ε r²") + " = " + FR("|Q|", "4πεε₀ r²") + " &nbsp;&nbsp;|&nbsp;&nbsp; " + VC("F") + " = q·" + VC("E")
      )}

      ${SYMBOLS([
        [VC("E"), "Véctơ cường độ điện trường tại điểm khảo sát M", "V/m (Vôn/mét) hoặc N/C — chỉ phụ thuộc nguồn Q và r, KHÔNG phụ thuộc q₀"],
        ["q₀, q", "Điện tích thử đặt vào điện trường để đo lực", "C — nếu q &gt; 0 lực F⃗ cùng chiều E⃗; nếu q &lt; 0 (electron) lực F⃗ ngược chiều E⃗"],
        ["Q", "Điện tích nguồn sinh ra điện trường", "C — nếu Q &gt; 0 đường sức hướng RA; nếu Q &lt; 0 đường sức hướng VÀO"],
        ["V", "Điện thế tại điểm trên đường sức", "V (Vôn) — đi xuôi theo chiều mũi tên đường sức thì V luôn GIẢM dần"]
      ])}

      ${GUIDE(
        "Phần này dùng để giải các câu lý thuyết đường sức (Đề 20241 & 2025-1) & bài hạt mang điện",
        "Áp dụng khi đề cho hình vẽ các đường sức hỏi so sánh E_A vs E_B, V_A vs V_B, hoặc thay đổi độ lớn/dấu hạt thử q đặt trong E⃗.",
        [
          "<b>Bước 1 (So sánh E qua mật độ đường):</b> Đường sức tại đâu MAU (sát nhau) hơn thì cường độ E tại đó LỚN hơn.",
          "<b>Bước 2 (So sánh V qua mũi tên):</b> Đường sức chạy theo chiều điện thế GIẢM ⇒ điểm ở phía gốc mũi tên có V lớn hơn phía ngọn.",
          "<b>Bước 3 (Tính lực & chiều):</b> Tính <code>F = |q|E</code>; hạt dương chạy xuôi E⃗, electron (q &lt; 0) chạy ngược E⃗."
        ]
      )}

      <div class="derivation-box">
        <div class="derivation-title">🌀 3 Tính chất vàng của Đường sức tĩnh điện hay hỏi lý thuyết GK:</div>
        <ul>
          <li><b>Mật độ:</b> Số đường sức xuyên vuông góc qua đơn vị diện tích tỷ lệ thuận với độ lớn E.</li>
          <li><b>Không khép kín (khác từ trường B⃗):</b> Đường sức tĩnh điện <b>không bao giờ khép kín</b> (trường thế: ∮ E⃗·dl⃗ = 0).</li>
          <li><b>Không cắt nhau:</b> Tại mỗi điểm chỉ có 1 véctơ E⃗ duy nhất nên các đường sức không bao giờ giao nhau.</li>
        </ul>
      </div>

      ${TRAP("Bẫy thay đổi điện tích thử q₀ & Dấu electron!", "Đặt q₀ tại M chịu lực F, thay bằng 2q₀ thì lực thành 2F nhưng <b>E tại M vẫn KHÔNG ĐỔI</b>! Electron mang điện âm q &lt; 0 luôn chịu lực <b>NGƯỢC CHIỀU</b> E⃗.")}

      <div class="ex-pair">
        ${EX("Ví dụ 1: Thử hạt q trong điện trường đều", `<p>Tại điểm M có <code>E = 500 V/m</code> hướng sang phải. Đặt electron (<code>q = −1,6·10⁻¹⁹ C</code>) vào M:<br/>• Lực điện: <code>F = |q|E = <b>8·10⁻¹⁷ N</b></code> hướng <b>sang TRÁI</b> (ngược E⃗).<br/>• Thay bằng điện tích <code>+2q</code> ⇒ lực đổi sang phải và tăng đôi, nhưng <b>E tại M vẫn là 500 V/m</b>!</p>`)}
        ${EX("Ví dụ 2 (Đề thật 2025-1): So sánh E và V trên hình đường sức", `<p>Trên hình vẽ #2 phía trên, tại A các đường sức chụm mau hơn tại B và mũi tên hướng từ A sang B:<br/>→ Khoanh ngay: <b><code>E_A &gt; E_B</code> và <code>V_A &gt; V_B</code></b>!</p>`)}
      </div>
    `
  },
  {
    id: "S1-MT2",
    chapter: 1,
    chapterName: "Chương 1: Điện Trường Tĩnh",
    title: "🎯 MINI-TEST 1B: Điện Trường E⃗, Đường Sức & Vật Liên Tục",
    subtitle: "6 câu chuẩn form thi thật: bản chất E = F/q, đọc đường sức, điểm E = 0, vòng tròn, nửa vòng",
    estMin: 8,
    isMiniTest: true,
    miniTestId: "MT1B",
    questions: [
      {
        id: "MT1B-1",
        slideId: "S1-4",
        typeLabel: "Kiểu 1: Bẫy định nghĩa E = F/q",
        formulaOrigin: `Từ <b>Slide 1.4</b> — Cường độ điện trường tại một điểm là đặc trưng của bản thân trường (độc lập với điện tích thử q): ${SOLEQ(`E⃗ = ${FR("F⃗", "q")}   (E = const tại cùng một điểm M)`)}`,
        question: "Tại một điểm M trong điện trường cố định, đặt q = +2 μC thì chịu lực F = 4 mN. Thay bằng q' = −4 μC tại đúng điểm M đó thì độ lớn E tại M bằng:",
        options: ["1 000 V/m", "2 000 V/m", "4 000 V/m", "−2 000 V/m"],
        correct: 1,
        mentalModel: "E tại điểm M thuộc về nguồn gây ra, không phụ thuộc điện tích thử q đặt vào.",
        steps: [
          `Tính độ lớn cường độ điện trường tại M từ lần đặt q = +2·10⁻⁶ C:${SOLEQ(`E_M = ${FR("F", "|q|")} = ${FR("4·10⁻³", "2·10⁻⁶")} = 2 000 V/m`)}`,
          `Khi thay bằng q' = −4 μC tại ĐÚNG điểm M đó, lực F' đổi chiều và tăng gấp đôi, nhưng <b>E_M vẫn giữ nguyên 2 000 V/m</b>.`
        ],
        trapAnalysis: ["Chọn 4 000 V/m hoặc 1 000 V/m: tưởng E phụ thuộc vào q'."],
        quickTip: "Thay hạt thử tại CÙNG điểm M ⇒ E luôn KHÔNG ĐỔI!"
      },
      {
        id: "MT1B-2",
        slideId: "S1-4",
        typeLabel: "Kiểu 2: Đọc hình đường sức (20241 & 20251)",
        formulaOrigin: `Từ <b>Slide 1.4 &amp; 1.7</b> — Hai quy tắc đọc hình: nơi đường sức dày hơn ⇒ E lớn hơn; đi xuôi chiều mũi tên đường sức ⇒ điện thế V giảm dần (E⃗ = −grad V).`,
        question: "Xét 2 điểm A, B trên hình đường sức bên dưới (tại A đường sức dày hơn tại B, mũi tên đi từ A sang B). Kết luận đúng là:" + SVG(`
          <path d="M 32 38 Q 150 26 270 14" fill="none" stroke="#2563eb" stroke-width="2" marker-end="url(#aBM2)"/>
          <path d="M 32 60 L 270 60" fill="none" stroke="#2563eb" stroke-width="2" marker-end="url(#aBM2)"/>
          <path d="M 32 82 Q 150 94 270 106" fill="none" stroke="#2563eb" stroke-width="2" marker-end="url(#aBM2)"/>
          <circle cx="72" cy="60" r="4.5" fill="#dc2626"/>
          <text x="72" y="48" text-anchor="middle" font-size="11.5" font-weight="800" fill="#dc2626">A (Mau → E lớn)</text>
          <circle cx="225" cy="60" r="4.5" fill="#059669"/>
          <text x="225" y="48" text-anchor="middle" font-size="11.5" font-weight="800" fill="#059669">B (Thưa → E nhỏ)</text>
          <defs><marker id="aBM2" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#2563eb"/></marker></defs>
        `, 300, 120, "Đường sức loe dần từ A sang B"),
        options: ["E_A &lt; E_B và V_A &gt; V_B", "E_A &gt; E_B và V_A &lt; V_B", "E_A &gt; E_B và V_A &gt; V_B", "E_A &lt; E_B và V_A &lt; V_B"],
        correct: 2,
        mentalModel: "Nơi mau hơn thì E mạnh hơn; dọc theo mũi tên đường sức thì điện thế V giảm dần.",
        steps: [
          `• Tại A đường sức mau hơn tại B ⇒ <b>E_A &gt; E_B</b>.`,
          `• Đường sức hướng từ A sang B (xuôi chiều giảm điện thế) ⇒ <b>V_A &gt; V_B</b>.`
        ],
        trapAnalysis: ["Chọn B (V_A &lt; V_B): hiểu ngược chiều giảm điện thế."],
        quickTip: "Thần chú: Mau = Mạnh | Xuôi mũi tên = Xuống dốc (V giảm)."
      },
      {
        id: "MT1B-3",
        slideId: "S1-2",
        typeLabel: "Kiểu 3: Triệt tiêu điện trường 2 điểm",
        formulaOrigin: `Từ <b>Slide 1.2</b> — Hai điện tích trái dấu thì điểm có E⃗_M = 0⃗ nằm NGOÀI đoạn nối và gần điện tích có độ lớn bé hơn: ${SOLEQ(`${FR("r₁", "r₂")} = ${SQ(FR("|q₁|", "|q₂|"))}`)}`,
        question: "Hai điện tích điểm q₁ = −4 μC và q₂ = +9 μC đặt tại A, B cách nhau 50 cm. Điểm M có điện trường tổng hợp bằng 0 nằm ở đâu?",
        options: [
          "Trên đường AB, ngoài AB, cách A 100 cm và cách B 150 cm",
          "Nằm giữa AB, cách A 20 cm",
          "Ngoài AB, cách A 150 cm và cách B 100 cm",
          "Không tồn tại"
        ],
        correct: 0,
        mentalModel: "Trái dấu đặt NGOÀI — Gần |q| bé hơn (A).",
        steps: [
          `Do q₁ = −4 μC và q₂ = +9 μC trái dấu và |q₁| < |q₂| ⇒ M nằm NGOÀI đoạn AB về phía A.`,
          `Đặt r₁ = MA (cm) ⇒ r₂ = r₁ + 50:${SOLEQ(`${FR("r₁", "r₂")} = ${SQ(FR("4", "9"))} = ${FR("2", "3")}  ⇒  ${FR("r₁", "r₁ + 50")} = ${FR("2", "3")}  ⇒  r₁ = 100 cm ;  r₂ = 150 cm`)}`
        ],
        trapAnalysis: ["Chọn cách A 20 cm: nhầm công thức 2 điện tích cùng dấu."],
        quickTip: "Kiểm tra ngược: 4/100² = 9/150² (= 4·10⁻⁴) — khớp tuyệt đối!"
      },
      {
        id: "MT1B-4",
        slideId: "S1-3",
        typeLabel: "Kiểu 4: Cực trị vòng dây tích điện đều",
        formulaOrigin: `Từ <b>Slide 1.3</b> — Công thức cường độ điện trường trên trục đối xứng của vòng dây tròn bán kính R tích điện đều Q: ${SOLEQ(`E(x) = ${FR("k·|Q|·x", "(x² + R²)^(3/2)")}`)}`,
        question: "Vòng dây tròn bán kính R tích điện đều Q. Trên trục vòng dây cách tâm đoạn x, cường độ điện trường E đạt CỰC ĐẠI tại:",
        options: ["x = 0", "x = R", "x = R / √2", "x = R / 2"],
        correct: 2,
        mentalModel: "E(x) = k|Q|x / (x²+R²)^(3/2) bằng 0 tại tâm và vô cực, đạt đỉnh tại x = R/√2.",
        steps: [
          `Lấy đạo hàm theo x của E(x) = ${FR("k|Q|x", "(x² + R²)^(3/2)")} rồi cho bằng 0:${SOLEQ(`E'(x) = 0  ⇔  (x² + R²) − 3x² = 0  ⇔  2x² = R²  ⇒  x = ${FR("R", SQ("2"))}`)}`
        ],
        trapAnalysis: ["Chọn x = 0: tại tâm E = 0 (cực tiểu!)."],
        quickTip: "Cực đại trên trục vòng tròn luôn tại x = R/√2 ≈ 0,707R."
      },
      {
        id: "MT1B-5",
        slideId: "S1-3",
        typeLabel: "Kiểu 5: Tích phân nửa vòng tròn (2025-1 Mã 01 Câu 12)",
        formulaOrigin: `Từ <b>Slide 1.3</b> — Tích phân nửa vòng tròn bán kính R mang điện Q dọc trục đối xứng: ${SOLEQ(`E_O = ${FR("2·k·Q", "π·R²")} = ${FR("Q", "2π²ε₀R²")}`)}`,
        question: "[Trích Đề 2025-1 Mã 01 - Câu 12] Thanh mảnh uốn thành nửa đường tròn R = 10 cm tích điện đều Q = 2·10⁻⁹ C trong chân không. Độ lớn E tại tâm là:",
        options: ["1 148 V/m", "574 V/m", "2 296 V/m", "900 V/m"],
        correct: 0,
        mentalModel: "Nửa vòng tròn tại tâm: E_O = 2kQ / (πR²).",
        steps: [
          `Đổi đơn vị: R = 10 cm = 0,10 m.<br/>Thay vào công thức tâm nửa vòng tròn:${SOLEQ(`E_O = ${FR("2 · 9·10⁹ · 2·10⁻⁹", "3,14 · 0,10²")} = ${FR("36", "0,0314")} ≈ 1 146,5 V/m  (khớp 1 148 V/m theo ε₀)`)}`
        ],
        trapAnalysis: ["Chọn 574 V/m: quên hệ số 2 từ tích phân cosα từ −π/2 đến π/2."],
        quickTip: "Nửa vòng tròn luôn có 2kQ ở tử và πR² ở mẫu!"
      },
      {
        id: "MT1B-6",
        slideId: "S1-4",
        typeLabel: "Kiểu 6: Tính chất đường sức & dây vô hạn",
        formulaOrigin: `Từ <b>Slide 1.4 &amp; 1.7</b> — Tính chất trường thế (∮E⃗·dl⃗ = 0) quyết định đường sức tĩnh điện không khép kín, không cắt nhau và hướng từ + sang −.`,
        question: "Chọn phát biểu SAI về đường sức tĩnh điện:",
        options: [
          "Các đường sức không bao giờ cắt nhau.",
          "Điện trường dây thẳng dài vô hạn tích điện đều luôn vuông góc với dây.",
          "Đường sức trường tĩnh điện là những đường cong khép kín.",
          "Đường sức càng mau thì điện trường càng mạnh."
        ],
        correct: 2,
        mentalModel: "Trường tĩnh điện là trường thế nên đường sức HỞ (không khép kín).",
        steps: [
          `Đường sức tĩnh điện xuất phát từ điện tích dương (hoặc ∞) và kết thúc ở điện tích âm (hoặc ∞) nên <b>KHÔNG bao giờ khép kín</b>.<br/>Chỉ đường cảm ứng từ B⃗ mới là đường cong khép kín ⇒ Câu C sai.`
        ],
        trapAnalysis: ["Chọn B: dây vô hạn luôn khử thành phần dọc dây nên E⃗ vuông góc dây là ĐÚNG."],
        quickTip: "Tĩnh điện = Hở | Từ trường = Khép kín."
      }
    ]
  },
  {
    id: "S1-5",
    chapter: 1,
    chapterName: "Chương 1: Điện Trường Tĩnh",
    title: "1.5 Điện Thông (Φ_E, Φ_D) & Định Lý Ostrogradsky–Gauss (O–G)",
    subtitle: "Hiểu bản chất thông lượng qua mặt hở vs mặt kín và phân biệt dứt điểm véctơ D⃗ với E⃗",
    estMin: 8,
    exRefs: ["1.22", "1.38"],
    content: `
      <div class="lecture-lead">
        <div class="lecture-lead-title">🌧️ Hiểu Điện Thông qua mô hình Hứng Tia Mưa & Quả Bóng Kín</div>
        <p>Nếu đường sức điện là những hạt mưa và mặt phẳng diện tích <code>S</code> là chiếc vợt hứng mưa: giơ mặt vợt hứng thẳng (pháp tuyến ${VC("n")} cùng chiều mưa), số tia xuyên qua lớn nhất <code>Φ = E·S</code>; nghiêng vợt góc <code>α</code> so với tia mưa, lượng lọt qua còn <code>Φ = E·S·cos α</code>.</p>
        <p>Khi úp một <b>mặt kín Gauss (S)</b> bất kì trong không gian: điện tích đứng ngoài mặt (S) đâm đường sức vào một phía rồi đi tuột ra phía bên kia nên tổng đóng góp bằng 0. Do đó tổng thông lượng xuyên ra khỏi mặt kín <b>chỉ phụ thuộc duy nhất vào tổng điện tích nằm BÊN TRONG mặt kín</b>, bất kể diện tích mặt kín to hay nhỏ!</p>
      </div>

      ${SVG(`
        <g font-family="Segoe UI, sans-serif" font-size="11.5" fill="#0f172a">
          <rect x="8" y="8" width="370" height="158" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
          <text x="193" y="28" text-anchor="middle" font-weight="700">1. Mặt Gauss kín (S): Chỉ đếm q NHỐT BÊN TRONG</text>
          <path d="M 65 86 C 60 44, 168 34, 188 78 C 202 122, 95 136, 65 86 Z" fill="#eff6ff" stroke="#2563eb" stroke-width="2" stroke-dasharray="5,3"/>
          <circle cx="116" cy="84" r="10" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/><text x="116" y="88" text-anchor="middle" font-weight="800" fill="#dc2626">+</text>
          <text x="148" y="76" font-weight="700" fill="#dc2626">q₁, q₂</text>
          <circle cx="228" cy="86" r="8" fill="#e2e8f0" stroke="#64748b"/><text x="242" y="90" font-size="10.5" fill="#475569">q_ngoài (tổng = 0)</text>
          <text x="193" y="148" text-anchor="middle" font-weight="800" fill="#1d4ed8">Φ_D = ∑q_trong | Φ_E = ∑q_trong / (εε₀)</text>

          <rect x="390" y="8" width="370" height="158" rx="10" fill="#fff1f2" stroke="#fda4af"/>
          <text x="575" y="28" text-anchor="middle" font-weight="700" fill="#9f1239">2. Bẫy góc thông lượng: α (với n⃗) ≠ β (với mặt S)!</text>
          <polygon points="440,122 625,122 660,76 475,76" fill="#ffe4e6" stroke="#e11d48" stroke-width="2"/>
          <line x1="548" y1="99" x2="548" y2="36" stroke="#0f172a" stroke-width="2.5" marker-end="url(#aK5)"/><text x="532" y="44" font-weight="800">n⃗</text>
          <line x1="548" y1="99" x2="628" y2="48" stroke="#2563eb" stroke-width="2.5" marker-end="url(#aB5)"/><text x="634" y="52" font-weight="800" fill="#2563eb">E⃗</text>
          <text x="564" y="64" font-weight="700" fill="#1d4ed8">α</text>
          <text x="606" y="90" font-weight="700" fill="#be123c">β = 90°−α</text>
          <text x="575" y="148" text-anchor="middle" font-weight="800" fill="#9f1239">Φ_E = E·S·cos α = E·S·sin β</text>
        </g>
        <defs><marker id="aK5" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#0f172a"/></marker><marker id="aB5" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#2563eb"/></marker></defs>
      `, 768, 174, "Định lý O–G cho mặt kín và bẫy góc pháp tuyến n⃗ với mặt phẳng S")}

      ${THEOREM(
        "Định lý Ostrogradsky–Gauss (O–G) cho Điện trường tĩnh",
        "Thông lượng điện cảm gửi qua một mặt kín bất kì bằng tổng đại số các điện tích tự do nằm bên trong mặt kín đó; đối với điện thông Φ_E thì phải chia cho hằng số điện môi của môi trường εε₀.",
        VC("D") + " = εε₀" + VC("E") + " &nbsp;&nbsp;⇒&nbsp;&nbsp; Φ<sub>D</sub> = " + OINT("(S)", VC("D") + "·d" + VC("S")) + " = ∑q<sub>trong</sub> &nbsp;&nbsp;|&nbsp;&nbsp; Φ<sub>E</sub> = " + OINT("(S)", VC("E") + "·d" + VC("S")) + " = " + FR("∑q<sub>trong</sub>", "εε₀")
      )}

      ${SYMBOLS([
        [VC("D"), "Véctơ điện cảm (không phụ thuộc môi trường xung quanh)", "C/m² — tính theo công thức D = εε₀E"],
        ["Φ_D", "Thông lượng của véctơ điện cảm qua mặt kín (S)", "C (Culông) — CHÚ Ý KHÔNG CHIA ε₀!"],
        ["Φ_E", "Điện thông (thông lượng của véctơ E⃗ qua mặt S)", "V·m (hoặc N·m²/C) — với mặt kín thì Φ_E = ∑q_trong/(εε₀)"],
        ["α = (" + VC("n") + ", " + VC("E") + ")", "Góc hợp bởi E⃗ và VÉCTƠ PHÁP TUYẾN n⃗ (vuông góc mặt S)", "độ / rad — nếu đề cho góc β hợp bởi E⃗ và mặt S thì cos α = sin β!"],
        ["∑q_trong", "Tổng đại số (CÓ GIỮ DẤU +/−) điện tích nhốt bên trong mặt kín", "C — mọi điện tích ngoài mặt kín (S) đều đóng góp bằng 0"]
      ])}

      ${GUIDE(
        "Phần này dùng để giải các câu Thông lượng qua mặt phẳng/mặt cầu trong Đề 2025-1 & làm bước đệm rút E(r)",
        "Áp dụng ngay khi đề hỏi Φ_E qua một mặt phẳng nghiêng, hỏi thông lượng Φ_D / Φ_E qua mặt cầu kín bao điện tích, hoặc so sánh hai mặt cầu to/nhỏ.",
        [
          "<b>Bước 1 (Mặt hở hay mặt kín?):</b> Mặt phẳng/khung hở ⇒ dùng <code>Φ = E·S·cos α</code>. Mặt kín (cầu, lập phương, trụ kín) bao điện tích ⇒ dùng O–G.",
          "<b>Bước 2 (Kiểm tra hỏi Φ_D hay Φ_E):</b> Nếu hỏi Φ_D ⇒ cộng thẳng ∑q_trong giữ dấu (vứt dữ kiện diện tích S nếu đề gài bẫy!). Nếu hỏi Φ_E ⇒ lấy ∑q_trong chia εε₀.",
          "<b>Bước 3 (Soi kĩ góc nghiêng mặt hở):</b> Đề ghi 'hợp với <i>mặt phẳng</i> góc β' ⇒ nhớ dùng <code>sin β</code> (hoặc <code>cos(90° − β)</code>)."
        ]
      )}

      <div class="derivation-box">
        <div class="derivation-title">🔑 Tại sao lại định nghĩa thêm véctơ điện cảm D⃗ = εε₀E⃗?</div>
        <p>Vì <code>E⃗</code> phụ thuộc môi trường (nhúng vào dầu giảm <code>ε</code> lần), người ta nhân thêm <code>εε₀</code> tạo thành véctơ <code>D⃗</code> để vế phải định lý O–G chỉ phụ thuộc đúng tổng điện tích thực tế <code>∑q_trong</code> (đơn vị C), giúp tách riêng nguồn điện tích khỏi ảnh hưởng của môi trường.</p>
      </div>

      ${TRAP("Cảnh báo 2 bẫy phòng thi Đề 2025-1 ở mục Điện thông!", "1) Đề cho 'mặt phẳng hợp với đường sức góc 30°' ⇒ góc với pháp tuyến là <b>α = 60°</b> (phải bấm cos 60° = 0,5, KHÔNG bấm cos 30°!).<br/>2) Đề hỏi Φ_D mà cho kèm diện tích mặt kín 'S = 3 m²' ⇒ <b>bỏ qua diện tích S</b>, chỉ cộng ∑q_trong!")}

      <div class="ex-pair">
        ${EX("Ví dụ 1 (Đề 20251 GK Câu 5): Bẫy số thừa!", `<p>Cho <code>q₁ = +8 μC, q₂ = −5 μC</code> nằm bên trong mặt kín (S) diện tích <code>3 m²</code>. Tính thông lượng điện cảm <code>Φ_D</code> qua (S)?<br/>→ <code>Φ_D = ∑q_trong = 8 + (−5) = <b>3 μC</b></code>! Dữ kiện diện tích <code>3 m²</code> chỉ để gài bẫy!</p>`)}
        ${EX("Ví dụ 2 (Đề 2025-1 Mã 01 Câu 14): 2 mặt cầu to nhỏ", `<p>Đặt điện tích Q lần lượt vào bên trong mặt cầu bán kính <code>R₁ = 0,8 R₂</code>. So sánh điện thông <code>Φ_E1</code> và <code>Φ_E2</code>?<br/>→ Cả hai mặt kín nhốt cùng một điện tích Q nên <b><code>Φ_E1 = Φ_E2</code></b>! Kích thước mặt kín không làm đổi điện thông.</p>`)}
      </div>
    `
  },
  {
    id: "S1-6",
    chapter: 1,
    chapterName: "Chương 1: Điện Trường Tĩnh",
    title: "1.6 Ứng Dụng O–G: Vỏ Cầu, Quả Cầu Đặc, Mặt Phẳng & Dây Vô Hạn",
    subtitle: "Cách chọn mặt Gauss rút ra cả 4 công thức đối xứng + Trình mô phỏng đồ thị E(r), V(r)",
    estMin: 10,
    exRefs: ["1.22", "1.38", "1.39"],
    content: `
      <div class="lecture-lead">
        <div class="lecture-lead-title">🪄 Sức mạnh của O–G: Giải bài tích phân đối xứng trong đúng 2 dòng!</div>
        <p>Thay vì chặt nhỏ mặt phẳng vô hạn hay cả khối cầu đặc để tích phân dài hàng trang giấy, khi gặp vật có <b>tính đối xứng cao</b> (Mặt phẳng vô hạn, Dây/Trụ dài, Vỏ cầu/Khối cầu), ta chọn mặt kín Gauss ôm khít lấy nó sao cho độ lớn <code>D</code> không đổi trên mặt, rồi đặt <code>D · S_Gauss = q_trong</code> để suy ra ngay công thức!</p>
      </div>

      ${SVG(`
        <g font-family="Segoe UI, sans-serif" font-size="11.5" fill="#0f172a">
          <rect x="8" y="8" width="370" height="108" rx="9" fill="#f8fafc" stroke="#cbd5e1"/>
          <text x="193" y="26" text-anchor="middle" font-weight="700">1. Mặt phẳng rộng vô hạn (σ)</text>
          <polygon points="88,36 102,36 102,102 88,102" fill="#fee2e2" stroke="#dc2626"/>
          <line x1="102" y1="56" x2="152" y2="56" stroke="#2563eb" stroke-width="2" marker-end="url(#aB6)"/>
          <line x1="88" y1="80" x2="38" y2="80" stroke="#2563eb" stroke-width="2" marker-end="url(#aB6)"/>
          <text x="266" y="64" text-anchor="middle" font-weight="800" fill="#1d4ed8">E = |σ| / (2εε₀)</text>
          <text x="266" y="84" text-anchor="middle" font-size="10.5" fill="#475569">Điện trường ĐỀU, không phụ thuộc r</text>

          <rect x="390" y="8" width="370" height="108" rx="9" fill="#eff6ff" stroke="#93c5fd"/>
          <text x="575" y="26" text-anchor="middle" font-weight="700">2. Hai mặt phẳng song song (+σ, −σ)</text>
          <rect x="444" y="38" width="8" height="62" fill="#dc2626"/><text x="448" y="110" text-anchor="middle" font-size="10" font-weight="700">+</text>
          <rect x="524" y="38" width="8" height="62" fill="#2563eb"/><text x="528" y="110" text-anchor="middle" font-size="10" font-weight="700">−</text>
          <line x1="458" y1="58" x2="518" y2="58" stroke="#059669" stroke-width="2.5" marker-end="url(#aG6)"/>
          <line x1="458" y1="80" x2="518" y2="80" stroke="#059669" stroke-width="2.5" marker-end="url(#aG6)"/>
          <text x="422" y="72" font-size="10" fill="#64748b">E=0</text><text x="546" y="72" font-size="10" fill="#64748b">E=0</text>
          <text x="656" y="64" text-anchor="middle" font-weight="800" fill="#059669">Giữa: E = |σ| / (εε₀)</text>
          <text x="656" y="84" text-anchor="middle" font-size="10.5" fill="#475569">Ngoài 2 bản: E = 0</text>

          <rect x="8" y="126" width="370" height="108" rx="9" fill="#f8fafc" stroke="#cbd5e1"/>
          <text x="193" y="144" text-anchor="middle" font-weight="700">3. Dây thẳng / Mặt trụ dài (λ)</text>
          <line x1="86" y1="154" x2="86" y2="222" stroke="#dc2626" stroke-width="4"/>
          <ellipse cx="86" cy="188" rx="40" ry="18" fill="none" stroke="#2563eb" stroke-dasharray="3,2" stroke-width="1.5"/>
          <line x1="86" y1="188" x2="126" y2="188" stroke="#2563eb" stroke-width="2"/>
          <text x="108" y="182" font-size="10" font-weight="700">r</text>
          <text x="266" y="182" text-anchor="middle" font-weight="800" fill="#1d4ed8">E = |λ| / (2πεε₀ r)</text>
          <text x="266" y="202" text-anchor="middle" font-size="10.5" fill="#475569">Mặt trụ (R): r &lt; R ⇒ E = 0</text>

          <rect x="390" y="126" width="370" height="108" rx="9" fill="#fffbeb" stroke="#fcd34d"/>
          <text x="575" y="144" text-anchor="middle" font-weight="700">4. Quả cầu ĐẶC (ρ) vs Vỏ kim loại (R)</text>
          <circle cx="458" cy="186" r="28" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>
          <circle cx="458" cy="186" r="15" fill="none" stroke="#2563eb" stroke-dasharray="3,2" stroke-width="1.5"/>
          <text x="458" y="226" text-anchor="middle" font-size="10" font-weight="700" fill="#1e40af">r &lt; R vs r &gt; R</text>
          <text x="520" y="168" font-size="10.5" font-weight="700" fill="#dc2626">Đặc (r ≤ R): E = ρr/(3εε₀)</text>
          <text x="520" y="188" font-size="10.5" font-weight="700" fill="#2563eb">Vỏ KL (r &lt; R): E = 0</text>
          <text x="520" y="208" font-size="10.5" font-weight="800" fill="#b45309">Ngoài (r &gt; R): E = k|Q|/(εr²)</text>
        </g>
        <defs><marker id="aB6" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#2563eb"/></marker><marker id="aG6" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#059669"/></marker></defs>
      `, 768, 242, "4 cấu trúc đối xứng kinh điển áp dụng trực tiếp Định lý O–G (khung 2×2 rõ ràng)")}

      ${THEOREM(
        "Các Phân bố Đối xứng kinh điển từ Định lý O–G",
        "Từ phương trình thông lượng D · S_Gauss = q_trong, điện trường trong mặt phẳng vô hạn là đều theo mọi khoảng cách; ngoài dây trụ giảm theo 1/r; trong vỏ rỗng kim loại bằng 0 và trong khối cầu đặc tỉ lệ thuận bán kính r.",
        "Phẳng: E = " + FR("|σ|", "2εε₀") + " &nbsp;|&nbsp; Dây: E = " + FR("|λ|", "2πεε₀r") + " &nbsp;|&nbsp; Cầu đặc (r ≤ R): D = " + FR("ρr", "3") + ", E = " + FR("ρr", "3εε₀")
      )}

      ${SYMBOLS([
        ["σ", "Mật độ điện mặt của mặt phẳng vô hạn / 2 bản tụ song song", "C/m² — 1 bản chia 2ε₀, giữa 2 bản trái dấu cộng đôi thành σ/ε₀"],
        ["λ", "Mật độ điện dài trên dây dẫn hoặc hình trụ dài", "C/m — dùng cho cả bài 1.22, 1.39"],
        ["ρ", "Mật độ điện khối bên trong quả cầu ĐẶC không dẫn", "C/m³ — chỉ trong khối đặc r &lt; R mới có q_in = ρ·(4/3)πr³"],
        ["r, R", "Bán kính điểm khảo sát M (r) và bán kính thực của vật (R)", "m — bước đầu tiên LUÔN so sánh r &lt; R hay r &gt; R!"]
      ])}

      ${GUIDE(
        "Phần này dùng để giải Bài 1.22 (hai dây), 1.38 (quả cầu đặc), 1.39 (hai trụ đồng trục) & câu O–G Đề GK",
        "Dùng khi đề nhắc tới 'mặt phẳng vô hạn', 'dây thẳng/trụ đồng trục', 'vỏ cầu rỗng' hoặc 'quả cầu đặc tích điện đều theo khối (ρ)'.",
        [
          "<b>Bước 1 (Nhận diện mặt):</b> Phẳng dùng trụ xuyên 2 đáy (hệ số 2); Dây/Trụ dùng ống trụ đồng trục (2πr); Cầu dùng mặt cầu đồng tâm (4πr²).",
          "<b>Bước 2 (Kiểm tra trong/ngoài):</b> Nếu r &lt; R ở vỏ rỗng/kim loại ⇒ <b>E = 0</b>. Nếu r &lt; R ở quả cầu ĐẶC (ρ) ⇒ <code>D = ρr/3</code>. Nếu r &gt; R ⇒ tính như điện tích điểm Q ở tâm.",
          "<b>Bước 3 (Tính hiệu điện thế giữa r₁ và r₂ — Bài 1.38 & 1.39):</b> Dùng công thức <code>U = ∫ E(r) dr</code> từ r₁ đến r₂ (dây ra hàm <code>ln</code>; cầu đặc ra <code>(r₂² − r₁²)</code>)."
        ]
      )}

      <div class="derivation-box">
        <div class="derivation-title">🪜 Tại sao 4 công thức lại có hệ số 2, 2πr, 0, và ρr/3?</div>
        <ol>
          <li><b>Mặt phẳng vô hạn (<code>E = σ/(2ε₀)</code>):</b> Hình trụ xuyên vuông góc có <b>2 đáy</b> trái phải nên diện tích thoát tia là <code>2A ⇒ E·2A = σA/ε₀</code> — khoảng cách mất hẳn nên E hoàn toàn ĐỀU!</li>
          <li><b>Hai mặt phẳng song song (+σ, −σ):</b> Ở vùng giữa hai bản đẩy kéo cùng chiều nên cộng đôi thành <code>σ/ε₀</code>; vùng ngoài hai bản ngược chiều triệt tiêu = 0.</li>
          <li><b>Quả cầu ĐẶC (ρ) vs VỎ CẦU kim loại:</b> Trong vỏ rỗng (r &lt; R) không nhốt điện tích nào ⇒ <code>E_trong = 0</code>. Trong khối cầu ĐẶC nhốt lượng <code>q_in = ρ·(4/3)πr³ ⇒ D·4πr² = q_in ⇒ <b>D = ρr/3</b></code> (tăng bậc nhất từ tâm ra mặt cầu!).</li>
        </ol>
      </div>

      <table class="data-table">
        <thead><tr><th>Vật Đối Xứng</th><th>Vùng Khảo Sát</th><th>Điện Cảm D &amp; Cường Độ E (Chú ý chữ số 2!)</th></tr></thead>
        <tbody>
          <tr><td><b>1. Mặt phẳng rộng vô hạn</b> (σ)</td><td>Mọi điểm (ĐỀU!)</td><td><code>D = ${FR("|σ|", "2")}</code> &nbsp;|&nbsp; <code>E = ${FR("|σ|", "2εε₀")}</code> (không đổi theo khoảng cách!)</td></tr>
          <tr><td><b>2. Hai mặt phẳng //</b> (+σ, −σ)</td><td>Giữa 2 bản | Ngoài 2 bản</td><td>Giữa: <code>E = ${FR("|σ|", "εε₀")}</code> &nbsp;|&nbsp; Ngoài: <code>E = 0</code></td></tr>
          <tr><td><b>3. Dây thẳng / Trụ dài</b> (λ)</td><td>Cách trục khoảng r (&gt; R)</td><td><code>D = ${FR("|λ|", "2πr")}</code> &nbsp;|&nbsp; <code>E = ${FR("|λ|", "2πεε₀r")}</code></td></tr>
          <tr><td><b>4. Vỏ cầu / Quả cầu kim loại</b> (R, Q)</td><td>r &lt; R (Trong) | r ≥ R (Ngoài)</td><td>Trong: <b><code>D = E = 0</code></b> &nbsp;|&nbsp; Ngoài: <code>E = ${FR("k|Q|", "εr²")}</code></td></tr>
          <tr><td><b>5. Quả cầu ĐẶC đều</b> (R, ρ, Q)</td><td>r &lt; R (Trong) | r ≥ R (Ngoài)</td><td>Trong: <code>D = ${FR("|ρ|r", "3")}; E = ${FR("|ρ|r", "3εε₀")} = ${FR("k|Q|r", "εR³")}</code> &nbsp;|&nbsp; Ngoài: <code>${FR("k|Q|", "εr²")}</code></td></tr>
        </tbody>
      </table>

      <div class="ex-pair">
        ${EX("Ví dụ 1 (Đề 2025-1 Mã 02 Câu 2): Mặt phẳng vô hạn", `<p>Mặt phẳng rộng vô hạn tích điện đều <code>σ = 1,772·10⁻⁸ C/m²</code> trong chân không. Tính E cách mặt 20 cm?<br/>→ Dùng dòng #1 bảng trên (không phụ thuộc 20 cm!): <code>E = 1,772·10⁻⁸ / (2 · 8,86·10⁻¹²) = <b>1 000 V/m</b></code>!</p>`)}
        ${EX("Ví dụ 2 (Đề 20251 GK Câu 10): D bên trong Quả cầu Đặc", `<p>Khối cầu ĐẶC bán kính <code>R = 10 cm</code> tích điện khối đều <code>ρ = 9·10⁻³ C/m³</code>. Tính độ lớn điện cảm D tại <code>r = 5 cm</code>?<br/>→ Thấy <code>r = 0,05 m &lt; R</code> (trong khối đặc): dùng dòng #5: <code>D = ρr/3 = 9·10⁻³ · 0,05 / 3 = <b>1,5·10⁻⁴ C/m²</b></code>!</p>`)}
      </div>

      <div class="sim-box" data-sim="sphere-og">
        <h4>📊 Mô Phỏng &amp; Đồ Thị Động E(r) / V(r): Kéo Thanh r Để Thấy Vỏ Kim Loại vs Quả Cầu Đặc</h4>
        <div class="sim-controls">
          <div class="sim-ctrl"><label>Loại vật: <span id="sim-sp-type-lbl">Vỏ cầu / Kim loại</span></label><select id="sim-sp-type" style="padding:6px;border-radius:6px;border:1px solid #cbd5e1;width:100%;"><option value="shell">Vỏ cầu rỗng / Quả cầu kim loại (E_in = 0)</option><option value="solid">Quả cầu đặc điện tích khối ρ đều</option></select></div>
          <div class="sim-ctrl"><label>Bán kính R (cm): <span id="sim-sp-R-val">10</span></label><input type="range" id="sim-sp-R" min="5" max="20" step="1" value="10" /></div>
          <div class="sim-ctrl"><label>Vị trí khảo sát r (cm): <span id="sim-sp-r-val">5</span></label><input type="range" id="sim-sp-r" min="0" max="30" step="1" value="5" /></div>
          <div class="sim-ctrl"><label>Tổng điện tích Q (nC): <span id="sim-sp-Q-val">2</span></label><input type="range" id="sim-sp-Q" min="1" max="10" step="1" value="2" /></div>
        </div>
        <div id="sim-sp-out" class="sim-output"></div>
        <div class="sim-canvas-wrap" id="sim-sp-svg"></div>
      </div>
    `
  },
  {
    id: "S1-MT3",
    chapter: 1,
    chapterName: "Chương 1: Điện Trường Tĩnh",
    title: "🎯 MINI-TEST 1C: Thành Thạo Định Lý O–G & Mặt Đối Xứng",
    subtitle: "6 câu quét trọn bẫy Φ_D vs Φ_E, Mặt phẳng, Dây vô hạn, Quả cầu đặc vs Kim loại",
    estMin: 8,
    isMiniTest: true,
    miniTestId: "MT1C",
    questions: [
      {
        id: "MT1C-1",
        slideId: "S1-5",
        typeLabel: "Kiểu 1: Bẫy Φ_D vs Φ_E",
        formulaOrigin: `Từ <b>Slide 1.5</b> — Định lý O–G phân biệt rõ ràng thông lượng điện cảm (không chứa ε) và điện thông (chia cho εε₀): ${SOLEQ(`Φ_D = ∑q_trong   ;     Φ_E = ${FR("∑q_trong", "εε₀")}`)}`,
        question: "Mặt kín (S) diện tích 4 m² trong môi trường ε = 2 bao bọc q₁ = +10 μC và q₂ = −4 μC. Thông lượng điện cảm Φ_D và điện thông Φ_E qua (S) là:",
        options: ["Φ_D = 6 μC; Φ_E = 3,39·10⁵ V·m", "Φ_D = 3 μC; Φ_E = 6,77·10⁵ V·m", "Φ_D = 6 μC; Φ_E = 6,77·10⁵ V·m", "Φ_D = 24 μC·m²; Φ_E = 6 μC"],
        correct: 0,
        mentalModel: "Φ_D = ∑q_trong (không chia ε); Φ_E = ∑q_trong / (εε₀).",
        steps: [
          `Tổng đại số điện tích tự do nằm trong mặt kín (S):<br/>∑q_trong = +10 − 4 = +6 μC = 6·10⁻⁶ C.`,
          `Áp dụng Định lý O–G cho véctơ D⃗ và E⃗ (ε = 2):${SOLEQ(`Φ_D = ∑q_trong = 6 μC   ;     Φ_E = ${FR("6·10⁻⁶", "2 · 8,86·10⁻¹²")} ≈ 3,39·10⁵ V·m`)}`
        ],
        trapAnalysis: ["Chọn 6,77·10⁵ V·m: quên chia hằng số điện môi ε = 2."],
        quickTip: "Chữ D = Đếm thẳng (∑q) | Chữ E = Ép chia εε₀."
      },
      {
        id: "MT1C-2",
        slideId: "S1-6",
        typeLabel: "Kiểu 2: Mặt phẳng vô hạn (2025-1 Mã 02 Câu 2)",
        formulaOrigin: `Từ <b>Slide 1.6</b> — Mặt trụ Gauss đối xứng xuyên qua mặt phẳng vô hạn tích điện đều mật độ σ cho: ${SOLEQ(`E = ${FR("σ", "2ε₀")}`)}`,
        question: "[Trích Đề 2025-1 Mã 02 - Câu 2] Mặt phẳng rộng vô hạn tích điện đều σ = 1,772·10⁻⁸ C/m² trong chân không. E tại điểm cách mặt 20 cm là:",
        options: ["2 000 V/m", "1 000 V/m", "500 V/m", "100 V/m"],
        correct: 1,
        mentalModel: "Trường của mặt phẳng vô hạn ĐỀU tại mọi khoảng cách: E = σ/(2ε₀).",
        steps: [
          `Cường độ điện trường của mặt phẳng vô hạn không phụ thuộc khoảng cách 20 cm:${SOLEQ(`E = ${FR("σ", "2ε₀")} = ${FR("1,772·10⁻⁸", "2 · 8,86·10⁻¹²")} = 1 000 V/m`)}`
        ],
        trapAnalysis: ["Chọn 2 000 V/m: quên số 2 ở mẫu."],
        quickTip: "Thấy 1,772 là gấp đôi 0,886 → chia cho 2·8,86 ra ngay 1000!"
      },
      {
        id: "MT1C-3",
        slideId: "S1-6",
        typeLabel: "Kiểu 3: Bẫy bên trong Quả cầu kim loại (2025-1 Mã 01 Câu 8)",
        formulaOrigin: `Từ <b>Slide 1.6 &amp; 2.1</b> — Quả cầu kim loại cân bằng đẩy hết điện tích ra bề mặt ngoài nên mặt Gauss bán kính r < R nhốt điện tích q_in = 0 ⇒ E(r < R) = 0.`,
        question: "Quả cầu kim loại bán kính R = 10 cm tích điện Q = 2·10⁻⁹ C trong chân không. E tại điểm cách tâm r = 5 cm là:" + SVG(`
          <circle cx="80" cy="64" r="46" fill="#fef3c7" stroke="#d97706" stroke-width="2.4"/>
          <circle cx="80" cy="64" r="24" fill="none" stroke="#2563eb" stroke-dasharray="4,2" stroke-width="1.8"/>
          <circle cx="80" cy="64" r="3" fill="#0f172a"/>
          <text x="145" y="44" font-size="11" font-weight="800" fill="#b45309">Vỏ kim loại R = 10 cm (chứa Q)</text>
          <text x="145" y="68" font-size="11" font-weight="800" fill="#2563eb">Mặt Gauss r = 5 cm &lt; R</text>
          <text x="145" y="92" font-size="11" font-weight="800" fill="#059669">⇒ ∑q_trong = 0 → E = 0</text>
        `, 315, 128, "Mặt cầu Gauss r = 5 cm nằm hoàn toàn bên trong vỏ kim loại rỗng điện tích"),
        options: ["7 200 V/m", "3 600 V/m", "0 V/m", "1 800 V/m"],
        correct: 2,
        mentalModel: "Kim loại cân bằng điện tích đẩy hết ra vỏ ngoài ⇒ mặt Gauss r < R nhốt 0 điện tích.",
        steps: [
          `Vì r = 5 cm < R = 10 cm nên điểm khảo sát nằm hoàn toàn BÊN TRONG khối kim loại cân bằng tĩnh điện (mặt Gauss r = 5 cm bọc ∑q_in = 0):<br/>⇒ <b>E = 0 V/m</b>.`
        ],
        trapAnalysis: ["Chọn 7 200 V/m: bấm thẳng kQ/r² mà không so sánh r với R!"],
        quickTip: "Quả cầu KIM LOẠI r < R luôn cho E = 0 ngay lập tức!"
      },
      {
        id: "MT1C-4",
        slideId: "S1-6",
        typeLabel: "Kiểu 4: Quả cầu đặc mật độ ρ (Đề 20251 GK Câu 10)",
        formulaOrigin: `Từ <b>Slide 1.6</b> — Bên trong khối cầu ĐẶC tích điện khối đều mật độ ρ (0 ≤ r ≤ R), mặt Gauss bán kính r bọc q_in = ρ·${FR("4", "3")}πr³ ⇒ D·4πr² = q_in: ${SOLEQ(`D(r) = ${FR("ρ·r", "3")}`)}`,
        question: "Khối cầu ĐẶC bán kính R = 10 cm tích điện khối đều ρ = 9·10⁻³ C/m³ (ε = 1). Độ lớn véctơ điện cảm D tại vị trí cách tâm r = 5 cm là:",
        options: ["1,13·10⁵ V/m", "1,5·10⁻² C/m²", "1,13·10⁷ V/m", "1,5·10⁻⁴ C/m²"],
        correct: 3,
        mentalModel: "Bên trong khối cầu đặc (r < R): D = ρr / 3.",
        steps: [
          `Đổi r = 5 cm = 0,05 m < R = 0,10 m.<br/>Áp dụng Định lý O–G bên trong khối cầu đặc:${SOLEQ(`D = ${FR("ρ·r", "3")} = ${FR("9·10⁻³ · 0,05", "3")} = 1,5·10⁻⁴ C/m²`)}`
        ],
        trapAnalysis: ["Chọn V/m (A, C): nhầm sang cường độ điện trường E; chọn 1,5·10⁻²: quên đổi cm sang m."],
        quickTip: "Nhẩm: khối cầu đặc bên trong dùng tỷ lệ bậc 1: D = ρr/3."
      },
      {
        id: "MT1C-5",
        slideId: "S1-6",
        typeLabel: "Kiểu 5: Dây thẳng dài vô hạn",
        formulaOrigin: `Từ <b>Slide 1.6</b> — Chọn mặt trụ Gauss đồng trục dây dài mang mật độ dài λ, diện tích xung quanh S = 2πr·l ⇒ E(r)·2πr·l = ${FR("λ·l", "ε₀")}: ${SOLEQ(`E = ${FR("λ", "2πε₀r")}`)}`,
        question: "Một dây thẳng dài vô hạn không khí mang mật độ điện dài λ = 3,14·10⁻⁹ C/m. Cường độ điện trường tại điểm cách dây 5 cm là:",
        options: ["1 129 V/m", "2 257 V/m", "564 V/m", "11 290 V/m"],
        correct: 0,
        mentalModel: "E = λ / (2πε₀r) = 2kλ / r.",
        steps: [
          `Đổi đơn vị: r = 5 cm = 0,05 m.<br/>Thay vào công thức dây thẳng vô hạn:${SOLEQ(`E = ${FR("λ", "2πε₀·r")} = ${FR("3,14·10⁻⁹", "2 · 3,14 · 8,86·10⁻¹² · 0,05")} = ${FR("1 000", "0,886")} ≈ 1 129 V/m`)}`
        ],
        trapAnalysis: ["Chọn 2 257 V/m: thiếu số 2 ở mẫu 2πε₀r."],
        quickTip: "Dây thẳng vô hạn: E tỷ lệ 1/r (không bình phương r!)."
      },
      {
        id: "MT1C-6",
        slideId: "S1-6",
        typeLabel: "Kiểu 6: Hai bản phẳng song song trái dấu",
        formulaOrigin: `Từ <b>Slide 1.6</b> — Áp dụng nguyên lý chồng chất cho hai mặt phẳng song song +σ và −σ: ở giữa hai véctơ ${FR("σ", "2ε₀")} cộng cùng chiều (= ${FR("σ", "ε₀")}), bên ngoài ngược chiều triệt tiêu (= 0).`,
        question: "Hai mặt phẳng vô hạn song song chân không tích điện đều +σ và −σ (σ = 8,86·10⁻⁹ C/m²). E tại điểm A ở GIỮA hai mặt và điểm B ở NGOÀI hai mặt lần lượt là:",
        options: ["500 V/m và 1 000 V/m", "1 000 V/m và 0 V/m", "1 000 V/m và 500 V/m", "500 V/m và 0 V/m"],
        correct: 1,
        mentalModel: "Giữa 2 bản trái dấu cộng đôi (= σ/ε₀); ngoài 2 bản ngược chiều bằng nhau (= 0).",
        steps: [
          `Độ lớn cường độ điện trường do từng mặt phẳng gây ra:<br/>E₁ = E₂ = ${FR("σ", "2ε₀")} = ${FR("8,86·10⁻⁹", "2 · 8,86·10⁻¹²")} = 500 V/m.`,
          `• Điểm A ở <b>GIỮA</b> hai bản (E⃗₁ ↑↑ E⃗₂): E_A = 500 + 500 = <b>1 000 V/m</b>.<br/>• Điểm B ở <b>NGOÀI</b> hai bản (E⃗₁ ↑↓ E⃗₂): E_B = 500 − 500 = <b>0 V/m</b>.`
        ],
        trapAnalysis: ["Chọn 500 V/m ở giữa: quên cộng đóng góp của cả hai bản!"],
        quickTip: "Tụ phẳng: điện trường nhốt hết vào GIỮA (σ/ε₀), bên ngoài = 0."
      }
    ]
  },
  {
    id: "S1-7",
    chapter: 1,
    chapterName: "Chương 1: Điện Trường Tĩnh",
    title: "1.7 Công Lực Điện, Tính Chất Thế, Mặt Đẳng Thế & E⃗ = −grad V",
    subtitle: "Hiểu Điện thế, công dịch chuyển không phụ thuộc đường đi và quy tắc lấy đạo hàm ngược grad",
    estMin: 8,
    exRefs: ["1.24", "1.32", "1.33", "1.35"],
    content: `
      <div class="lecture-lead">
        <div class="lecture-lead-title">⛰️ Ngọn đồi Trọng lực vs Thác nước Điện thế V</div>
        <p>Khi leo từ tầng 1 lên tầng 4, công chống trọng lực chỉ phụ thuộc độ chênh lệch độ cao giữa đầu và cuối chứ không phụ thuộc bạn đi cầu thang thẳng hay đường vòng. Trường tĩnh điện cũng vậy — đó gọi là <b>Trường thế</b>! Mỗi điểm trong điện trường có một "độ cao điện" gọi là <b>Điện thế V</b> (Vôn), và hiệu giữa hai độ cao gọi là <b>hiệu điện thế U_MN = V_M − V_N</b>.</p>
      </div>

      ${SVG(`
        <g font-family="Segoe UI, sans-serif" font-size="11.5" fill="#0f172a">
          <rect x="8" y="8" width="370" height="156" rx="9" fill="#f8fafc" stroke="#cbd5e1"/>
          <text x="193" y="28" text-anchor="middle" font-weight="700">1. Dốc điện thế: V cao → V thấp dọc theo E⃗</text>
          <polygon points="36,50 36,128 336,128" fill="#dbeafe" opacity="0.45"/>
          <line x1="36" y1="50" x2="336" y2="128" stroke="#2563eb" stroke-width="2.5"/>
          <circle cx="86" cy="63" r="6" fill="#dc2626"/><text x="74" y="48" font-weight="800" fill="#dc2626">V_M = 100V</text>
          <circle cx="258" cy="108" r="6" fill="#059669"/><text x="236" y="92" font-weight="800" fill="#059669">V_N = 20V</text>
          <line x1="120" y1="56" x2="220" y2="82" stroke="#0f172a" stroke-width="2" marker-end="url(#aK7)"/><text x="180" y="58" font-weight="800">E⃗ = −grad V</text>
          <text x="193" y="148" text-anchor="middle" font-weight="700" fill="#1e40af">A_MN = q(V_M − V_N) không phụ thuộc đường đi</text>

          <rect x="390" y="8" width="370" height="156" rx="9" fill="#fffbeb" stroke="#fcd34d"/>
          <text x="575" y="28" text-anchor="middle" font-weight="700">2. Mặt đẳng thế LUÔN VUÔNG GÓC đường sức</text>
          <circle cx="486" cy="90" r="44" fill="none" stroke="#059669" stroke-width="2" stroke-dasharray="4,2"/>
          <circle cx="486" cy="90" r="25" fill="none" stroke="#059669" stroke-width="2" stroke-dasharray="4,2"/>
          <circle cx="486" cy="90" r="5" fill="#dc2626"/><text x="492" y="84" font-size="10.5" font-weight="700">+Q</text>
          <line x1="486" y1="90" x2="542" y2="90" stroke="#dc2626" stroke-width="1.8" marker-end="url(#aR7)"/>
          <line x1="486" y1="90" x2="486" y2="38" stroke="#dc2626" stroke-width="1.8" marker-end="url(#aR7)"/>
          <text x="646" y="76" text-anchor="middle" font-weight="700" fill="#059669">Đi trên cùng mặt đẳng thế:</text>
          <text x="646" y="96" text-anchor="middle" font-weight="800" fill="#059669">V_A = V_B ⇒ A = 0</text>
          <text x="646" y="120" text-anchor="middle" font-size="10.5" fill="#9f1239">Mọi điểm cùng mặt đẳng thế có cùng V!</text>
        </g>
        <defs><marker id="aK7" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#0f172a"/></marker><marker id="aR7" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#dc2626"/></marker></defs>
      `, 768, 172, "Dốc điện thế V và mặt đẳng thế luôn vuông góc với véctơ E⃗")}

      ${THEOREM(
        "Tính chất Thế của Trường tĩnh điện & Hệ thức E⃗ = −grad V",
        "Lưu số véctơ cường độ điện trường dọc theo một đường cong kín bất kì luôn bằng 0. Công dịch chuyển điện tích chỉ phụ thuộc vị trí đầu M và cuối N. Véctơ E⃗ luôn hướng theo chiều điện thế giảm nhanh nhất và vuông góc mặt đẳng thế.",
        OINT("(C)", VC("E") + "·d" + VC("l") + " = 0") + " &nbsp;|&nbsp; A<sub>MN</sub> = q(V<sub>M</sub> − V<sub>N</sub>) = q·E·d &nbsp;|&nbsp; E<sub>x</sub> = −" + FR("∂V", "∂x") + "; E<sub>y</sub> = −" + FR("∂V", "∂y") + "; E<sub>z</sub> = −" + FR("∂V", "∂z")
      )}

      ${SYMBOLS([
        ["A_MN", "Công của lực tĩnh điện dịch chuyển điện tích q từ M đến N", "J (Jun) — giữ nguyên dấu của q và (V_M − V_N), có thể âm hoặc dương"],
        ["V_M, V_N", "Điện thế tại điểm xuất phát M và điểm đích N", "V (Vôn) — chú ý thứ tự TRỪ: điểm đầu V_M trừ điểm cuối V_N"],
        ["d", "Hình chiếu quãng đường lên phương của véctơ E⃗", "m — đi cùng chiều E⃗ thì d &gt; 0, ngược chiều thì d &lt; 0, vuông góc thì d = 0"],
        ["∂V/∂x, ∂V/∂y", "Đạo hàm riêng hàm V(x,y,z) theo từng biến", "V/m — coi các biến còn lại là hằng số, đạo hàm xong nhớ ĐỔI DẤU"]
      ])}

      ${GUIDE(
        "Phần này dùng để giải Bài 1.24, 1.32, 1.33, 1.35 & câu Công / Grad V Đề GK",
        "Áp dụng khi đề hỏi công dịch chuyển hạt q từ M đến N (hoặc ra vô cực V_∞ = 0), hỏi tính chất đường cong kín ∮E⃗·dl⃗, hoặc cho biểu thức V(x, y, z) tìm E.",
        [
          "<b>Bước 1 (Nhìn mặt đẳng thế trước khi tính):</b> Nếu điểm đầu và điểm cuối nằm trên cùng mặt cầu/mặt phẳng đẳng thế (hoặc vòng tròn kín quanh nguồn tâm O) ⇒ khoanh ngay <b>A = 0</b> khỏi cần tính!",
          "<b>Bước 2 (Tính Công chuẩn):</b> Tính điện thế điểm đầu V_M và điểm cuối V_N (chú ý gốc V_∞ = 0), rồi bấm <code>A = q(V_M − V_N)</code> giữ đúng dấu q. Trong trường đều dùng <code>A = qEd</code>.",
          "<b>Bước 3 (Từ V(x, y, z) suy E):</b> Lấy đạo hàm riêng từng trục rồi đổi dấu: <code>E_x = −∂V/∂x, E_y = −∂V/∂y, E_z = −∂V/∂z</code>, thay tọa độ M vào và tính độ lớn <code>E = √(E_x² + E_y² + E_z²)</code>."
        ]
      )}

      <div class="derivation-box">
        <div class="derivation-title">📐 Giải nghĩa 2 khái niệm dễ nhầm nhất: Mặt đẳng thế & Dấu trừ trong E⃗ = −grad V</div>
        <ul>
          <li><b>Mặt đẳng thế</b> giống như đường đồng mức cùng độ cao trên bản đồ: mọi điểm trên vòng tròn đồng tâm quanh điện tích điểm Q đều có cùng điện thế <code>V = kQ/r</code> nên di chuyển trên đó công bằng 0, và để tụt dốc nhanh nhất thì véctơ ${VC("E")} luôn <b>vuông góc mặt đẳng thế</b>.</li>
          <li><b>Tại sao lại có dấu TRỪ <code>−grad V</code>?</b> Dốc giảm từ trái sang phải (<code>∂V/∂x &lt; 0</code>) tương ứng dòng chảy dương sang phải (<code>E_x &gt; 0</code>). Dấu trừ đảm bảo <b>${VC("E")} luôn chỉ từ nơi V CAO sang nơi V THẤP</b>!</li>
        </ul>
      </div>

      ${TRAP("Luôn GIỮ NGUYÊN DẤU của điện tích q trong công thức Công A = q(V_M − V_N) = qEd!", "Trong Đề 2025-1 Mã 01 Câu 5: <code>q = −2 μC</code> dịch chuyển dọc đường sức <code>d = 5 cm</code> trong <code>E = 1000 V/m</code>. Vì hạt âm bị lôi xuôi dòng ⇒ <code>A = (−2·10⁻⁶)·1000·0,05 = <b>−10⁻⁴ J</b></code> (phải âm!).")}

      <div class="ex-pair">
        ${EX("Ví dụ 1: Tìm Véctơ & Độ lớn E từ biểu thức Điện thế V(x,y)", `<p>Cho điện thế <code>V(x, y) = 4x² − 3y</code> (V). Tìm cường độ E tại điểm <code>M(1; 2)</code>?<br/>• Tính từng thành phần: <code>E_x = −∂V/∂x = −8x = −8 V/m</code> (tại x=1); <code>E_y = −∂V/∂y = −(−3) = +3 V/m</code>.<br/>• Độ lớn tại M: <code>E = √((−8)² + 3²) = √(64 + 9) = <b>√73 ≈ 8,54 V/m</b></code>!</p>`)}
        ${EX("Ví dụ 2 (Dạng Bài 1.26 SBT): Công quanh dây thẳng dài", `<p>Dây thẳng dài mật độ <code>λ</code>. Điện tích q dịch chuyển hướng kính từ <code>r₁</code> đến <code>r₂</code>.<br/>• Tích phân <code>E(r) = λ/(2πε₀r)</code>: <code>A = ${INT("r₁", "r₂", FR("qλ dr", "2πε₀r"))} = <b>${FR("qλ", "2πε₀")} ln(${FR("r₁", "r₂")})</b></code> (lấy r₁ đầu chia r₂ cuối nếu q &gt; 0, λ &gt; 0)!</p>`)}
      </div>
    `
  },
  {
    id: "S1-8",
    chapter: 1,
    chapterName: "Chương 1: Điện Trường Tĩnh",
    title: "1.8 Tính Điện Thế V & Chuyển Động Hạt Trong Điện Trường",
    subtitle: "Cộng đại số vô hướng nhàn tênh + Bài toán hạt bay ngang tụ phẳng (ném ngang trong điện trường)",
    estMin: 9,
    exRefs: ["1.33", "1.34", "1.35"],
    content: `
      <div class="lecture-lead">
        <div class="lecture-lead-title">➕ Tin vui cho người ngại Vectơ: Tính Điện thế V chỉ việc CỘNG SỐ!</div>
        <p>Khác với tính ${VC("E")} phải phân tích mũi tên cos/sin, <b>Điện thế V là đại lượng vô hướng</b>. Gặp nhiều điện tích nguồn xung quanh điểm M, bạn chỉ việc tính giá trị <code>k·qᵢ/(ε·rᵢ)</code> của từng điện tích (giữ nguyên dấu + hoặc −) rồi cộng thẳng lại với nhau! Ngoài ra, khi hạt mang điện bay vào hai bản tụ điện phẳng thì bài toán chính là <b>chuyển động ném ngang Vật lí 10</b>.</p>
      </div>

      ${SVG(`
        <g font-family="Segoe UI, sans-serif" font-size="11.5" fill="#0f172a">
          <rect x="8" y="8" width="752" height="156" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
          <text x="384" y="28" text-anchor="middle" font-weight="700">Quỹ đạo parabol của hạt bụi / electron bay ngang vào tụ phẳng (Câu 14 Đề 2025-1 Mã 02)</text>
          <rect x="65" y="46" width="230" height="8" fill="#dc2626"/><text x="305" y="54" font-weight="800" fill="#dc2626">+ bản trên</text>
          <rect x="65" y="122" width="230" height="8" fill="#2563eb"/><text x="305" y="130" font-weight="800" fill="#2563eb">− bản dưới (U)</text>
          <line x1="65" y1="88" x2="310" y2="88" stroke="#94a3b8" stroke-dasharray="4,2"/>
          <path d="M 65 88 Q 185 90 295 116" fill="none" stroke="#059669" stroke-width="2.5"/>
          <circle cx="65" cy="88" r="5" fill="#059669"/>
          <line x1="65" y1="88" x2="108" y2="88" stroke="#059669" stroke-width="2" marker-end="url(#aG8)"/><text x="112" y="80" font-weight="700" fill="#059669">v₀</text>
          <line x1="295" y1="88" x2="295" y2="116" stroke="#dc2626" stroke-width="2"/><text x="304" y="106" font-weight="800" fill="#dc2626">Độ lệch y</text>
          <text x="180" y="150" text-anchor="middle" font-weight="700">Chiều dài tụ L | Khoảng cách 2 bản d</text>
          <rect x="405" y="44" width="335" height="102" rx="8" fill="#eff6ff" stroke="#93c5fd"/>
          <text x="572" y="66" text-anchor="middle" font-weight="800" fill="#1d4ed8">3 Bước giống hệt Ném Ngang:</text>
          <text x="572" y="88" text-anchor="middle">1) Thời gian bay: t = L / v₀</text>
          <text x="572" y="108" text-anchor="middle">2) Gia tốc dọc: a = |q|·U / (m·d)</text>
          <text x="572" y="130" text-anchor="middle" font-weight="800" fill="#059669">3) Độ lệch: y = ½ · a · t² = |q|UL² / (2mdv₀²)</text>
        </g>
        <defs><marker id="aG8" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#059669"/></marker></defs>
      `, 768, 172, "Chuyển động parabol của hạt tích điện trong hai bản tụ phẳng")}

      ${THEOREM(
        "Nguyên lý Chồng chất Điện thế & Định lý Động năng cho Hạt tích điện",
        "Điện thế tại một điểm bằng tổng đại số các điện thế thành phần do từng điện tích gây ra (với gốc điện thế ở vô cực bằng 0). Khi hạt mang điện chuyển động trong điện trường, độ biến thiên động năng bằng công của lực tĩnh điện.",
        "V = ∑ " + FR("k qᵢ", "ε rᵢ") + " &nbsp;&nbsp;|&nbsp;&nbsp; V<sub>đĩa tâm</sub> = " + FR("σ R", "2εε₀") + " &nbsp;&nbsp;|&nbsp;&nbsp; " + FR("1", "2") + "mv² − " + FR("1", "2") + "mv₀² = |q|U"
      )}

      ${SYMBOLS([
        ["V", "Điện thế tại điểm đang xét (mốc V_∞ = 0)", "V (Vôn) — chú ý r dưới mẫu KHÔNG bình phương và PHẢI giữ dấu qᵢ"],
        ["V₀, V(x)", "Điện thế tại tâm đĩa tròn / tại điểm trên trục đĩa cách x", "V — công thức trên trục: V(x) = [σ/(2εε₀)]·(√(R²+x²) − x)"],
        ["m, v₀, L, d", "Khối lượng hạt, vận tốc bay ngang, chiều dài bản tụ, khoảng cách 2 bản", "kg, m/s, m, m — đổi gram/mg → kg, cm → m toàn bộ trước khi bấm!"],
        ["U", "Hiệu điện thế giữa hai bản tụ (hoặc vùng tăng tốc hạt)", "V (kV = 10³ V; eV: 1 eV = 1,6·10⁻¹⁹ J)"]
      ])}

      ${GUIDE(
        "Phần này dùng để giải Bài 1.33, 1.34, 1.35 & câu Đĩa tròn / Súng sơn / Lọc bụi trong Đề 2025-1",
        "Áp dụng khi đề yêu cầu tính điện thế tại đỉnh đa giác/tâm đĩa tròn, tính vận tốc hạt tăng tốc qua U, hoặc tìm độ lệch phương ngang của hạt trong tụ điện phẳng.",
        [
          "<b>Bước 1 (Tính V hệ điểm):</b> Dùng công thức <code>V = ∑ kqᵢ/(εrᵢ)</code> giữ đúng dấu từng qᵢ và nhớ r KHÔNG bình phương.",
          "<b>Bước 2 (Bài tăng tốc hạt từ nghỉ):</b> Dùng định lý động năng <code>½mv² = |q|U ⇒ v = √(2|q|U/m)</code>.",
          "<b>Bước 3 (Bài hạt bay ngang tụ phẳng L, d, U):</b> Bấm tuần tự <code>t = L/v₀</code> → <code>a = |q|U/(md)</code> → độ lệch <code>y = ½at²</code> (nhớ thừa số ½!)."
        ]
      )}

      <div class="card">
        <h4>➕ Bảng Tóm Tắt Điện Thế Chuẩn & Quỹ Đạo Hạt (Gốc V_∞ = 0)</h4>
        <table class="data-table">
          <thead><tr><th>Đối tượng / Mô hình</th><th>Công thức chuẩn (Chân không ε = 1)</th><th>Lưu ý bắt buộc</th></tr></thead>
          <tbody>
            <tr><td><b>Hệ điện tích điểm qᵢ</b></td><td><code>V = ∑ ${FR("k qᵢ", "ε rᵢ")}</code></td><td>r KHÔNG bình phương; giữ đúng dấu +/− của qᵢ</td></tr>
            <tr><td><b>Vỏ cầu / Quả cầu kim loại (Q, R)</b></td><td>Ngoài: <code>${FR("kQ", "εr")}</code> &nbsp;|&nbsp; Trong (r ≤ R): <b><code>V = ${FR("kQ", "εR")} = const</code></b></td><td>E bên trong = 0 nhưng V bên trong KHÔNG bằng 0!</td></tr>
            <tr><td><b>Đĩa tròn đều (R, σ)</b></td><td>Trên trục: <code>V(x) = ${FR("σ", "2εε₀")}(${SQ("R² + x²")} − x)</code> &nbsp;⇒&nbsp; Tâm: <code><b>V₀ = ${FR("σR", "2εε₀")}</b></code></td><td>Nhớ chia 2 ở mẫu (2ε₀)!</td></tr>
            <tr><td><b>Hạt bay ngang tụ phẳng</b></td><td><code>y = ${FR("|q| U L²", "2 m d v₀²")}</code> &nbsp;|&nbsp; Tăng tốc từ nghỉ: <code>v = ${SQ(FR("2|q|U", "m"))}</code></td><td>Đổi m sang kg (1 g = 10⁻³ kg), U sang V, L &amp; d sang m</td></tr>
          </tbody>
        </table>
      </div>

      ${TRAP("Cảnh báo 2 bẫy hay mất điểm phần Điện thế & Quỹ đạo!", "1) Khi cộng điện thế hệ điểm trên hình chữ nhật/tam giác: quên giữ dấu âm qᵢ &lt; 0.<br/>2) Trong công thức độ lệch <code>y = ½·at²</code> của bài lọc bụi tĩnh điện: quên thừa số <b>½</b> sẽ chọn nhầm đáp án gấp đôi (8 cm thay vì 4 cm)!")}

      <div class="ex-pair">
        ${EX("Ví dụ 1 (Đề 2025-1 Mã 01 Câu 14): Súng sơn", `<p>Hạt sơn <code>m = 10⁻¹⁰ kg, q = 2·10⁻¹³ C</code> xuất phát từ nghỉ qua hiệu điện thế <code>U = 50 kV = 50 000 V</code>.<br/>→ <code>v = √(2 · 2·10⁻¹³ · 50000 / 10⁻¹⁰) = √200 ≈ <b>14,1 m/s</b></code>!</p>`)}
        ${EX("Ví dụ 2 (Đề 2025-1 Mã 02 Câu 14): Lọc bụi tĩnh điện", `<p>Hạt bụi <code>m = 10⁻¹⁰ kg, q = 10⁻¹³ C, v₀ = 10 m/s</code> bay ngang vào 2 bản dài <code>L = 20 cm</code>, cách <code>d = 10 cm</code>, <code>U = 20 kV</code>.<br/>→ Thời gian bay hết tụ <code>t = 0,2 / 10 = 0,02 s</code>; gia tốc <code>a = 10⁻¹³·20000/(10⁻¹⁰·0,1) = 200 m/s²</code> ⇒ <code>y = 0,5 · 200 · 0,02² = <b>4 cm</b></code>!</p>`)}
      </div>
    `
  },
  {
    id: "S1-MT4",
    chapter: 1,
    chapterName: "Chương 1: Điện Trường Tĩnh",
    title: "🎯 MINI-TEST 1D: Công, Điện Thế & Chuyển Động Hạt Trong E",
    subtitle: "6 câu chuẩn form Đề 2025-1 Mã 01, Mã 02 & Đề 20241 GK",
    estMin: 9,
    isMiniTest: true,
    miniTestId: "MT1D",
    questions: [
      {
        id: "MT1D-1",
        slideId: "S1-7",
        typeLabel: "Kiểu 1: Bẫy dấu q trong A = qEd (2025-1 Mã 01 Câu 5)",
        formulaOrigin: `Từ <b>Slide 1.7</b> — Công lực điện trường đều dọc đường sức phải giữ nguyên dấu đại số của điện tích q: ${SOLEQ(`A = q·E·d`)}`,
        question: "[Trích Đề 2025-1 Mã 01 - Câu 5] Công của lực điện làm dịch chuyển q = −2 μC dọc theo đường sức đoạn d = 5 cm trong điện trường đều E = 1 000 V/m là:",
        options: ["10⁻⁴ J", "−10⁻⁴ J", "2·10⁻⁴ J", "−2·10⁻⁴ J"],
        correct: 1,
        mentalModel: "q âm đi xuôi đường sức là đi ngược chiều lực điện kéo ⇒ công ÂM.",
        steps: [
          `Đổi đơn vị: q = −2·10⁻⁶ C; d = 5 cm = 0,05 m.`,
          `Giữ nguyên dấu âm của q khi tính công:${SOLEQ(`A = q·E·d = (−2·10⁻⁶) · 1 000 · 0,05 = −10⁻⁴ J`)}`
        ],
        trapAnalysis: ["Chọn +10⁻⁴ J: bỏ quên dấu trừ của q = −2 μC."],
        quickTip: "Âm xuôi đường sức = ÂM công!"
      },
      {
        id: "MT1D-2",
        slideId: "S1-8",
        typeLabel: "Kiểu 2: Điện thế tâm đĩa tròn (2025-1 Mã 01 Câu 11)",
        formulaOrigin: `Từ <b>Slide 1.8 &amp; BT 1.29</b> — Thay h = 0 vào điện thế trục đĩa tròn V(h) = ${FR("σ", "2ε₀")}(${SQ("R² + h²")} − h) cho ngay điện thế tại tâm đĩa: ${SOLEQ(`V₀ = ${FR("σ·R", "2ε₀")}`)}`,
        question: "[Trích Đề 2025-1 Mã 01 - Câu 11] Đĩa tròn bán kính R = 3 cm tích điện đều mật độ σ = 10⁻⁸ C/m² trong chân không. Điện thế tại tâm đĩa là (V_∞ = 0):",
        options: ["33,9 V", "16,9 V", "54,2 V", "8,5 V"],
        correct: 1,
        mentalModel: "Tại tâm đĩa (x=0): V₀ = σR / (2ε₀).",
        steps: [
          `Đổi R = 3 cm = 0,03 m và dùng ε₀ = 8,86·10⁻¹²:${SOLEQ(`V₀ = ${FR("σ·R", "2ε₀")} = ${FR("10⁻⁸ · 0,03", "2 · 8,86·10⁻¹²")} = ${FR("3·10⁻¹⁰", "1,772·10⁻¹¹")} ≈ 16,93 V ≈ 16,9 V`)}`
        ],
        trapAnalysis: ["Chọn 33,9 V: thiếu số 2 ở mẫu."],
        quickTip: "Tâm đĩa = E_phẳng × R = [σ/(2ε₀)]·R."
      },
      {
        id: "MT1D-3",
        slideId: "S1-8",
        typeLabel: "Kiểu 3: Công trên hình chữ nhật (20241 GK Câu 2)",
        formulaOrigin: `Từ <b>Slide 1.7 &amp; 1.8</b> — Điện thế tổng hợp cộng đại số giữ dấu từng điện tích V = ∑${FR("kq_i", "r_i")}, rồi áp dụng công thức công tĩnh điện A_OB = q(V_O − V_B).`,
        question: "Trên hình chữ nhật ABCD (AB = 8 m, BC = 6 m) đặt q₁ = −10⁻⁸ C (tại C) và q₂ = 10⁻⁸ C (tại D). O là tâm. Công dịch chuyển q = 10⁻⁹ C từ O đến B là:" + SVG(`
          <rect x="45" y="24" width="160" height="86" fill="#f8fafc" stroke="#475569" stroke-width="2"/>
          <line x1="45" y1="24" x2="205" y2="110" stroke="#94a3b8" stroke-dasharray="3,2"/>
          <line x1="205" y1="24" x2="45" y2="110" stroke="#94a3b8" stroke-dasharray="3,2"/>
          <circle cx="125" cy="67" r="4" fill="#059669"/>
          <text x="125" y="56" text-anchor="middle" font-size="11.5" font-weight="800" fill="#059669">O (V=0)</text>
          <text x="36" y="20" text-anchor="end" font-size="11.5" font-weight="700">A</text>
          <text x="212" y="20" font-size="11.5" font-weight="800">B</text>
          <circle cx="205" cy="110" r="5" fill="#2563eb"/>
          <text x="214" y="124" font-size="11" font-weight="700" fill="#2563eb">C (q₁ = −10⁻⁸)</text>
          <circle cx="45" cy="110" r="5" fill="#dc2626"/>
          <text x="45" y="126" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">D (q₂ = +10⁻⁸)</text>
          <text x="125" y="16" text-anchor="middle" font-size="10.5" font-weight="700">AB = 8 m</text>
          <text x="214" y="68" font-size="10.5" font-weight="700">6 m</text>
        `, 315, 138, "Hình chữ nhật 8 m × 6 m có đường chéo BD = 10 m"),
        options: ["1,2·10⁻⁸ J", "7,2·10⁻⁸ J", "1,5·10⁻⁸ J", "0,6·10⁻⁸ J"],
        correct: 3,
        mentalModel: "V_O = 0 do OC = OD và q₁ = −q₂; V_B = k(q₁/6 + q₂/10).",
        steps: [
          `Tại tâm O: OC = OD và q₁ + q₂ = 0 ⇒ V_O = 0 V.<br/>Đường chéo hình chữ nhật: BD = ${SQ("8² + 6²")} = 10 m.`,
          `Điện thế tại B (cạnh BC = 6 m):${SOLEQ(`V_B = 9·10⁹·(${FR("−10⁻⁸", "6")} + ${FR("10⁻⁸", "10")}) = 90·(−${FR("1", "6")} + ${FR("1", "10")}) = −6 V`)}`,
          `Công lực tĩnh điện từ O đến B:${SOLEQ(`A_OB = q·(V_O − V_B) = 10⁻⁹ · (0 − (−6)) = 6·10⁻⁹ J = 0,6·10⁻⁸ J`)}`
        ],
        trapAnalysis: ["Tính ra U = 6 V nhưng quên nhân q = 10⁻⁹ C."],
        quickTip: "Tam giác vuông 6-8-10 là bộ ba kinh điển cho cạnh và đường chéo!"
      },
      {
        id: "MT1D-4",
        slideId: "S1-7",
        typeLabel: "Kiểu 4: Hệ thức E = −grad V",
        formulaOrigin: `Từ <b>Slide 1.7</b> — Tìm các thành phần đạo hàm riêng bậc nhất của điện thế V(x,y) rồi ghép Pythagoras tìm độ lớn cường độ điện trường: ${SOLEQ(`E_x = −${FR("∂V", "∂x")}  ;   E_y = −${FR("∂V", "∂y")}  ⇒  E = ${SQ("E_x² + E_y²")}`)}`,
        question: "Điện thế có dạng V(x, y) = 4x² − 3y (SI). Độ lớn cường độ điện trường E tại M(1; 2) là:",
        options: ["8 V/m", "5 V/m", "√73 ≈ 8,54 V/m", "11 V/m"],
        correct: 2,
        mentalModel: "Tính đạo hàm riêng từng trục (coi biến kia là hằng số) rồi ghép Pythagoras.",
        steps: [
          `Tính đạo hàm riêng tại M(1; 2):<br/>E_x = −${FR("∂V", "∂x")} = −8x = −8 V/m; E_y = −${FR("∂V", "∂y")} = +3 V/m.`,
          `Độ lớn cường độ điện trường:${SOLEQ(`E = ${SQ("E_x² + E_y²")} = ${SQ("(−8)² + 3²")} = ${SQ("73")} ≈ 8,54 V/m`)}`
        ],
        trapAnalysis: ["Cộng thẳng 8 + 3 = 11 V/m thay vì dùng căn bậc hai."],
        quickTip: "Luôn lấy √(E_x² + E_y² + E_z²) khi tìm độ lớn E!"
      },
      {
        id: "MT1D-5",
        slideId: "S1-8",
        typeLabel: "Kiểu 5: Gia tốc electron qua U (2025-1 Mã 02 Câu 13)",
        formulaOrigin: `Từ <b>Slide 1.8</b> — Định lý động năng cho electron (điện tích |e|, khối lượng m_e) tăng tốc từ nghỉ (v₀ = 0) qua hiệu thế U: ${SOLEQ(`v = ${SQ(FR("2|e|·U", "m_e"))}`)}`,
        question: "[Trích Đề 2025-1 Mã 02 - Câu 13] Electron tăng tốc từ nghỉ qua hiệu điện thế U = 100 V trong chân không đạt vận tốc:",
        options: ["5,93·10⁶ m/s", "2,96·10⁶ m/s", "8,4·10⁵ m/s", "1,18·10⁷ m/s"],
        correct: 0,
        mentalModel: "½m_e v² = eU ⇒ v = √(2eU/m_e).",
        steps: [
          `Thay số (e = 1,60·10⁻¹⁹ C; m_e = 9,1·10⁻³¹ kg; U = 100 V):${SOLEQ(`v = ${SQ(FR("2 · 1,60·10⁻¹⁹ · 100", "9,1·10⁻³¹"))} ≈ 5,93·10⁶ m/s`)}`
        ],
        trapAnalysis: ["Quên số 2 dưới dấu căn."],
        quickTip: "Số tủ để nhớ nhanh: e qua 100 V luôn gần 6 triệu m/s (5,93·10⁶)."
      },
      {
        id: "MT1D-6",
        slideId: "S1-8",
        typeLabel: "Kiểu 6: Độ lệch hạt bụi lọc tĩnh điện (2025-1 Mã 02 Câu 14)",
        formulaOrigin: `Từ <b>Slide 1.8</b> — Chuyển động ném ngang của hạt mang điện bay vào bản tụ phẳng song song bản: thời gian t = ${FR("L", "v₀")}, gia tốc đứng a = ${FR("|q|·U", "m·d")}, độ lệch y = ${FR("1", "2")}a·t².`,
        question: "[Trích Đề 2025-1 Mã 02 - Câu 14] Hạt bụi m = 10⁻¹⁰ kg, q = 10⁻¹³ C bay với v₀ = 10 m/s song song hai bản tụ dài L = 20 cm, cách d = 10 cm, U = 20 kV. Độ lệch dọc phương vuông góc khi vừa thoát ra là:",
        options: ["4 cm", "2 cm", "8 cm", "10 cm"],
        correct: 0,
        mentalModel: "y = ½·(qU / md)·(L/v₀)².",
        steps: [
          `Tính thời gian bay và gia tốc đứng (L = 0,2 m; d = 0,1 m; U = 20 000 V):${SOLEQ(`t = ${FR("0,2", "10")} = 0,02 s   ;     a = ${FR("10⁻¹³ · 20 000", "10⁻¹⁰ · 0,1")} = 200 m/s²`)}`,
          `Độ lệch đứng khi vừa thoát ra khỏi tụ:${SOLEQ(`y = ${FR("1", "2")}a·t² = 0,5 · 200 · 0,02² = 0,04 m = 4 cm`)}`
        ],
        trapAnalysis: ["Chọn 8 cm: quên hệ số 1/2 ở ½at²!"],
        quickTip: "Dạng ném ngang luôn có 1/2 ở công thức tọa độ y!"
      }
    ]
  }
];
