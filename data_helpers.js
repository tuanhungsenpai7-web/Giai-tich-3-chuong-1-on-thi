// Offline textbook Physics-Math Formatter & Crisp SVG Helpers for PH1121 Master Platform
window.PH = window.PH || {};

const SQ_SVG = '<svg class="sqrt-svg" viewBox="0 0 13 22" preserveAspectRatio="none" aria-hidden="true"><path d="M1,12 L3.8,11 L6.8,19.8 L12,1.1 L13,1.1" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"/></svg>';

function FR(num, den) {
  return `<span class="frac"><span class="num">${num}</span><span class="den">${den}</span></span>`;
}
function VC(sym) {
  return `<span class="vec">${sym}</span>`;
}
function SQ(expr) {
  return `<span class="sqrt">${SQ_SVG}<span class="sqrt-body">${expr}</span></span>`;
}
function SOLEQ(html) {
  return `<div class="sol-eq">${html}</div>`;
}
function INT(lo, hi, expr) {
  return `<span class="integ"><span class="integ-sym">∫</span><span class="integ-lim"><span>${hi}</span><span>${lo}</span></span><span>${expr}</span></span>`;
}
function OINT(sub, expr) {
  return `<span class="integ"><span class="integ-sym">∮</span><span class="integ-lim"><span>&nbsp;</span><span>${sub}</span></span><span>${expr}</span></span>`;
}
function EQ(expr) {
  return `<div class="eq-box">${expr}</div>`;
}
function HERO(label, expr) {
  return `<div class="formula-hero"><div class="formula-hero-lbl">${label}</div><div style="font-family:var(--font-math);font-size:18px;line-height:1.95;">${expr}</div></div>`;
}
function THEOREM(title, stmtHtml, formulaHtml) {
  return `<div class="theorem-card"><div class="theorem-card-title">📜 ${title}</div><div class="theorem-stmt">${stmtHtml}</div>${formulaHtml ? EQ(formulaHtml) : ""}</div>`;
}
function SYMBOLS(rows) {
  return `<div class="derivation-box"><div class="derivation-title">🔤 Giải thích TỪNG KÍ TỰ &amp; Đơn vị chuẩn SI (Bắt buộc nhớ trước khi thay số)</div><table class="data-table"><thead><tr><th>Kí hiệu</th><th>Tên gọi &amp; Ý nghĩa vật lí</th><th>Đơn vị SI &amp; Lưu ý hay sai</th></tr></thead><tbody>${rows.map(r => `<tr><td><b><code>${r[0]}</code></b></td><td>${r[1]}</td><td>${r[2]}</td></tr>`).join("")}</tbody></table></div>`;
}
function GUIDE(problemTitle, whenToUse, steps) {
  return `<div class="solve-guide"><div class="solve-guide-title">🎯 Định lí này giải quyết bài tập gì? — ${problemTitle}</div><div>${whenToUse}</div><ol>${steps.map(s => `<li>${s}</li>`).join("")}</ol></div>`;
}
function MINDFLOW(steps) {
  return `<div class="mind-flow">${steps.map((s, i) => `
    <div class="mf-step">
      <div class="mf-step-badge">Bước ${i + 1}: ${s.title}</div>
      <div>${s.desc}</div>
    </div>
  `).join("")}</div>`;
}
function MIND(title, html) {
  return `<div class="callout callout-mind"><div class="callout-title">🧠 Mô hình tư duy: ${title}</div><div>${html}</div></div>`;
}
function TRICK(title, html) {
  return `<div class="callout callout-trick"><div class="callout-title">⚡ Mẹo nhớ siêu tốc: ${title}</div><div>${html}</div></div>`;
}
function TRAP(title, html) {
  return `<div class="callout callout-trap"><div class="callout-title">🚨 Bẫy đề thi HUST: ${title}</div><div>${html}</div></div>`;
}
function FIX(title, html) {
  return `<div class="callout callout-fix"><div class="callout-title">🛠️ Đính chính &amp; Lọc chuẩn PH1121: ${title}</div><div>${html}</div></div>`;
}
function EX(title, html) {
  return `<div class="callout callout-ex"><div class="callout-title">✍️ Ví dụ cầm tay chỉ việc: ${title}</div><div>${html}</div></div>`;
}

