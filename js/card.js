/* Which Kitchen Appliance Are You? – the shareable result card, drawn on a canvas.
   Quiz.drawCard(canvas, id, "square") = 1080x1080 card people share or save.
   Quiz.drawCard(canvas, id, "wide")   = 1200x630 link preview for the result's own page (see social/card.html). */
(function () {
  "use strict";
  const Q = (window.Quiz = window.Quiz || {});
  const F = "Rubik, system-ui, -apple-system, 'Segoe UI', sans-serif";
  Q.SITE_URL = "https://memoryleakgames.com/kitchen-appliance-quiz/";
  Q.SITE_SHORT = "memoryleakgames.com/kitchen-appliance-quiz";

  // Wait for Rubik so the canvas doesn't draw in a fallback font. Gives up after 2.5 s.
  Q.fontsReady = function () {
    if (!document.fonts || !document.fonts.load) return Promise.resolve();
    const all = Promise.all(["400", "500", "700", "800"].map(function (w) { return document.fonts.load(w + " 40px Rubik"); }));
    return Promise.race([all, new Promise(function (r) { setTimeout(r, 2500); })]).catch(function () {});
  };

  let icon = null;
  function studioIcon() {
    if (!icon) { icon = new Image(); icon.src = (Q.BASE || "") + "images/ml-icon-64.png"; }
    return icon;
  }
  Q.iconReady = function () {
    const im = studioIcon();
    if (im.complete) return Promise.resolve();
    return new Promise(function (r) { im.onload = im.onerror = r; setTimeout(r, 2500); });
  };

  function wrap(ctx, text, maxW) {
    const words = text.split(" "), lines = [];
    let line = "";
    words.forEach(function (w) {
      const t = line ? line + " " + w : w;
      if (ctx.measureText(t).width > maxW && line) { lines.push(line); line = w; } else line = t;
    });
    if (line) lines.push(line);
    return lines;
  }
  function fit(ctx, text, weight, size, maxW) {
    for (; size > 20; size -= 2) { ctx.font = weight + " " + size + "px " + F; if (ctx.measureText(text).width <= maxW) break; }
    return size;
  }
  function box(ctx, x, y, w, h, fill, line, shadow) {
    if (shadow) { ctx.fillStyle = "#000"; ctx.fillRect(x + shadow, y + shadow, w, h); }
    ctx.fillStyle = "#000"; ctx.fillRect(x, y, w, h);
    ctx.fillStyle = fill; ctx.fillRect(x + line, y + line, w - 2 * line, h - 2 * line);
  }
  // A tilted yellow sticker. `text` may hold several lines separated by a line break.
  function sticker(ctx, x, y, text, size) {
    const lines = text.split("\n"), lh = size * 1.2;
    ctx.save();
    ctx.translate(x, y); ctx.rotate(-0.05);
    ctx.font = "800 " + size + "px " + F;
    const w = Math.max.apply(null, lines.map(function (l) { return ctx.measureText(l).width; })) + size * 1.2;
    const h = lines.length * lh + size * 0.75;
    box(ctx, 0, 0, w, h, "#FFC845", 5, 8);
    ctx.fillStyle = "#000"; ctx.textBaseline = "middle";
    lines.forEach(function (l, i) { ctx.fillText(l, size * 0.6, size * 0.375 + lh * (i + 0.5) + 2); });
    ctx.restore();
  }
  function header(ctx, x, y, w, h, size) {
    ctx.fillStyle = "#7A5CFF"; ctx.fillRect(x, y, w, h);
    ctx.fillStyle = "#000"; ctx.fillRect(x, y + h - 5, w, 5);
    ctx.textBaseline = "middle";
    ctx.font = "800 " + size + "px " + F;
    ctx.fillStyle = "#000"; ctx.fillText("QuizzTastic!", x + 30 + 3, y + h / 2 + 3);
    ctx.fillStyle = "#FFC845"; ctx.fillText("QuizzTastic!", x + 30, y + h / 2);
    const lw = ctx.measureText("QuizzTastic!").width;
    ctx.font = "700 " + Math.round(size * 0.62) + "px " + F;
    ctx.fillStyle = "#fff";
    const t = "Which Kitchen Appliance Are You?";
    const tw = ctx.measureText(t).width;
    if (x + 30 + lw + 40 + tw < x + w - 30) ctx.fillText(t, x + w - 30 - tw, y + h / 2);
  }

  Q.drawCard = function (canvas, id, kind) {
    const r = Q.byId[id];
    const wide = kind === "wide";
    const W = wide ? 1200 : 1080, H = wide ? 630 : 1080;
    canvas.width = W; canvas.height = H;
    const ctx = canvas.getContext("2d");
    ctx.imageSmoothingEnabled = false;
    ctx.textBaseline = "alphabetic";

    // Background: the result's accent with a faint pixel grid, then the white card.
    ctx.fillStyle = r.accent; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = "rgba(0,0,0,0.06)";
    for (let gx = 0; gx < W; gx += 24) for (let gy = (gx / 24) % 2 ? 12 : 0; gy < H; gy += 24) ctx.fillRect(gx, gy, 6, 6);

    if (!wide) {
      const cx = 50, cy = 50, cw = W - 110, ch = H - 110;
      box(ctx, cx, cy, cw, ch, "#FAF7F0", 6, 14);
      header(ctx, cx + 6, cy + 6, cw - 12, 96, 46);
      ctx.fillStyle = "#1E2328"; ctx.textBaseline = "alphabetic";
      ctx.font = "500 46px " + F; ctx.fillText("I'm the", cx + 50, cy + 190);
      const ns = fit(ctx, r.name, "800", 124, cw - 100);
      ctx.font = "800 " + ns + "px " + F; ctx.fillText(r.name, cx + 46, cy + 190 + ns * 0.98);
      // Sprite on a little accent tile.
      const sx = cx + 50, sy = cy + 340;
      box(ctx, sx, sy, 352, 352, r.accent, 5, 0);
      Q.drawSprite(ctx, id, sx + 16, sy + 16, 10);
      // One-liner and traits.
      const tx = sx + 352 + 44, tw = cx + cw - 50 - tx;
      ctx.font = "700 42px " + F; ctx.fillStyle = "#1E2328";
      let y = sy + 34;
      wrap(ctx, r.line, tw).forEach(function (l) { ctx.fillText(l, tx, y); y += 52; });
      y += 22;
      ctx.font = "500 32px " + F;
      r.traits.forEach(function (t) {
        const ls = wrap(ctx, t, tw - 40);
        ctx.fillStyle = "#000"; ctx.fillRect(tx, y - 24, 22, 22);
        ctx.fillStyle = r.accent; ctx.fillRect(tx + 4, y - 20, 14, 14);
        ctx.fillStyle = "#1E2328";
        ls.forEach(function (l) { ctx.fillText(l, tx + 40, y); y += 40; });
        y += 14;
      });
      sticker(ctx, sx + 10, sy + 352 + 34, "Only 4% of people\nget this result!", 34);
      // Footer: studio icon and the address.
      const fy = cy + ch - 100;
      ctx.fillStyle = "#000"; ctx.fillRect(cx + 6, fy - 5, cw - 12, 5);
      ctx.fillStyle = "#EFE7D3"; ctx.fillRect(cx + 6, fy, cw - 12, 94);
      const im = studioIcon();
      if (im.complete && im.naturalWidth) ctx.drawImage(im, cx + 40, fy + 15, 64, 64);
      ctx.fillStyle = "#1E2328"; ctx.textBaseline = "middle";
      ctx.font = "700 32px " + F; ctx.fillText("Which one are you?", cx + 124, fy + 32);
      ctx.font = "500 28px " + F; ctx.fillText(Q.SITE_SHORT, cx + 124, fy + 66);
    } else {
      const cx = 40, cy = 40, cw = W - 94, ch = H - 94;
      box(ctx, cx, cy, cw, ch, "#FAF7F0", 6, 12);
      header(ctx, cx + 6, cy + 6, cw - 12, 80, 40);
      const sx = cx + 40, sy = cy + 120;
      box(ctx, sx, sy, 352, 352, r.accent, 5, 0);
      Q.drawSprite(ctx, id, sx + 16, sy + 16, 10);
      const tx = sx + 352 + 44, tw = cx + cw - 40 - tx;
      ctx.fillStyle = "#1E2328"; ctx.textBaseline = "alphabetic";
      ctx.font = "500 40px " + F; ctx.fillText("I'm the", tx, sy + 44);
      const ns = fit(ctx, r.name, "800", 96, tw);
      ctx.font = "800 " + ns + "px " + F; ctx.fillText(r.name, tx - 3, sy + 44 + ns * 0.98);
      ctx.font = "700 34px " + F;
      let y = sy + 44 + ns + 48;
      wrap(ctx, r.line, tw).forEach(function (l) { ctx.fillText(l, tx, y); y += 44; });
      sticker(ctx, tx, sy + 352 - 64, "Which one are you? Take the quiz", 28);
    }
    return canvas;
  };
})();
