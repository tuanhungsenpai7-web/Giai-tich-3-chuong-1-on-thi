// Main Application Controller — Interactive Simulators with Live SVG Diagrams, Notebook Mode, Dark Mode & Textbook Math Formatter
(function () {
  const PH = window.PH || {};
  const FMT = PH.FMT || (s => s);
  const SLIDES = [...(PH.SLIDES_PART1 || []), ...(PH.SLIDES_PART2 || []), ...(PH.SLIDES_PART3 || [])];
  const EXERCISES = [...(PH.EXERCISES_PART1 || []), ...(PH.EXERCISES_PART2 || [])];
  const EXAMS = [...(PH.EXAMS_PART1 || []), ...(PH.EXAMS_PART2 || [])];

  const STORAGE_KEY = "ph1121_master_state_v2";
  let state = {
    tab: "lecture",
    darkMode: false,
    slideIdx: 0,
    visitedSlides: {},
    mtAnswers: {},
    mtChecked: {},
    exFilterChap: "all",
    exFilterPattern: "all",
    exSearch: "",
    exNotebookMode: false,
    activeExamId: null,
    examAnswers: {},
    examSubmitted: {},
    examSecondsLeft: 1800,
    examTimerHandle: null
  };

  function loadState() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
      if (saved.slideIdx >= 0 && saved.slideIdx < SLIDES.length) state.slideIdx = saved.slideIdx;
      if (saved.visitedSlides) state.visitedSlides = saved.visitedSlides;
      if (saved.mtAnswers) state.mtAnswers = saved.mtAnswers;
      if (saved.mtChecked) state.mtChecked = saved.mtChecked;
      if (saved.darkMode) state.darkMode = true;
    } catch (e) {}
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        slideIdx: state.slideIdx,
        visitedSlides: state.visitedSlides,
        mtAnswers: state.mtAnswers,
        mtChecked: state.mtChecked,
        darkMode: state.darkMode
      }));
    } catch (e) {}
  }

  function applyTheme() {
    document.body.classList.toggle("dark-mode", !!state.darkMode);
    const btn = document.getElementById("btn-toggle-theme");
    if (btn) {
      btn.innerHTML = state.darkMode
        ? `<span class="tool-ico">☀️</span><span class="tool-lbl"> Nền Sáng</span>`
        : `<span class="tool-ico">🌙</span><span class="tool-lbl"> Dịu Mắt</span>`;
    }
  }

  function closeSidebarDrawer() {
    const sb = document.getElementById("lecture-sidebar");
    const bd = document.getElementById("sidebar-backdrop");
    const tg = document.getElementById("btn-toggle-sidebar");
    if (sb) sb.classList.remove("mobile-open");
    if (bd) bd.classList.remove("open");
    if (tg) tg.setAttribute("aria-expanded", "false");
    document.body.classList.remove("drawer-locked");
  }

  function openSidebarDrawer() {
    const sb = document.getElementById("lecture-sidebar");
    const bd = document.getElementById("sidebar-backdrop");
    const tg = document.getElementById("btn-toggle-sidebar");
    if (sb) sb.classList.add("mobile-open");
    if (bd) bd.classList.add("open");
    if (tg) tg.setAttribute("aria-expanded", "true");
    document.body.classList.add("drawer-locked");
  }

  // ---------- Navigation ----------
  function switchTab(tabName) {
    state.tab = tabName;
    closeSidebarDrawer();
    document.querySelectorAll(".nav-tab").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.tab === tabName);
    });
    document.querySelectorAll(".view-panel").forEach(panel => {
      panel.classList.toggle("active", panel.id === "view-" + tabName);
    });
    if (tabName === "exercises") renderExercises();
    if (tabName === "exam") renderExamView();
    if (tabName === "cheatsheet") renderCheatSheet();
    if (typeof syncPrintUI === "function") syncPrintUI();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function jumpToSlide(slideId) {
    const idx = SLIDES.findIndex(s => s.id === slideId);
    if (idx !== -1) {
      state.slideIdx = idx;
      switchTab("lecture");
      renderLecture();
    }
  }

  function jumpToMiniTest(miniTestId) {
    const idx = SLIDES.findIndex(s => s.miniTestId === miniTestId);
    if (idx !== -1) {
      state.slideIdx = idx;
      switchTab("lecture");
      renderLecture();
    }
  }

  function jumpToExercise(exId) {
    state.exFilterChap = "all";
    state.exFilterPattern = "all";
    state.exSearch = exId;
    switchTab("exercises");
    setTimeout(() => {
      const el = document.getElementById("ex-card-" + exId);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 80);
  }

  window.PH_NAV = { jumpToSlide, jumpToMiniTest, jumpToExercise, switchTab };

  // ---------- Sidebar & Lecture Renderer ----------
  function renderSidebar() {
    const box = document.getElementById("slide-sidebar-list");
    if (!box) return;
    const totalSlides = SLIDES.length;
    const doneCount = Object.keys(state.visitedSlides).length;
    const pct = Math.round((doneCount / totalSlides) * 100);
    const totalEstMin = SLIDES.reduce((acc, s) => acc + (s.estMin || 5), 0);
    const remMin = SLIDES.reduce((acc, s) => acc + (state.visitedSlides[s.id] ? 0 : (s.estMin || 5)), 0);

    document.getElementById("progress-summary-txt").textContent =
      `Tiến độ: ${doneCount}/${totalSlides} slide (${pct}%) • Còn ~${remMin}/${totalEstMin} phút`;
    document.getElementById("progress-fill-bar").style.width = pct + "%";
    const mobPctEl = document.getElementById("mobile-toc-pct");
    if (mobPctEl) mobPctEl.textContent = `${pct}%`;

    const groups = [];
    const seenChap = {};
    SLIDES.forEach((s, i) => {
      if (!seenChap[s.chapterName]) {
        seenChap[s.chapterName] = { name: s.chapterName, chapter: s.chapter, firstIdx: i, items: [] };
        groups.push(seenChap[s.chapterName]);
      }
      seenChap[s.chapterName].items.push({ slide: s, idx: i });
    });

    const curSlide = SLIDES[state.slideIdx];
    const jumpBar = document.getElementById("chap-jump-bar");
    if (jumpBar) {
      const labels = { 0: "Chặng 0", 1: "Chương 1", 2: "Chương 2", 3: "Chương 3", 4: "Tổng kết" };
      jumpBar.innerHTML = groups.map(g => {
        const isAct = curSlide && curSlide.chapterName === g.name;
        const shortLbl = labels[g.chapter] || g.name;
        return `<button class="chap-jump-btn ${isAct ? "active" : ""}" data-jump-idx="${g.firstIdx}">${shortLbl}</button>`;
      }).join("");
      jumpBar.querySelectorAll(".chap-jump-btn").forEach(btn => {
        btn.addEventListener("click", () => {
          state.slideIdx = Number(btn.dataset.jumpIdx);
          closeSidebarDrawer();
          renderLecture();
          window.scrollTo({ top: 0, behavior: "smooth" });
        });
      });
    }

    box.innerHTML = groups.map(g => `
      <div class="chap-group">
        <div class="chap-label">${g.name}</div>
        ${g.items.map(({ slide, idx }) => {
          const isCur = idx === state.slideIdx;
          let badge = "";
          if (slide.isMiniTest && slide.questions) {
            const totalQ = slide.questions.length;
            const correctQ = slide.questions.filter(q => state.mtChecked[q.id] && state.mtAnswers[q.id] === q.correct).length;
            if (correctQ > 0) badge = `<span class="badge-done">${correctQ}/${totalQ}</span>`;
          } else if (state.visitedSlides[slide.id]) {
            badge = `<span class="badge-done">✓</span>`;
          }
          return `<button class="slide-nav-btn ${slide.isMiniTest ? "is-minitest" : ""} ${isCur ? "active" : ""}" data-slide-idx="${idx}">
            <span>${FMT(slide.title.replace(/^🎯 /, ""))}</span>
            ${badge}
          </button>`;
        }).join("")}
      </div>
    `).join("");

    box.querySelectorAll(".slide-nav-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        state.slideIdx = Number(btn.dataset.slideIdx);
        closeSidebarDrawer();
        renderLecture();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });

    const activeNav = box.querySelector(".slide-nav-btn.active");
    if (activeNav && typeof activeNav.scrollIntoView === "function" && window.innerWidth > 1020) {
      activeNav.scrollIntoView({ block: "nearest" });
    }
  }

  function buildMiniTestQuestionHtml(q, qi, totalQs, slide, opts = {}) {
    const isPrint = !!opts.print;
    const isChecked = isPrint ? !!opts.revealAnswers : !!state.mtChecked[q.id];
    const sel = isPrint ? (isChecked ? q.correct : undefined) : state.mtAnswers[q.id];
    const isRight = isChecked && sel === q.correct;
    const cardCls = isPrint
      ? (isChecked ? "print-q-solved" : "print-q-blank")
      : (isChecked ? (isRight ? "q-correct" : "q-wrong") : "");

    const optsHtml = q.options.map((opt, oi) => {
      const letter = String.fromCharCode(65 + oi);
      let cls = "";
      if (isChecked) {
        if (oi === q.correct) cls = "correct";
        else if (oi === sel) cls = "wrong";
      } else if (oi === sel) {
        cls = "selected";
      }
      if (isPrint) {
        return `<div class="opt-btn ${cls}"><b>${letter}.</b> <span>${FMT(opt)}</span></div>`;
      }
      return `<button class="opt-btn ${cls}" ${isChecked ? "disabled" : ""} onclick="window.PH_APP.answerMT('${q.id}', ${oi})">
        <b>${letter}.</b> <span>${FMT(opt)}</span>
      </button>`;
    }).join("");

    const mtSlideMap = {
      MT0: "S0-1", MT1A: "S1-2", MT1B: "S1-4", MT1C: "S1-6",
      MT1D: "S1-8", MT2: "S2-2", MT3A: "S3-3", MT3B: "S3-5", MT3C: "S3-7"
    };
    const metaMap = PH.LECTURE_META || {};
    const refSlideId = q.slideId || mtSlideMap[slide.miniTestId] || "S1-1";
    const refMeta = metaMap[refSlideId] || {};

    const explainHtml = isChecked ? `
      <div class="explain-panel">
        <div class="explain-section"><b>${isPrint ? `✅ ĐÁP ÁN ĐÚNG: ${String.fromCharCode(65 + q.correct)}` : (isRight ? "✅ CHÍNH XÁC!" : `❌ CHƯA ĐÚNG — Đáp án đúng là ${String.fromCharCode(65 + q.correct)}.`)}</b></div>
        <div class="exam-source-box">
          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:6px;margin-bottom:4px;">
            <b>📖 Trích xuất từ Bài giảng (${FMT(refMeta.label || refSlideId)}):</b>
            <button class="btn-deeplink" onclick="window.PH_NAV.jumpToSlide('${refSlideId}')">📖 Mở bài giảng (${refSlideId})</button>
          </div>
          <div>${FMT(q.formulaOrigin || refMeta.origin || "")}</div>
        </div>
        <div class="explain-section"><b>🧠 Mô hình tư duy:</b> ${FMT(q.mentalModel)}</div>
        <div class="explain-section"><b>📐 Các bước giải chi tiết:</b>
          <div class="sol-step-list" style="margin:6px 0;">
            ${q.steps.map((st, sIdx) => `<div class="sol-step-item"><span class="sol-step-num">Bước ${sIdx + 1}</span> ${FMT(st)}</div>`).join("")}
          </div>
        </div>
        ${q.trapAnalysis && q.trapAnalysis.length ? `
        <div class="explain-section"><b>🚨 Vì sao các đáp án kia là bẫy?</b>
          <ul class="trap-list">${q.trapAnalysis.map(t => `<li>${FMT(t)}</li>`).join("")}</ul>
        </div>` : ""}
        <div class="explain-section" style="color:var(--emerald);"><b>⚡ Mẹo thi thật:</b> ${FMT(q.quickTip)}</div>
      </div>
    ` : "";

    const stemHtml = `
      <div class="q-header">
        <span class="q-num">Câu ${qi + 1}/${totalQs}</span>
        <span class="q-type-pill">${FMT(q.typeLabel)}</span>
      </div>
      <div class="q-text">${FMT(q.question)}</div>
      <div class="opts-grid">${optsHtml}</div>
    `;

    return `
      <div class="q-card ${cardCls}">
        ${isPrint ? `<div class="print-q-stem">${stemHtml}</div>` : stemHtml}
        ${explainHtml}
      </div>
    `;
  }

  function renderMiniTestBody(slide) {
    const qs = slide.questions || [];
    const checkedCount = qs.filter(q => state.mtChecked[q.id]).length;
    const correctCount = qs.filter(q => state.mtChecked[q.id] && state.mtAnswers[q.id] === q.correct).length;

    const topBar = `
      <div class="callout callout-mind">
        <div class="callout-title">🎯 Mục tiêu Mini-Test: Thành thạo TẤT CẢ các kiểu hỏi có thể ra trong đề thi thật PH1121</div>
        <div>Chọn đáp án từng câu để xem ngay: <b>Tư duy giải chi tiết</b>, <b>Phân tích bẫy của 3 đáp án sai</b>, và <b>Mẹo chọn nhanh &lt; 20 giây</b>.
        <br/>Tiến độ phần này: <b>${correctCount}/${qs.length} câu đúng</b> (đã kiểm tra ${checkedCount}/${qs.length} câu).
        ${checkedCount > 0 ? `<button class="btn btn-sm" style="margin-left:10px;" onclick="window.PH_APP.resetMiniTest('${slide.id}')">🔄 Làm lại Mini-Test này</button>` : ""}</div>
      </div>
    `;

    const cards = qs.map((q, qi) => buildMiniTestQuestionHtml(q, qi, qs.length, slide)).join("");
    return topBar + cards;
  }

  function renderLecture() {
    const slide = SLIDES[state.slideIdx];
    if (!slide) return;
    state.visitedSlides[slide.id] = true;
    saveState();
    renderSidebar();

    const exBadges = (slide.exRefs || []).map(id =>
      `<button class="tag tag-ex" onclick="window.PH_NAV.jumpToExercise('${id}')" title="Xem bài tập ${id} có hình & lời giải chép vở">📝 BT ${id}</button>`
    ).join("");

    document.getElementById("slide-top-area").innerHTML = `
      <div style="flex:1;">
        <div class="slide-meta">
          <span class="tag tag-ch">${slide.chapterName}</span>
          <span class="tag tag-time">⏱ ~${slide.estMin || 6} phút</span>
          ${slide.isMiniTest ? `<span class="tag tag-mt">🎯 Mini-Test Sát Đề Thật</span>` : ""}
          ${exBadges}
        </div>
        <h2 class="slide-title">${FMT(slide.title)}</h2>
        <p class="slide-subtitle">${FMT(slide.subtitle)}</p>
      </div>
      <div style="font-size:13px;font-weight:700;color:var(--ink-muted);">
        Slide ${state.slideIdx + 1} / ${SLIDES.length}
      </div>
    `;

    const bodyEl = document.getElementById("slide-body-area");
    if (slide.isMiniTest) {
      bodyEl.innerHTML = renderMiniTestBody(slide);
    } else {
      bodyEl.innerHTML = FMT(slide.content || "");
      bindSimulators(bodyEl);
    }

    document.getElementById("btn-prev-slide").disabled = state.slideIdx === 0;
    document.getElementById("btn-next-slide").disabled = state.slideIdx === SLIDES.length - 1;

    const mobLabel = document.getElementById("mobile-toc-label");
    const mobSub = document.getElementById("mobile-toc-sub");
    const mobPrev = document.getElementById("btn-mob-prev");
    const mobNext = document.getElementById("btn-mob-next");
    if (mobLabel) mobLabel.innerHTML = FMT(slide.title.replace(/^🎯 /, ""));
    if (mobSub) mobSub.textContent = `Slide ${state.slideIdx + 1}/${SLIDES.length} · ${slide.chapterName}`;
    if (mobPrev) mobPrev.disabled = state.slideIdx === 0;
    if (mobNext) mobNext.disabled = state.slideIdx === SLIDES.length - 1;
  }

  // ---------- Interactive Physics Simulators with Live SVG Diagrams ----------
  function bindSimulators(root) {
    // 1. Coulomb / E=0 Live SVG Simulator
    if (root.querySelector('[data-sim="coulomb-eq"]')) {
      const q1El = root.querySelector("#sim-q1"), q2El = root.querySelector("#sim-q2"), aEl = root.querySelector("#sim-a");
      const update = () => {
        const q1 = Number(q1El.value), q2 = Number(q2El.value), a = Number(aEl.value);
        root.querySelector("#sim-q1-val").textContent = (q1 >= 0 ? "+" : "") + q1;
        root.querySelector("#sim-q2-val").textContent = (q2 >= 0 ? "+" : "") + q2;
        root.querySelector("#sim-a-val").textContent = a;
        const out = root.querySelector("#sim-coulomb-out");
        const canvas = root.querySelector("#sim-coulomb-svg");

        let x1 = 180, x2 = 340, xM = null, zoneNote = "";
        if (q1 === 0 || q2 === 0) {
          out.innerHTML = "⚠️ Cần cả q₁ và q₂ khác 0.";
          canvas.innerHTML = "";
          return;
        }
        const same = q1 * q2 > 0;
        const abs1 = Math.abs(q1), abs2 = Math.abs(q2), ratio = Math.sqrt(abs1 / abs2);
        if (same) {
          const r1 = (ratio / (1 + ratio)) * a, r2 = a - r1;
          xM = x1 + (r1 / a) * (x2 - x1);
          zoneNote = `CÙNG DẤU ⇒ M nằm TRONG, cách q₁ ${r1.toFixed(1)} cm, cách q₂ ${r2.toFixed(1)} cm`;
          out.innerHTML = FMT(`✅ <b>q₁, q₂ CÙNG DẤU</b> → M nằm <b>BÊN TRONG</b> đoạn nối, gần điện tích bé hơn.<br/><code>r₁/r₂ = √(${abs1}/${abs2}) = ${ratio.toFixed(2)}</code> ⇒ <b>cách q₁ đoạn ${r1.toFixed(2)} cm</b>, cách q₂ <b>${r2.toFixed(2)} cm</b>.`);
        } else if (abs1 === abs2) {
          zoneNote = `ĐỐI NHAU (|q₁|=|q₂|) ⇒ Không có điểm E = 0 hữu hạn`;
          out.innerHTML = `⚠️ <b>|q₁| = |q₂| trái dấu</b> → Không có điểm cân bằng hữu hạn.`;
        } else {
          const nearQ1 = abs1 < abs2;
          const rS = nearQ1 ? a / (Math.sqrt(abs2 / abs1) - 1) : a / (Math.sqrt(abs1 / abs2) - 1);
          const span = x2 - x1;
          const rawX = nearQ1 ? x1 - Math.min(130, (rS / a) * span) : x2 + Math.min(130, (rS / a) * span);
          xM = Math.max(30, Math.min(490, rawX));
          zoneNote = `TRÁI DẤU ⇒ M nằm NGOÀI về phía ${nearQ1 ? "q₁" : "q₂"} (cách ${rS.toFixed(1)} cm)`;
          out.innerHTML = `✅ <b>q₁, q₂ TRÁI DẤU</b> → M nằm <b>BÊN NGOÀI</b>, gần <b>${nearQ1 ? "q₁" : "q₂"}</b> hơn: cách ${nearQ1 ? "q₁" : "q₂"} <b>${rS.toFixed(2)} cm</b> và cách bên kia <b>${(rS + a).toFixed(2)} cm</b>.`;
        }
        const c1 = q1 > 0 ? "#dc2626" : "#2563eb", c2 = q2 > 0 ? "#dc2626" : "#2563eb";
        canvas.innerHTML = `<svg viewBox="0 0 520 92" width="520" height="92" xmlns="http://www.w3.org/2000/svg">
          <line x1="20" y1="48" x2="500" y2="48" stroke="#94a3b8" stroke-width="2"/>
          <circle cx="${x1}" cy="48" r="13" fill="${c1}" opacity="0.2" stroke="${c1}" stroke-width="2"/>
          <text x="${x1}" y="52" text-anchor="middle" font-size="11" font-weight="800" fill="${c1}">${q1 > 0 ? "+" : ""}${q1}</text>
          <text x="${x1}" y="76" text-anchor="middle" font-size="11" font-weight="700">q₁</text>
          <circle cx="${x2}" cy="48" r="13" fill="${c2}" opacity="0.2" stroke="${c2}" stroke-width="2"/>
          <text x="${x2}" y="52" text-anchor="middle" font-size="11" font-weight="800" fill="${c2}">${q2 > 0 ? "+" : ""}${q2}</text>
          <text x="${x2}" y="76" text-anchor="middle" font-size="11" font-weight="700">q₂</text>
          ${xM !== null ? `<circle cx="${xM}" cy="48" r="6" fill="#059669"/><line x1="${xM}" y1="48" x2="${xM - 28}" y2="48" stroke="#059669" stroke-width="2.5"/><line x1="${xM}" y1="48" x2="${xM + 28}" y2="48" stroke="#dc2626" stroke-width="2.5"/><text x="${xM}" y="24" text-anchor="middle" font-size="11" font-weight="800" fill="#059669">M (E=0)</text>` : ""}
          <text x="260" y="88" text-anchor="middle" font-size="11" font-weight="700" fill="#1e40af">${zoneNote}</text>
        </svg>`;
      };
      [q1El, q2El, aEl].forEach(el => el.addEventListener("input", update));
      update();
    }

    // 2. Sphere O-G Live E(r) & V(r) Graph Plotter
    if (root.querySelector('[data-sim="sphere-og"]')) {
      const typeEl = root.querySelector("#sim-sp-type"), REl = root.querySelector("#sim-sp-R"), rEl = root.querySelector("#sim-sp-r"), QEl = root.querySelector("#sim-sp-Q");
      const update = () => {
        const t = typeEl.value, Rcm = Number(REl.value), rcm = Number(rEl.value), QnC = Number(QEl.value);
        root.querySelector("#sim-sp-type-lbl").textContent = t === "shell" ? "Vỏ cầu / Kim loại" : "Quả cầu đặc";
        root.querySelector("#sim-sp-R-val").textContent = Rcm;
        root.querySelector("#sim-sp-r-val").textContent = rcm;
        root.querySelector("#sim-sp-Q-val").textContent = QnC;
        const R = Rcm / 100, r = rcm / 100, Q = QnC * 1e-9, k = 9e9;
        let E = 0, V = 0, zone = "";
        if (rcm < Rcm) {
          zone = `BÊN TRONG (r = ${rcm} cm &lt; R = ${Rcm} cm)`;
          if (t === "shell") { E = 0; V = k * Q / R; }
          else { E = k * Q * r / Math.pow(R, 3); V = (k * Q / (2 * R)) * (3 - (r * r) / (R * R)); }
        } else if (rcm === Rcm) {
          zone = `TRÊN BỀ MẶT (r = R = ${Rcm} cm)`; E = k * Q / (R * R); V = k * Q / R;
        } else {
          zone = `BÊN NGOÀI (r = ${rcm} cm &gt; R = ${Rcm} cm)`; E = k * Q / (r * r); V = k * Q / r;
        }
        root.querySelector("#sim-sp-out").innerHTML = `${zone}<br/>• <b>E = ${E.toFixed(1)} V/m</b> | • <b>V = ${V.toFixed(1)} V</b>`;

        const xMax = 30;
        const rxPx = 45 + (Rcm / xMax) * 430;
        const curX = 45 + (rcm / xMax) * 430;
        let pathE = "", pathV = "";
        const Emax = k * Q / (R * R);
        const Vmax = t === "shell" ? k * Q / R : 1.5 * k * Q / R;
        for (let rr = 0; rr <= 30; rr += 1) {
          const px = 45 + (rr / xMax) * 430;
          const rM = rr / 100;
          let eVal = 0, vVal = 0;
          if (rr < Rcm) {
            eVal = t === "shell" ? 0 : k * Q * rM / Math.pow(R, 3);
            vVal = t === "shell" ? k * Q / R : (k * Q / (2 * R)) * (3 - (rM * rM) / (R * R));
          } else {
            eVal = k * Q / (rM * rM);
            vVal = k * Q / rM;
          }
          const yE = 115 - Math.min(85, (eVal / Emax) * 75);
          const yV = 115 - Math.min(85, (vVal / Vmax) * 75);
          pathE += (rr === 0 ? "M" : "L") + ` ${px.toFixed(1)} ${yE.toFixed(1)}`;
          pathV += (rr === 0 ? "M" : "L") + ` ${px.toFixed(1)} ${yV.toFixed(1)}`;
        }
        root.querySelector("#sim-sp-svg").innerHTML = `<svg viewBox="0 0 510 140" width="510" height="140" xmlns="http://www.w3.org/2000/svg">
          <line x1="45" y1="115" x2="490" y2="115" stroke="#475569" stroke-width="1.5"/>
          <line x1="45" y1="115" x2="45" y2="16" stroke="#475569" stroke-width="1.5"/>
          <line x1="${rxPx}" y1="20" x2="${rxPx}" y2="115" stroke="#94a3b8" stroke-dasharray="4,2"/>
          <text x="${rxPx}" y="130" text-anchor="middle" font-size="11" font-weight="700">R=${Rcm}</text>
          <path d="${pathE}" fill="none" stroke="#dc2626" stroke-width="2.5"/>
          <path d="${pathV}" fill="none" stroke="#2563eb" stroke-width="2.5" stroke-dasharray="5,2"/>
          <line x1="${curX}" y1="20" x2="${curX}" y2="115" stroke="#059669" stroke-width="1.5"/>
          <circle cx="${curX}" cy="${115 - Math.min(85, (E / Emax) * 75)}" r="4.5" fill="#dc2626"/>
          <circle cx="${curX}" cy="${115 - Math.min(85, (V / Vmax) * 75)}" r="4.5" fill="#2563eb"/>
          <text x="65" y="26" font-size="11" font-weight="700" fill="#dc2626">— E(r)</text>
          <text x="125" y="26" font-size="11" font-weight="700" fill="#2563eb">-- V(r)</text>
          <text x="${curX}" y="14" text-anchor="middle" font-size="10.5" font-weight="800" fill="#059669">r=${rcm}cm</text>
        </svg>`;
      };
      [typeEl, REl, rEl, QEl].forEach(el => el.addEventListener("input", update));
      update();
    }

    // 3. Capacitor Simulator
    if (root.querySelector('[data-sim="capacitor-calc"]')) {
      const c1El = root.querySelector("#sim-c1"), c2El = root.querySelector("#sim-c2"), uEl = root.querySelector("#sim-cu");
      const update = () => {
        const c1 = Number(c1El.value), c2 = Number(c2El.value), U = Number(uEl.value);
        root.querySelector("#sim-c1-val").textContent = c1;
        root.querySelector("#sim-c2-val").textContent = c2;
        root.querySelector("#sim-cu-val").textContent = U;
        const cSer = (c1 * c2) / (c1 + c2), qSer = cSer * U, wSer = 0.5 * cSer * 1e-6 * U * U;
        const cPar = c1 + c2, wPar = 0.5 * cPar * 1e-6 * U * U;
        root.querySelector("#sim-cap-out").innerHTML = `
          <b>1. NỐI TIẾP:</b> C<sub>b</sub> = ${cSer.toFixed(2)} μF | Q₁=Q₂=${qSer.toFixed(1)} μC | U₁=${(qSer/c1).toFixed(1)}V, U₂=${(qSer/c2).toFixed(1)}V | W = ${(wSer*1000).toFixed(2)} mJ.<br/>
          <b>2. SONG SONG:</b> C<sub>b</sub> = ${cPar} μF | U₁=U₂=${U} V | Q₁=${c1*U} μC, Q₂=${c2*U} μC | W = ${(wPar*1000).toFixed(2)} mJ.
        `;
      };
      [c1El, c2El, uEl].forEach(el => el.addEventListener("input", update));
      update();
    }

    // 4. Magnetic Field Live SVG Simulator
    if (root.querySelector('[data-sim="mag-field"]')) {
      const modeEl = root.querySelector("#sim-mag-mode"), i1El = root.querySelector("#sim-mi1"), i2El = root.querySelector("#sim-mi2"), dEl = root.querySelector("#sim-md");
      const update = () => {
        const m = modeEl.value, I1 = Number(i1El.value), I2 = Number(i2El.value), dcm = Number(dEl.value);
        root.querySelector("#sim-mi1-val").textContent = I1;
        root.querySelector("#sim-mi2-val").textContent = I2;
        root.querySelector("#sim-md-val").textContent = dcm;
        const d = dcm / 100, mu0 = 4 * 3.14 * 1e-7;
        const out = root.querySelector("#sim-mag-out"), canvas = root.querySelector("#sim-mag-svg");
        if (m === "wires") {
          const r = d / 2, B1 = 2e-7 * I1 / r, B2s = 2e-7 * I2 / r, Bnet = Math.abs(B1 - B2s);
          const same = I2 > 0;
          out.innerHTML = `${same ? "CÙNG CHIỀU ⇒ hai dây HÚT nhau; ở giữa TRIỆT TIÊU bớt" : (I2 < 0 ? "NGƯỢC CHIỀU ⇒ hai dây ĐẨY nhau; ở giữa CỘNG DỒN" : "I₂ = 0")}.<br/>Khoảng cách tới điểm giữa: ${(dcm/2).toFixed(1)} cm ⇒ <b>B<sub>giữa</sub> = ${(Bnet*1e5).toFixed(2)}·10⁻⁵ T</b>.`;
          canvas.innerHTML = `<svg viewBox="0 0 420 84" width="420" height="84" xmlns="http://www.w3.org/2000/svg">
            <circle cx="95" cy="44" r="12" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/><text x="95" y="48" text-anchor="middle" font-weight="800" fill="#dc2626">•</text>
            <circle cx="325" cy="44" r="12" fill="${same ? "#fee2e2" : "#dbeafe"}" stroke="${same ? "#dc2626" : "#2563eb"}" stroke-width="2"/><text x="325" y="48" text-anchor="middle" font-weight="800" fill="${same ? "#dc2626" : "#2563eb"}">${same ? "•" : (I2 < 0 ? "×" : "0")}</text>
            <line x1="107" y1="44" x2="313" y2="44" stroke="#94a3b8" stroke-dasharray="3,2"/><circle cx="210" cy="44" r="4" fill="#059669"/>
            <text x="95" y="72" text-anchor="middle" font-size="11">I₁ = ${I1}A</text><text x="325" y="72" text-anchor="middle" font-size="11">I₂ = ${I2}A</text>
            <text x="210" y="25" text-anchor="middle" font-size="11.5" font-weight="800" fill="#059669">B<tspan baseline-shift="sub" font-size="0.74em">giữa</tspan> = ${(Bnet*1e5).toFixed(2)}·10⁻⁵ T</text>
          </svg>`;
        } else if (m === "loop") {
          const B = mu0 * I1 / (2 * d);
          out.innerHTML = `Tâm vòng tròn R = ${dcm} cm, I = ${I1} A ⇒ <b>B = ${(B*1e5).toFixed(2)}·10⁻⁵ T</b>.`;
          canvas.innerHTML = `<svg viewBox="0 0 420 84" width="420" height="84" xmlns="http://www.w3.org/2000/svg"><circle cx="170" cy="42" r="28" fill="none" stroke="#dc2626" stroke-width="3"/><circle cx="170" cy="42" r="3" fill="#059669"/><text x="235" y="46" font-size="12" font-weight="800" fill="#1d4ed8">B<tspan baseline-shift="sub" font-size="0.74em">tâm</tspan> = ${(B*1e5).toFixed(2)}·10⁻⁵ T</text></svg>`;
        } else {
          const B = mu0 * (1000 / d) * I1;
          out.innerHTML = `Solenoid dài l = ${dcm} cm, N = 1 000 vòng, I = ${I1} A ⇒ <b>B = ${(B*1e3).toFixed(2)} mT</b>.`;
          canvas.innerHTML = `<svg viewBox="0 0 420 84" width="420" height="84" xmlns="http://www.w3.org/2000/svg"><rect x="70" y="22" width="160" height="40" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/><line x1="50" y1="42" x2="250" y2="42" stroke="#dc2626" stroke-width="2.5"/><text x="270" y="46" font-size="12" font-weight="800" fill="#1d4ed8">B = ${(B*1e3).toFixed(2)} mT</text></svg>`;
        }
      };
      [modeEl, i1El, i2El, dEl].forEach(el => el.addEventListener("input", update));
      update();
    }

    // 5. Lorentz Cyclotron Live SVG Visualizer
    if (root.querySelector('[data-sim="lorentz-cyc"]')) {
      const pEl = root.querySelector("#sim-lor-part"), bEl = root.querySelector("#sim-lor-B"), vEl = root.querySelector("#sim-lor-v");
      const update = () => {
        const part = pEl.value, B = Number(bEl.value), vM = Number(vEl.value);
        root.querySelector("#sim-lor-B-val").textContent = B.toFixed(1);
        root.querySelector("#sim-lor-v-val").textContent = vM.toFixed(1);
        const m = part === "proton" ? 1.67e-27 : 9.1e-31, q = 1.60e-19, v = vM * 1e6;
        const fL = q * v * B, R = (m * v) / (q * B), freq = (q * B) / (2 * 3.14 * m);
        root.querySelector("#sim-lor-out").innerHTML = `
          • <b>Lực Lorentz:</b> f<sub>L</sub> = ${(fL*1e13).toFixed(2)}·10⁻¹³ N | <b>Công = 0 J!</b><br/>
          • <b>Bán kính R = </b><b>${R < 0.01 ? (R*1000).toFixed(3) + " mm" : (R*100).toFixed(2) + " cm"}</b> | <b>Tần số Cyclotron f = ${freq >= 1e9 ? (freq/1e9).toFixed(2) + " GHz" : (freq/1e6).toFixed(1) + " MHz"}</b>
        `;
        const pxR = Math.max(14, Math.min(44, 16 + (vM / B) * 2.5));
        root.querySelector("#sim-lor-svg").innerHTML = `<svg viewBox="0 0 420 105" width="420" height="105" xmlns="http://www.w3.org/2000/svg">
          <circle cx="155" cy="52" r="${pxR}" fill="none" stroke="#2563eb" stroke-width="2.5" stroke-dasharray="4,2"/>
          <circle cx="${155 + pxR}" cy="52" r="5" fill="#dc2626"/>
          <line x1="${155 + pxR}" y1="52" x2="${155 + pxR}" y2="20" stroke="#dc2626" stroke-width="2"/><text x="${162 + pxR}" y="28" font-size="11" font-weight="700" fill="#dc2626"><tspan font-style="italic">v</tspan><tspan dx="-0.5em" baseline-shift="super" font-size="8">→</tspan></text>
          <line x1="${155 + pxR}" y1="52" x2="${155 + pxR - 22}" y2="52" stroke="#059669" stroke-width="2.5"/><text x="${155 + pxR - 28}" y="42" font-size="10.5" font-weight="700" fill="#059669"><tspan font-style="italic">f</tspan><tspan dx="-0.45em" baseline-shift="super" font-size="8">→</tspan><tspan dx="-0.08em" baseline-shift="sub" font-size="8">L</tspan></text>
          <text x="270" y="45" font-size="11.5" font-weight="700" fill="#1e40af">R tỉ lệ thuận v/B</text>
          <text x="270" y="66" font-size="11.5" font-weight="700" fill="#059669">f KHÔNG phụ thuộc v!</text>
        </svg>`;
      };
      [pEl, bEl, vEl].forEach(el => el.addEventListener("input", update));
      update();
    }
  }

  // ---------- 44 Exercises View (with SVGs + Formal Submission Proofs + Notebook Mode) ----------
  function getFilteredExercises() {
    const q = (state.exSearch || "").trim().toLowerCase();
    return EXERCISES.filter(e => {
      if (state.exFilterChap !== "all" && String(e.chapter) !== String(state.exFilterChap)) return false;
      if (state.exFilterPattern !== "all" && e.pattern !== state.exFilterPattern) return false;
      if (q && !(e.id.toLowerCase().includes(q) || e.statement.toLowerCase().includes(q) || e.pattern.toLowerCase().includes(q))) return false;
      return true;
    });
  }

  function buildExerciseCardHtml(ex, opts = {}) {
    const isPrint = !!opts.print;
    const showAll = isPrint ? true : !!opts.showAll;
    const metaMap = PH.LECTURE_META || {};
    const mInfo = metaMap[ex.slideId] || { label: ex.slideId, origin: "" };
    const sourceText = ex.sourceOrigin || mInfo.origin || "";
    const topContent = `
      <div class="ex-head">
        <div>
          <span class="ex-id">Bài ${ex.id}</span>
          <span class="tag tag-ch" style="margin-left:6px;">Chương ${ex.chapter}</span>
          <span class="q-type-pill" style="margin-left:4px;">${ex.pattern}</span>
        </div>
        <button class="btn-deeplink" onclick="window.PH_NAV.jumpToSlide('${ex.slideId}')">📖 Xem lại bài giảng (${ex.slideId})</button>
      </div>
      <div class="ex-grid-body">
        <div>
          <div style="font-weight:500;line-height:1.75;font-size:15.2px;">${FMT(ex.statement)}</div>
          ${isPrint ? "" : `
          <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:12px;">
            <button class="btn btn-sm" onclick="window.PH_APP.toggleEl('hint-${ex.id}')">💡 Gợi ý hướng giải</button>
            <button class="btn btn-primary btn-sm" onclick="window.PH_APP.toggleEl('sol-${ex.id}')">📐 Bài giải chuẩn chép vở</button>
          </div>`}
        </div>
        <div>${ex.svg || ""}</div>
      </div>
    `;
    return `
    <div class="ex-card" id="ex-card-${ex.id}">
      ${isPrint ? `<div class="print-ex-top">${topContent}</div>` : topContent}
      ${isPrint ? "" : `
      <div id="hint-${ex.id}" class="callout callout-mind" style="display:none;margin-top:10px;margin-bottom:0;">
        <div class="callout-title">💡 Nhận diện nhanh &amp; Hướng giải</div>
        <div>${FMT(ex.hint)}</div>
      </div>`}
      <div id="sol-${ex.id}" class="ex-solution" style="display:${showAll ? "block" : "none"};">
        <div class="sol-source-box">
          <div class="sol-source-hd">
            <span>📖 Trích xuất nguồn công thức &amp; cơ sở lí thuyết (${FMT(mInfo.label)})</span>
            <button class="btn-deeplink" onclick="window.PH_NAV.jumpToSlide('${ex.slideId}')">🔗 Mở bài giảng ${ex.slideId}</button>
          </div>
          <div class="sol-source-body">${FMT(sourceText)}</div>
        </div>
        <div class="ex-solution-hdr" style="font-weight:800;font-size:14.5px;margin:8px 0 4px;">📐 Lời giải &amp; Chứng minh chi tiết chuẩn mực (chép nộp cô):</div>
        <div class="sol-step-list">
          ${ex.steps.map((s, idx) => `<div class="sol-step-item"><span class="sol-step-num">Bước ${idx + 1}</span> ${FMT(s)}</div>`).join("")}
        </div>
        <div class="print-trap-bar" style="color:var(--rose);font-size:13.8px;margin-bottom:10px;padding:6px 10px;background:var(--rose-soft);border-radius:8px;"><b>🚨 Cạm bẫy cần tránh khi trình bày:</b> ${FMT(ex.trap)}</div>
        <div class="sol-answer-card">
          <div class="sol-answer-title">✅ Kết luận &amp; Đáp số chuẩn xác</div>
          <div class="sol-answer-val">${FMT(ex.answer)}</div>
        </div>
      </div>
    </div>`;
  }

  function renderExercises() {
    const patterns = Array.from(new Set(EXERCISES.map(e => e.pattern)));
    const patSelect = document.getElementById("ex-pattern-select");
    if (patSelect && patSelect.options.length <= 1) {
      patterns.forEach(p => {
        const opt = document.createElement("option");
        opt.value = p; opt.textContent = p; patSelect.appendChild(opt);
      });
    }
    if (patSelect) patSelect.value = state.exFilterPattern;
    const searchEl = document.getElementById("ex-search-input");
    if (searchEl && searchEl.value !== state.exSearch) searchEl.value = state.exSearch;

    document.querySelectorAll(".ex-chap-pill").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.chap === String(state.exFilterChap));
    });

    const nbBtn = document.getElementById("btn-ex-notebook");
    if (nbBtn) nbBtn.textContent = state.exNotebookMode ? "📖 Thu gọn lời giải" : "🖨️ Mở tất cả để chép vở / Nộp cô";

    const filtered = getFilteredExercises();

    document.getElementById("ex-count-badge").textContent = `Hiển thị ${filtered.length} / ${EXERCISES.length} bài tập định hướng (100% có hình vẽ SVG & lời giải chuẩn chép vở)`;

    const showAll = !!state.exNotebookMode;
    document.getElementById("ex-list-container").innerHTML =
      filtered.map(ex => buildExerciseCardHtml(ex, { showAll })).join("") ||
      `<div class="card">Không tìm thấy bài tập khớp điều kiện lọc.</div>`;
    if (typeof syncPrintUI === "function") syncPrintUI();
  }

  // ---------- Exam Arena (5 Mock Exams × 15 MCQs) ----------
  function stopExamTimer() {
    if (state.examTimerHandle) { clearInterval(state.examTimerHandle); state.examTimerHandle = null; }
  }
  function formatTime(sec) {
    return `${String(Math.floor(sec / 60)).padStart(2, "0")}:${String(sec % 60).padStart(2, "0")}`;
  }
  function startExam(examId) {
    stopExamTimer();
    const exam = EXAMS.find(e => e.id === examId);
    if (!exam) return;
    state.activeExamId = examId;
    delete state.examSubmitted[examId];
    state.examAnswers[examId] = {};
    state.examSecondsLeft = exam.durationMin * 60;
    state.examTimerHandle = setInterval(() => {
      state.examSecondsLeft = Math.max(0, state.examSecondsLeft - 1);
      const timerEl = document.getElementById("exam-timer-txt");
      if (timerEl) { timerEl.textContent = formatTime(state.examSecondsLeft); timerEl.classList.toggle("warn", state.examSecondsLeft <= 300); }
      if (state.examSecondsLeft === 0) submitExam(examId);
    }, 1000);
    renderExamView();
  }
  function submitExam(examId) {
    stopExamTimer();
    state.examSubmitted[examId] = true;
    renderExamView();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function buildExamQuestionHtml(exam, q, qi, totalQ, opts = {}) {
    const isPrint = !!opts.print;
    const isSub = isPrint ? !!opts.solved : !!opts.isSub;
    const ans = opts.ans || {};
    const sel = isPrint ? (isSub ? q.correct : undefined) : ans[qi];
    const isRight = isSub && sel === q.correct;
    const cardCls = isPrint
      ? (isSub ? "print-q-solved" : "print-q-blank")
      : (isSub ? (isRight ? "q-correct" : "q-wrong") : "");

    const optsHtml = q.options.map((opt, oi) => {
      const letter = String.fromCharCode(65 + oi);
      let cls = "";
      if (isSub) { if (oi === q.correct) cls = "correct"; else if (oi === sel) cls = "wrong"; }
      else if (oi === sel) cls = "selected";
      if (isPrint) {
        return `<div class="opt-btn ${cls}"><b>${letter}.</b> <span>${FMT(opt)}</span></div>`;
      }
      return `<button class="opt-btn ${cls}" ${isSub ? "disabled" : ""} onclick="window.PH_APP.pickExam('${exam.id}', ${qi}, ${oi})"><b>${letter}.</b> <span>${FMT(opt)}</span></button>`;
    }).join("");

    const metaMap = PH.LECTURE_META || {};
    const refMeta = metaMap[q.slideId] || {};
    const reviewHtml = isSub ? `
      <div class="explain-panel">
        <div class="explain-section"><b>${isPrint ? `✅ ĐÁP ÁN ĐÚNG: ${String.fromCharCode(65 + q.correct)}` : (isRight ? "✅ ĐÚNG!" : `❌ CHỌN ${sel !== undefined ? String.fromCharCode(65 + sel) : "TRỐNG"} — Đáp án đúng: ${String.fromCharCode(65 + q.correct)}.`)}</b></div>
        <div class="exam-source-box">
          <b>📖 Nguồn công thức từ Bài giảng (${FMT(refMeta.label || q.slideTitle)}):</b>
          <div style="margin-top:3px;">${FMT(q.formulaOrigin || refMeta.origin || "")}</div>
        </div>
        <div class="explain-section"><b>🧠 Mô hình tư duy:</b> ${FMT(q.mentalModel)}</div>
        <div class="explain-section"><b>📐 Lời giải chi tiết:</b>
          <div style="margin-top:4px;line-height:1.85;">${FMT(q.solution)}</div>
        </div>
        <div class="explain-section" style="color:var(--rose);"><b>🚨 Cạm bẫy:</b> ${FMT(q.trap)}</div>
        <div class="deeplink-row">
          <button class="btn-deeplink" onclick="window.PH_NAV.jumpToSlide('${q.slideId}')">📖 Xem lại bài giảng: ${FMT(q.slideTitle)}</button>
          <button class="btn-deeplink-mt" onclick="window.PH_NAV.jumpToMiniTest('${q.miniTestId}')">🎯 Luyện thêm (${q.miniTestId})</button>
        </div>
      </div>
    ` : "";

    const stemHtml = `
      <div class="q-header"><span class="q-num">Câu ${qi + 1}/${totalQ}</span><span style="font-size:12px;color:var(--ink-muted);">Chương ${q.chapter} • ${q.source}</span></div>
      <div class="q-text">${FMT(q.question)}</div>
      ${q.svg || ""}
      <div class="opts-grid">${optsHtml}</div>
    `;

    return `
      <div class="q-card ${cardCls}" id="exam-q-${qi}">
        ${isPrint ? `<div class="print-q-stem">${stemHtml}</div>` : stemHtml}
        ${reviewHtml}
      </div>
    `;
  }

  function renderExamView() {
    const selectorBox = document.getElementById("exam-selector-area");
    const arenaBox = document.getElementById("exam-arena-area");

    selectorBox.innerHTML = EXAMS.map(ex => {
      const isActive = state.activeExamId === ex.id;
      const isSub = !!state.examSubmitted[ex.id];
      let scoreTag = "";
      if (isSub) {
        const ans = state.examAnswers[ex.id] || {};
        const ok = ex.questions.filter((q, i) => ans[i] === q.correct).length;
        scoreTag = `<span class="badge-done">Điểm gần nhất: ${((ok / ex.questions.length) * 10).toFixed(1)}/10 (${ok}/15)</span>`;
      }
      return `
        <div class="exam-select-card" style="${isActive ? "border-color:var(--primary);background:var(--primary-soft);" : ""}">
          <div>
            <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:6px;">
              <span class="tag tag-mt">${ex.badge}</span>
              <span class="tag tag-time">⏱ ${ex.durationMin} phút • ${ex.questions.length} câu</span>
            </div>
            <h3>${ex.title}</h3>
            <p style="font-size:13.5px;color:var(--ink-muted);margin:6px 0 0;">${FMT(ex.desc)}</p>
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
            ${scoreTag}
            <button class="btn ${isActive ? "btn-primary" : "btn-success"} btn-sm" onclick="window.PH_APP.startExam('${ex.id}')">
              ${isActive ? "🔄 Thi lại đề này" : "🚀 Bắt đầu làm đề"}
            </button>
          </div>
        </div>
      `;
    }).join("");

    if (!state.activeExamId) {
      arenaBox.innerHTML = `
        <div class="callout callout-mind">
          <div class="callout-title">🎓 Chọn một trong 5 Bộ Đề Thi Thử Giữa Kì PH1121 ở trên để bắt đầu!</div>
          <div>Toàn bộ 75 câu đã được <b>lọc chuẩn đề cương rút gọn PH1121</b>. Sau khi nộp bài, từng câu sẽ hiển thị lời giải chuẩn ký hiệu toán lý + nút nhảy thẳng về đúng <b>Slide bài giảng</b> &amp; <b>Mini-Test</b> tương ứng.</div>
        </div>
      `;
      if (typeof syncPrintUI === "function") syncPrintUI();
      return;
    }

    const exam = EXAMS.find(e => e.id === state.activeExamId);
    const ans = state.examAnswers[exam.id] || {};
    const isSub = !!state.examSubmitted[exam.id];

    const dots = exam.questions.map((q, i) => {
      let cls = "";
      if (isSub) cls = ans[i] === q.correct ? "is-ok" : "is-bad";
      else if (ans[i] !== undefined) cls = "answered";
      return `<button class="p-dot ${cls}" onclick="document.getElementById('exam-q-${i}').scrollIntoView({behavior:'smooth',block:'center'})">${i + 1}</button>`;
    }).join("");

    const barHtml = `
      <div class="exam-running-bar">
        <div><b>${exam.title}</b><div style="font-size:12px;color:#cbd5e1;">Đã chọn: ${Object.keys(ans).length}/${exam.questions.length} câu</div></div>
        <div class="palette-dots">${dots}</div>
        <div style="display:flex;align-items:center;gap:10px;">
          <span id="exam-timer-txt" class="timer-badge ${state.examSecondsLeft <= 300 ? "warn" : ""}">${isSub ? "ĐÃ NỘP" : formatTime(state.examSecondsLeft)}</span>
          ${isSub ? `<button class="btn btn-amber btn-sm" onclick="window.PH_APP.startExam('${exam.id}')">🔄 Làm lại đề</button>` : `<button class="btn btn-success btn-sm" onclick="window.PH_APP.submitExam('${exam.id}')">✅ Nộp bài &amp; Chấm điểm</button>`}
        </div>
      </div>
    `;

    let diagHtml = "";
    if (isSub) {
      const okCount = exam.questions.filter((q, i) => ans[i] === q.correct).length;
      const score10 = ((okCount / exam.questions.length) * 10).toFixed(2);
      const weakMap = {};
      exam.questions.forEach((q, i) => {
        if (ans[i] !== q.correct) {
          if (!weakMap[q.slideId]) weakMap[q.slideId] = { slideId: q.slideId, slideTitle: q.slideTitle, miniTestId: q.miniTestId, qNums: [] };
          weakMap[q.slideId].qNums.push(i + 1);
        }
      });
      const weakList = Object.values(weakMap);
      diagHtml = `
        <div class="diag-card">
          <div style="font-size:13px;font-weight:700;color:var(--primary-dark);">KẾT QUẢ BÀI THI THỬ (${exam.title})</div>
          <div class="diag-score">${score10} / 10 điểm <span style="font-size:18px;font-weight:700;color:var(--ink-muted);">(${okCount}/15 câu đúng)</span></div>
          ${weakList.length ? `
            <div style="margin-top:12px;padding-top:10px;border-top:1px solid var(--border);">
              <b>🩺 Chẩn đoán lỗ hổng kiến thức (bấm để ôn &amp; luyện lại ngay):</b>
              <div class="deeplink-row" style="margin-top:8px;">
                ${weakList.map(w => `
                  <button class="btn-deeplink" onclick="window.PH_NAV.jumpToSlide('${w.slideId}')">📖 Slide ${FMT(w.slideTitle)} (sai câu ${w.qNums.join(", ")})</button>
                  <button class="btn-deeplink-mt" onclick="window.PH_NAV.jumpToMiniTest('${w.miniTestId}')">🎯 Luyện ${w.miniTestId}</button>
                `).join("")}
              </div>
            </div>
          ` : `<div style="margin-top:10px;color:var(--emerald);font-weight:700;">✨ Tuyệt đối 15/15 — Không có lỗ hổng nào!</div>`}
        </div>
      `;
    }

    const qHtml = exam.questions.map((q, qi) => buildExamQuestionHtml(exam, q, qi, exam.questions.length, { isSub, ans })).join("");

    arenaBox.innerHTML = barHtml + diagHtml + qHtml;
    if (typeof syncPrintUI === "function") syncPrintUI();
  }

  // ---------- Cheat Sheet ----------
  function buildCheatSheetInnerHtml(forPrint = false) {
    const s41 = SLIDES.find(s => s.id === "S4-1");
    const s42 = SLIDES.find(s => s.id === "S4-2");
    const heading = forPrint ? "" : `<h3 style="margin-top:0;">⚡ PHAO TƯ DUY TỔNG HỢP PH1121 — XEM NHANH TRƯỚC KHI THI</h3>`;
    return `
      <div class="card">${heading}${s41 ? FMT(s41.content) : ""}</div>
      <div class="card">${s42 ? FMT(s42.content) : ""}</div>
    `;
  }

  function renderCheatSheet() {
    const box = document.getElementById("cheatsheet-container");
    if (!box) return;
    box.innerHTML = buildCheatSheetInnerHtml();
  }

  // ---------- Unified 1-Click Print Studio Engine ----------
  function buildSinglePrintSlideHtml(slide, idx, total) {
    const metaMap = PH.LECTURE_META || {};
    const chBadge = `<span class="tag tag-ch">${FMT(slide.chapterName)}</span>`;
    const typeBadge = slide.isMiniTest
      ? `<span class="tag tag-mt">🎯 MINI-TEST (${(slide.questions || []).length} câu)</span>`
      : `<span class="tag tag-time">${slide.time ? `⏱ ${slide.time}` : `Slide ${slide.id}`}</span>`;
    const exTags = (slide.exRefs || []).map(id => `<span class="tag tag-ex">BT ${id}</span>`).join("");

    let bodyHtml = "";
    if (slide.isMiniTest) {
      const qs = slide.questions || [];
      const mtSlideMap = {
        MT0: "S0-1", MT1A: "S1-2", MT1B: "S1-4", MT1C: "S1-6",
        MT1D: "S1-8", MT2: "S2-2", MT3A: "S3-3", MT3B: "S3-5", MT3C: "S3-7"
      };
      const refSlideId = mtSlideMap[slide.miniTestId] || "S1-1";
      const refMeta = metaMap[refSlideId] || {};
      bodyHtml = `
        <div class="callout callout-mind">
          <div class="callout-title">🎯 MINI-TEST ${slide.miniTestId || slide.id} — Đáp án &amp; Tư duy giải chuẩn</div>
          <div>Trọng tâm bài giảng <b>${FMT(refMeta.label || refSlideId)}</b>. Đã mở sẵn toàn bộ đáp án đúng, trích xuất nguồn công thức, bẫy hay sai và mẹo chọn nhanh.</div>
        </div>
        ${qs.map((q, qi) => buildMiniTestQuestionHtml(q, qi, qs.length, slide, { print: true, revealAnswers: true })).join("")}
      `;
    } else {
      bodyHtml = FMT(slide.content);
    }

    return `
      <div class="print-slide-page">
        <div class="print-running-bar">
          <span>HUST · PH1121 — Vật Lí Đại Cương 2 (Chuẩn Đề Cương Rút Gọn)</span>
          <span>${FMT(slide.chapterName)} • ${slide.id} (${idx + 1}/${total})</span>
        </div>
        <article class="slide-stage">
          <header class="slide-top">
            <div style="width:100%;">
              <div class="slide-meta">${chBadge}${typeBadge}${exTags}</div>
              <h2 class="slide-title">${FMT(slide.title)}</h2>
              <p class="slide-subtitle">${FMT(slide.subtitle)}</p>
            </div>
          </header>
          <div class="slide-body">${bodyHtml}</div>
        </article>
      </div>
    `;
  }

  function buildPrintLecturesSection(slidesList) {
    return `<section class="print-book-section">${slidesList.map((s, i) => buildSinglePrintSlideHtml(s, i, slidesList.length)).join("")}</section>`;
  }

  function buildPrintExercisesSection(exList, subtitle) {
    return `
      <section class="print-book-section">
        <div class="print-section-banner">
          <h1>✍️ BỘ BÀI TẬP ĐỊNH HƯỚNG PH1121 — CHUẨN CHÉP VỞ &amp; NỘP BÀI (${exList.length} BÀI)</h1>
          <p>${subtitle || "Đầy đủ đề bài · Hình vẽ SVG sắc nét · Trích xuất nguồn công thức từ bài giảng · Chứng minh từng bước &amp; Cạm bẫy cần tránh"}</p>
        </div>
        ${exList.map(ex => buildExerciseCardHtml(ex, { print: true, showAll: true })).join("")}
      </section>
    `;
  }

  function buildPrintExamsSection(examList, solved) {
    const sheets = examList.map(exam => {
      const qs = exam.questions || [];
      const answerKeyHtml = !solved ? `
        <div class="print-answer-key-box">
          <div><b>🔑 Bảng Đáp Án Tra Nhanh — ${exam.title}</b> (Gấp hoặc che lại khi tự bấm giờ luyện đề):</div>
          <div class="print-answer-key-grid">
            ${qs.map((q, qi) => `<span>Câu ${qi + 1}: ${String.fromCharCode(65 + q.correct)}</span>`).join("")}
          </div>
        </div>
      ` : "";
      return `
        <div class="print-exam-sheet">
          <div class="print-exam-header">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
              <strong style="font-size:12pt;color:#1e3a8a;">🎓 ${exam.title}</strong>
              <span style="font-size:8.5pt;font-weight:700;color:#1d4ed8;">HUST · PH1121 • ${exam.badge} • ⏱ ${exam.durationMin} phút • ${qs.length} câu</span>
            </div>
            <div style="font-size:8.6pt;color:#334155;margin-top:3px;">${FMT(exam.desc)}</div>
            <div class="print-exam-meta-line">
              ${solved
                ? `<span><b>Chế độ in:</b> Đầy đủ đáp án đúng, nguồn công thức bài giảng, lời giải chi tiết &amp; bẫy sai</span>`
                : `<span>Họ và tên: ..................................................</span><span>MSSV: .......................</span><span>Lớp: ............</span><span>Điểm: ......... / 10</span>`}
            </div>
          </div>
          ${qs.map((q, qi) => buildExamQuestionHtml(exam, q, qi, qs.length, { print: true, solved })).join("")}
          ${answerKeyHtml}
        </div>
      `;
    }).join("");
    return `<section class="print-book-section">${sheets}</section>`;
  }

  function buildPrintCheatSheetSection() {
    return `
      <section class="print-book-section">
        <div class="print-section-banner">
          <h1>⚡ PHAO TƯ DUY TỔNG HỢP PH1121 — XEM NHANH TRƯỚC KHI THI</h1>
          <p>Hệ thống công thức cốt lõi 3 chương (Tĩnh điện · Vật dẫn &amp; Tụ điện · Từ trường &amp; Lực từ) cùng danh sách bẫy sai hay gặp</p>
        </div>
        ${buildCheatSheetInnerHtml(true)}
      </section>
    `;
  }

  function resolveSmartPrintMode() {
    if (state.tab === "exercises") {
      const filtered = getFilteredExercises();
      return filtered.length < EXERCISES.length ? "exercises_filtered" : "exercises";
    }
    if (state.tab === "exam") {
      if (state.activeExamId) {
        return state.examSubmitted[state.activeExamId] ? "current_exam_solved" : "current_exam_blank";
      }
      return "exams_blank";
    }
    if (state.tab === "cheatsheet") return "cheatsheet";
    return "lectures_all";
  }

  function syncPrintUI() {
    const smartBtn = document.getElementById("btn-print-smart");
    const slideDesc = document.getElementById("pp-desc-current-slide");
    const exDesc = document.getElementById("pp-desc-exercises");
    const cBlankDesc = document.getElementById("pp-desc-current-exam-blank");
    const cSolvedDesc = document.getElementById("pp-desc-current-exam-solved");

    const curSlide = SLIDES[state.slideIdx] || SLIDES[0];
    if (slideDesc && curSlide) {
      slideDesc.textContent = `Slide ${curSlide.id}: ${curSlide.title}`;
    }

    const activeExam = EXAMS.find(e => e.id === state.activeExamId) || EXAMS[0];
    if (cBlankDesc && activeExam) {
      cBlankDesc.textContent = `${activeExam.title} (15 câu đề trống + đáp án cuối đề)`;
    }
    if (cSolvedDesc && activeExam) {
      cSolvedDesc.textContent = `${activeExam.title} (15 câu kèm full lời giải & nguồn)`;
    }

    if (exDesc) {
      exDesc.textContent = "Đủ 44 bài + Hình SVG + Nguồn công thức + Giải chép vở";
    }

    if (smartBtn) {
      let fullTxt = "In Bài Giảng (33)";
      let shortTxt = "In PDF";
      if (state.tab === "exercises") {
        const filtered = getFilteredExercises();
        if (filtered.length < EXERCISES.length) {
          fullTxt = `In ${filtered.length} Bài Lọc`;
          shortTxt = `In ${filtered.length} BT`;
        } else {
          fullTxt = "In 44 Bài Tập";
          shortTxt = "In 44 BT";
        }
      } else if (state.tab === "exam") {
        if (state.activeExamId) {
          const isSub = !!state.examSubmitted[state.activeExamId];
          fullTxt = isSub ? `In ${state.activeExamId} + Giải` : `In Đề ${state.activeExamId}`;
          shortTxt = `In ${state.activeExamId}`;
        } else {
          fullTxt = "In 5 Đề Thi (75)";
          shortTxt = "In 5 Đề";
        }
      } else if (state.tab === "cheatsheet") {
        fullTxt = "In Phao Tư Duy";
        shortTxt = "In Phao";
      }
      smartBtn.innerHTML = `🖨️ <span class="pm-full">${fullTxt}</span><span class="pm-short">${shortTxt}</span>`;
    }
  }

  function preparePrint(rawMode) {
    const mode = (!rawMode || rawMode === "smart") ? resolveSmartPrintMode() : rawMode;
    const printRoot = document.getElementById("print-root");
    if (!printRoot) return mode;

    const filteredEx = getFilteredExercises();
    const curSlide = SLIDES[state.slideIdx] || SLIDES[0];
    const targetExam = EXAMS.find(e => e.id === state.activeExamId) || EXAMS[0];

    let html = "";
    if (mode === "lectures_all") {
      html = buildPrintLecturesSection(SLIDES);
    } else if (mode === "lectures_pure") {
      html = buildPrintLecturesSection(SLIDES.filter(s => !s.isMiniTest));
    } else if (mode === "current_slide") {
      html = buildPrintLecturesSection([curSlide]);
    } else if (mode === "exercises") {
      html = buildPrintExercisesSection(EXERCISES);
    } else if (mode === "exercises_filtered") {
      html = buildPrintExercisesSection(filteredEx, `Danh sách đang lọc (${filteredEx.length}/${EXERCISES.length} bài) — Đầy đủ đề bài, hình vẽ SVG, nguồn công thức &amp; lời giải chuẩn chép vở`);
    } else if (mode === "exams_blank") {
      html = buildPrintExamsSection(EXAMS, false);
    } else if (mode === "exams_solved") {
      html = buildPrintExamsSection(EXAMS, true);
    } else if (mode === "current_exam_blank") {
      html = buildPrintExamsSection([targetExam], false);
    } else if (mode === "current_exam_solved") {
      html = buildPrintExamsSection([targetExam], true);
    } else if (mode === "cheatsheet") {
      html = buildPrintCheatSheetSection();
    } else if (mode === "all") {
      html = [
        buildPrintLecturesSection(SLIDES),
        buildPrintExercisesSection(EXERCISES),
        buildPrintExamsSection(EXAMS, true),
        buildPrintCheatSheetSection()
      ].join("");
    } else {
      html = buildPrintLecturesSection(SLIDES);
    }

    printRoot.innerHTML = html;

    // Render live default SVG diagrams inside any simulator blocks and namespace/strip IDs
    printRoot.querySelectorAll(".print-slide-page").forEach(pageEl => {
      bindSimulators(pageEl);
    });
    let svgDefSeq = 0;
    printRoot.querySelectorAll("svg").forEach(svg => {
      const idMap = {};
      svg.querySelectorAll("marker[id], linearGradient[id], radialGradient[id], clipPath[id], pattern[id], filter[id]").forEach(defEl => {
        const oldId = defEl.id;
        const newId = `pdef-${++svgDefSeq}-${oldId}`;
        idMap[oldId] = newId;
        defEl.id = newId;
      });
      const entries = Object.entries(idMap);
      if (entries.length) {
        let markup = svg.innerHTML;
        entries.forEach(([oldId, newId]) => {
          const escaped = oldId.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
          markup = markup.replace(new RegExp(`url\\(#${escaped}\\)`, "g"), `url(#${newId})`);
        });
        svg.innerHTML = markup;
      }
    });
    printRoot.querySelectorAll("[id]").forEach(el => {
      if (/^(sim-|ex-card-|exam-q-|hint-|sol-)/.test(el.id)) {
        el.removeAttribute("id");
      }
    });

    return mode;
  }

  function printDoc(mode) {
    const drawer = document.getElementById("print-drawer");
    const split = document.querySelector(".print-split");
    const caret = document.getElementById("btn-toggle-print-menu");
    if (drawer) drawer.classList.remove("open");
    if (split) split.classList.remove("open");
    if (caret) caret.setAttribute("aria-expanded", "false");

    syncPrintUI();
    preparePrint(mode);
    window.print();
  }

  window.PH_APP = {
    answerMT(qId, optIdx) { state.mtAnswers[qId] = optIdx; state.mtChecked[qId] = true; saveState(); renderLecture(); },
    resetMiniTest(slideId) {
      const s = SLIDES.find(x => x.id === slideId);
      if (s && s.questions) s.questions.forEach(q => { delete state.mtAnswers[q.id]; delete state.mtChecked[q.id]; });
      saveState(); renderLecture();
    },
    toggleEl(id) {
      const el = document.getElementById(id);
      if (el) el.style.display = el.style.display === "none" ? "block" : "none";
    },
    startExam,
    submitExam,
    pickExam(examId, qi, oi) {
      state.examAnswers[examId] = state.examAnswers[examId] || {};
      state.examAnswers[examId][qi] = oi;
      renderExamView();
    },
    preparePrint,
    printDoc
  };

  document.addEventListener("DOMContentLoaded", () => {
    loadState();
    applyTheme();
    document.querySelectorAll(".nav-tab").forEach(btn => btn.addEventListener("click", () => switchTab(btn.dataset.tab)));
    const constDrawer = document.getElementById("const-drawer");
    const printDrawer = document.getElementById("print-drawer");
    const printSplit = document.querySelector(".print-split");
    const printMenuBtn = document.getElementById("btn-toggle-print-menu");

    const closeConstDrawer = () => {
      if (constDrawer) constDrawer.classList.remove("open");
    };
    const closePrintDrawer = () => {
      if (printDrawer) printDrawer.classList.remove("open");
      if (printSplit) printSplit.classList.remove("open");
      if (printMenuBtn) printMenuBtn.setAttribute("aria-expanded", "false");
    };

    const toggleConstBtn = document.getElementById("btn-toggle-const");
    if (toggleConstBtn && constDrawer) {
      toggleConstBtn.addEventListener("click", () => {
        closePrintDrawer();
        constDrawer.classList.toggle("open");
      });
    }
    const closeConstBtn = document.getElementById("btn-close-const");
    if (closeConstBtn) closeConstBtn.addEventListener("click", closeConstDrawer);
    const closePrintBtn = document.getElementById("btn-close-print");
    if (closePrintBtn) closePrintBtn.addEventListener("click", closePrintDrawer);

    document.getElementById("btn-toggle-theme").addEventListener("click", () => { state.darkMode = !state.darkMode; saveState(); applyTheme(); });
    document.getElementById("btn-prev-slide").addEventListener("click", () => { if (state.slideIdx > 0) { state.slideIdx--; renderLecture(); window.scrollTo({ top: 0, behavior: "smooth" }); } });
    document.getElementById("btn-next-slide").addEventListener("click", () => { if (state.slideIdx < SLIDES.length - 1) { state.slideIdx++; renderLecture(); window.scrollTo({ top: 0, behavior: "smooth" }); } });

    const mobPrevBtn = document.getElementById("btn-mob-prev");
    const mobNextBtn = document.getElementById("btn-mob-next");
    if (mobPrevBtn) mobPrevBtn.addEventListener("click", () => { if (state.slideIdx > 0) { state.slideIdx--; renderLecture(); window.scrollTo({ top: 0, behavior: "smooth" }); } });
    if (mobNextBtn) mobNextBtn.addEventListener("click", () => { if (state.slideIdx < SLIDES.length - 1) { state.slideIdx++; renderLecture(); window.scrollTo({ top: 0, behavior: "smooth" }); } });

    const toggleSidebarBtn = document.getElementById("btn-toggle-sidebar");
    const closeSidebarBtn = document.getElementById("btn-close-sidebar");
    const sidebarBackdrop = document.getElementById("sidebar-backdrop");
    if (toggleSidebarBtn) {
      toggleSidebarBtn.addEventListener("click", () => {
        const sb = document.getElementById("lecture-sidebar");
        if (sb && sb.classList.contains("mobile-open")) closeSidebarDrawer();
        else openSidebarDrawer();
      });
    }
    if (closeSidebarBtn) closeSidebarBtn.addEventListener("click", closeSidebarDrawer);
    if (sidebarBackdrop) sidebarBackdrop.addEventListener("click", closeSidebarDrawer);

    document.getElementById("btn-reset-progress").addEventListener("click", () => { state.visitedSlides = {}; state.mtAnswers = {}; state.mtChecked = {}; saveState(); renderLecture(); });
    document.querySelectorAll(".ex-chap-pill").forEach(btn => btn.addEventListener("click", () => { state.exFilterChap = btn.dataset.chap; renderExercises(); }));
    document.getElementById("ex-pattern-select").addEventListener("change", e => { state.exFilterPattern = e.target.value; renderExercises(); });
    document.getElementById("ex-search-input").addEventListener("input", e => { state.exSearch = e.target.value; renderExercises(); });
    const nbBtn = document.getElementById("btn-ex-notebook");
    if (nbBtn) nbBtn.addEventListener("click", () => { state.exNotebookMode = !state.exNotebookMode; renderExercises(); });

    document.addEventListener("keydown", e => {
      if (e.key === "Escape") {
        closeSidebarDrawer();
        closeConstDrawer();
        closePrintDrawer();
        return;
      }
      if (state.tab !== "lecture" || ["INPUT", "SELECT", "TEXTAREA"].includes(document.activeElement.tagName)) return;
      if (e.key === "ArrowLeft" && state.slideIdx > 0) { state.slideIdx--; renderLecture(); }
      else if (e.key === "ArrowRight" && state.slideIdx < SLIDES.length - 1) { state.slideIdx++; renderLecture(); }
    });
    renderLecture();
    syncPrintUI();

    const printSmartBtn = document.getElementById("btn-print-smart");

    if (printSmartBtn) {
      printSmartBtn.addEventListener("click", () => printDoc("smart"));
    }
    if (printMenuBtn && printDrawer) {
      printMenuBtn.addEventListener("click", () => {
        closeConstDrawer();
        syncPrintUI();
        const isOpen = printDrawer.classList.toggle("open");
        if (printSplit) printSplit.classList.toggle("open", isOpen);
        printMenuBtn.setAttribute("aria-expanded", String(isOpen));
      });
    }
    document.querySelectorAll(".print-preset-btn[data-print-mode]").forEach(btn => {
      btn.addEventListener("click", () => printDoc(btn.dataset.printMode));
    });
    window.addEventListener("beforeprint", () => {
      const pr = document.getElementById("print-root");
      if (pr && !pr.children.length) preparePrint("smart");
    });
    window.addEventListener("afterprint", () => {
      const pr = document.getElementById("print-root");
      if (pr) pr.innerHTML = "";
    });

    const urlPrintMode = new URLSearchParams(window.location.search).get("print");
    if (urlPrintMode) {
      preparePrint(urlPrintMode);
    }
  });
})();
