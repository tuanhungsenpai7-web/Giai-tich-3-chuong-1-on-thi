// Chương 2: Vật dẫn cân bằng tĩnh điện & Tụ điện (PH1121 — PHẦN 2)
window.PH = window.PH || {};
window.PH.SLIDES_PART2 = [
  {
    id: "S2-1",
    chapter: 2,
    chapterName: "Chương 2: Vật Dẫn & Tụ Điện",
    title: "2.1 Vật Dẫn Cân Bằng Tĩnh Điện — 4 Hệ Quả Vàng & Bẫy V ≠ 0",
    subtitle: "Hiểu bản chất electron tự do chạy ra bề mặt ngoài, tại sao E_trong = 0 nhưng V_trong vẫn bằng kQ/R",
    estMin: 9,
    exRefs: ["2.1", "2.3"],
    content: `
      <div class="lecture-lead">
        <div class="lecture-lead-title">🎧 Lời dẫn: Điều gì xảy ra khi đổ điện tích vào một khối kim loại?</div>
        <p>Ở Chương 1, điện tích nằm cố định trên nhựa hoặc thủy tinh. Sang <b>Chương 2</b>, ta xét <b>Vật dẫn (kim loại)</b> chứa hàng tỉ electron tự do. Khi tích điện cho khối kim loại, các điện tích cùng dấu đẩy nhau kịch liệt nên chỉ sau 10⁻¹⁴ giây chúng <b>chạy dạt hết ra lớp bề mặt ngoài cùng</b> và đứng yên — đó là trạng thái <b>Cân bằng tĩnh điện</b>.</p>
      </div>

      ${SVG(`
        <defs>
          <marker id="arrR21" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#dc2626"/></marker>
          <marker id="arrG21" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#334155"/></marker>
          <radialGradient id="gMetal21" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#f8fafc"/><stop offset="70%" stop-color="#e2e8f0"/><stop offset="100%" stop-color="#cbd5e1"/>
          </radialGradient>
        </defs>
        <g font-family="Segoe UI, sans-serif" fill="#0f172a">
          <rect x="8" y="8" width="236" height="196" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
          <text x="126" y="28" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1d4ed8">1. Quả cầu kim loại cô lập (R, +Q)</text>
          <circle cx="126" cy="112" r="54" fill="url(#gMetal21)" stroke="#1e293b" stroke-width="2.5"/>
          <text x="126" y="51" text-anchor="middle" font-size="13" font-weight="800" fill="#dc2626">+</text>
          <text x="184" y="116" font-size="13" font-weight="800" fill="#dc2626">+</text>
          <text x="126" y="180" text-anchor="middle" font-size="13" font-weight="800" fill="#dc2626">+</text>
          <text x="60" y="116" font-size="13" font-weight="800" fill="#dc2626">+</text>
          <line x1="126" y1="58" x2="126" y2="34" stroke="#dc2626" stroke-width="1.8" marker-end="url(#arrR21)"/>
          <line x1="180" y1="112" x2="206" y2="112" stroke="#dc2626" stroke-width="1.8" marker-end="url(#arrR21)"/>
          <text x="126" y="106" text-anchor="middle" font-size="12" font-weight="800">E_trong = 0</text>
          <text x="126" y="124" text-anchor="middle" font-size="11" font-weight="700" fill="#047857">V = kQ/R = const</text>
          <text x="126" y="196" text-anchor="middle" font-size="10.5" fill="#475569">Điện tích dạt ra vỏ; E_ngoài ⊥ mặt</text>

          <rect x="256" y="8" width="246" height="196" rx="10" fill="#fff1f2" stroke="#fecaca"/>
          <text x="379" y="28" text-anchor="middle" font-size="11.5" font-weight="700" fill="#dc2626">2. Đồ thị Cường độ E(r)</text>
          <line x1="286" y1="158" x2="482" y2="158" stroke="#334155" stroke-width="1.6" marker-end="url(#arrG21)"/>
          <line x1="294" y1="168" x2="294" y2="48" stroke="#334155" stroke-width="1.6" marker-end="url(#arrG21)"/>
          <text x="278" y="56" font-size="11.5" font-weight="800" fill="#dc2626">E</text>
          <text x="476" y="175" font-size="11.5">r</text>
          <line x1="294" y1="157" x2="366" y2="157" stroke="#dc2626" stroke-width="3.5"/>
          <line x1="366" y1="157" x2="366" y2="62" stroke="#94a3b8" stroke-dasharray="3,2"/>
          <path d="M 366,62 Q 402,130 472,150" fill="none" stroke="#dc2626" stroke-width="2.5"/>
          <text x="366" y="176" text-anchor="middle" font-size="11" font-weight="700">R</text>
          <text x="376" y="72" font-size="10.5" font-weight="700" fill="#dc2626">k|Q|/R²</text>
          <text x="330" y="144" text-anchor="middle" font-size="10.5" font-weight="700" fill="#dc2626">E = 0</text>
          <text x="379" y="194" text-anchor="middle" font-size="10.5" fill="#9f1239">Nhảy vọt tại mặt vỏ r = R!</text>

          <rect x="514" y="8" width="246" height="196" rx="10" fill="#f0fdf4" stroke="#bbf7d0"/>
          <text x="637" y="28" text-anchor="middle" font-size="11.5" font-weight="700" fill="#047857">3. Đồ thị Điện thế V(r)</text>
          <line x1="544" y1="158" x2="740" y2="158" stroke="#334155" stroke-width="1.6" marker-end="url(#arrG21)"/>
          <line x1="552" y1="168" x2="552" y2="48" stroke="#334155" stroke-width="1.6" marker-end="url(#arrG21)"/>
          <text x="536" y="56" font-size="11.5" font-weight="800" fill="#047857">V</text>
          <text x="734" y="175" font-size="11.5">r</text>
          <line x1="552" y1="78" x2="624" y2="78" stroke="#047857" stroke-width="3.2"/>
          <path d="M 624,78 Q 664,124 730,146" fill="none" stroke="#047857" stroke-width="2.5"/>
          <line x1="624" y1="78" x2="624" y2="158" stroke="#94a3b8" stroke-dasharray="3,2"/>
          <text x="624" y="176" text-anchor="middle" font-size="11" font-weight="700">R</text>
          <text x="588" y="68" text-anchor="middle" font-size="10.5" font-weight="700" fill="#047857">kQ/R (phẳng!)</text>
          <text x="637" y="194" text-anchor="middle" font-size="10.5" fill="#065f46">Liên tục phẳng lì ⇒ V_trong ≠ 0!</text>
        </g>
      `, 768, 212, "Quả cầu kim loại cân bằng tĩnh điện: E nhảy vọt ở r = R, còn V giữ phẳng kQ/R từ r = 0 đến r = R")}

      ${THEOREM(
        "Tính chất Vật dẫn Cân bằng Tĩnh điện (4 Hệ quả chuẩn)",
        "Ở trạng thái cân bằng tĩnh điện: (1) Véctơ cường độ điện trường bên trong vật dẫn bằng 0; (2) Điện tích chỉ phân bố trên bề mặt ngoài vật dẫn; (3) Véctơ E⃗ ở sát mặt ngoài luôn vuông góc với bề mặt và E_sát = |σ|/(εε₀); (4) Toàn bộ khối vật dẫn là một vật đẳng thế.",
        "r &lt; R: " + VC("E") + "<sub>trong</sub> = " + VC("0") + ", &nbsp; V<sub>trong</sub> = " + FR("k·Q", "R") + " = const &nbsp;&nbsp;|&nbsp;&nbsp; r ≥ R: E = " + FR("k·|Q|", "r²") + ", &nbsp; V = " + FR("k·Q", "r")
      )}

      ${SYMBOLS([
        ["R", "Bán kính của quả cầu hoặc vỏ cầu kim loại", "m (đổi từ cm → m, chú ý công thức V lấy bậc 1 của R, còn E lấy R²)"],
        ["Q", "Tổng điện tích truyền cho vật dẫn (lấy cả dấu + hoặc −)", "C — khi tính V_trong = kQ/R phải GIỮ ĐÚNG DẤU của Q!"],
        ["r", "Khoảng cách từ tâm quả cầu đến điểm cần tính E và V", "m — bước đầu luôn kiểm tra r &lt; R (trong) hay r ≥ R (ngoài)"],
        ["σ", "Mật độ điện mặt tại một điểm trên vỏ ngoài vật dẫn", "C/m² — vùng mũi nhọn có bán kính cong nhỏ thì σ tập trung CÀNG LỚN"]
      ])}

      ${GUIDE(
        "Phần này dùng để giải Bài 2.1 (hệ 2 mặt cầu đồng tâm), 2.3 & câu E, V vật dẫn Đề GK",
        "Dùng khi gặp bài toán quả cầu kim loại đặc, vỏ cầu kim loại rỗng, hoặc hệ nhiều mặt cầu kim loại đồng tâm.",
        [
          "<b>Bước 1 (Khoanh vùng r):</b> So sánh khoảng cách r với bán kính vỏ R. Nếu r &lt; R: chốt ngay <b>E = 0</b>.",
          "<b>Bước 2 (Tính Điện thế V):</b> Với 1 cầu: nếu r &lt; R thì <code>V = kQ/R</code> (KHÔNG bằng 0!); nếu r ≥ R thì <code>V = kQ/r</code>.",
          "<b>Bước 3 (Hệ nhiều mặt cầu đồng tâm — Bài 2.1):</b> Tính E theo Gauss (chỉ lấy tổng điện tích lọt bên trong mặt cầu r); còn tính V bằng <b>cộng đại số thế của từng vỏ cầu</b>: vỏ nào điểm đang xét nằm NGOÀI thì chia r, nằm TRONG thì chia bán kính R_vỏ!"
        ]
      )}

      <div class="derivation-box">
        <div class="derivation-title">🧭 Chứng minh 4 Hệ quả để không bao giờ bị lừa lý thuyết:</div>
        <ol>
          <li><b>Tại sao E_trong = 0?</b> Nếu còn E⃗ ≠ 0⃗ thì electron tự do tiếp tục chạy ⇒ trái với giả thiết đang đứng yên cân bằng.</li>
          <li><b>Tại sao V_trong = kQ/R ≠ 0?</b> Vì <code>E = −dV/dr = 0</code> từ tâm ra vỏ nên V là hằng số không đổi dọc đường đi từ vỏ vào tâm ⇒ <code>V_tâm = V_trong = V_vỏ = kQ/R</code>!</li>
        </ol>
      </div>

      ${TRAP("Cú lừa kinh điển nhất Đề GK HUST: Thấy E = 0 liền chọn V = 0!", "Bên trong quả cầu hoặc vỏ cầu rỗng kim loại có <b>E = 0</b> (mặt đất phẳng ngang), nhưng độ cao điện thế <b>V = kQ/R</b> vẫn bằng điện thế mặt vỏ (KHÔNG bằng 0 trừ khi nối đất)! Với Q âm thì V mang dấu âm.")}

      <div class="ex-pair">
        ${EX("Ví dụ 2.1A — Đọc nhanh E và V bên trong & ngoài vỏ cầu", `<p>Vỏ cầu kim loại rỗng bán kính <code>R = 10 cm</code> mang điện tích <code>Q = +4 nC</code>. Tính E và V tại tâm O (r₁ = 0) và ngoài (r₂ = 20 cm):<br/>• Tại tâm O (r₁ &lt; R): nằm trong kim loại cân bằng ⇒ <b>E_O = 0 V/m</b>; nhưng điện thế giữ nguyên mức vỏ: V_O = ${FR("9·10⁹ · 4·10⁻⁹", "0,1")} = <b>360 V</b>.<br/>• Tại r₂ = 0,2 m &gt; R: E_M = ${FR("9·10⁹ · 4·10⁻⁹", "0,2²")} = <b>900 V/m</b>; V_M = ${FR("9·10⁹ · 4·10⁻⁹", "0,2")} = <b>180 V</b>.</p>`)}
        ${EX("Ví dụ 2.1B — Vỏ cầu mang điện ÂM Q < 0 (Bẫy dấu)", `<p>Nếu vỏ cầu ở Ví dụ 2.1A mang điện tích âm <code>Q = −4 nC</code> thì tại tâm O có E và V bằng bao nhiêu?<br/>• Cường độ E vẫn là <b>0 V/m</b>.<br/>• Điện thế giữ nguyên dấu của Q: V_O = ${FR("9·10⁹ · (−4·10⁻⁹)", "0,1")} = <b>−360 V</b>!</p>`)}
      </div>
    `
  },
  {
    id: "S2-2",
    chapter: 2,
    chapterName: "Chương 2: Vật Dẫn & Tụ Điện",
    title: "2.2 Điện Hưởng, Lồng Faraday & Nối Dây Hai Quả Cầu (Đề 20241)",
    subtitle: "Quy tắc vỏ cầu bọc điện tích (có và không nối đất) & công thức chia điện tích theo bán kính R",
    estMin: 9,
    exRefs: ["2.3", "2.4"],
    content: `
      <div class="lecture-lead">
        <div class="lecture-lead-title">⚡ Điện hưởng là gì? Tại sao nối dây hai quả cầu lại chia điện theo bán kính?</div>
        <p>Đặt một điện tích +q ở tâm một vỏ cầu kim loại rỗng trung hòa: toàn bộ đường sức từ +q cắm vào thành trong của vỏ cầu tạo nên <b>hiện tượng điện hưởng toàn phần</b>, kéo đúng <b>−q</b> về mặt trong và đẩy <b>+q</b> ra mặt ngoài. Còn khi nối dây hai quả cầu kim loại kích thước khác nhau, điện tích tự chảy cho tới khi hai quả cầu đạt <b>cùng một điện thế V₁' = V₂'</b> (quả cầu to chứa được nhiều điện tích hơn).</p>
      </div>

      ${SVG(`
        <defs>
          <marker id="arrB22" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#b45309"/></marker>
        </defs>
        <g font-family="Segoe UI, sans-serif" fill="#0f172a">
          <rect x="8" y="8" width="370" height="194" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
          <text x="193" y="28" text-anchor="middle" font-size="11.5" font-weight="700">1. Vỏ cầu trung hòa (hoặc Q₀) bọc +q ở tâm</text>
          <circle cx="110" cy="112" r="60" fill="#cbd5e1" stroke="#334155" stroke-width="1.8"/>
          <circle cx="110" cy="112" r="38" fill="#ffffff" stroke="#334155" stroke-width="1.5"/>
          <circle cx="110" cy="112" r="11" fill="#dc2626"/>
          <text x="110" y="116" text-anchor="middle" font-size="10.5" font-weight="800" fill="#fff">+q</text>
          <text x="110" y="84" text-anchor="middle" font-size="12" font-weight="800" fill="#2563eb">−</text>
          <text x="110" y="148" text-anchor="middle" font-size="12" font-weight="800" fill="#2563eb">−</text>
          <text x="80" y="116" text-anchor="middle" font-size="12" font-weight="800" fill="#2563eb">−</text>
          <text x="140" y="116" text-anchor="middle" font-size="12" font-weight="800" fill="#2563eb">−</text>
          <text x="110" y="47" text-anchor="middle" font-size="12" font-weight="800" fill="#dc2626">+</text>
          <text x="110" y="185" text-anchor="middle" font-size="12" font-weight="800" fill="#dc2626">+</text>
          <text x="42" y="116" text-anchor="middle" font-size="12" font-weight="800" fill="#dc2626">+</text>
          <text x="178" y="116" text-anchor="middle" font-size="12" font-weight="800" fill="#dc2626">+</text>
          <rect x="200" y="54" width="164" height="114" rx="8" fill="#fff" stroke="#cbd5e1"/>
          <text x="212" y="76" font-size="11" font-weight="700" fill="#2563eb">q_trong = −q</text>
          <text x="212" y="98" font-size="11" font-weight="700" fill="#dc2626">q_ngoài = Q₀ + q</text>
          <text x="212" y="124" font-size="10.5" font-weight="700" fill="#047857">Nếu nối đất vỏ:</text>
          <text x="212" y="144" font-size="10.5" fill="#475569">V_vỏ = 0 ⇒ q_ngoài = 0</text>
          <text x="212" y="160" font-size="10" fill="#dc2626">(q_trong = −q giữ nguyên!)</text>

          <rect x="390" y="8" width="370" height="194" rx="10" fill="#f0fdf4" stroke="#bbf7d0"/>
          <text x="575" y="28" text-anchor="middle" font-size="11.5" font-weight="700" fill="#047857">2. Nối dây hai quả cầu xa nhau (R₁ ≠ R₂)</text>
          <circle cx="445" cy="96" r="24" fill="#dcfce7" stroke="#047857" stroke-width="2"/><text x="445" y="100" text-anchor="middle" font-size="11" font-weight="700">R₁</text>
          <circle cx="560" cy="96" r="36" fill="#dcfce7" stroke="#047857" stroke-width="2"/><text x="560" y="100" text-anchor="middle" font-size="11" font-weight="700">R₂</text>
          <path d="M 469,96 Q 496,68 524,96" fill="none" stroke="#b45309" stroke-width="2.5" marker-end="url(#arrB22)"/>
          <text x="496" y="72" text-anchor="middle" font-size="10" font-weight="700" fill="#b45309">V₁' = V₂'</text>
          <rect x="612" y="54" width="136" height="114" rx="8" fill="#fff" stroke="#bbf7d0"/>
          <text x="622" y="78" font-size="11" font-weight="700">q₁' / q₂' = R₁ / R₂</text>
          <text x="622" y="100" font-size="11" font-weight="700" fill="#dc2626">σ₁ / σ₂ = R₂ / R₁</text>
          <text x="622" y="126" font-size="10" fill="#475569">• Cầu TO: nhiều q</text>
          <text x="622" y="144" font-size="10" fill="#dc2626">• Cầu BÉ: đặc σ hơn</text>
          <text x="622" y="160" font-size="10" fill="#047857">• Nhờ bảo toàn ∑q</text>
        </g>
      `, 768, 210, "Điện hưởng toàn phần trên vỏ cầu (trái) và chia điện tích theo bán kính khi nối dây (phải)")}

      ${THEOREM(
        "Định lý Điện hưởng Toàn phần & Cân bằng Điện thế Khi Nối dây",
        "Trong vỏ cầu kim loại rỗng bọc điện tích q, mặt trong xuất hiện điện tích hưởng ứng q_trong = −q và mặt ngoài mang Q₀ + q. Khi nối dây hai quả cầu ở xa nhau, chúng đạt chung một điện thế khiến điện tích tỉ lệ thuận với bán kính R.",
        "q<sub>trong</sub> = −q; &nbsp; q<sub>ngoài</sub> = Q₀ + q &nbsp;&nbsp;|&nbsp;&nbsp; Nối dây: q₁' = (q₁ + q₂)·" + FR("R₁", "R₁ + R₂") + ", &nbsp;&nbsp; V<sub>chung</sub> = " + FR("k(q₁ + q₂)", "R₁ + R₂")
      )}

      ${SYMBOLS([
        ["q, Q₀", "Điện tích điểm nhốt bên trong hốc và điện tích ban đầu của vỏ", "C — mặt ngoài luôn hứng Q₀ + q nhờ định luật bảo toàn điện tích"],
        ["R₁, R₂", "Bán kính hai quả cầu kim loại nối với nhau bằng dây dẫn mảnh", "m (hoặc cùng cm trong tỉ số R₁/(R₁+R₂))"],
        ["q₁', q₂'", "Điện tích mới trên mỗi quả cầu sau khi nối dây đạt cân bằng", "C — luôn giữ đúng dấu của tổng đại số (q₁ + q₂)"],
        ["σ₁, σ₂", "Mật độ điện mặt trên hai quả cầu sau khi nối dây", "C/m² — vì q ∝ R còn diện tích S ∝ R² nên σ = q/S ∝ 1/R (ngược bán kính!)"]
      ])}

      ${GUIDE(
        "Phần này dùng để giải Bài 2.3, 2.4 & câu Vỏ cầu nối đất / Nối dây 2 quả cầu Đề 20241",
        "Áp dụng khi đặt điện tích trong hốc kim loại, hỏi điện tích vỏ sau khi nối đất, hoặc cho 2 quả cầu bán kính R₁ ≠ R₂ nối dây với nhau.",
        [
          "<b>Bước 1 (Bài vỏ cầu):</b> Chốt ngay <code>q_trong = −q</code>. Nếu cô lập ⇒ <code>q_ngoài = Q₀ + q</code>. Nếu đề nói <i>nối đất</i> ⇒ đặt ngay <code>q_ngoài = 0</code> (riêng <code>q_trong = −q</code> KHÔNG đổi!).",
          "<b>Bước 2 (Bài nối dây 2 quả cầu):</b> Tính tổng đại số <code>Q = q₁ + q₂</code> (nhớ giữ dấu âm nếu có).",
          "<b>Bước 3 (Chia đúng theo R thuận — tránh bẫy đảo chỉ số):</b> Nhân tổng Q với <code>R₁/(R₁ + R₂)</code> cho cầu 1. Muốn tìm mật độ mặt σ thì dùng <code>σ₁/σ₂ = R₂/R₁</code>."
        ]
      )}

      ${TRAP("Cảnh báo Bẫy Đề 20241 — Đảo ngược chỉ số R₁ / R₂!", "Đề thi Giữa kì 20241 gài sẵn đáp án ngược <b>(q₁+q₂)·R₂/(R₁+R₂)</b>! Nhớ: <b>Cầu TO chứa tổng điện tích lớn hơn (qᵢ' ∝ Rᵢ)</b>, còn <b>Cầu NHỎ / Mũi nhọn lại tập trung mật độ σ đặc hơn (σᵢ ∝ 1/Rᵢ)</b> — đây cũng là nguyên lý của cột thu lôi!")}

      <div class="ex-pair">
        ${EX("Ví dụ 2.2A — Vỏ cầu có sẵn Q₀ & trường hợp nối đất", `<p>Đặt <code>q = +5 nC</code> tại tâm vỏ cầu kim loại cô lập mang sẵn <code>Q₀ = −2 nC</code>.<br/>• Mặt trong luôn hút trọn: <b>q_trong = −5 nC</b>.<br/>• Mặt ngoài cô lập: q_ngoài = Q₀ + q = −2 + 5 = <b>+3 nC</b>.<br/>• Nếu chạm dây nối đất vào mặt ngoài: <b>q_ngoài = 0</b>, còn mặt trong vẫn là <b>−5 nC</b>!</p>`)}
        ${EX("Ví dụ 2.2B — Nối dây hai quả cầu tính q₁' và σ₁/σ₂", `<p>Hai quả cầu <code>R₁ = 2 cm, R₂ = 6 cm</code> xa nhau mang <code>q₁ = +10 nC, q₂ = +6 nC</code>. Nối dây mảnh:<br/>• Tổng <code>Q = 16 nC</code> ⇒ <code>q₁' = 16 · ${FR("2", "2 + 6")} = <b>4 nC</b></code>; <code>q₂' = <b>12 nC</b></code>.<br/>• Tỉ số mật độ điện mặt: <code>${FR("σ₁", "σ₂")} = ${FR("R₂", "R₁")} = ${FR("6", "2")} = <b>3</b></code> (cầu nhỏ đặc hơn 3 lần!).</p>`)}
      </div>
    `
  },
  {
    id: "S2-3",
    chapter: 2,
    chapterName: "Chương 2: Vật Dẫn & Tụ Điện",
    title: "2.3 Tụ Điện, Bộ 3 Công Thức Điện Dung & Bộ Mô Phỏng Ghép Mạch",
    subtitle: "Hiểu điện dung C = Q/U, cách tự rút 3 công thức Phẳng–Trụ–Cầu và ghép bộ tụ nối tiếp/song song",
    estMin: 9,
    exRefs: ["2.10", "2.12"],
    content: `
      <div class="lecture-lead">
        <div class="lecture-lead-title">🔋 Tụ điện là "bình chứa điện tích" — Điện dung C đo khả năng chứa điện của bình!</div>
        <p>Tụ điện gồm <b>hai vật dẫn đặt gần nhau</b> xảy ra điện hưởng toàn phần: bản dương tích <code>+Q</code> thì mặt trong bản âm tích đúng <code>−Q</code>. Điện dung <b><code>C = Q / U</code></b> (đơn vị Fara — F) <b>CHỈ phụ thuộc hình học tụ</b> (diện tích bản S, khoảng cách d, bán kính R₁/R₂) và chất điện môi <code>ε</code>, hoàn toàn không phụ thuộc Q hay U.</p>
      </div>

      ${SVG(`
        <defs>
          <marker id="arrG23" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#0f172a"/></marker>
        </defs>
        <g font-family="Segoe UI, sans-serif" fill="#0f172a">
          <rect x="8" y="8" width="240" height="176" rx="10" fill="#eff6ff" stroke="#bfdbfe"/>
          <text x="128" y="28" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e40af">1. Tụ Phẳng (S, d)</text>
          <line x1="60" y1="58" x2="196" y2="58" stroke="#dc2626" stroke-width="4.5"/>
          <text x="128" y="50" text-anchor="middle" font-size="10.5" font-weight="700" fill="#dc2626">+Q</text>
          <line x1="60" y1="118" x2="196" y2="118" stroke="#2563eb" stroke-width="4.5"/>
          <text x="128" y="135" text-anchor="middle" font-size="10.5" font-weight="700" fill="#2563eb">−Q</text>
          <line x1="88" y1="62" x2="88" y2="112" stroke="#0f172a" stroke-width="1.5" marker-end="url(#arrG23)"/>
          <line x1="128" y1="62" x2="128" y2="112" stroke="#0f172a" stroke-width="1.5" marker-end="url(#arrG23)"/>
          <line x1="168" y1="62" x2="168" y2="112" stroke="#0f172a" stroke-width="1.5" marker-end="url(#arrG23)"/>
          <text x="44" y="92" font-size="11" font-weight="700">d</text>
          <text x="128" y="166" text-anchor="middle" font-size="12" font-weight="800" fill="#1d4ed8">C = ε₀εS / d</text>

          <rect x="262" y="8" width="244" height="176" rx="10" fill="#f0fdf4" stroke="#bbf7d0"/>
          <text x="384" y="28" text-anchor="middle" font-size="11.5" font-weight="700" fill="#047857">2. Tụ Trụ đồng trục (R₁, R₂, L)</text>
          <circle cx="384" cy="92" r="42" fill="none" stroke="#2563eb" stroke-width="2.5"/>
          <circle cx="384" cy="92" r="16" fill="#fee2e2" stroke="#dc2626" stroke-width="2.5"/>
          <text x="384" y="96" text-anchor="middle" font-size="10.5" font-weight="800" fill="#dc2626">+</text>
          <line x1="384" y1="92" x2="416" y2="64" stroke="#64748b" stroke-dasharray="3,2"/>
          <text x="410" y="76" font-size="10.5" font-weight="700">R₂</text>
          <text x="384" y="166" text-anchor="middle" font-size="11.5" font-weight="800" fill="#047857">C = 2πε₀εL / ln(R₂/R₁)</text>

          <rect x="520" y="8" width="240" height="176" rx="10" fill="#fffbeb" stroke="#fde68a"/>
          <text x="640" y="28" text-anchor="middle" font-size="11.5" font-weight="700" fill="#b45309">3. Tụ Cầu đồng tâm (R₁, R₂)</text>
          <circle cx="640" cy="92" r="42" fill="none" stroke="#2563eb" stroke-width="2.5"/>
          <circle cx="640" cy="92" r="18" fill="#fef3c7" stroke="#dc2626" stroke-width="2.5"/>
          <line x1="640" y1="74" x2="640" y2="54" stroke="#0f172a" stroke-width="1.4" marker-end="url(#arrG23)"/>
          <line x1="658" y1="92" x2="678" y2="92" stroke="#0f172a" stroke-width="1.4" marker-end="url(#arrG23)"/>
          <text x="640" y="166" text-anchor="middle" font-size="11.5" font-weight="800" fill="#b45309">C = 4πε₀ε R₁R₂ / (R₂−R₁)</text>
        </g>
      `, 768, 192, "Hình học và đường sức của 3 loại tụ điện chuẩn: Phẳng, Trụ và Cầu")}

      ${THEOREM(
        "Công thức Điện dung 3 loại tụ kinh điển & Quy tắc Ghép bộ tụ",
        "Điện dung C của mọi tụ điện được tìm bằng 3 bước: gán điện tích +Q/−Q → tìm E(r) bằng Gauss → tích phân hiệu điện thế U = ∫E(r)dr rồi lấy C = Q/U. Khi ghép nối tiếp các tụ giữ cùng điện tích Q; khi ghép song song các tụ giữ cùng hiệu điện thế U.",
        "C<sub>phẳng</sub> = " + FR("ε₀εS", "d") + " &nbsp;|&nbsp; C<sub>trụ</sub> = " + FR("2πε₀εL", "ln(R₂/R₁)") + " &nbsp;|&nbsp; C<sub>cầu</sub> = " + FR("4πε₀εR₁R₂", "R₂ − R₁")
      )}

      ${SYMBOLS([
        ["C", "Điện dung của tụ điện (hoặc tụ tương đương C_b)", "F (Fara) — hay cho 1 μF = 10⁻⁶ F, 1 nF = 10⁻⁹ F, 1 pF = 10⁻¹² F"],
        ["S, d", "Diện tích đối diện một bản tụ và khoảng cách hai bản", "S: m² (1 cm² = 10⁻⁴ m²); d: m (1 mm = 10⁻³ m)"],
        ["R₁, R₂", "Bán kính bản trụ/cầu TRONG (R₁) và bản NGOÀI (R₂)", "m (trong công thức ln(R₂/R₁) tỉ số tự khử đơn vị, nhưng R₁R₂/(R₂−R₁) phải đổi mét!)"],
        ["C_nt, C_ss", "Điện dung ghép Nối tiếp (1/C = 1/C₁ + 1/C₂) và Song song (C = C₁ + C₂)", "Nối tiếp chia áp Uᵢ = Q/Cᵢ (tụ BÉ gánh U LỚN); Song song C_b = C₁ + C₂"]
      ])}

      ${GUIDE(
        "Phần này dùng để giải Bài 2.10, 2.12 & câu tính Điện dung / Ghép tụ Đề GK",
        "Áp dụng khi đề yêu cầu tính điện dung C của tụ phẳng, trụ đồng trục, cầu đồng tâm (hoặc quả cầu cô lập R₂ → ∞), tính hiệu điện thế giới hạn U_max = E_max·d, hoặc ghép tụ nối tiếp/song song.",
        [
          "<b>Bước 1 (Đổi triệt để về SI):</b> Đổi S (cm² → 10⁻⁴ m²), d (mm → 10⁻³ m), L &amp; R (cm → 10⁻² m).",
          "<b>Bước 2 (Chọn đúng dạng tụ):</b> Phẳng dùng ε₀εS/d; Trụ dùng ln(R₂/R₁); Cầu dùng R₁R₂/(R₂−R₁); Quả cầu cô lập dùng C = 4πε₀εR.",
          "<b>Bước 3 (Ghép mạch tụ):</b> Nối tiếp ⇒ cùng Q ⇒ <code>C_b = C₁C₂/(C₁+C₂)</code> ⇒ Q = C_b·U. Song song ⇒ cùng U ⇒ <code>C_b = C₁ + C₂</code>."
        ]
      )}

      <div class="derivation-box">
        <div class="derivation-title">📐 Ghi nhớ nhanh Ghép Nối tiếp vs Song song &amp; Quả cầu cô lập:</div>
        <p>• Cho bán kính vỏ ngoài <code>R₂ → ∞</code> trong công thức tụ cầu ta được ngay điện dung <b>Quả cầu cô lập: <code>C_cầu = 4πε₀εR</code></b>.<br/>
        • <b>Ghép NỐI TIẾP (cùng Q):</b> <code>${FR("1", "C_b")} = ${FR("1", "C₁")} + ${FR("1", "C₂")}</code> &nbsp;|&nbsp; <b>Ghép SONG SONG (cùng U):</b> <code>C_b = C₁ + C₂</code>.</p>
      </div>

      <div class="ex-pair">
        ${EX("Ví dụ 2.3A — Điện dung tụ phẳng & Điện áp đánh thủng", `<p>Tụ phẳng không khí <code>S = 200 cm² = 0,02 m²</code>, khoảng cách <code>d = 1 mm = 10⁻³ m</code>.<br/>• C = ${FR("8,86·10⁻¹² · 0,02", "10⁻³")} = <b>177,2 pF</b>.<br/>• Không khí chịu tối đa <code>E_max = 3·10⁶ V/m</code> ⇒ hiệu điện thế đánh thủng: U_max = E_max·d = <b>3 000 V</b>.</p>`)}
        ${EX("Ví dụ 2.3B — Chia áp trên mạch tụ ghép nối tiếp", `<p>Mắc nối tiếp <code>C₁ = 3 μF</code> và <code>C₂ = 6 μF</code> vào nguồn <code>U = 60 V</code>.<br/>• C_b = ${FR("3·6", "3 + 6")} = <b>2 μF</b> ⇒ Q = C_b·U = 120 μC.<br/>• U₁ = Q/C₁ = 120/3 = <b>40 V</b>, U₂ = <b>20 V</b> (tụ NHỎ gánh hiệu điện thế LỚN hơn!).</p>`)}
      </div>

      <div class="sim-box" data-sim="capacitor-calc">
        <h4>⚡ BỘ MÔ PHỎNG GHÉP TỤ NỐI TIẾP &amp; SONG SONG</h4>
        <div class="sim-controls">
          <div class="sim-ctrl"><label>Tụ C₁: <span id="sim-c1-val">3</span> μF</label><input type="range" id="sim-c1" min="1" max="20" value="3"/></div>
          <div class="sim-ctrl"><label>Tụ C₂: <span id="sim-c2-val">6</span> μF</label><input type="range" id="sim-c2" min="1" max="20" value="6"/></div>
          <div class="sim-ctrl"><label>Nguồn U: <span id="sim-cu-val">60</span> V</label><input type="range" id="sim-cu" min="10" max="220" step="10" value="60"/></div>
        </div>
        <div class="sim-output" id="sim-cap-out">Đang tính thông số bộ tụ...</div>
      </div>
    `
  },
  {
    id: "S2-4",
    chapter: 2,
    chapterName: "Chương 2: Vật Dẫn & Tụ Điện",
    title: "2.4 Năng Lượng Tụ Điện & Bài Toán \"Còn Nguồn vs Ngắt Nguồn\"",
    subtitle: "Hiểu mật độ năng lượng trường w_e = ½ε₀εE² và phân biệt biến thiên W khi kéo bản tụ (Đề 2025-1 Mã 02)",
    estMin: 9,
    exRefs: ["2.12", "2.15"],
    content: `
      <div class="lecture-lead">
        <div class="lecture-lead-title">💥 Bí ẩn hay hỏi nhất Đề 2025-1: Cùng kéo 2 bản tụ ra xa, sao lúc W TĂNG lúc W lại GIẢM?</div>
        <p>Để tích điện Q vào tụ phải thực hiện công tạo ra <b>năng lượng điện trường nằm ngay trong khoảng không gian giữa hai bản</b> với mật độ <code>w_e = ½ε₀εE²</code>. Khi thay đổi khoảng cách <code>d</code> hoặc nhúng điện môi <code>ε</code> làm điện dung C biến đổi: nếu <b>CÒN NỐI PIN (U = const)</b> tụ trao đổi điện với nguồn nên dùng <code>W = ½CU²</code>; nếu <b>NGẮT PIN (Q = const)</b> điện tích bị nhốt kín nên dùng <code>W = Q²/(2C)</code>!</p>
      </div>

      ${SVG(`
        <defs>
          <marker id="arrB24" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#b45309"/></marker>
        </defs>
        <g font-family="Segoe UI, sans-serif" fill="#0f172a">
          <rect x="8" y="8" width="370" height="194" rx="10" fill="#eff6ff" stroke="#93c5fd"/>
          <text x="193" y="28" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1d4ed8">1. VẪN NỐI NGUỒN (U = const) | Khi kéo d → 2d</text>
          <line x1="36" y1="68" x2="36" y2="122" stroke="#1e293b" stroke-width="2"/>
          <line x1="26" y1="92" x2="46" y2="92" stroke="#dc2626" stroke-width="3.5"/>
          <line x1="30" y1="100" x2="42" y2="100" stroke="#2563eb" stroke-width="2"/>
          <line x1="36" y1="68" x2="76" y2="68" stroke="#1e293b" stroke-width="1.5"/>
          <line x1="36" y1="122" x2="76" y2="122" stroke="#1e293b" stroke-width="1.5"/>
          <line x1="76" y1="68" x2="156" y2="68" stroke="#dc2626" stroke-width="4"/>
          <line x1="76" y1="122" x2="156" y2="122" stroke="#2563eb" stroke-width="4"/>
          <line x1="168" y1="68" x2="168" y2="122" stroke="#64748b" stroke-dasharray="3,2"/>
          <text x="176" y="100" font-size="11" font-weight="700" fill="#475569">2d</text>
          <rect x="206" y="48" width="156" height="122" rx="8" fill="#fff" stroke="#bfdbfe"/>
          <text x="218" y="70" font-size="11" font-weight="800">Dùng W = ½·C·U²</text>
          <text x="218" y="92" font-size="10.5" font-weight="700" fill="#1e40af">• C giảm 2 lần</text>
          <text x="218" y="112" font-size="10.5" font-weight="700" fill="#1e40af">• Q = CU giảm 2 lần</text>
          <text x="218" y="132" font-size="11" font-weight="800" fill="#dc2626">• W GIẢM 2 LẦN</text>
          <text x="218" y="152" font-size="10.5" fill="#475569">• E = U/d giảm 2 lần</text>

          <rect x="390" y="8" width="370" height="194" rx="10" fill="#fef2f2" stroke="#fca5a5"/>
          <text x="575" y="28" text-anchor="middle" font-size="11.5" font-weight="800" fill="#dc2626">2. NGẮT NGUỒN (Q = const) | Khi kéo d → 2d</text>
          <line x1="448" y1="68" x2="528" y2="68" stroke="#dc2626" stroke-width="4"/>
          <line x1="448" y1="122" x2="528" y2="122" stroke="#2563eb" stroke-width="4"/>
          <line x1="488" y1="62" x2="488" y2="48" stroke="#b45309" stroke-width="2" marker-end="url(#arrB24)"/>
          <line x1="488" y1="128" x2="488" y2="142" stroke="#b45309" stroke-width="2" marker-end="url(#arrB24)"/>
          <text x="542" y="100" font-size="11" font-weight="700" fill="#475569">2d</text>
          <rect x="582" y="48" width="164" height="122" rx="8" fill="#fff" stroke="#fecaca"/>
          <text x="594" y="70" font-size="11" font-weight="800">Dùng W = Q² / (2C)</text>
          <text x="594" y="92" font-size="10.5" font-weight="700" fill="#991b1b">• C giảm 2 lần</text>
          <text x="594" y="112" font-size="10.5" font-weight="700" fill="#991b1b">• U = Q/C TĂNG 2 lần</text>
          <text x="594" y="132" font-size="11" font-weight="800" fill="#047857">• W TĂNG 2 LẦN</text>
          <text x="594" y="152" font-size="10.5" fill="#475569">• E = σ/ε₀ KHÔNG ĐỔI</text>
        </g>
      `, 768, 210, "So sánh kịch bản Còn nối nguồn (U = const) vs Ngắt nguồn (Q = const) khi kéo giãn hai bản tụ d → 2d")}

      ${THEOREM(
        "Năng lượng Tụ điện, Năng lượng Vật dẫn & Mật độ Năng lượng Trường",
        "Năng lượng tĩnh điện của hệ tụ là công cần thực hiện để nạp điện tích Q lên tụ, thực chất phân bố khắp không gian có điện trường với mật độ w_e tỉ lệ bình phương cường độ E.",
        "W = " + FR("1", "2") + "CU² = " + FR("Q²", "2C") + " = " + FR("1", "2") + "QU &nbsp;&nbsp;|&nbsp;&nbsp; w<sub>e</sub> = " + FR("1", "2") + "ε₀εE² &nbsp;&nbsp;|&nbsp;&nbsp; F<sub>hút</sub> = " + FR("Q²", "2ε₀εS")
      )}

      ${SYMBOLS([
        ["W", "Năng lượng tĩnh điện tích trữ trong tụ (hay ngoài quả cầu)", "J (Jun) — chú ý đổi mJ = 10⁻³ J; với quả cầu cô lập C = 4πε₀R ⇒ W = kQ²/(2R)"],
        ["w_e", "Mật độ năng lượng điện trường trên một đơn vị thể tích", "J/m³ — chỉ phụ thuộc vào hằng số ε và độ lớn E tại điểm xét"],
        ["Q, U", "Điện tích một bản tụ (C) và hiệu điện thế hai bản tụ (V)", "Ngắt nguồn chốt Q = const (W ∝ 1/C); Còn nguồn chốt U = const (W ∝ C)"],
        ["F_hút", "Lực hút tĩnh điện giữa hai bản tụ điện phẳng", "N — bằng ½QE (vì một bản tạo E/2 hút bản kia mang điện tích Q)"]
      ])}

      ${GUIDE(
        "Phần này dùng để giải Bài 2.12, 2.15 & câu Tụ còn/ngắt nguồn Đề 2025-1 Mã 02",
        "Dùng khi đề cho năng lượng tụ ban đầu rồi kéo/ép bản tụ hoặc đổ điện môi ε vào, hoặc tính năng lượng điện trường toàn không gian quanh quả cầu (Bài 2.15).",
        [
          "<b>Bước 1 (Chốt đại lượng bất biến):</b> Đọc kĩ đề xem tụ đang <i>NỐI NGUỒN (U = const)</i> hay đã <i>NGẮT NGUỒN (Q = const)</i>.",
          "<b>Bước 2 (Xét biến đổi điện dung C):</b> Tính tỉ số <code>C'/C</code> từ <code>C = ε₀εS/d</code> (kéo d tăng k lần ⇒ C giảm k; nhúng dầu ε ⇒ C tăng ε).",
          "<b>Bước 3 (Chọn đúng công thức tính W'):</b> Nếu U = const ⇒ chọn <code>W = ½CU²</code> (W tỉ lệ THUẬN C). Nếu Q = const ⇒ chọn <code>W = Q²/(2C)</code> (W tỉ lệ NGHỊCH C)!"
        ]
      )}

      <div class="derivation-box">
        <div class="derivation-title">⚖️ Giải thích Trực quan: Tại sao Ngắt nguồn kéo ra lại TĂNG năng lượng?</div>
        <p>• <i>Khi Ngắt nguồn (Q = const):</i> Hai bản hút chặt nhau nên bạn phải dùng tay thực hiện công dương kéo chống lại lực hút đó — công của bạn biến thành năng lượng tăng thêm trong trường điện ⇒ <b>W tăng k lần</b>!<br/>
        • <i>Khi Còn nối nguồn (U = const):</i> C giảm nên điện tích Q = CU chảy ngược về pin; tụ mất bớt năng lượng ⇒ <b>W giảm k lần</b>!</p>
      </div>

      ${TRICK("Công thức nhanh Năng lượng quanh Quả cầu & Lực hút 2 bản", "Với quả cầu kim loại bán kính R: <code>W = " + FR("kQ²", "2R") + "</code> (vì C = 4πε₀R). Lực hút giữa hai bản tụ phẳng: <code>F = " + FR("Q²", "2ε₀εS") + " = ½QE</code>.")}

      <div class="ex-pair">
        ${EX("Ví dụ 2.4A — Năng lượng không gian quanh quả cầu (Dạng 2.13/2.15)", `<p>Quả cầu kim loại <code>R = 10 cm</code> trong không khí mang <code>Q = 2·10⁻⁸ C</code>. Tính tổng năng lượng điện trường bên ngoài quả cầu:<br/>→ Coi quả cầu như tụ cô lập C = 4πε₀R ⇒ W = ${FR("k·Q²", "2R")} = ${FR("9·10⁹ · (2·10⁻⁸)²", "2 · 0,1")} = <b>1,8·10⁻⁵ J</b>.</p>`)}
        ${EX("Ví dụ 2.4B — Kéo bản tụ có giữ nguồn (Đề 2025-1 Mã 02)", `<p>Tụ phẳng tích trữ năng lượng <code>W₀ = 4 mJ</code> khi nối nguồn U = 100 V. Vẫn giữ nguồn rồi kéo d tăng gấp 2 lần. Hỏi W'?<br/>→ <b>Còn nối nguồn</b> (U = const): d ↑ 2 ⇒ C ↓ 2 ⇒ W' = ½·W₀ = <b>2 mJ</b> (giảm 2 lần)!</p>`)}
      </div>
    `
  },
  {
    id: "S2-MT2",
    chapter: 2,
    chapterName: "Chương 2: Vật Dẫn & Tụ Điện",
    title: "🎯 MINI-TEST CHƯƠNG 2 — VẬT DẪN CÂN BẰNG & TỤ ĐIỆN (6 CÂU)",
    subtitle: "Luyện tập tất cả các dạng bẫy phổ biến: E=0 nhưng V≠0, vỏ cầu nối đất, kéo bản tụ còn/ngắt nguồn & mạch tụ",
    estMin: 10,
    isMiniTest: true,
    miniTestId: "MT2",
    exRefs: ["2.1", "2.3", "2.10", "2.15"],
    questions: [
      {
        id: "MT2-1",
        slideId: "S2-1",
        typeLabel: "Kiểu 1: Điện trường và Điện thế bên trong Kim loại",
        formulaOrigin: `Từ <b>Slide 2.1</b> — Tính chất 1 &amp; 2 của vật dẫn cân bằng tĩnh điện: ${SOLEQ(`E_trong = 0   ;     V_trong = V_vỏ = ${FR("k·Q", "R")} = const`)}`,
        question: "Một quả cầu kim loại bán kính R = 10 cm đặt cô lập trong không khí mang điện tích Q = +2 nC. Cường độ điện trường E và điện thế V tại điểm M nằm BÊN TRONG quả cầu, cách tâm r = 5 cm lần lượt là:",
        options: ["E = 7200 V/m; V = 360 V", "E = 0; V = 180 V", "E = 0; V = 0", "E = 1800 V/m; V = 180 V"],
        correct: 1,
        mentalModel: "Bên trong vật dẫn cân bằng tĩnh điện thì E = 0, nhưng cả khối là vật đẳng thế nên V_trong = V_vỏ = kQ/R ≠ 0!",
        steps: [
          `Do r = 5 cm < R = 10 cm, điểm M nằm hoàn toàn BÊN TRONG quả cầu kim loại cân bằng tĩnh điện ⇒ <b>E_M = 0 V/m</b>.`,
          `Điện thế bên trong vật dẫn bằng điện thế bề mặt (với R = 0,10 m):${SOLEQ(`V_M = V_vỏ = ${FR("k·Q", "R")} = ${FR("9·10⁹ · 2·10⁻⁹", "0,10")} = 180 V`)}`
        ],
        trapAnalysis: [
          "Chọn E = 0; V = 0: sai lầm kinh điển tưởng nhầm E = 0 suy ra V = 0!",
          "Chọn 7200 V/m; 360 V: thay nhầm r = 5 cm vào công thức điện tích điểm kQ/r²!"
        ],
        quickTip: "Trong kim loại: E = 0 ngay lập tức, nhưng V giữ nguyên bằng kQ/R!"
      },
      {
        id: "MT2-2",
        slideId: "S2-2",
        typeLabel: "Kiểu 2: Nối hai quả cầu bằng dây dẫn (Đề 20241)",
        formulaOrigin: `Từ <b>Slide 2.2</b> — Khi nối dây hai quả cầu dẫn đặt xa nhau, điện tích dịch chuyển tới khi đẳng thế (V'₁ = V'₂ = V_chung) kết hợp bảo toàn điện tích Q = q₁ + q₂: ${SOLEQ(`V_chung = ${FR("k(q₁ + q₂)", "R₁ + R₂")}`)}`,
        question: "Hai quả cầu kim loại bán kính R₁ = 4 cm và R₂ = 8 cm đặt rất xa nhau trong không khí, mang điện tích ban đầu q₁ = +0,6 nC và q₂ = +1,2 nC. Nối hai quả cầu bằng một dây dẫn mảnh. Điện thế chung của hệ sau khi cân bằng là:",
        options: ["90 V", "135 V", "270 V", "67,5 V"],
        correct: 1,
        mentalModel: "Khi nối dây, điện tích dồn cho đến khi V₁' = V₂' = V_chung; bảo toàn tổng điện tích q₁' + q₂' = q₁ + q₂.",
        steps: [
          `Tổng điện tích bảo toàn của hệ hai quả cầu:<br/>Q = q₁ + q₂ = 0,6 + 1,2 = 1,8 nC = 1,8·10⁻⁹ C.`,
          `Tổng bán kính: R₁ + R₂ = 0,04 + 0,08 = 0,12 m.<br/>Tính điện thế chung sau cân bằng:${SOLEQ(`V_chung = ${FR("k(q₁ + q₂)", "R₁ + R₂")} = ${FR("9·10⁹ · 1,8·10⁻⁹", "0,12")} = 135 V`)}`
        ],
        trapAnalysis: [
          "Chọn 270 V hoặc 67,5 V: tính sai hiệu số hoặc trung bình cộng hai điện thế ban đầu V = (V₁ + V₂)/2 — KHÔNG ĐÚNG vì hai cầu khác bán kính!"
        ],
        quickTip: "Công thức giải nhanh Nối dây 2 quả cầu xa nhau: V_chung = k(q₁ + q₂) / (R₁ + R₂)!"
      },
      {
        id: "MT2-3",
        slideId: "S2-2",
        typeLabel: "Kiểu 3: Điện hưởng toàn phần & Vỏ cầu NỐI ĐẤT",
        formulaOrigin: `Từ <b>Slide 2.2</b> — Định lý Faraday (điện hưởng toàn phần) cho mặt Gauss trong thành vỏ kim loại (E = 0 ⇒ ∑q_in = 0) kết hợp điều kiện nối đất giữ V_vỏ = 0.`,
        question: "Đặt điện tích điểm +q tại tâm một vỏ cầu kim loại rỗng có bán kính trong R₁, bán kính ngoài R₂ đặt trong không khí, với mặt ngoài vỏ cầu ĐƯỢC NỐI ĐẤT. Điện tích cảm ứng trên mặt trong và mặt ngoài của vỏ cầu lần lượt bằng:",
        options: ["Trong −q; Ngoài +q", "Trong −q; Ngoài 0", "Trong +q; Ngoài −q", "Trong 0; Ngoài −q"],
        correct: 1,
        mentalModel: "Gauss trong bề dày vỏ ép q_trong = −q bất chấp nối đất; còn dây nối đất trung hòa sạch điện tích mặt ngoài về 0.",
        steps: [
          `Xét mặt cầu Gauss nằm sâu trong phần thành kim loại của vỏ cầu (E = 0):<br/>q + q_trong = 0 ⇒ <b>q_trong = −q</b>.`,
          `Do mặt ngoài được NỐI ĐẤT (đẳng thế V = 0 V), điện tích +q hưởng ứng trên mặt ngoài trung hòa hoàn toàn xuống đất ⇒ <b>q_ngoài = 0</b>.`
        ],
        trapAnalysis: [
          "Chọn Trong −q; Ngoài +q: quên dữ kiện vỏ cầu đã được NỐI ĐẤT (đáp án A chỉ đúng khi vỏ cô lập trung hòa)."
        ],
        quickTip: "Hễ đọc thấy vỏ bọc 'NỐI ĐẤT': mặt ngoài = 0 ngay lập tức, mặt trong vẫn = −q!"
      },
      {
        id: "MT2-4",
        slideId: "S2-4",
        typeLabel: "Kiểu 4: Liên hệ Năng lượng W và Hiệu điện thế U",
        formulaOrigin: `Từ <b>Slide 2.4</b> — Khi điện dung C không đổi, năng lượng điện trường tụ điện phụ thuộc bậc hai vào hiệu điện thế: ${SOLEQ(`W = ${FR("1", "2")}C·U²`)}`,
        question: "Một tụ điện có điện dung C không đổi. Nếu muốn năng lượng điện trường dự trữ trong tụ tăng gấp 2 lần thì hiệu điện thế giữa hai bản tụ phải tăng lên bao nhiêu lần?",
        options: ["2 lần", "4 lần", "√2 lần", "Không đổi"],
        correct: 2,
        mentalModel: "Khi C giữ nguyên, W = ½·C·U² tỉ lệ với bình phương của U ⇒ muốn W tăng k lần thì U chỉ tăng √k lần.",
        steps: [
          `Với điện dung C = const và W' = 2W:${SOLEQ(`${FR("1", "2")}C·(U')² = 2 · ${FR("1", "2")}C·U²  ⇒  (${FR("U'", "U")})² = 2  ⇒  U' = ${SQ("2")}·U`)}`
        ],
        trapAnalysis: [
          "Chọn 2 lần hoặc 4 lần: quên quan hệ bình phương U² hoặc nhầm C thay đổi."
        ],
        quickTip: "W ∝ U² (khi C cố định) ⇒ W tăng 2 lần thì U tăng √2 lần!"
      },
      {
        id: "MT2-5",
        slideId: "S2-4",
        typeLabel: "Kiểu 5: Tụ phẳng NGẮT NGUỒN rồi kéo 2 bản tụ ra xa (Đề 2025-1)",
        formulaOrigin: `Từ <b>Slide 2.4</b> — Tụ <b>NGẮT NGUỒN</b> ⇒ điện tích Q được cô lập (Q = const), do đó phải dùng công thức ${SOLEQ(`U = ${FR("Q", "C")}   ;     W = ${FR("Q²", "2C")}`)}`,
        question: "Một tụ điện phẳng không khí được nạp điện đến hiệu điện thế U₀ rồi NGẮT KHỎI NGUỒN. Sau đó kéo hai bản tụ ra xa nhau để khoảng cách d tăng gấp 2 lần. Chọn kết luận đúng về C, U và năng lượng W:",
        options: ["C giảm 2; U tăng 2; W tăng 2", "C giảm 2; U giảm 2; W giảm 2", "C giảm 2; U không đổi; W giảm 2", "C tăng 2; U giảm 2; W giảm 2"],
        correct: 0,
        mentalModel: "Ngắt khỏi nguồn ⇒ nhốt kín Q = const ⇒ phải dùng W = Q²/(2C) (tỉ lệ nghịch với C)!",
        steps: [
          `Tăng khoảng cách d lên 2 lần làm điện dung C = ${FR("ε₀S", "d")} <b>giảm 2 lần</b>.`,
          `Vì tụ đã ngắt khỏi nguồn nên điện tích Q = const ⇒ hiệu điện thế U = ${FR("Q", "C")} <b>tăng 2 lần</b>.`,
          `Áp dụng công thức năng lượng khi Q = const:${SOLEQ(`W = ${FR("Q²", "2C")}`)}Vì C ở mẫu giảm 2 lần nên W <b>tăng 2 lần</b> (tương ứng công kéo tách hai bản).`
        ],
        trapAnalysis: [
          "Chọn W giảm 2: bẫy cực nặng của sinh viên dùng nhầm W = ½CU² khi thấy C giảm!"
        ],
        quickTip: "NGẮT nguồn (ngắt dấu ngã ~ giống chữ Q) ⇒ Q = const ⇒ W = Q²/(2C)!"
      },
      {
        id: "MT2-6",
        slideId: "S2-3",
        typeLabel: "Kiểu 6: Ghép tụ nối tiếp & Tính áp phân bổ",
        formulaOrigin: `Từ <b>Slide 2.3</b> — Mạch tụ mắc nối tiếp: ${SOLEQ(`${FR("1", "C_b")} = ${FR("1", "C₁")} + ${FR("1", "C₂")}   ;     Q₁ = Q₂ = Q = C_b·U   ;     U₁ = ${FR("Q", "C₁")}`)}`,
        question: "Mắc nối tiếp hai tụ điện C₁ = 3 μF và C₂ = 6 μF vào hai cực nguồn điện một chiều có hiệu điện thế U = 60 V. Điện dung tương đương C_b và hiệu điện thế U₁ trên tụ C₁ là:",
        options: ["C_b = 9 μF; U₁ = 60 V", "C_b = 2 μF; U₁ = 40 V", "C_b = 2 μF; U₁ = 20 V", "C_b = 4,5 μF; U₁ = 30 V"],
        correct: 1,
        mentalModel: "Tụ mắc nối tiếp tính ngược điện trở: C_b = C₁C₂/(C₁+C₂); cả hai tụ đều có CÙNG điện tích Q = C_b·U.",
        steps: [
          `Tính điện dung tương đương đoạn mạch nối tiếp:${SOLEQ(`C_b = ${FR("C₁·C₂", "C₁ + C₂")} = ${FR("3 · 6", "3 + 6")} = 2 μF`)}`,
          `Tính điện tích chung trên hai tụ: Q₁ = Q₂ = Q = C_b·U = 2 · 60 = 120 μC.`,
          `Tính hiệu điện thế trên tụ C₁:${SOLEQ(`U₁ = ${FR("Q", "C₁")} = ${FR("120 μC", "3 μF")} = 40 V   (U₂ = 20 V)`)}`
        ],
        trapAnalysis: [
          "Chọn C_b = 9 μF: cộng thẳng như điện trở nối tiếp!",
          "Chọn U₁ = 20 V: nhầm tụ lớn chịu áp lớn — thật ra với tụ nối tiếp U tỉ lệ nghịch với C!"
        ],
        quickTip: "Tụ nối tiếp: tích trên tổng ⇒ tụ BÉ hơn gánh điện áp LỚN hơn!"
      }
    ]
  }
];
