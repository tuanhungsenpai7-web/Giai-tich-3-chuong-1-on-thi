// Offline textbook Physics-Math Formatter & Crisp SVG Helpers for PH1121 Master Platform
window.PH = window.PH || {};

function FR(num, den) {
  return `<span class="frac"><span class="num">${num}</span><span class="den">${den}</span></span>`;
}
function VC(sym) {
  return `<span class="vec">${sym}</span>`;
}
function SQ(expr) {
  return `<span class="sqrt"><span class="sqrt-rad">√</span><span class="sqrt-body">${expr}</span></span>`;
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
    // Render vector arrows and subscripts cleanly using native SVG baseline-shift (zero cumulative dy drift)
    b = b.replace(/([A-Za-zÀ-ỹ0])\u20D7_([A-Za-z0-9À-ỹαβ⊥∥']+)/g,
      '<tspan font-style="italic">$1</tspan><tspan dx="-0.56em" baseline-shift="super" font-size="0.70em">→</tspan><tspan dx="-0.08em" baseline-shift="sub" font-size="0.72em">$2</tspan>');
    b = b.replace(/([A-Za-zÀ-ỹ0])\u20D7/g,
      '<tspan font-style="italic">$1</tspan><tspan dx="-0.56em" baseline-shift="super" font-size="0.70em">→</tspan>');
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
    // Clean readable sqrt(expr) into seamless √bar
    t = t.replace(/√\(([^)]+)\)/g, '<span class="sqrt"><span class="sqrt-rad">√</span><span class="sqrt-body">$1</span></span>');
    parts[i] = t;
  }
  return parts.join("");
};