// Convert combining U+20D7 vectors and '_' subscripts cleanly inside SVG <text> without tofu boxes or literal underscores!
function cleanSvgText(inner) {
  return inner.replace(/<text([^>]*)>([\s\S]*?)<\/text>/gi, (_, attrs, body) => {
    let b = body;
    // Render vector arrows and subscripts cleanly using compact 0.58em arrows + native SVG baseline-shift
    b = b.replace(/([A-Za-zÀ-ỹ0])\u20D7_([A-Za-z0-9À-ỹαβ⊥∥']+)/g,
      '<tspan font-style="italic">$1</tspan><tspan dx="-0.60em" baseline-shift="super" font-size="0.58em">→</tspan><tspan dx="-0.02em" baseline-shift="sub" font-size="0.72em">$2</tspan>');
    b = b.replace(/([A-Za-zÀ-ỹ0])\u20D7/g,
      '<tspan font-style="italic">$1</tspan><tspan dx="-0.60em" baseline-shift="super" font-size="0.58em">→</tspan><tspan dx="0.06em"></tspan>');
    // Subscripts like E_O, E_⊥, v_d, r_tb, F_đ, χ_e inside SVG
    b = b.replace(/([A-Za-zα-ωΑ-ΩΦσρλμΔΩ0-9'\)])_([A-Za-z0-9À-ỹαβ⊥∥']+)(?=[^A-Za-z0-9À-ỹ_]|$)/g,
      '$1<tspan baseline-shift="sub" font-size="0.74em">$2</tspan>');
    return `<text${attrs}>${b}</text>`;
  });
}

function SVG(inner, width, height, caption) {
  const cleaned = cleanSvgText(inner);
  const capHtml = caption ? `<div class="svg-cap">${window.PH && window.PH.FMT ? window.PH.FMT(caption) : caption}</div>` : "";
  return `<div class="svg-wrap"><svg viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">${cleaned}</svg>${capHtml}</div>`;
}

// Automatically format physics symbols, vectors, subscripts, superscripts & clean math inside plain HTML strings
window.PH.FMT = function FMT(str) {
  if (!str || typeof str !== "string") return str || "";
  const parts = str.split(/(<\/?[a-zA-Z][a-zA-Z0-9-]*(?:\s[^>]*)?\/?>)/g);
  let inSvg = false;
  for (let i = 0; i < parts.length; i++) {
    if (i % 2 === 1) {
      const tag = parts[i].toLowerCase();
      if (tag.startsWith("<svg")) inSvg = true;
      else if (tag.startsWith("</svg")) inSvg = false;
      continue;
    }
    if (inSvg) continue;
    let t = parts[i];
    // Replace Windows-tofu Unicode characters cleanly first
    t = t.replace(/\u1D62/g, "<sub>i</sub>");
    t = t.replace(/\u27F6/g, "→");
    t = t.replace(/\u2130/g, '<span class="math-emf">ℰ</span>');
    // Integrals before general subscripting
    t = t.replace(/∮_([SC])/g, '<span class="integ"><span class="integ-sym">∮</span><span class="integ-lim"><span>&nbsp;</span><span>$1</span></span></span>');
    t = t.replace(/∮_\(([SC])\)/g, '<span class="integ"><span class="integ-sym">∮</span><span class="integ-lim"><span>&nbsp;</span><span>$1</span></span></span>');
    t = t.replace(/∫_\{([^}]+)\}\^\{([^}]+)\}/g, '<span class="integ"><span class="integ-sym">∫</span><span class="integ-lim"><span>$2</span><span>$1</span></span></span>');
    // Braced sub/superscripts like [sin α]_{-π/2}^{π/2}
    t = t.replace(/_\{([^}]+)\}/g, '<sub>$1</sub>');
    t = t.replace(/\^\{([^}]+)\}/g, '<sup>$1</sup>');
    // Vector WITH subscript (e.g. E⃗_trong, F⃗_đ, p⃗_m, 0⃗) BEFORE standalone vector or subscript!
    t = t.replace(/([A-Za-zÀ-ỹ0])\u20D7_([A-Za-z0-9À-ỹαβ⊥∥']+)(?=[^A-Za-z0-9À-ỹ_]|$)/g, '<span class="nowrap"><span class="vec">$1</span><sub>$2</sub></span>');
    // Standalone vector (letters AND 0⃗)
    t = t.replace(/([A-Za-zÀ-ỹ0])\u20D7/g, '<span class="vec">$1</span>');
    // Subscripts including primes q'_trong, multi-letter subscripts, Greek/math symbols
    t = t.replace(/([A-Za-zα-ωΑ-ΩΦσρλμΔΩ]'?)_([A-Za-z0-9À-ỹαβ⊥∥']+)(?=[^A-Za-z0-9À-ỹ_]|$)/g, '<span class="nowrap">$1<sub>$2</sub></span>');
    // Parenthesized superscripts like ^(3/2)
    t = t.replace(/\^\(([^)]+)\)/g, '<sup>$1</sup>');
    // Balanced sqrt(...) supporting nested parentheses like √(2eU / (m_e))
    while (/√\(/.test(t)) {
      const idx = t.indexOf("√(");
      let depth = 0, end = -1;
      for (let j = idx + 1; j < t.length; j++) {
        if (t[j] === "(") depth++;
        else if (t[j] === ")") { depth--; if (depth === 0) { end = j; break; } }
      }
      if (end < 0) break;
      const inner = t.slice(idx + 2, end);
      t = t.slice(0, idx) + `<span class="sqrt">${SQ_SVG}<span class="sqrt-body">${inner}</span></span>` + t.slice(end + 1);
    }
    parts[i] = t;
  }
  return parts.join("");
};

