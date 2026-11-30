(function () {
  "use strict";

  const ANIMALS = window.SEAQUEST_ANIMALS;
  const FOOD = window.SEAQUEST_FOOD;
  const app = document.getElementById("app");
  const STORE_KEY = "seaquest.kenal";

  const TABS = [
    { key: "ciri", label: "Ciri Fisik", icon: "🔍" },
    { key: "rumah", label: "Rumahnya (Habitat)", icon: "🏠" },
    { key: "makanan", label: "Makanan Favorit", icon: "🍽️" },
    { key: "peran", label: "Peran di Ekosistem", icon: "🌱" },
    { key: "tahukah", label: "Tahukah Kamu?", icon: "💡" }
  ];

  // ---------- penyimpanan koleksi ----------
  function loadKnown() {
    try { return new Set(JSON.parse(localStorage.getItem(STORE_KEY) || "[]")); }
    catch (e) { return new Set(); }
  }
  function markKnown(id) {
    const s = loadKnown(); s.add(id);
    try { localStorage.setItem(STORE_KEY, JSON.stringify([...s])); } catch (e) { /* mode privat */ }
  }

  const byId = id => ANIMALS.find(a => a.id === id);
  const bySlug = slug => ANIMALS.find(a => a.slug === slug);
  const shuffle = arr => arr.map(v => [Math.random(), v]).sort((a, b) => a[0] - b[0]).map(p => p[1]);

  // Pilihan jawaban diacak; data-k tetap menyimpan indeks aslinya.
  const optionsHtml = opts => shuffle(opts.map((o, k) => ({ o, k })))
    .map(x => `<button class="option" data-k="${x.k}">${x.o}</button>`).join("");

  // Gambar hewan: images/<id>.png (ekspor Figma) bila ada, jika tidak emoji.
  function picHtml(a) {
    return `<img src="images/${a.id}.png" alt="" onerror="this.replaceWith(document.createTextNode('${a.emoji}'))">`;
  }

  // ---------- router ----------
  function route() {
    const hash = decodeURIComponent(location.hash.replace(/^#\/?/, ""));
    let nav = "home";
    if (hash === "kuis") { renderQuiz(); nav = "kuis"; }
    else if (hash === "cocokkan") { renderMatch(); nav = "cocokkan"; }
    else if (bySlug(hash)) { renderAnimal(bySlug(hash)); nav = ""; }
    else renderHome();

    document.querySelectorAll("[data-nav]").forEach(a => a.classList.toggle("active", a.dataset.nav === nav));
    window.scrollTo(0, 0);
    app.focus({ preventScroll: true });
  }

  // ---------- beranda ----------
  function renderHome() {
    const known = loadKnown();
    const pct = Math.round(known.size / ANIMALS.length * 100);
    app.innerHTML = `
      <section class="hero">
        <h1>Mengenal Kehidupan<br>di Terumbu Karang</h1>
        <p>Pilih hewan laut, pelajari ciri-cirinya, lalu jawab pertanyaannya untuk mengumpulkan stempel!</p>
      </section>
      <div class="panel progress" role="group" aria-label="Koleksi">
        <span aria-hidden="true">🏅</span>
        <div class="bar" role="progressbar" aria-valuemin="0" aria-valuemax="${ANIMALS.length}" aria-valuenow="${known.size}"><i style="width:${pct}%"></i></div>
        <strong>${known.size} / ${ANIMALS.length} hewan dikenal</strong>
      </div>
      <div class="grid">
        ${ANIMALS.map(a => `
          <a class="animal-card" href="#${a.slug}">
            ${known.has(a.id) ? '<span class="stamp">✓ Kenal</span>' : ""}
            <span class="pic" style="background:${a.color}33">${picHtml(a)}</span>
            <h3>${a.name}</h3>
            <small>Halaman ${String(a.page).padStart(2, "0")}</small>
          </a>`).join("")}
      </div>
      <div class="cta-row">
        <a class="btn" href="#kuis">🎯 Kuis Terumbu Karang</a>
        <a class="btn alt" href="#cocokkan">🧩 Siapa Makan Apa?</a>
      </div>`;
  }

  // ---------- halaman hewan ----------
  function renderAnimal(a) {
    const i = ANIMALS.indexOf(a);
    const prev = ANIMALS[(i - 1 + ANIMALS.length) % ANIMALS.length];
    const next = ANIMALS[(i + 1) % ANIMALS.length];
    const known = loadKnown().has(a.id);

    app.innerHTML = `
      <a class="back" href="#">← Semua hewan</a>
      <article class="animal">
        <div class="viewer" style="--tint:${a.color}55">
          <div class="fallback">${picHtml(a)}</div>
          <model-viewer id="mv" src="models/${a.id}.glb" alt="Model 3D ${a.name}"
            camera-controls auto-rotate touch-action="pan-y" shadow-intensity="1" ar ar-modes="scene-viewer webxr quick-look"
            style="visibility:hidden">
            <button slot="ar-button" class="btn alt ar-btn">📱 Lihat di AR</button>
          </model-viewer>
          <span class="hint" id="hint">Model 3D belum tersedia</span>
        </div>

        <div class="panel">
          <div class="title-block">
            <span class="page-tag">Halaman ${String(a.page).padStart(2, "0")} buku</span>
            <h1>${a.name}</h1>
            <p class="latin">${a.latin}</p>
            ${a.tagline ? `<p class="tagline">“${a.tagline}”</p>` : ""}
          </div>

          <div class="tabs" role="tablist" aria-label="Informasi ${a.name}">
            ${TABS.map((t, k) => `<button class="tab" role="tab" id="tab-${t.key}" aria-controls="tab-body" aria-selected="${k === 0}" data-key="${t.key}">${t.icon} ${t.label}</button>`).join("")}
          </div>
          <div class="tab-body" id="tab-body" role="tabpanel" aria-live="polite"></div>

          <section class="mini-quiz" aria-labelledby="mq-title">
            <h3 id="mq-title">🎯 Uji ingatanmu</h3>
            <p><strong>${a.quiz.q}</strong></p>
            <div class="options">
              ${optionsHtml(a.quiz.options)}
            </div>
            <p class="feedback ${known ? "ok" : ""}" id="fb">${known ? "✓ Kamu sudah mengenal " + a.name + "!" : ""}</p>
          </section>
        </div>
      </article>
      <div class="pager">
        <a class="btn ghost" href="#${prev.slug}">← ${prev.name}</a>
        <a class="btn ghost" href="#${next.slug}">${next.name} →</a>
      </div>`;

    // tab informasi
    const body = document.getElementById("tab-body");
    const tabs = [...app.querySelectorAll(".tab")];
    function show(key) {
      const t = TABS.find(x => x.key === key);
      tabs.forEach(b => b.setAttribute("aria-selected", String(b.dataset.key === key)));
      body.setAttribute("aria-labelledby", "tab-" + key);
      body.innerHTML = `<h3>${t.icon} ${t.label}</h3><p>${a.info[key]}</p>`;
    }
    tabs.forEach((b, k) => {
      b.addEventListener("click", () => show(b.dataset.key));
      b.addEventListener("keydown", e => {
        if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
        const n = tabs[(k + (e.key === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length];
        n.focus(); show(n.dataset.key);
      });
    });
    show("ciri");

    // kuis mini
    const fb = document.getElementById("fb");
    app.querySelectorAll(".option").forEach(btn => btn.addEventListener("click", () => {
      const k = Number(btn.dataset.k);
      app.querySelectorAll(".option").forEach(o => o.classList.remove("wrong"));
      if (k === a.quiz.answer) {
        btn.classList.add("correct");
        app.querySelectorAll(".option").forEach(o => (o.disabled = true));
        fb.className = "feedback ok";
        fb.textContent = "🎉 Benar! Stempel " + a.name + " masuk ke koleksimu.";
        markKnown(a.id);
      } else {
        btn.classList.add("wrong");
        fb.className = "feedback no";
        fb.textContent = "Belum tepat. Baca lagi kartunya, lalu coba lagi!";
      }
    }));

    // model 3D: tampil bila models/<id>.glb ada (bisa memakai file GLB dari Hunyuan3D yang sama dengan Unity)
    const mv = document.getElementById("mv");
    const hint = document.getElementById("hint");
    if (mv) {
      mv.addEventListener("load", () => {
        mv.style.visibility = "visible";
        app.querySelector(".fallback").style.display = "none";
        hint.textContent = "Geser untuk memutar · cubit untuk zoom";
      });
      mv.addEventListener("error", () => { mv.remove(); });
    }
  }

  // ---------- kuis besar ----------
  function renderQuiz() {
    const qs = shuffle(ANIMALS).map(a => ({ a, q: a.quiz }));
    let idx = 0, score = 0;

    function step() {
      if (idx >= qs.length) return finish();
      const { a, q } = qs[idx];
      app.innerHTML = `
        <div class="panel center">
          <div class="quiz-head"><span>Soal ${idx + 1} dari ${qs.length}</span><span>⭐ ${score}</span></div>
          <div class="progress" style="margin:6px 0 10px"><div class="bar"><i style="width:${idx / qs.length * 100}%"></i></div></div>
          <p class="quiz-q">${a.emoji} ${q.q}</p>
          <div class="options">${optionsHtml(q.options)}</div>
          <p class="feedback" id="fb" aria-live="polite"></p>
          <div class="cta-row" style="justify-content:flex-end;margin-top:8px">
            <button class="btn" id="next" disabled>${idx === qs.length - 1 ? "Lihat nilai" : "Berikutnya →"}</button>
          </div>
        </div>`;
      const fb = document.getElementById("fb");
      const next = document.getElementById("next");
      app.querySelectorAll(".option").forEach(btn => btn.addEventListener("click", () => {
        const k = Number(btn.dataset.k);
        app.querySelectorAll(".option").forEach(o => (o.disabled = true));
        app.querySelector(`.option[data-k="${q.answer}"]`).classList.add("correct");
        if (k === q.answer) {
          score++;
          fb.className = "feedback ok"; fb.textContent = "🎉 Benar!";
          markKnown(a.id);
        } else {
          btn.classList.add("wrong");
          fb.className = "feedback no";
          fb.innerHTML = `Jawabannya: <em>${q.options[q.answer]}</em>. <a href="#${a.slug}">Pelajari ${a.name}</a>`;
        }
        next.disabled = false; next.focus();
      }));
      next.addEventListener("click", () => { idx++; step(); });
    }

    function finish() {
      const msg = score === qs.length ? "Luar biasa! Kamu penjaga terumbu karang sejati! 🏆"
        : score >= qs.length * 0.6 ? "Hebat! Sedikit lagi jadi ahli laut! 🐬"
        : "Ayo baca lagi kartu hewannya, lalu coba lagi! 🐠";
      app.innerHTML = `
        <div class="panel center" style="text-align:center">
          <h2 style="font-size:32px;margin:0">Nilai kamu</h2>
          <p class="score-big">${score} / ${qs.length}</p>
          <p><strong>${msg}</strong></p>
          <div class="cta-row">
            <button class="btn" id="again">🔁 Main lagi</button>
            <a class="btn ghost" href="#">Kembali ke hewan</a>
          </div>
        </div>`;
      document.getElementById("again").addEventListener("click", renderQuiz);
    }
    step();
  }

  // ---------- permainan cocokkan makanan ----------
  function renderMatch() {
    const animals = shuffle(FOOD.map(f => byId(f.id)));
    const foods = shuffle(FOOD.slice());
    let selected = null, done = 0;

    app.innerHTML = `
      <div class="panel center">
        <h2 style="margin:0 0 4px;font-size:32px">🧩 Siapa Makan Apa?</h2>
        <p style="margin:0 0 16px">Ketuk seekor hewan, lalu ketuk makanan favoritnya.</p>
        <div class="match">
          <div class="col">${animals.map(a => `<button class="chip" data-id="${a.id}"><span class="e">${a.emoji}</span>${a.name}</button>`).join("")}</div>
          <div class="col">${foods.map(f => `<button class="chip" data-food="${f.id}">${f.food}</button>`).join("")}</div>
        </div>
        <p class="feedback" id="fb" aria-live="polite"></p>
        <div class="cta-row"><button class="btn ghost" id="reset">🔁 Ulangi</button></div>
      </div>`;

    const fb = document.getElementById("fb");
    app.querySelectorAll("[data-id]").forEach(b => b.addEventListener("click", () => {
      if (b.classList.contains("done")) return;
      app.querySelectorAll("[data-id]").forEach(x => x.classList.remove("selected"));
      b.classList.add("selected"); selected = b;
    }));
    app.querySelectorAll("[data-food]").forEach(b => b.addEventListener("click", () => {
      if (b.classList.contains("done")) return;
      if (!selected) { fb.className = "feedback no"; fb.textContent = "Pilih hewannya dulu ya!"; return; }
      if (b.dataset.food === selected.dataset.id) {
        b.classList.add("done"); selected.classList.remove("selected"); selected.classList.add("done");
        b.disabled = true; selected.disabled = true;
        done++; selected = null;
        fb.className = "feedback ok";
        fb.textContent = done === FOOD.length ? "🏆 Semua cocok! Kamu tahu makanan hewan laut!" : "🎉 Cocok!";
      } else {
        b.classList.remove("shake"); void b.offsetWidth; b.classList.add("shake");
        fb.className = "feedback no"; fb.textContent = "Hmm, bukan itu makanannya. Coba lagi!";
      }
    }));
    document.getElementById("reset").addEventListener("click", renderMatch);
  }

  // ---------- gelembung latar ----------
  (function bubbles() {
    const host = document.querySelector(".bubbles");
    for (let n = 0; n < 14; n++) {
      const s = document.createElement("span");
      const size = 8 + Math.random() * 26;
      s.style.width = s.style.height = size + "px";
      s.style.left = Math.random() * 100 + "%";
      s.style.animationDuration = 9 + Math.random() * 12 + "s";
      s.style.animationDelay = -Math.random() * 20 + "s";
      host.appendChild(s);
    }
  })();

  window.addEventListener("hashchange", route);
  route();
})();
