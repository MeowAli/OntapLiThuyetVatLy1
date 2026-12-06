(() => {
  "use strict";

  const STORAGE_KEY = "vl1_progress_v1";
  const LETTERS = ["A", "B", "C", "D"];
  const CHAPTERS = [4, 5, 6, 7, 8];

  const Q_LIST = window.QUESTIONS || [];
  const CH_META = window.CHAPTER_META || {};
  const TYPE_META = window.TYPE_META || {};
  const THEORY = window.THEORY || {};

  // ---- Persistence ----
  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          history: parsed.history || {},
          bookmarks: new Set(Array.isArray(parsed.bookmarks) ? parsed.bookmarks : []),
          exams: Array.isArray(parsed.exams) ? parsed.exams : [],
          theme: parsed.theme === "dark" ? "dark" : "light",
        };
      }
    } catch (_) {}
    return { history: {}, bookmarks: new Set(), exams: [], theme: "light" };
  }

  let saved = loadState();
  function saveState() {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          history: saved.history,
          bookmarks: Array.from(saved.bookmarks),
          exams: saved.exams.slice(0, 20),
          theme: saved.theme,
        })
      );
    } catch (_) {}
  }

  function applyTheme() {
    document.documentElement.setAttribute("data-theme", saved.theme);
    const btn = document.getElementById("themeBtn");
    if (btn) btn.textContent = saved.theme === "dark" ? "☀️ Sáng" : "🌙 Tối";
  }

  // ---- Utilities ----
  function escapeHtml(s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function formatTime(sec) {
    const s = Math.max(0, Math.floor(sec));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
  }

  function recordAttempt(qId, isCorrect) {
    const prev = saved.history[qId] || { correct: false, attempts: 0, lastTs: 0 };
    saved.history[qId] = {
      correct: isCorrect,
      attempts: prev.attempts + 1,
      lastTs: Date.now(),
    };
    saveState();
  }

  function toggleBookmark(qId) {
    if (saved.bookmarks.has(qId)) saved.bookmarks.delete(qId);
    else saved.bookmarks.add(qId);
    saveState();
  }

  // ---- App State ----
  const app = {
    tab: "dashboard", // dashboard | practice | exam | theory | bank
    practice: {
      chapters: new Set(CHAPTERS), // mặc định hiển thị đủ cả 234 câu (Ch.4–8)
      type: "all", // all | lt | dl | tt | dl_tt
      topic: "all",
      status: "all", // all | unseen | done | wrong | starred
      search: "",
      shuffled: true,
      list: [],
      idx: 0,
      sessionAnswers: {}, // qId -> { order: [origIdx...], picked: number | null, revealed?: boolean }
    },
    exam: {
      stage: "setup", // setup | running | result
      title: "",
      items: [], // { q, order, picked, flagged }
      idx: 0,
      secondsLeft: 0,
      totalSeconds: 0,
      timerId: null,
      reviewFilter: "all", // all | wrong
      lastResult: null,
      custom: {
        count: 40,
        minutes: 45,
        chapters: new Set([4, 5, 6, 7, 8]),
        types: new Set(["lt", "dl", "tt"]),
        reduceCh7: true,
      },
    },
    theory: {
      ch: 4,
      search: "",
    },
    bank: {
      ch: "all",
      type: "all",
      search: "",
      showAllAnswers: false,
      revealed: new Set(),
    },
  };

  // ---- Practice Filtering ----
  function getAvailableTopics(chaptersSet) {
    const set = new Set();
    Q_LIST.forEach((q) => {
      if (chaptersSet.size === 0 || chaptersSet.has(q.ch)) set.add(q.tp);
    });
    return Array.from(set);
  }

  function getPracticeBasePool() {
    const p = app.practice;
    const kw = p.search.trim().toLowerCase();
    return Q_LIST.filter((q) => {
      if (p.chapters.size > 0 && !p.chapters.has(q.ch)) return false;
      if (p.type === "dl_tt") {
        if (q.t !== "dl" && q.t !== "tt") return false;
      } else if (p.type !== "all" && q.t !== p.type) {
        return false;
      }
      if (p.topic !== "all" && q.tp !== p.topic) return false;
      if (kw) {
        const plain = `${q.q} ${q.o.join(" ")} ${q.e} ${q.tp}`.replace(/<[^>]+>|[$\\{}]/g, "").toLowerCase();
        if (!plain.includes(kw)) return false;
      }
      return true;
    });
  }

  function rebuildPracticeList(resetIdx = true) {
    const p = app.practice;
    let filtered = getPracticeBasePool().filter((q) => {
      const h = saved.history[q.id];
      if (p.status === "unseen" && h) return false;
      if (p.status === "done" && !h) return false;
      if (p.status === "wrong" && (!h || h.correct)) return false;
      if (p.status === "starred" && !saved.bookmarks.has(q.id)) return false;
      return true;
    });
    if (p.shuffled) filtered = shuffle(filtered);
    p.list = filtered;
    if (resetIdx) p.idx = 0;
    else if (p.idx >= p.list.length) p.idx = Math.max(0, p.list.length - 1);
  }

  function getPracticeEntry(q) {
    if (!app.practice.sessionAnswers[q.id]) {
      app.practice.sessionAnswers[q.id] = {
        order: shuffle([0, 1, 2, 3]),
        picked: null,
        revealed: false,
      };
    }
    return app.practice.sessionAnswers[q.id];
  }

  function startPracticePreset({ chapters, type = "all", status = "all", shuffled = true }) {
    app.practice.chapters = new Set(chapters);
    app.practice.type = type;
    app.practice.topic = "all";
    app.practice.status = status;
    app.practice.search = "";
    app.practice.shuffled = shuffled;
    app.practice.sessionAnswers = {};
    rebuildPracticeList(true);
    setTab("practice");
  }

  // ---- Exam Generation ----
  function generateExamQuestions(cfg) {
    // cfg: { title, count, minutes, chapters (Set), types (Set), reduceCh7 }
    const pool = Q_LIST.filter((q) => cfg.chapters.has(q.ch) && cfg.types.has(q.t));
    if (pool.length === 0) return [];
    const targetCount = Math.min(cfg.count, pool.length);

    let chosen = [];
    if (cfg.reduceCh7 && cfg.chapters.has(7) && cfg.chapters.size > 1 && targetCount >= 10) {
      const ch7Pool = shuffle(pool.filter((q) => q.ch === 7));
      const ch7Take = Math.min(ch7Pool.length, Math.max(1, Math.round(targetCount * 0.06))); // ~2 câu cho 40 câu
      const mainChapters = Array.from(cfg.chapters).filter((c) => c !== 7);
      const needMain = targetCount - ch7Take;

      // Chia đều theo các chương trọng tâm còn lại
      const perCh = Math.floor(needMain / mainChapters.length);
      const usedIds = new Set();
      mainChapters.forEach((c) => {
        const cPool = shuffle(pool.filter((q) => q.ch === c));
        cPool.slice(0, perCh).forEach((q) => {
          chosen.push(q);
          usedIds.add(q.id);
        });
      });

      // Lấy thêm cho đủ needMain từ các chương trọng tâm
      const remainingMain = shuffle(pool.filter((q) => q.ch !== 7 && !usedIds.has(q.id)));
      while (chosen.length < needMain && remainingMain.length > 0) {
        const q = remainingMain.pop();
        chosen.push(q);
        usedIds.add(q.id);
      }
      ch7Pool.slice(0, ch7Take).forEach((q) => {
        chosen.push(q);
        usedIds.add(q.id);
      });
      // Nếu vẫn thiếu (do chương chính ít câu), bù từ pool chung
      const rest = shuffle(pool.filter((q) => !usedIds.has(q.id)));
      while (chosen.length < targetCount && rest.length > 0) {
        chosen.push(rest.pop());
      }
      chosen = shuffle(chosen);
    } else {
      chosen = shuffle(pool).slice(0, targetCount);
    }
    return chosen;
  }

  function startExam(cfg) {
    const qs = generateExamQuestions(cfg);
    if (qs.length === 0) {
      alert("Không có câu hỏi phù hợp với cấu hình bạn chọn!");
      return;
    }
    stopExamTimer();
    const totalSec = cfg.minutes * 60;
    app.exam.stage = "running";
    app.exam.title = cfg.title;
    app.exam.items = qs.map((q) => ({
      q,
      order: shuffle([0, 1, 2, 3]),
      picked: null,
      flagged: false,
    }));
    app.exam.idx = 0;
    app.exam.totalSeconds = totalSec;
    app.exam.secondsLeft = totalSec;
    app.exam.reviewFilter = "all";
    app.exam.lastResult = null;
    app.exam.timerId = setInterval(() => {
      app.exam.secondsLeft -= 1;
      const el = document.getElementById("examTimer");
      if (el) {
        el.textContent = `⏱ ${formatTime(app.exam.secondsLeft)}`;
        if (app.exam.secondsLeft <= 120) el.classList.add("danger");
      }
      if (app.exam.secondsLeft <= 0) {
        submitExam(true);
      }
    }, 1000);
    setTab("exam");
  }

  function stopExamTimer() {
    if (app.exam.timerId) {
      clearInterval(app.exam.timerId);
      app.exam.timerId = null;
    }
  }

  function submitExam(auto = false) {
    const ex = app.exam;
    if (ex.stage !== "running") return;
    const unanswered = ex.items.filter((it) => it.picked === null).length;
    if (!auto && unanswered > 0) {
      if (!confirm(`Bạn còn ${unanswered} câu chưa chọn đáp án. Bạn chắc chắn muốn nộp bài chứ?`)) {
        return;
      }
    }
    stopExamTimer();

    let correctCount = 0;
    const byCh = {};
    const byType = { lt: { ok: 0, total: 0 }, dl: { ok: 0, total: 0 }, tt: { ok: 0, total: 0 } };
    CHAPTERS.forEach((c) => (byCh[c] = { ok: 0, total: 0 }));

    ex.items.forEach((it) => {
      const origChoice = it.picked === null ? -1 : it.order[it.picked];
      const ok = origChoice === 0;
      if (ok) correctCount++;
      byCh[it.q.ch].total++;
      if (ok) byCh[it.q.ch].ok++;
      byType[it.q.t].total++;
      if (ok) byType[it.q.t].ok++;
      if (it.picked !== null) recordAttempt(it.q.id, ok);
    });

    const durationSec = ex.totalSeconds - Math.max(0, ex.secondsLeft);
    const total = ex.items.length;
    const score10 = ((correctCount / total) * 10).toFixed(2);

    ex.lastResult = {
      title: ex.title,
      correctCount,
      total,
      score10,
      durationSec,
      byCh,
      byType,
    };

    saved.exams.unshift({
      ts: Date.now(),
      title: ex.title,
      correct: correctCount,
      total,
      score10,
      durationSec,
    });
    saveState();

    ex.stage = "result";
    render();
  }

  // ---- Navigation ----
  function setTab(t) {
    app.tab = t;
    document.querySelectorAll(".nav-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.tab === t);
    });
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // ---- Renderers ----
  function render() {
    const root = document.getElementById("mainContent");
    if (!root) return;
    if (app.tab === "dashboard") root.innerHTML = renderDashboard();
    else if (app.tab === "practice") root.innerHTML = renderPractice();
    else if (app.tab === "exam") root.innerHTML = renderExam();
    else if (app.tab === "theory") root.innerHTML = renderTheory();
    else if (app.tab === "bank") root.innerHTML = renderBank();
    bindEvents();
    if (typeof window.renderMathInElement === "function") {
      window.renderMathInElement(root, {
        delimiters: [
          { left: "$$", right: "$$", display: true },
          { left: "$", right: "$", display: false },
        ],
        throwOnError: false,
      });
    }
  }

  function computeStats() {
    const total = Q_LIST.length;
    let done = 0;
    let correct = 0;
    const chStats = {};
    const typeStats = { lt: { total: 0, done: 0, ok: 0 }, dl: { total: 0, done: 0, ok: 0 }, tt: { total: 0, done: 0, ok: 0 } };
    CHAPTERS.forEach((c) => (chStats[c] = { total: 0, done: 0, ok: 0 }));

    Q_LIST.forEach((q) => {
      chStats[q.ch].total++;
      typeStats[q.t].total++;
      const h = saved.history[q.id];
      if (h) {
        done++;
        chStats[q.ch].done++;
        typeStats[q.t].done++;
        if (h.correct) {
          correct++;
          chStats[q.ch].ok++;
          typeStats[q.t].ok++;
        }
      }
    });

    const wrongCount = done - correct;
    return { total, done, correct, wrongCount, chStats, typeStats };
  }

  function renderDashboard() {
    const st = computeStats();
    const pctDone = st.total ? Math.round((st.done / st.total) * 100) : 0;
    const pctAcc = st.done ? Math.round((st.correct / st.done) * 100) : 0;

    const chCards = CHAPTERS.map((c) => {
      const m = CH_META[c];
      const cs = st.chStats[c];
      const p = cs.total ? Math.round((cs.done / cs.total) * 100) : 0;
      const acc = cs.done ? Math.round((cs.ok / cs.done) * 100) : 0;
      return `
        <div class="card chapter-card ${m.reduced ? "reduced" : ""}">
          <div>
            <div class="chapter-head">
              <span class="badge badge-ch">${m.name}</span>
              <span class="badge ${m.reduced ? "badge-warn" : "badge-ok"}">${m.weightNote}</span>
            </div>
            <div class="chapter-title">${m.title}</div>
            <div class="chapter-meta">${cs.total} câu · Đã làm ${cs.done}/${cs.total} (${p}%)${cs.done ? ` · Đúng ${acc}%` : ""}</div>
            <div class="progress-track"><div class="progress-fill" style="width:${p}%"></div></div>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:4px;">
            <button class="btn btn-primary btn-sm" data-act="go-practice-ch" data-ch="${c}">Luyện tập</button>
            <button class="btn btn-sm" data-act="go-theory-ch" data-ch="${c}">Tóm tắt</button>
          </div>
        </div>`;
    }).join("");

    const typeCards = ["lt", "dl", "tt"].map((t) => {
      const tm = TYPE_META[t];
      const ts = st.typeStats[t];
      const p = ts.total ? Math.round((ts.done / ts.total) * 100) : 0;
      return `
        <div class="card">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <span class="badge ${tm.badge}">${tm.label}</span>
            <span class="muted" style="font-size:0.84rem;font-weight:700;">${ts.done}/${ts.total}</span>
          </div>
          <div class="progress-track"><div class="progress-fill" style="width:${p}%"></div></div>
          <div style="display:flex;justify-content:space-between;align-items:center;margin-top:8px;">
            <span class="muted" style="font-size:0.83rem;">Đúng: ${ts.ok} câu</span>
            <button class="btn btn-sm" data-act="go-practice-type" data-type="${t}">Ôn nhóm này</button>
          </div>
        </div>`;
    }).join("");

    const recentExams = saved.exams.length
      ? `<div class="card">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
            <h3 style="margin:0;font-size:1rem;">Lịch sử thi thử gần đây</h3>
          </div>
          <div style="display:flex;flex-direction:column;gap:8px;">
            ${saved.exams.slice(0, 5).map((ex) => `
              <div style="display:flex;justify-content:space-between;align-items:center;padding:8px 12px;border-radius:9px;background:var(--surface-2);border:1px solid var(--border);gap:10px;flex-wrap:wrap;">
                <div>
                  <div style="font-weight:700;font-size:0.9rem;">${escapeHtml(ex.title)}</div>
                  <div class="muted" style="font-size:0.78rem;">${new Date(ex.ts).toLocaleString("vi-VN")} · Thời gian: ${formatTime(ex.durationSec)}</div>
                </div>
                <span class="badge ${Number(ex.score10) >= 7 ? "badge-ok" : Number(ex.score10) >= 5 ? "badge-warn" : "badge-err"}">${ex.score10} điểm (${ex.correct}/${ex.total})</span>
              </div>
            `).join("")}
          </div>
        </div>`
      : "";

    return `
      <section class="hero">
        <div>
          <h1>Ôn tập Vật Lý 1 — Chương 4, 5, 6, 7, 8</h1>
          <p>Hệ thống câu hỏi trắc nghiệm bám sát bài giảng, <b>xoáy sâu vào lý thuyết cốt lõi, định luật – định lý và ứng dụng thực tế</b> của các chương trọng tâm <b>4, 5, 6, 8</b> (Chương 7 giảm tải).</p>
        </div>
        <div class="hero-actions">
          <button class="btn btn-primary" data-act="focus-4568">🎯 Ôn trọng tâm (Ch.4·5·6·8)</button>
          <button class="btn btn-accent" data-act="focus-dl-tt">⚡ Xoáy sâu Định lý & Thực tế</button>
          <button class="btn" data-act="quick-exam">📝 Thi thử chuẩn (40 câu)</button>
        </div>
      </section>

      <div class="grid-4">
        <div class="card stat-card">
          <div class="stat-label">Tổng ngân hàng</div>
          <div class="stat-val">${st.total}</div>
          <div class="stat-sub">Câu hỏi lý thuyết, định lý, thực tế</div>
        </div>
        <div class="card stat-card">
          <div class="stat-label">Tiến độ đã làm</div>
          <div class="stat-val">${pctDone}%</div>
          <div class="stat-sub">
            ${st.done}/${st.total} câu đã luyện
            ${st.done ? `· <a href="#" data-act="go-done" style="color:var(--success);font-weight:700;text-decoration:none;">Xem câu đã làm</a>` : ""}
          </div>
        </div>
        <div class="card stat-card">
          <div class="stat-label">Độ chính xác</div>
          <div class="stat-val">${st.done ? pctAcc + "%" : "—"}</div>
          <div class="stat-sub">${st.correct} đúng · ${st.wrongCount} sai</div>
        </div>
        <div class="card stat-card">
          <div class="stat-label">Cần ôn lại</div>
          <div class="stat-val">${st.wrongCount} / ${saved.bookmarks.size}</div>
          <div class="stat-sub">
            <a href="#" data-act="go-wrong" style="color:var(--danger);font-weight:700;text-decoration:none;">Ôn câu sai (${st.wrongCount})</a>
            ·
            <a href="#" data-act="go-starred" style="color:var(--warn);font-weight:700;text-decoration:none;">Đã lưu (${saved.bookmarks.size})</a>
          </div>
        </div>
      </div>

      <div class="section-heading">
        <h2>Lộ trình theo Chương</h2>
        <span class="muted" style="font-size:0.85rem;">Chương 7 đã được đánh dấu giảm tải</span>
      </div>
      <div class="grid-3">${chCards}</div>

      <div class="section-heading">
        <h2>Phân loại chuyên sâu</h2>
      </div>
      <div class="grid-3">${typeCards}</div>

      ${recentExams ? `<div class="section-heading"><h2>Kết quả thi thử</h2></div>${recentExams}` : ""}
    `;
  }

  function renderPractice() {
    const p = app.practice;
    const topics = getAvailableTopics(p.chapters);
    const chButtons = CHAPTERS.map((c) => {
      const active = p.chapters.has(c);
      return `<button class="chip ${active ? "active" : ""}" data-act="p-toggle-ch" data-ch="${c}">Ch.${c}${c === 7 ? " (giảm tải)" : ""}</button>`;
    }).join("");

    const allChActive = p.chapters.size === CHAPTERS.length;
    const focus4568Active = p.chapters.size === 4 && [4, 5, 6, 8].every((c) => p.chapters.has(c));

    const typeButtons = [
      { id: "all", label: "Tất cả" },
      { id: "dl_tt", label: "⚡ Định lý & Thực tế" },
      { id: "lt", label: "Lý thuyết" },
      { id: "dl", label: "Định luật & Định lý" },
      { id: "tt", label: "Ứng dụng & Thực tế" },
    ]
      .map((x) => `<button class="chip ${p.type === x.id ? "active" : ""}" data-act="p-type" data-val="${x.id}">${x.label}</button>`)
      .join("");

    const basePool = getPracticeBasePool();
    const stCounts = {
      all: basePool.length,
      unseen: basePool.filter((q) => !saved.history[q.id]).length,
      done: basePool.filter((q) => !!saved.history[q.id]).length,
      wrong: basePool.filter((q) => saved.history[q.id] && !saved.history[q.id].correct).length,
      starred: basePool.filter((q) => saved.bookmarks.has(q.id)).length,
    };

    const statusButtons = [
      { id: "all", label: `Tất cả (${stCounts.all})` },
      { id: "unseen", label: `Chưa làm (${stCounts.unseen})` },
      { id: "done", label: `✅ Đã làm (${stCounts.done})` },
      { id: "wrong", label: `❌ Làm sai (${stCounts.wrong})` },
      { id: "starred", label: `⭐ Đã đánh dấu (${stCounts.starred})` },
    ]
      .map((x) => `<button class="chip ${p.status === x.id ? "active" : ""}" data-act="p-status" data-val="${x.id}">${x.label}</button>`)
      .join("");

    let bodyHtml = "";
    if (p.list.length === 0) {
      bodyHtml = `
        <div class="card empty-state">
          <div style="font-size:2rem;margin-bottom:8px;">🔍</div>
          <div style="font-weight:700;font-size:1.05rem;margin-bottom:6px;">Không tìm thấy câu hỏi nào phù hợp bộ lọc</div>
          <div class="muted" style="margin-bottom:14px;">Hãy thử chọn thêm chương hoặc đặt lại bộ lọc về mặc định.</div>
          <button class="btn btn-primary" data-act="p-reset-filter">Đặt lại bộ lọc</button>
        </div>`;
    } else {
      const q = p.list[p.idx];
      const entry = getPracticeEntry(q);
      const answered = entry.picked !== null;
      const shown = answered || entry.revealed;
      const correctShuffledIdx = entry.order.indexOf(0);
      const isCorrect = answered && entry.picked === correctShuffledIdx;
      const hist = saved.history[q.id];
      const isStarred = saved.bookmarks.has(q.id);
      const tm = TYPE_META[q.t];
      const cm = CH_META[q.ch];

      const optsHtml = entry.order
        .map((origIdx, showIdx) => {
          let cls = "";
          if (shown) {
            if (showIdx === correctShuffledIdx) cls = "correct";
            else if (answered && showIdx === entry.picked) cls = "wrong";
          }
          return `
            <button class="opt-btn ${cls}" data-act="p-pick" data-idx="${showIdx}" ${shown ? "disabled" : ""}>
              <span class="opt-key">${LETTERS[showIdx]}</span>
              <span>${q.o[origIdx]}</span>
            </button>`;
        })
        .join("");

      const explainHtml = shown
        ? `<div class="explain-box ${answered ? (isCorrect ? "ok" : "err") : "ok"}">
            <div class="explain-title">${
              answered
                ? isCorrect
                  ? "✅ Chính xác!"
                  : `❌ Chưa đúng — Đáp án đúng là ${LETTERS[correctShuffledIdx]}`
                : `💡 Đáp án đúng là ${LETTERS[correctShuffledIdx]}`
            }</div>
            <div>${q.e}</div>
          </div>`
        : "";

      let listDone = 0;
      let listOk = 0;
      const palHtml = p.list
        .map((item, i) => {
          const e = p.sessionAnswers[item.id];
          const h = saved.history[item.id];
          let cls = i === p.idx ? "current" : "";
          if (e && e.picked !== null) {
            listDone++;
            const ok = e.order[e.picked] === 0;
            if (ok) listOk++;
            cls += ok ? " ans-ok" : " ans-err";
          } else if (h) {
            listDone++;
            if (h.correct) listOk++;
            cls += h.correct ? " ans-ok" : " ans-err";
          }
          if (saved.bookmarks.has(item.id)) cls += " flagged";
          return `<button class="pal-item ${cls}" data-act="p-jump" data-idx="${i}">${i + 1}</button>`;
        })
        .join("");

      const histBadge = !answered && hist
        ? `<span class="badge ${hist.correct ? "badge-ok" : "badge-err"}">${hist.correct ? "✓ Đã làm (Đúng)" : "✗ Đã làm (Sai)"}</span>`
        : "";

      bodyHtml = `
        <div class="practice-layout">
          <div class="card q-card">
            <div class="q-top">
              <div class="q-badges">
                <span class="badge badge-ch">${cm.name}${cm.reduced ? " (Giảm tải)" : ""}</span>
                <span class="badge ${tm.badge}">${tm.short}</span>
                <span class="badge badge-ch">${escapeHtml(q.tp)}</span>
                ${histBadge}
              </div>
              <div style="display:flex;align-items:center;gap:8px;">
                <span class="muted" style="font-size:0.85rem;font-weight:700;">Câu ${p.idx + 1}/${p.list.length}</span>
                <button class="star-btn ${isStarred ? "starred" : ""}" data-act="p-star" data-id="${q.id}">
                  ${isStarred ? "★ Đã lưu" : "☆ Lưu"}
                </button>
              </div>
            </div>

            <div class="q-text">${q.q}</div>
            <div class="options-list">${optsHtml}</div>
            ${explainHtml}

            <div class="q-nav">
              <div style="display:flex;gap:8px;">
                <button class="btn" data-act="p-prev" ${p.idx === 0 ? "disabled" : ""}>← Câu trước</button>
                <button class="btn btn-primary" data-act="p-next" ${p.idx >= p.list.length - 1 ? "disabled" : ""}>Câu tiếp →</button>
              </div>
              <div style="display:flex;gap:8px;">
                ${!shown ? `<button class="btn btn-sm" data-act="p-reveal-q">👁 Xem đáp án</button>` : `<button class="btn btn-sm" data-act="p-retry-q">Làm lại câu này</button>`}
                <button class="btn btn-sm" data-act="p-reshuffle">🔀 Trộn lại danh sách</button>
              </div>
            </div>
          </div>

          <aside class="card palette-card">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
              <strong style="font-size:0.95rem;">Bảng câu hỏi (${p.list.length})</strong>
              <span class="muted" style="font-size:0.8rem;">${listDone}/${p.list.length} đã làm · ${listOk} đúng</span>
            </div>
            <div class="palette-grid">${palHtml}</div>
            <div class="kbd-hint">
              Màu ô: <b style="color:var(--success);">Xanh</b> = Đúng · <b style="color:var(--danger);">Đỏ</b> = Sai · Chấm vàng = ⭐ Đã lưu.<br/>
              Phím tắt: <b>A–D</b> hoặc <b>1–4</b> chọn đáp án · <b>← / →</b> chuyển câu · <b>S</b> đánh dấu sao.
            </div>
          </aside>
        </div>`;
    }

    return `
      <div class="card filter-panel">
        <div class="filter-row">
          <span class="filter-label">Chương:</span>
          <button class="chip ${focus4568Active ? "active" : ""}" data-act="p-preset-4568">Trọng tâm 4·5·6·8</button>
          <button class="chip ${allChActive ? "active" : ""}" data-act="p-preset-all">Tất cả 4–8</button>
          ${chButtons}
        </div>
        <div class="filter-row">
          <span class="filter-label">Loại câu:</span>
          ${typeButtons}
        </div>
        <div class="filter-row">
          <span class="filter-label">Trạng thái:</span>
          ${statusButtons}
        </div>
        <div class="filter-row">
          <span class="filter-label">Chủ đề:</span>
          <select class="select" id="pTopicSelect">
            <option value="all">Tất cả chủ đề (${topics.length})</option>
            ${topics.map((tp) => `<option value="${escapeHtml(tp)}" ${p.topic === tp ? "selected" : ""}>${escapeHtml(tp)}</option>`).join("")}
          </select>
          <input class="input" id="pSearchInput" type="search" placeholder="Tìm từ khóa (Gauss, Carnot, entropy, Hall...)" value="${escapeHtml(p.search)}" style="flex:1;min-width:200px;" />
          <label style="display:inline-flex;align-items:center;gap:6px;font-size:0.85rem;cursor:pointer;">
            <input type="checkbox" id="pShuffleChk" ${p.shuffled ? "checked" : ""} /> Xáo trộn câu
          </label>
        </div>
      </div>
      ${bodyHtml}
    `;
  }

  function renderExam() {
    const ex = app.exam;
    if (ex.stage === "setup") {
      const c = ex.custom;
      const chChecks = CHAPTERS.map(
        (ch) => `
          <label style="display:inline-flex;align-items:center;gap:6px;padding:6px 10px;border:1px solid var(--border);border-radius:9px;background:var(--surface-2);cursor:pointer;font-size:0.86rem;">
            <input type="checkbox" data-act="ex-ch" value="${ch}" ${c.chapters.has(ch) ? "checked" : ""} />
            Ch.${ch}${ch === 7 ? " (giảm tải)" : ""}
          </label>`
      ).join("");

      const typeChecks = [
        { id: "lt", label: "Lý thuyết" },
        { id: "dl", label: "Định luật & Định lý" },
        { id: "tt", label: "Ứng dụng & Thực tế" },
      ]
        .map(
          (t) => `
          <label style="display:inline-flex;align-items:center;gap:6px;padding:6px 10px;border:1px solid var(--border);border-radius:9px;background:var(--surface-2);cursor:pointer;font-size:0.86rem;">
            <input type="checkbox" data-act="ex-type" value="${t.id}" ${c.types.has(t.id) ? "checked" : ""} />
            ${t.label}
          </label>`
        )
        .join("");

      return `
        <div class="card" style="margin-bottom:16px;">
          <h2 style="margin:0 0 6px;">Chế độ Thi thử</h2>
          <p class="muted" style="margin:0 0 16px;">Chọn nhanh một bộ đề gợi ý hoặc tự cấu hình số câu, thời gian và trọng tâm chương.</p>
          <div class="grid-3">
            <button class="exam-preset" data-act="ex-preset" data-preset="standard">
              <span class="badge badge-ok" style="align-self:flex-start;">Khuyên dùng</span>
              <strong style="font-size:1.02rem;">Đề chuẩn trọng tâm</strong>
              <span class="muted" style="font-size:0.85rem;">40 câu · 45 phút. Tập trung Ch. 4, 5, 6, 8 (~9–10 câu/chương), Ch. 7 giảm tải chỉ ra ~2 câu.</span>
            </button>
            <button class="exam-preset" data-act="ex-preset" data-preset="deep">
              <span class="badge badge-dl" style="align-self:flex-start;">Chuyên sâu</span>
              <strong style="font-size:1.02rem;">Xoáy sâu Định lý & Thực tế</strong>
              <span class="muted" style="font-size:0.85rem;">30 câu · 35 phút. Chỉ gồm Định luật, Định lý và Câu hỏi thực tế của Ch. 4, 5, 6, 8.</span>
            </button>
            <button class="exam-preset" data-act="ex-preset" data-preset="quick">
              <span class="badge badge-lt" style="align-self:flex-start;">Kiểm tra nhanh</span>
              <strong style="font-size:1.02rem;">Đề nhanh 20 câu</strong>
              <span class="muted" style="font-size:0.85rem;">20 câu · 20 phút. Phù hợp ôn nhanh trước giờ kiểm tra.</span>
            </button>
          </div>
        </div>

        <div class="card">
          <h3 style="margin:0 0 14px;">Tự tạo đề thi tùy chỉnh</h3>
          <div style="display:flex;flex-direction:column;gap:14px;">
            <div class="filter-row">
              <span class="filter-label" style="min-width:110px;">Chương:</span>
              ${chChecks}
            </div>
            <div class="filter-row">
              <span class="filter-label" style="min-width:110px;">Nhóm câu:</span>
              ${typeChecks}
            </div>
            <div class="filter-row">
              <span class="filter-label" style="min-width:110px;">Số câu hỏi:</span>
              <input class="input" id="exCount" type="number" min="5" max="${Q_LIST.length}" value="${c.count}" style="width:100px;" />
              <span class="filter-label" style="min-width:95px;margin-left:10px;">Thời gian:</span>
              <input class="input" id="exMinutes" type="number" min="5" max="120" value="${c.minutes}" style="width:100px;" />
              <span class="muted" style="font-size:0.85rem;">phút</span>
            </div>
            <div class="filter-row">
              <label style="display:inline-flex;align-items:center;gap:8px;font-size:0.88rem;cursor:pointer;">
                <input type="checkbox" id="exReduce7" ${c.reduceCh7 ? "checked" : ""} />
                Giảm tỉ trọng Chương 7 (chỉ lấy tối đa ~6% số câu từ Ch.7)
              </label>
            </div>
            <div>
              <button class="btn btn-primary" data-act="ex-start-custom">🚀 Bắt đầu làm bài</button>
            </div>
          </div>
        </div>
      `;
    }

    if (ex.stage === "running") {
      const it = ex.items[ex.idx];
      const q = it.q;
      const cm = CH_META[q.ch];
      const tm = TYPE_META[q.t];
      const answeredCount = ex.items.filter((x) => x.picked !== null).length;

      const optsHtml = it.order
        .map(
          (origIdx, showIdx) => `
          <button class="opt-btn ${it.picked === showIdx ? "selected" : ""}" data-act="ex-pick" data-idx="${showIdx}">
            <span class="opt-key">${LETTERS[showIdx]}</span>
            <span>${q.o[origIdx]}</span>
          </button>`
        )
        .join("");

      const palHtml = ex.items
        .map((item, i) => {
          let cls = i === ex.idx ? "current" : "";
          if (item.picked !== null) cls += " ans-done";
          if (item.flagged) cls += " flagged";
          return `<button class="pal-item ${cls}" data-act="ex-jump" data-idx="${i}">${i + 1}</button>`;
        })
        .join("");

      return `
        <div class="card" style="margin-bottom:16px;display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;">
          <div>
            <strong style="font-size:1.05rem;">${escapeHtml(ex.title)}</strong>
            <div class="muted" style="font-size:0.84rem;">Đã trả lời: ${answeredCount}/${ex.items.length} câu</div>
          </div>
          <div style="display:flex;align-items:center;gap:10px;">
            <span id="examTimer" class="timer-pill ${ex.secondsLeft <= 120 ? "danger" : ""}">⏱ ${formatTime(ex.secondsLeft)}</span>
            <button class="btn btn-primary" data-act="ex-submit">Nộp bài</button>
            <button class="btn btn-danger btn-sm" data-act="ex-cancel">Hủy</button>
          </div>
        </div>

        <div class="practice-layout">
          <div class="card q-card">
            <div class="q-top">
              <div class="q-badges">
                <span class="badge badge-ch">${cm.name}${cm.reduced ? " (Giảm tải)" : ""}</span>
                <span class="badge ${tm.badge}">${tm.short}</span>
                <span class="badge badge-ch">${escapeHtml(q.tp)}</span>
              </div>
              <div style="display:flex;align-items:center;gap:8px;">
                <span class="muted" style="font-size:0.85rem;font-weight:700;">Câu ${ex.idx + 1}/${ex.items.length}</span>
                <button class="star-btn ${it.flagged ? "starred" : ""}" data-act="ex-flag">
                  ${it.flagged ? "🚩 Đánh dấu" : "⚐ Xem lại"}
                </button>
              </div>
            </div>
            <div class="q-text">${q.q}</div>
            <div class="options-list">${optsHtml}</div>
            <div class="q-nav">
              <button class="btn" data-act="ex-prev" ${ex.idx === 0 ? "disabled" : ""}>← Câu trước</button>
              <button class="btn btn-primary" data-act="ex-next" ${ex.idx >= ex.items.length - 1 ? "disabled" : ""}>Câu tiếp →</button>
            </div>
          </div>

          <aside class="card palette-card">
            <strong style="font-size:0.95rem;">Phiếu trả lời</strong>
            <div class="palette-grid">${palHtml}</div>
            <div class="kbd-hint">Chấm cam ở góc = đánh dấu xem lại. Không hiện đáp án cho đến khi nộp bài.</div>
          </aside>
        </div>
      `;
    }

    // stage === "result"
    const r = ex.lastResult;
    const chRows = CHAPTERS.filter((c) => r.byCh[c].total > 0)
      .map((c) => {
        const s = r.byCh[c];
        return `<div class="badge badge-ch" style="padding:6px 12px;font-size:0.84rem;">Ch.${c}: ${s.ok}/${s.total}</div>`;
      })
      .join("");

    const typeRows = ["lt", "dl", "tt"]
      .filter((t) => r.byType[t].total > 0)
      .map((t) => {
        const s = r.byType[t];
        return `<div class="badge ${TYPE_META[t].badge}" style="padding:6px 12px;font-size:0.84rem;">${TYPE_META[t].short}: ${s.ok}/${s.total}</div>`;
      })
      .join("");

    const reviewItems = ex.items
      .map((it, i) => ({ it, i, isOk: it.picked !== null && it.order[it.picked] === 0 }))
      .filter((x) => ex.reviewFilter === "all" || !x.isOk);

    const reviewHtml = reviewItems
      .map(({ it, i, isOk }) => {
        const q = it.q;
        const correctIdx = it.order.indexOf(0);
        const opts = it.order
          .map((origIdx, showIdx) => {
            let cls = "";
            if (showIdx === correctIdx) cls = "correct";
            else if (showIdx === it.picked) cls = "wrong";
            return `<div class="opt-btn ${cls}" style="cursor:default;"><span class="opt-key">${LETTERS[showIdx]}</span><span>${q.o[origIdx]}</span></div>`;
          })
          .join("");
        return `
          <div class="card" style="margin-bottom:12px;">
            <div class="q-top">
              <div class="q-badges">
                <strong>Câu ${i + 1}</strong>
                <span class="badge badge-ch">${CH_META[q.ch].name}</span>
                <span class="badge ${TYPE_META[q.t].badge}">${TYPE_META[q.t].short}</span>
                <span class="badge ${isOk ? "badge-ok" : "badge-err"}">${isOk ? "Đúng" : it.picked === null ? "Bỏ trống" : "Sai"}</span>
              </div>
              <button class="star-btn ${saved.bookmarks.has(q.id) ? "starred" : ""}" data-act="ex-star" data-id="${q.id}">
                ${saved.bookmarks.has(q.id) ? "★ Đã lưu" : "☆ Lưu"}
              </button>
            </div>
            <div class="q-text">${q.q}</div>
            <div class="options-list">${opts}</div>
            <div class="explain-box ${isOk ? "ok" : "err"}">
              <div class="explain-title">Giải thích (Đáp án đúng: ${LETTERS[correctIdx]})</div>
              <div>${q.e}</div>
            </div>
          </div>`;
      })
      .join("");

    return `
      <div class="card" style="margin-bottom:16px;">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:14px;">
          <div>
            <span class="badge badge-ok">Đã hoàn thành</span>
            <h2 style="margin:6px 0 4px;">${escapeHtml(r.title)}</h2>
            <div class="muted">Thời gian làm bài: ${formatTime(r.durationSec)} · Đúng ${r.correctCount}/${r.total} câu</div>
          </div>
          <div style="text-align:right;">
            <div style="font-size:2.2rem;font-weight:800;color:var(--primary);line-height:1.1;">${r.score10} / 10</div>
            <div class="muted" style="font-size:0.85rem;">${Math.round((r.correctCount / r.total) * 100)}% chính xác</div>
          </div>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:14px;">${chRows}${typeRows}</div>
        <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:16px;">
          <button class="btn btn-primary" data-act="ex-new">Tạo đề thi mới</button>
          <button class="btn ${ex.reviewFilter === "all" ? "btn-accent" : ""}" data-act="ex-rev-filter" data-val="all">Xem tất cả (${ex.items.length})</button>
          <button class="btn ${ex.reviewFilter === "wrong" ? "btn-accent" : ""}" data-act="ex-rev-filter" data-val="wrong">Chỉ xem câu sai (${ex.items.length - r.correctCount})</button>
        </div>
      </div>
      ${reviewHtml || `<div class="card empty-state">🎉 Tuyệt vời! Không có câu sai nào.</div>`}
    `;
  }

  function renderTheory() {
    const ch = app.theory.ch;
    const kw = app.theory.search.trim().toLowerCase();
    const tabs = CHAPTERS.map(
      (c) =>
        `<button class="chip ${c === ch ? "active" : ""}" data-act="th-ch" data-ch="${c}">Chương ${c}${c === 7 ? " (Giảm tải)" : ""}</button>`
    ).join("");

    let contentHtml = "";
    if (kw) {
      // Tìm trên tất cả các chương
      CHAPTERS.forEach((c) => {
        const th = THEORY[c];
        if (!th) return;
        th.sections.forEach((sec) => {
          const matchedItems = sec.items.filter((it) => it.replace(/<[^>]+>|[$\\{}]/g, "").toLowerCase().includes(kw) || sec.h.toLowerCase().includes(kw));
          if (matchedItems.length > 0) {
            contentHtml += `
              <div class="card theory-section">
                <div style="margin-bottom:6px;"><span class="badge badge-ch">Chương ${c}</span></div>
                <h3>${sec.h}</h3>
                <ul>${matchedItems.map((it) => `<li>${it}</li>`).join("")}</ul>
              </div>`;
          }
        });
      });
      if (!contentHtml) {
        contentHtml = `<div class="card empty-state">Không tìm thấy mục lý thuyết khớp với “${escapeHtml(app.theory.search)}”.</div>`;
      }
    } else {
      const th = THEORY[ch];
      contentHtml = `
        <div class="card" style="margin-bottom:16px;display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;">
          <div>
            <div style="display:flex;gap:8px;align-items:center;">
              <span class="badge badge-ch">Chương ${ch}</span>
              ${CH_META[ch].reduced ? `<span class="badge badge-warn">Giảm tải</span>` : `<span class="badge badge-ok">Trọng tâm</span>`}
            </div>
            <h2 style="margin:6px 0 0;font-size:1.25rem;">${th.title}</h2>
          </div>
          <button class="btn btn-primary" data-act="go-practice-ch" data-ch="${ch}">Luyện ngay Chương ${ch} →</button>
        </div>
        ${th.sections
          .map(
            (sec) => `
          <div class="card theory-section">
            <h3>${sec.h}</h3>
            <ul>${sec.items.map((it) => `<li>${it}</li>`).join("")}</ul>
          </div>`
          )
          .join("")}
      `;
    }

    return `
      <div class="card filter-panel">
        <div class="filter-row" style="justify-content:space-between;">
          <div style="display:flex;gap:8px;flex-wrap:wrap;">${tabs}</div>
          <input class="input" id="thSearchInput" type="search" placeholder="Tìm nhanh công thức, định lý (Carnot, Gauss...)" value="${escapeHtml(app.theory.search)}" style="min-width:250px;" />
        </div>
      </div>
      ${contentHtml}
    `;
  }

  function renderBank() {
    const b = app.bank;
    const kw = b.search.trim().toLowerCase();
    const list = Q_LIST.filter((q) => {
      if (b.ch !== "all" && q.ch !== Number(b.ch)) return false;
      if (b.type !== "all" && q.t !== b.type) return false;
      if (kw) {
        const plain = `${q.q} ${q.o.join(" ")} ${q.e} ${q.tp}`.replace(/<[^>]+>|[$\\{}]/g, "").toLowerCase();
        if (!plain.includes(kw)) return false;
      }
      return true;
    });

    const itemsHtml = list
      .map((q, idx) => {
        const show = b.showAllAnswers || b.revealed.has(q.id);
        const isStarred = saved.bookmarks.has(q.id);
        return `
          <div class="card bank-item">
            <div class="q-top" style="margin-bottom:8px;">
              <div class="q-badges">
                <strong>#${idx + 1}</strong>
                <span class="badge badge-ch">${CH_META[q.ch].name}</span>
                <span class="badge ${TYPE_META[q.t].badge}">${TYPE_META[q.t].short}</span>
                <span class="badge badge-ch">${escapeHtml(q.tp)}</span>
              </div>
              <div style="display:flex;gap:6px;">
                <button class="btn btn-sm" data-act="b-toggle-ans" data-id="${q.id}">${show ? "Ẩn đáp án" : "Xem đáp án"}</button>
                <button class="star-btn ${isStarred ? "starred" : ""}" data-act="b-star" data-id="${q.id}">${isStarred ? "★" : "☆"}</button>
              </div>
            </div>
            <div style="font-weight:600;font-size:0.98rem;">${q.q}</div>
            ${
              show
                ? `<div class="bank-opts">
                    ${q.o.map((opt, oi) => `<div class="bank-opt ${oi === 0 ? "is-ans" : ""}">${oi === 0 ? "✓ " : "• "}${opt}</div>`).join("")}
                   </div>
                   <div class="explain-box ok" style="margin-top:10px;padding:10px 13px;">${q.e}</div>`
                : ""
            }
          </div>`;
      })
      .join("");

    return `
      <div class="card filter-panel">
        <div class="filter-row">
          <span class="filter-label">Chương:</span>
          <button class="chip ${b.ch === "all" ? "active" : ""}" data-act="b-ch" data-val="all">Tất cả</button>
          ${CHAPTERS.map((c) => `<button class="chip ${b.ch === String(c) ? "active" : ""}" data-act="b-ch" data-val="${c}">Ch.${c}</button>`).join("")}
        </div>
        <div class="filter-row">
          <span class="filter-label">Loại câu:</span>
          ${[
            { id: "all", label: "Tất cả" },
            { id: "lt", label: "Lý thuyết" },
            { id: "dl", label: "Định luật & Định lý" },
            { id: "tt", label: "Ứng dụng & Thực tế" },
          ]
            .map((x) => `<button class="chip ${b.type === x.id ? "active" : ""}" data-act="b-type" data-val="${x.id}">${x.label}</button>`)
            .join("")}
        </div>
        <div class="filter-row">
          <input class="input" id="bSearchInput" type="search" placeholder="Tìm trong ${Q_LIST.length} câu hỏi..." value="${escapeHtml(b.search)}" style="flex:1;min-width:220px;" />
          <label style="display:inline-flex;align-items:center;gap:6px;font-size:0.88rem;cursor:pointer;">
            <input type="checkbox" id="bShowAll" ${b.showAllAnswers ? "checked" : ""} /> Hiện tất cả đáp án & giải thích
          </label>
          <span class="muted" style="font-size:0.85rem;font-weight:700;">${list.length} câu</span>
        </div>
      </div>
      ${itemsHtml || `<div class="card empty-state">Không có câu hỏi khớp bộ lọc.</div>`}
    `;
  }

  // ---- Event Binding ----
  function bindEvents() {
    document.querySelectorAll("[data-act]").forEach((el) => {
      el.onclick = (ev) => {
        const act = el.dataset.act;
        if (el.tagName === "A") ev.preventDefault();

        // Dashboard actions
        if (act === "focus-4568") return startPracticePreset({ chapters: [4, 5, 6, 8] });
        if (act === "focus-dl-tt") {
          return startPracticePreset({ chapters: [4, 5, 6, 8], type: "dl_tt" });
        }
        if (act === "quick-exam") {
          return startExam({
            title: "Đề chuẩn trọng tâm (Ch.4·5·6·8 + ít Ch.7)",
            count: 40,
            minutes: 45,
            chapters: new Set([4, 5, 6, 7, 8]),
            types: new Set(["lt", "dl", "tt"]),
            reduceCh7: true,
          });
        }
        if (act === "go-practice-ch") return startPracticePreset({ chapters: [Number(el.dataset.ch)] });
        if (act === "go-practice-type") return startPracticePreset({ chapters: [4, 5, 6, 8], type: el.dataset.type });
        if (act === "go-theory-ch") {
          app.theory.ch = Number(el.dataset.ch);
          app.theory.search = "";
          return setTab("theory");
        }
        if (act === "go-done") return startPracticePreset({ chapters: CHAPTERS, status: "done" });
        if (act === "go-wrong") return startPracticePreset({ chapters: CHAPTERS, status: "wrong" });
        if (act === "go-starred") return startPracticePreset({ chapters: CHAPTERS, status: "starred" });

        // Practice actions
        if (act === "p-toggle-ch") {
          const c = Number(el.dataset.ch);
          if (app.practice.chapters.has(c)) {
            if (app.practice.chapters.size > 1) app.practice.chapters.delete(c);
          } else {
            app.practice.chapters.add(c);
          }
          app.practice.topic = "all";
          rebuildPracticeList(true);
          return render();
        }
        if (act === "p-preset-4568") {
          app.practice.chapters = new Set([4, 5, 6, 8]);
          app.practice.topic = "all";
          rebuildPracticeList(true);
          return render();
        }
        if (act === "p-preset-all") {
          app.practice.chapters = new Set(CHAPTERS);
          app.practice.topic = "all";
          rebuildPracticeList(true);
          return render();
        }
        if (act === "p-type") {
          app.practice.type = el.dataset.val;
          rebuildPracticeList(true);
          return render();
        }
        if (act === "p-status") {
          app.practice.status = el.dataset.val;
          rebuildPracticeList(true);
          return render();
        }
        if (act === "p-reset-filter") {
          app.practice.chapters = new Set(CHAPTERS);
          app.practice.type = "all";
          app.practice.topic = "all";
          app.practice.status = "all";
          app.practice.search = "";
          rebuildPracticeList(true);
          return render();
        }
        if (act === "p-pick") {
          const q = app.practice.list[app.practice.idx];
          const entry = getPracticeEntry(q);
          if (entry.picked !== null) return;
          const idx = Number(el.dataset.idx);
          entry.picked = idx;
          const isOk = entry.order[idx] === 0;
          recordAttempt(q.id, isOk);
          return render();
        }
        if (act === "p-prev" && app.practice.idx > 0) {
          app.practice.idx--;
          return render();
        }
        if (act === "p-next" && app.practice.idx < app.practice.list.length - 1) {
          app.practice.idx++;
          return render();
        }
        if (act === "p-jump") {
          app.practice.idx = Number(el.dataset.idx);
          return render();
        }
        if (act === "p-star") {
          toggleBookmark(el.dataset.id);
          return render();
        }
        if (act === "p-reveal-q") {
          const q = app.practice.list[app.practice.idx];
          const entry = getPracticeEntry(q);
          entry.revealed = true;
          return render();
        }
        if (act === "p-retry-q") {
          const q = app.practice.list[app.practice.idx];
          delete app.practice.sessionAnswers[q.id];
          return render();
        }
        if (act === "p-reshuffle") {
          app.practice.sessionAnswers = {};
          rebuildPracticeList(true);
          return render();
        }

        // Exam actions
        if (act === "ex-preset") {
          const pr = el.dataset.preset;
          if (pr === "standard") {
            return startExam({
              title: "Đề chuẩn trọng tâm (40 câu)",
              count: 40,
              minutes: 45,
              chapters: new Set([4, 5, 6, 7, 8]),
              types: new Set(["lt", "dl", "tt"]),
              reduceCh7: true,
            });
          }
          if (pr === "deep") {
            return startExam({
              title: "Xoáy sâu Định lý & Thực tế (30 câu)",
              count: 30,
              minutes: 35,
              chapters: new Set([4, 5, 6, 8]),
              types: new Set(["dl", "tt"]),
              reduceCh7: false,
            });
          }
          if (pr === "quick") {
            return startExam({
              title: "Đề kiểm tra nhanh (20 câu)",
              count: 20,
              minutes: 20,
              chapters: new Set([4, 5, 6, 7, 8]),
              types: new Set(["lt", "dl", "tt"]),
              reduceCh7: true,
            });
          }
        }
        if (act === "ex-start-custom") {
          const c = app.exam.custom;
          const cnt = Math.max(5, Math.min(Q_LIST.length, Number(document.getElementById("exCount").value) || 30));
          const mins = Math.max(5, Math.min(120, Number(document.getElementById("exMinutes").value) || 30));
          const red7 = document.getElementById("exReduce7").checked;
          c.count = cnt;
          c.minutes = mins;
          c.reduceCh7 = red7;
          return startExam({
            title: `Đề tùy chỉnh (${cnt} câu)`,
            count: cnt,
            minutes: mins,
            chapters: new Set(c.chapters),
            types: new Set(c.types),
            reduceCh7: red7,
          });
        }
        if (act === "ex-pick") {
          app.exam.items[app.exam.idx].picked = Number(el.dataset.idx);
          return render();
        }
        if (act === "ex-flag") {
          app.exam.items[app.exam.idx].flagged = !app.exam.items[app.exam.idx].flagged;
          return render();
        }
        if (act === "ex-prev" && app.exam.idx > 0) {
          app.exam.idx--;
          return render();
        }
        if (act === "ex-next" && app.exam.idx < app.exam.items.length - 1) {
          app.exam.idx++;
          return render();
        }
        if (act === "ex-jump") {
          app.exam.idx = Number(el.dataset.idx);
          return render();
        }
        if (act === "ex-submit") return submitExam(false);
        if (act === "ex-cancel") {
          if (confirm("Hủy bài thi hiện tại?")) {
            stopExamTimer();
            app.exam.stage = "setup";
            render();
          }
          return;
        }
        if (act === "ex-new") {
          app.exam.stage = "setup";
          return render();
        }
        if (act === "ex-rev-filter") {
          app.exam.reviewFilter = el.dataset.val;
          return render();
        }
        if (act === "ex-star") {
          toggleBookmark(el.dataset.id);
          return render();
        }

        // Theory actions
        if (act === "th-ch") {
          app.theory.ch = Number(el.dataset.ch);
          app.theory.search = "";
          return render();
        }

        // Bank actions
        if (act === "b-ch") {
          app.bank.ch = el.dataset.val;
          return render();
        }
        if (act === "b-type") {
          app.bank.type = el.dataset.val;
          return render();
        }
        if (act === "b-toggle-ans") {
          const id = el.dataset.id;
          if (app.bank.revealed.has(id)) app.bank.revealed.delete(id);
          else app.bank.revealed.add(id);
          return render();
        }
        if (act === "b-star") {
          toggleBookmark(el.dataset.id);
          return render();
        }
      };
    });

    // Inputs & checkboxes
    const pTopic = document.getElementById("pTopicSelect");
    if (pTopic) {
      pTopic.onchange = () => {
        app.practice.topic = pTopic.value;
        rebuildPracticeList(true);
        render();
      };
    }

    const pSearch = document.getElementById("pSearchInput");
    if (pSearch) {
      pSearch.oninput = () => {
        const pos = pSearch.selectionStart;
        app.practice.search = pSearch.value;
        rebuildPracticeList(true);
        render();
        const again = document.getElementById("pSearchInput");
        if (again) {
          again.focus();
          again.setSelectionRange(pos, pos);
        }
      };
    }

    const pShuffle = document.getElementById("pShuffleChk");
    if (pShuffle) {
      pShuffle.onchange = () => {
        app.practice.shuffled = pShuffle.checked;
        rebuildPracticeList(true);
        render();
      };
    }

    // Exam custom checkboxes
    document.querySelectorAll('input[data-act="ex-ch"]').forEach((chk) => {
      chk.onchange = () => {
        const c = Number(chk.value);
        if (chk.checked) app.exam.custom.chapters.add(c);
        else if (app.exam.custom.chapters.size > 1) app.exam.custom.chapters.delete(c);
        else chk.checked = true;
      };
    });
    document.querySelectorAll('input[data-act="ex-type"]').forEach((chk) => {
      chk.onchange = () => {
        const t = chk.value;
        if (chk.checked) app.exam.custom.types.add(t);
        else if (app.exam.custom.types.size > 1) app.exam.custom.types.delete(t);
        else chk.checked = true;
      };
    });

    const thSearch = document.getElementById("thSearchInput");
    if (thSearch) {
      thSearch.oninput = () => {
        const pos = thSearch.selectionStart;
        app.theory.search = thSearch.value;
        render();
        const again = document.getElementById("thSearchInput");
        if (again) {
          again.focus();
          again.setSelectionRange(pos, pos);
        }
      };
    }

    const bSearch = document.getElementById("bSearchInput");
    if (bSearch) {
      bSearch.oninput = () => {
        const pos = bSearch.selectionStart;
        app.bank.search = bSearch.value;
        render();
        const again = document.getElementById("bSearchInput");
        if (again) {
          again.focus();
          again.setSelectionRange(pos, pos);
        }
      };
    }

    const bShowAll = document.getElementById("bShowAll");
    if (bShowAll) {
      bShowAll.onchange = () => {
        app.bank.showAllAnswers = bShowAll.checked;
        render();
      };
    }
  }

  // ---- Global Controls & Keyboard Shortcuts ----
  document.addEventListener("DOMContentLoaded", () => {
    applyTheme();
    rebuildPracticeList(true);
    render();

    document.querySelectorAll(".nav-btn").forEach((btn) => {
      btn.addEventListener("click", () => setTab(btn.dataset.tab));
    });

    const brand = document.getElementById("brandBtn");
    if (brand) brand.addEventListener("click", () => setTab("dashboard"));

    const themeBtn = document.getElementById("themeBtn");
    if (themeBtn) {
      themeBtn.addEventListener("click", () => {
        saved.theme = saved.theme === "dark" ? "light" : "dark";
        saveState();
        applyTheme();
      });
    }

    const resetBtn = document.getElementById("resetBtn");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        if (confirm("Xóa toàn bộ tiến độ làm bài, câu đánh dấu và lịch sử thi thử?")) {
          saved.history = {};
          saved.bookmarks = new Set();
          saved.exams = [];
          app.practice.sessionAnswers = {};
          saveState();
          render();
        }
      });
    }

    document.addEventListener("keydown", (e) => {
      if (e.target && ["INPUT", "TEXTAREA", "SELECT"].includes(e.target.tagName)) return;
      if (app.tab === "practice" && app.practice.list.length > 0) {
        const key = e.key.toLowerCase();
        const map = { "1": 0, a: 0, "2": 1, b: 1, "3": 2, c: 2, "4": 3, d: 3 };
        if (key in map) {
          const q = app.practice.list[app.practice.idx];
          const entry = getPracticeEntry(q);
          if (entry.picked === null) {
            entry.picked = map[key];
            recordAttempt(q.id, entry.order[entry.picked] === 0);
            render();
          }
        } else if (e.key === "ArrowLeft" && app.practice.idx > 0) {
          app.practice.idx--;
          render();
        } else if (e.key === "ArrowRight" && app.practice.idx < app.practice.list.length - 1) {
          app.practice.idx++;
          render();
        } else if (key === "s") {
          toggleBookmark(app.practice.list[app.practice.idx].id);
          render();
        }
      }
    });
  });
})();