// Reference catalog mapping every slideId to its lecture source heading & foundational theorem
window.PH.LECTURE_META = {
  "S0-1": { label: "Slide 0.1 — Đơn vị SI & Hằng số HUST", origin: "Chuẩn hóa SI: 1 cm² = 10⁻⁴ m²; 1 mm² = 10⁻⁶ m²; 1 eV = 1,60·10⁻¹⁹ J; ε₀ = 8,86·10⁻¹² C²/(N·m²)." },
  "S0-2": { label: "Slide 0.2 — Phép cộng Véctơ & 3 Tích phân cơ bản", origin: "Tổng hợp véctơ hình bình hành và 3 tích phân nền tảng: cung tròn ∫cos α dα, thế x = a·tan α, và logarit ∫dr/r." },
  "S1-1": { label: "Slide 1.1 — Định luật Coulomb & Cân bằng điện tích", origin: "Định luật Coulomb: F = |q₁q₂|/(4πεε₀r²) kết hợp cân bằng cơ học T⃗ + P⃗ + F⃗ = 0⃗ và bảo toàn điện tích khi chạm cầu." },
  "S1-2": { label: "Slide 1.2 — Nguyên lý Chồng chất & Triệt tiêu E⃗", origin: "Nguyên lý chồng chất véctơ F⃗ = ∑F⃗ᵢ, E⃗ = ∑E⃗ᵢ; điều kiện triệt tiêu hai điện tích: cùng dấu nằm trong, trái dấu nằm ngoài gần |q| bé." },
  "S1-3": { label: "Slide 1.3 — Vật tích điện liên tục (Tích phân dq)", origin: "Chia nhỏ vật thành phần tử dq = λ dl = σ dS, triệt tiêu thành phần đối xứng rồi tích phân: E⃗ = ∫ dE⃗." },
  "S1-4": { label: "Slide 1.4 — Cường độ điện trường E⃗ & Đường sức", origin: "Định nghĩa E⃗ = F⃗/q₀ (độc lập q₀); đường sức dày → E lớn, xuôi chiều mũi tên → điện thế V giảm." },
  "S1-5": { label: "Slide 1.5 — Điện thông Φ_E, Φ_D & Định lý O–G", origin: "Thông lượng mặt hở Φ_E = E·S·cos(n⃗, E⃗); mặt kín O–G: Φ_D = ∮D⃗·dS⃗ = ∑q_trong và Φ_E = ∑q_trong/(εε₀)." },
  "S1-6": { label: "Slide 1.6 — Ứng dụng O–G: Mặt phẳng, Dây, Vỏ cầu & Cầu đặc", origin: "Chọn mặt kín Gauss đối xứng: D·S_Gauss = q_in ⇒ Phẳng E = σ/(2ε₀); Dây λ/(2πε₀r); Cầu đặc r≤R: D = ρr/3." },
  "S1-7": { label: "Slide 1.7 — Công lực điện, Mặt đẳng thế & E⃗ = −grad V", origin: "Trường thế tĩnh điện: ∮E⃗·dl⃗ = 0, A_MN = q(V_M − V_N), hệ thức liên hệ vi phân E_x = −∂V/∂x." },
  "S1-8": { label: "Slide 1.8 — Điện thế V & Chuyển động hạt trong điện trường", origin: "Chồng chất vô hướng V = ∑kqᵢ/(εrᵢ) giữ nguyên dấu qᵢ; đĩa tròn V₀ = σR/(2ε₀); định lý động năng ½mv² − ½mv₀² = |q|U." },
  "S2-1": { label: "Slide 2.1 — Vật dẫn cân bằng tĩnh điện (E_trong = 0, V ≠ 0)", origin: "Trong vật dẫn cân bằng: E⃗_trong = 0⃗, điện tích chỉ phân bố ở mặt ngoài và cả khối là vật đẳng thế V_trong = V_vỏ = kQ/R." },
  "S2-2": { label: "Slide 2.2 — Điện hưởng & Nối dây hai quả cầu", origin: "Vỏ bọc q cho q_trong = −q, q_ngoài = Q₀+q (= 0 nếu nối đất); nối dây 2 cầu cho V₁'=V₂' ⇒ chia điện theo bán kính qᵢ' ∝ Rᵢ." },
  "S2-3": { label: "Slide 2.3 — Tụ điện (Phẳng, Trụ, Cầu) & Ghép tụ", origin: "Quy trình 3 bước Gauss → U = ∫E dr → C = Q/U (C_phẳng = ε₀εS/d; C_trụ = 2πε₀εL/ln(R₂/R₁); C_cầu = 4πε₀εR₁R₂/(R₂−R₁))." },
  "S2-4": { label: "Slide 2.4 — Năng lượng tụ điện (Còn nguồn vs Ngắt nguồn)", origin: "W = ½CU² (dùng khi còn nguồn U = const) = Q²/(2C) (dùng khi ngắt nguồn Q = const); mật độ w_e = ½ε₀εE²." },
  "S3-1": { label: "Slide 3.1 — Dòng điện không đổi, Vận tốc trôi & Lực lạ", origin: "Vận tốc trôi v_d = I/(n|e|S), mật độ dòng J = I/S = σE và suất điện động nguồn lực lạ ℰ = ∮E⃗*·dl⃗." },
  "S3-2": { label: "Slide 3.2 — Định luật Biot–Savart–Laplace cho dây thẳng", origin: "Từ phần tử dB⃗ = (μ₀μ/4π)(I dl⃗×r⃗)/r³ suy ra dây hữu hạn B = [μ₀I/(4πh)](sinα₁+sinα₂) và dây vô tận H = I/(2πh)." },
  "S3-3": { label: "Slide 3.3 — Vòng dây tròn, Trục vòng dây & Cung tròn", origin: "Tích phân Biot–Savart quanh vòng tròn R: B_tâm = μ₀μNI/(2R), trên trục B(x) = μ₀μIR²/[2(R²+x²)^(3/2)], cung φ: B = μ₀Iφ/(4πR)." },
  "S3-4": { label: "Slide 3.4 — O–G Từ trường & Từ thông Φ_m", origin: "Đường sức từ khép kín ∮B⃗·dS⃗ = 0; từ thông Φ = NBS cos(n⃗, B⃗); thái dải dS = l dr cạnh dây thẳng cho Φ = [μ₀Il/(2π)] ln(r₂/r₁)." },
  "S3-5": { label: "Slide 3.5 — Định luật Ampere (Solenoid, Toroid, Dây trụ)", origin: "Định lý dòng toàn phần ∮H⃗·dl⃗ = ∑I_trong ⇒ Solenoid H = nI; Toroid H = NI/(2πR); Dây trụ r<R: H = Ir/(2πR²)." },
  "S3-6": { label: "Slide 3.6 — Lực Ampère, Hai dây // & Công quay khung", origin: "F⃗ = ∫I[dl⃗×B⃗]; lực giữa 2 dây // F/l = μ₀μI₁I₂/(2πd) (cùng chiều hút, ngược đẩy); công lực từ A_từ = I(Φ₂ − Φ₁)." },
  "S3-7": { label: "Slide 3.7 — Lực Lorentz, Cyclotron & Bộ lọc vận tốc", origin: "f⃗_L = q(v⃗×B⃗) luôn ⊥ v⃗ ⇒ A_L = 0; chuyển động tròn R = mv_⊥/(|q|B), T = 2πm/(|q|B), bước xoắn h = v_∥·T; lọc vận tốc v = E/B." }
};
