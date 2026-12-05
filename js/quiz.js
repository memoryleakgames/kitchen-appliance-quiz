/* Which Kitchen Appliance Are You? – scoring. No DOM here, so tools/balance.html can run it too. */
(function () {
  "use strict";
  const Q = (window.Quiz = window.Quiz || {});

  // picks[i] = the index (0–3) of the answer chosen for question i. Returns { id, totals }.
  // Highest total wins. A tie goes to whichever tied appliance the latest answers favoured,
  // so the last question works as the tie-breaker.
  Q.score = function (picks) {
    const totals = {};
    Q.RESULTS.forEach(function (r) { totals[r.id] = 0; });
    picks.forEach(function (pick, i) {
      const p = Q.QUESTIONS[i].a[pick].p;
      for (const id in p) totals[id] += p[id];
    });
    let best = -1, tied = [];
    Q.RESULTS.forEach(function (r) {
      if (totals[r.id] > best) { best = totals[r.id]; tied = [r.id]; }
      else if (totals[r.id] === best) tied.push(r.id);
    });
    let id = tied[0];
    if (tied.length > 1) {
      outer:
      for (let i = picks.length - 1; i >= 0; i--) {
        const p = Q.QUESTIONS[i].a[picks[i]].p;
        // Prefer the 2-point favourite of this answer, then its 1-point runner-up.
        const order = Object.keys(p).sort(function (a, b) { return p[b] - p[a]; });
        for (const cand of order) if (tied.indexOf(cand) >= 0) { id = cand; break outer; }
      }
    }
    return { id: id, totals: totals };
  };
})();
