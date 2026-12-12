/* Which Kitchen Appliance Are You? – synthesized sounds (Web Audio, no files). */
(function () {
  "use strict";
  const Q = (window.Quiz = window.Quiz || {});
  let ac = null, out = null, muted = false, vol = 0.8; // both come from the studio's shared Settings (main.js)

  function ctx() {
    if (!ac) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ac = new AC();
      out = ac.createGain(); out.gain.value = vol / 0.8; out.connect(ac.destination); // 0.8 (the default) plays as designed
    }
    // iPhone starts the context suspended until a tap; every sound comes from a tap, so resume here.
    if (ac.state === "suspended") ac.resume();
    return ac;
  }

  function tone(freq, start, dur, type, vol, slideTo) {
    const a = ctx(); if (!a) return;
    const t = a.currentTime + start;
    const o = a.createOscillator(), g = a.createGain();
    o.type = type || "square";
    o.frequency.setValueAtTime(freq, t);
    if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol || 0.08, t + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(out);
    o.start(t); o.stop(t + dur + 0.02);
  }

  Q.sound = {
    get muted() { return muted; },
    setMuted: function (m) { muted = !!m; },
    setVolume: function (v) { vol = v; if (out) out.gain.value = v / 0.8; },
    // Unlock audio on the first tap (iPhone needs a sound started inside a touch handler).
    unlock: function () { if (!muted) tone(1, 0, 0.01, "sine", 0.0002); },
    click: function () { if (muted) return; tone(660, 0, 0.05, "square", 0.05); tone(990, 0.04, 0.06, "square", 0.04); },
    // A short dial-up style warble while "calculating".
    dialup: function () {
      if (muted) return;
      [[1200, 0], [2100, 0.12], [1300, 0.24], [2400, 0.3], [980, 0.42], [1800, 0.5]].forEach(function (n) {
        tone(n[0], n[1], 0.1, "square", 0.025, n[0] * 1.3);
      });
      tone(350, 0.65, 0.5, "sawtooth", 0.02, 2200);
      for (let i = 0; i < 8; i++) tone(1400 + (i % 2) * 900, 1.2 + i * 0.07, 0.06, "square", 0.02);
    },
    tada: function () {
      if (muted) return;
      [[523, 0], [659, 0.09], [784, 0.18], [1047, 0.3]].forEach(function (n) { tone(n[0], n[1], 0.18, "square", 0.06); });
      tone(1047, 0.3, 0.5, "triangle", 0.07);
    }
  };
})();
