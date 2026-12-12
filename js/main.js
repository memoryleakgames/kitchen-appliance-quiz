/* Which Kitchen Appliance Are You? – screens, input and sharing. */
(function () {
  "use strict";
  const Q = window.Quiz;
  const $ = function (id) { return document.getElementById(id); };
  const screens = ["start", "question", "calc", "result", "gallery"];

  // ---- Saved data (browser only) ----
  const store = {
    get: function (k, d) { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* private mode */ } }
  };
  let seen = store.get("kaq.seen", []);
  let last = store.get("kaq.last", null);

  // On a result's own page (e.g. toaster/), the body says which result it is.
  const pageResult = document.body.dataset.result || null;

  let picks = [], qi = 0, locked = false, calcTimer = null;
  let current = null, mode = "mine";   // mode: mine | friend | browse

  function show(name) {
    screens.forEach(function (s) { $(s).hidden = s !== name; });
    document.body.dataset.screen = name;
    window.scrollTo(0, 0);
    setTimeout(function () { aim(name); }, 0); // once the screen's buttons are in
  }

  // The screen's main button: where a keyboard or controller starts.
  function aim(name) {
    const old = document.querySelector("[data-ml-default]"), b = $(name).querySelector(name === "question" ? ".answer" : ".btn.primary");
    if (old) old.removeAttribute("data-ml-default");
    if (!b) return;
    b.setAttribute("data-ml-default", "");
    const d = input.device();
    if (name !== "question" && (d === "keyboard" || d === "pad")) b.focus({ preventScroll: true });
  }

  function button(label, cls, onClick) {
    const b = document.createElement("button");
    b.type = "button"; b.className = "btn " + (cls || ""); b.textContent = label;
    b.addEventListener("click", onClick);
    return b;
  }

  // ---- Start ----
  function buildStart() {
    const row = $("start-sprites");
    Q.RESULTS.forEach(function (r) {
      const tile = document.createElement("span");
      tile.className = "tile"; tile.style.background = r.accent;
      tile.appendChild(Q.spriteCanvas(r.id, 2));
      row.appendChild(tile);
    });
  }

  function startQuiz() {
    Q.sound.unlock(); Q.sound.click();
    picks = []; qi = 0;
    show("question");
    renderQuestion();
  }

  // ---- Questions ----
  function renderQuestion() {
    const q = Q.QUESTIONS[qi];
    $("q-num").textContent = "Question " + (qi + 1) + " of " + Q.QUESTIONS.length;
    $("q-fill").style.width = (qi / Q.QUESTIONS.length * 100) + "%";
    $("q-text").textContent = q.q;
    const box = $("answers");
    box.textContent = "";
    q.a.forEach(function (a, i) {
      const b = document.createElement("button");
      b.type = "button"; b.className = "answer";
      b.innerHTML = '<span class="key">' + "ABCD"[i] + "</span><span></span>";
      b.lastChild.textContent = a.t;
      if (!i) b.setAttribute("data-ml-default", "");
      b.addEventListener("click", function () { pick(i, b); });
      box.appendChild(b);
    });
    locked = false;
    // Keyboard and controller players land on the first answer; everyone else keeps the question in focus.
    const d = input.device();
    (d === "keyboard" || d === "pad" ? box.firstChild : $("q-text")).focus({ preventScroll: true });
  }

  function pick(i, el) {
    if (locked) return;
    locked = true;
    Q.sound.click();
    if (el) el.classList.add("picked");
    picks[qi] = i;
    setTimeout(function () {
      qi++;
      if (qi < Q.QUESTIONS.length) renderQuestion();
      else calculate();
    }, 180);
  }

  // ---- Calculating ----
  const CALC_LINES = ["Analyzing your vibes…", "Consulting the toaster council…", "Checking your star sign (and your fridge)…", "Descaling the results…"];
  function calculate() {
    const id = Q.score(picks).id;
    show("calc");
    Q.sound.dialup();
    let step = 0;
    const t0 = performance.now(), DUR = 2000;
    $("calc-line").textContent = CALC_LINES[0];
    function tick() {
      const k = Math.min(1, (performance.now() - t0) / DUR);
      $("calc-fill").style.width = (k * 100) + "%";
      const s = Math.min(CALC_LINES.length - 1, Math.floor(k * CALC_LINES.length));
      if (s !== step) { step = s; $("calc-line").textContent = CALC_LINES[s]; }
      if (k < 1) calcTimer = requestAnimationFrame(tick); else finish(id);
    }
    calcTimer = requestAnimationFrame(tick);
    $("calc").onclick = function () { finish(id); };
  }
  function finish(id) {
    if (calcTimer) cancelAnimationFrame(calcTimer);
    calcTimer = null;
    $("calc").onclick = null;
    if (document.body.dataset.screen !== "calc") return;
    last = id; store.set("kaq.last", id);
    if (seen.indexOf(id) < 0) { seen.push(id); store.set("kaq.seen", seen); }
    showResult(id, "mine");
    Q.sound.tada();
  }

  // ---- Result ----
  function showResult(id, m) {
    const r = Q.byId[id];
    current = id; mode = m;
    show("result");
    document.title = (m === "browse" ? "The " + r.name : (m === "friend" ? "Your friend is the " + r.name : "I'm the " + r.name)) +
      " · Which Kitchen Appliance Are You?";
    $("r-kicker").textContent = m === "mine" ? "You're the" : (m === "friend" ? "Your friend is the" : "Meet the");
    $("r-name").textContent = r.name;
    $("r-line").textContent = r.line;
    $("r-blurb").textContent = r.blurb;
    $("r-status").textContent = "";
    pal($("r-friend"), r.friend);
    pal($("r-clash"), r.clash);
    document.documentElement.style.setProperty("--accent", r.accent);

    const canvas = $("card");
    canvas.setAttribute("aria-label", "Result card: " + r.name + ". " + r.line);
    Q.drawCard(canvas, id, "square");
    Promise.all([Q.fontsReady(), Q.iconReady()]).then(function () { if (current === id) Q.drawCard(canvas, id, "square"); });

    const top = $("r-buttons"), bottom = $("r-buttons-2");
    top.textContent = ""; bottom.textContent = "";
    if (m === "mine") {
      if (navigator.share) top.appendChild(button("Share ▶", "primary", share));
      top.appendChild(button("Save image", navigator.share ? "small" : "primary", saveImage));
      top.appendChild(button("Copy link", "small", copyLink));
      bottom.appendChild(button("Retake the quiz", "", startQuiz));
      bottom.appendChild(button("See all 12 appliances", "", function () { showGallery(); }));
    } else if (m === "friend") {
      top.appendChild(button("Take the quiz ▶", "primary", startQuiz));
      top.appendChild(button("See all 12", "small", function () { showGallery(); }));
      bottom.appendChild(button("Take the quiz ▶", "primary", startQuiz));
    } else {
      top.appendChild(button("Back to all 12", "primary", function () { showGallery(); }));
      top.appendChild(button("Take the quiz", "small", startQuiz));
    }
  }

  function pal(el, id) {
    el.textContent = "";
    const r = Q.byId[id];
    const tile = document.createElement("span");
    tile.className = "tile small"; tile.style.background = r.accent;
    tile.appendChild(Q.spriteCanvas(id, 1));
    el.appendChild(tile);
    el.appendChild(document.createTextNode(r.name));
  }

  function shareText(r) {
    const line = r.line.charAt(0).toLowerCase() + r.line.slice(1);
    return "I'm the " + r.name + ": " + line + " Which kitchen appliance are you?";
  }
  function resultUrl(id) { return Q.SITE_URL + id + "/"; }

  function cardBlob() {
    return new Promise(function (resolve, reject) {
      try { $("card").toBlob(function (b) { b ? resolve(b) : reject(new Error("no image")); }, "image/png"); }
      catch (e) { reject(e); }
    });
  }
  function status(t) { $("r-status").textContent = t; }

  function share() {
    const r = Q.byId[current], text = shareText(r), url = resultUrl(current);
    Q.sound.click();
    cardBlob().then(function (blob) {
      const file = new File([blob], current + ".png", { type: "image/png" });
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        return navigator.share({ files: [file], text: text + "\n" + url });
      }
      return navigator.share({ title: "Which Kitchen Appliance Are You?", text: text, url: url });
    }, function () {
      return navigator.share({ title: "Which Kitchen Appliance Are You?", text: text, url: url });
    }).catch(function (e) {
      if (e && e.name === "AbortError") return;
      status("Sharing didn't work here. Try Save image or Copy link.");
    });
  }

  function saveImage() {
    Q.sound.click();
    cardBlob().then(function (blob) {
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "i-am-the-" + current + ".png";
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000);
      status("Saved. Post it everywhere.");
    }, function () {
      status("Can't save the picture from here. Try a screenshot!");
    });
  }

  function copyLink() {
    Q.sound.click();
    const r = Q.byId[current], text = shareText(r) + " " + resultUrl(current);
    const done = function () { status("Copied! Paste it in the group chat."); };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, fallback);
    } else fallback();
    function fallback() {
      const t = document.createElement("textarea");
      t.value = text; document.body.appendChild(t); t.select();
      try { document.execCommand("copy"); done(); } catch (e) { status(resultUrl(current)); }
      t.remove();
    }
  }

  // ---- Gallery ----
  function showGallery() {
    show("gallery");
    document.title = "All 12 appliances · Which Kitchen Appliance Are You?";
    $("g-note").textContent = seen.length
      ? "Check marks show the ones you've been (" + seen.length + " of 12). Tap one to meet it."
      : "Tap one to meet it.";
    $("g-back-btn").hidden = !last;
    const grid = $("g-grid");
    grid.textContent = "";
    Q.RESULTS.forEach(function (r) {
      const b = document.createElement("button");
      b.type = "button"; b.className = "g-item" + (seen.indexOf(r.id) >= 0 ? " seen" : "");
      const tile = document.createElement("span");
      tile.className = "tile"; tile.style.background = r.accent;
      tile.appendChild(Q.spriteCanvas(r.id, 2));
      b.appendChild(tile);
      const t = document.createElement("span"); t.className = "g-text";
      t.innerHTML = "<b></b><span></span>";
      t.firstChild.textContent = r.name; t.lastChild.textContent = r.line;
      b.appendChild(t);
      if (seen.indexOf(r.id) >= 0) b.setAttribute("aria-label", r.name + " (you've been this one)");
      b.addEventListener("click", function () { Q.sound.click(); showResult(r.id, "browse"); });
      grid.appendChild(b);
    });
  }

  // ---- Related quizzes ----
  function buildRelated() {
    const box = $("related");
    Q.RELATED.forEach(function (q) {
      const a = document.createElement("a");
      a.href = q.href; a.className = "rel"; a.style.setProperty("--c", q.c);
      a.innerHTML = "<b></b>" + (q.note ? "<small></small>" : "") + "<span>Take it ▶</span>";
      a.firstChild.textContent = q.t;
      if (q.note) a.childNodes[1].textContent = q.note;
      box.appendChild(a);
    });
  }

  // ---- Sound button ----
  function syncMute() {
    const m = Q.sound.muted;
    $("mute-btn").textContent = m ? "🔇" : "🔊";
    $("mute-btn").setAttribute("aria-pressed", m ? "true" : "false");
    $("mute-btn").setAttribute("aria-label", m ? "Sound off" : "Sound on");
  }

  // ---- Keyboard: 1–4 or A–D pick an answer (js/input.js moves between buttons with the arrows) ----
  document.addEventListener("keydown", function (e) {
    if (e.ctrlKey || e.metaKey || e.altKey || menus.top()) return;
    if (document.body.dataset.screen === "question") {
      const k = e.key.toLowerCase();
      let i = "1234".indexOf(k);
      if (i < 0) i = "abcd".indexOf(k);
      if (i >= 0 && k.length === 1) { e.preventDefault(); const b = $("answers").children[i]; pick(i, b); return; }
    } else if (document.body.dataset.screen === "calc" && (e.key === "Enter" || e.key === " ")) {
      e.preventDefault(); $("calc").click();
    }
  });

  // ---- Wire up ----
  $("start-btn").addEventListener("click", startQuiz);
  $("start-gallery-btn").addEventListener("click", function () { Q.sound.click(); showGallery(); });
  $("g-quiz-btn").addEventListener("click", startQuiz);
  $("g-back-btn").addEventListener("click", function () { if (last) showResult(last, "mine"); });
  $("over-btn").addEventListener("click", function () { Q.sound.click(); show("start"); });
  $("mute-btn").addEventListener("click", function () { menus.mute(); Q.sound.click(); });

  // ---- Controllers, How to play and Settings (studio standard: js/input.js and js/menus.js) ----
  function goBack() {
    if (screen() === "gallery") { if (last) showResult(last, "mine"); else show("start"); }
    else if (screen() === "result") { if (mode === "browse") showGallery(); else show("start"); }
  } // no Back during the questions: answers are final
  function screen() { return document.body.dataset.screen; }
  const input = window.ML.input.create({
    actions: {
      move: { keys: ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"], pad: [12, 13, 14, 15], label: "Choose", touch: "Tap" },
      confirm: { keys: ["Enter", "Space"], pad: [0], label: "Pick", touch: "Tap" },
      answer: { keys: ["Digit1", "Digit2", "Digit3", "Digit4"], pad: [], label: "Pick an answer (or A to D)" },
      back: { keys: ["Escape", "Backspace"], pad: [1], label: "Back" },
      pause: { keys: ["KeyP"], pad: [9], label: "Settings", touch: "⚙ button" },
      help: { keys: ["KeyH", "Slash"], pad: [8], label: "How to play", touch: "How to play button" },
      mute: { keys: ["KeyM"], pad: [], label: "Sound on or off", touch: "Sound button" },
    },
    onPauseKey: function () { if (screen() !== "calc" && !menus.top()) menus.settings(); },
    onMenuBack: goBack,
  });
  const menus = window.ML.menus({
    input: input,
    screen: function () { return screen() === "calc" ? null : document.body; },
    help: "<p>Answer ten questions and find out which kitchen appliance you are.</p>" +
      "<ul><li>Pick whichever answer sounds most like you. There's no timer and no wrong answer.</li>" +
      "<li>Answers are final. No take-backs, but you can start over or retake it.</li>" +
      "<li>There are 12 appliances to get. <b>See all 12</b> shows the ones you've been.</li></ul>",
    table: ["move", "confirm", "answer", "back", "pause", "help", "mute"],
    rows: ["sound", "volume", "text", "motion", "swap"],
    oldMute: "kaq.muted",
    apply: function (s) { Q.sound.setMuted(!s.sound); Q.sound.setVolume(s.volume); syncMute(); },
    frame: function (io) { if (screen() === "calc" && (io.hit("confirm") || io.hit("back"))) $("calc").click(); },
  });

  buildStart();
  buildRelated();
  if (pageResult && Q.byId[pageResult]) showResult(pageResult, pageResult === last ? "mine" : "friend");
  else show("start");

  // Console helpers for testing: Quiz.debug.result("toaster"), Quiz.debug.friend("kettle").
  Q.debug = {
    result: function (id) { showResult(id, "mine"); },
    friend: function (id) { showResult(id, "friend"); },
    browse: function (id) { showResult(id, "browse"); },
    gallery: showGallery
  };
})();
