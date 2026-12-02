"use strict";
/* Ouvrons la machine ! — site logic. No text here: every word comes from js/strings.<lang>.js */
const LANG = "fr", S = window.STR[LANG];
const $ = id => document.getElementById(id);
const el = (tag, cls, txt) => { const e = document.createElement(tag); if (cls) e.className = cls; if (txt !== undefined) e.textContent = txt; return e; };
const get = path => path.split(".").reduce((o, k) => (o == null ? o : o[k]), S);
const fr = (n, d = 2) => n.toFixed(d).replace(".", S.dec);
const trim = n => String(Math.round(n * 10000) / 10000).replace(".", S.dec);
const NS = "http://www.w3.org/2000/svg";
document.documentElement.lang = S.lang;
document.querySelectorAll("[data-t]").forEach(e => { e.textContent = get(e.dataset.t); });
document.querySelectorAll("[data-title]").forEach(e => { e.textContent = S.titles[+e.dataset.title]; });

/* ---------------- shell: brand, navigation, hash routes ---------------- */
$("brand").innerHTML = ""; $("brand").append(S.brand[0] + " ", el("span", "", S.brand[1]));
$("heroT").append(S.brand[0] + " ", el("span", "", S.brand[1]));
S.routes.forEach((r, i) => { const a = el("a"); a.href = "#" + r; a.append(el("b", "", String(i + 1)), S.nav[i]); $("nav").appendChild(a); });
const hooks = {};                       // called when a page becomes visible
function route() {
  let i = S.routes.indexOf(location.hash.replace("#", "")); if (i < 0) i = 0;
  S.routes.forEach((r, k) => { $("p-" + r).classList.toggle("on", k === i); $("nav").children[k].toggleAttribute("aria-current", false); });
  const cur = $("nav").children[i]; cur.setAttribute("aria-current", "page"); cur.scrollIntoView({ block: "nearest", inline: "center" });
  const p = $("prev"), n = $("next");
  p.classList.toggle("off", i === 0); n.classList.toggle("off", i === S.routes.length - 1);
  if (i > 0) { p.href = "#" + S.routes[i - 1]; $("prevT").textContent = S.titles[i - 1]; }
  if (i < S.routes.length - 1) { n.href = "#" + S.routes[i + 1]; $("nextT").textContent = S.titles[i + 1]; }
  document.title = i === 0 ? S.titles[0] : S.titles[i] + " — " + S.titles[0];
  if (i !== 0) { try { $("film").pause(); } catch (e) {} }
  window.scrollTo(0, 0);
  if (hooks[S.routes[i]]) hooks[S.routes[i]]();
}
window.addEventListener("hashchange", route);

/* ---------------- 1. home ---------------- */
(function home() {
  const files = ["media/teaser-court.mp4", "media/teaser-coda.mp4"], v = $("film");
  S.home.cuts.forEach((c, i) => { const b = el("button", "", c); b.type = "button"; b.setAttribute("aria-pressed", String(i === 0)); b.onclick = () => { [...$("cuts").children].forEach((x, k) => x.setAttribute("aria-pressed", String(k === i))); v.pause(); v.src = files[i]; v.load(); }; $("cuts").appendChild(b); });
  v.src = files[0];
  S.home.xp.forEach((x, i) => { const a = el("a", "xp"); a.href = "#" + S.routes[i + 1]; a.append(el("i", "", x[0]), el("b", "", x[1]), el("small", "", x[2])); $("xp").appendChild(a); });
})();

/* ---------------- 2. learning from errors ---------------- */
(function learn() {
  const T = S.learn, X = 100, Y = 110, RATE = Y / X, W0 = 0.5;      // the course's A1 example
  let w = W0, n = 0, hist = [], mode = 0, manual = false;   // manual: the visitor placed the setting by hand
  T.modes.forEach((m, i) => { const b = el("button", "", m); b.type = "button"; b.onclick = () => { mode = i; draw(); }; $("lModes").appendChild(b); });
  function draw() {
    [...$("lModes").children].forEach((b, i) => b.setAttribute("aria-pressed", String(i === mode)));
    $("lLearn").classList.toggle("gone", mode !== 0); $("lTest").classList.toggle("gone", mode !== 1);
    const pred = X * w, err = Y - pred;
    $("lIn").textContent = X + " €"; $("lW").textContent = "× " + trim(w); $("lPred").textContent = fr(pred) + " $";
    $("lKnown").textContent = Y + " $"; $("lErr").textContent = fr(Math.abs(err)) + " $";
    const a = (Math.max(0, Math.min(2, w)) - 1) * 135 * Math.PI / 180;
    $("lDot").setAttribute("cx", 30 + 18 * Math.sin(a)); $("lDot").setAttribute("cy", 30 - 18 * Math.cos(a));
    $("lSlider").value = w; $("lCount").textContent = manual && n === 0 ? T.manualCount : T.count(n);
    $("lHist").innerHTML = ""; hist.slice(-6).forEach(h => $("lHist").appendChild(el("li", "", h.manual ? T.histManual(trim(h.w)) : T.hist(h.n, trim(h.w), fr(h.p), fr(h.e)))));
    $("lBtn").disabled = Math.abs(err) < 0.005;
    // test mode: the setting is used, never changed
    const amt = Math.max(0, parseFloat(String($("lAmount").value).replace(",", ".")) || 0), tp = amt * w, te = amt * RATE;
    $("tIn").textContent = trim(amt) + " €"; $("tW").textContent = "× " + trim(w); $("tPred").textContent = fr(tp) + " $";
    $("tFrozen").textContent = T.frozen(trim(w)); $("tExp").textContent = fr(te) + " $"; $("tGap").textContent = fr(Math.abs(te - tp)) + " $";
    const rel = Math.abs(w - RATE) / RATE; $("tMsg").textContent = rel > 0.3 ? T.tUntrained : rel > 0.03 ? T.tHalf : (manual && n === 0 ? T.tManual : T.tGood);
  }
  $("lBtn").onclick = () => {
    const pred = X * w, err = Y - pred, half = err / 2, dw = half / X, w0 = w;   // correct half the error
    w = w + dw; n++; hist.push({ n, w, p: X * w, e: Math.abs(Y - X * w) });
    $("lExplain").textContent = Math.abs(Y - X * w) < 0.5 ? T.near : T.explain(fr(Math.abs(err)), fr(Math.abs(half)), (dw >= 0 ? "+ " : "− ") + trim(Math.abs(dw)), "× " + trim(w0), "× " + trim(w));
    $("lOutBox").classList.add("hit"); setTimeout(() => $("lOutBox").classList.remove("hit"), 600); draw();
  };
  /* a hand-placed setting restarts the story: the count returns to zero and the history says so */
  $("lSlider").oninput = e => { w = Math.round(parseFloat(e.target.value) * 100) / 100; manual = true; n = 0; hist = [{ manual: true, w }]; $("lExplain").textContent = ""; draw(); };
  $("lReset").onclick = () => { w = W0; n = 0; hist = []; manual = false; $("lExplain").textContent = ""; draw(); };
  $("lAmount").oninput = draw;
  draw();
  window.__learn = { step: () => $("lBtn").click(), mode: m => { mode = m; draw(); } };
})();

/* ---------------- 2b. learning language: a miniature model that really learns ----------------
   Three settings (one per possible continuation of one sentence start), softmax probabilities, mean cross-entropy over the
   training texts, one full-batch gradient step per pass. Nothing is scripted: every number shown is computed here. */
(function lm() {
  const T = S.lm, L = S.learn, W = T.words, LR = 1;
  /* training comes first, use comes after: this page happens during training */
  L.tl.forEach((t, i) => { const d = el("div", "tlbox" + (i === 0 ? " here" : "")); d.append(el("small", "", t[0]), el("b", "", t[1]), el("span", "", t[2])); if (i === 0) d.appendChild(el("i", "", L.tlHere)); $("lTl").appendChild(d); if (i === 0) $("lTl").appendChild(el("div", "tlarr", "→")); });
  $("lTl").setAttribute("aria-label", L.tlAlt);
  $("mOpen").onclick = () => { const open = $("mAll").classList.toggle("gone") === false; $("mOpen").setAttribute("aria-expanded", String(open)); if (open) $("mAll").scrollIntoView({ behavior: "smooth", block: "start" }); };

  /* B1 — one text, several exercises: the text holds its own answers */
  let shown = 0;
  T.ex.forEach((x, i) => {
    const r = el("div", "ex"), a = el("div", "exctx"), b = el("button", "exbtn", T.bShow), t = el("b", "extgt gone", x[1]);
    a.append(x[0] + " ", el("span", "cur")); b.type = "button";
    b.onclick = () => { b.classList.add("gone"); t.classList.remove("gone"); shown++; if (shown === T.ex.length) $("mExDone").textContent = T.exDone; };
    r.append(a, b, t); $("mEx").appendChild(r);
  });

  /* B2 — training */
  let c = 0, z, ep, losses, last;
  const soft = v => { const m = Math.max(...v), e = v.map(x => Math.exp(x - m)), s = e.reduce((a, b) => a + b, 0); return e.map(x => x / s); };
  const counts = () => T.corpora[c].counts, total = () => counts().reduce((a, b) => a + b, 0), share = () => counts().map(n => n / total());
  const loss = () => { const p = soft(z), q = share(); return -q.reduce((a, v, i) => a + v * Math.log(p[i]), 0); };      // mean over the training texts
  const floor = () => -share().reduce((a, v) => a + (v > 0 ? v * Math.log(v) : 0), 0);                                   // what the texts themselves allow
  const settled = () => { const p = soft(z), q = share(); return Math.max(...p.map((v, i) => Math.abs(v - q[i]))) < 0.00015; };   // close enough for the display to show the proportions of the texts
  function reset() { z = W.map(() => 0); ep = 0; losses = [loss()]; last = null; draw(); }
  function pass() {
    if (settled()) return;
    const p = soft(z), q = share(), g = q.map((v, i) => v - p[i]);           // gradient of the mean error, for each setting
    let k = 0; g.forEach((v, i) => { if (Math.abs(v) > Math.abs(g[k])) k = i; });
    last = { k, p: p[k], up: g[k] > 0 }; z = z.map((v, i) => v + LR * g[i]); ep++; losses.push(loss());
  }
  T.corpora.forEach((co, i) => { const b = el("button", "", co.name); b.type = "button"; b.onclick = () => { const changed = c !== i; c = i; reset(); if (changed) { $("mSwap").textContent = T.swapped(co.name); ["mCorpus", "mRows"].forEach(id => { $(id).classList.remove("flash"); void $(id).offsetWidth; $(id).classList.add("flash"); }); } }; $("mCorp").appendChild(b); });
  W.forEach((w, i) => {
    const r = el("div", "lmrow"), k = document.createElementNS(NS, "svg"); k.setAttribute("class", "knob sm"); k.setAttribute("viewBox", "0 0 60 60"); k.setAttribute("aria-hidden", "true");
    k.innerHTML = '<circle cx="30" cy="30" r="27" fill="#1f5c52"/><circle id="mDot' + i + '" cx="30" cy="12" r="6" fill="#e8a020"/>';
    const lab = el("div", "lmlab"); lab.append(el("b", "", w), el("small", "", "")); lab.lastChild.id = "mZ" + i;
    const tr = el("div", "track"), f = el("div", "fill"); f.id = "mF" + i; tr.appendChild(f); const pc = el("span", "", ""); pc.id = "mP" + i;
    r.append(k, lab, tr, pc); $("mRows").appendChild(r);
  });
  $("mStem").textContent = T.stem + " ";
  function draw() {
    const p = soft(z), n = counts(), tot = total();
    [...$("mCorp").children].forEach((b, i) => b.setAttribute("aria-pressed", String(i === c)));
    $("mCorpus").innerHTML = ""; W.forEach((w, i) => { if (n[i]) { const li = el("li"); li.append(el("span", "", T.stem + " " + w + "."), el("b", "", T.times(n[i]))); $("mCorpus").appendChild(li); } });
    W.forEach((w, i) => {
      const a = Math.max(-1, Math.min(1, z[i] / 1.5)) * 135 * Math.PI / 180;
      $("mDot" + i).setAttribute("cx", 30 + 18 * Math.sin(a)); $("mDot" + i).setAttribute("cy", 30 - 18 * Math.cos(a));
      $("mZ" + i).textContent = T.lSetting + " " + (z[i] < 0 ? "− " : "") + fr(Math.abs(z[i]), 3); $("mF" + i).style.width = (100 * p[i]).toFixed(1) + "%"; $("mP" + i).textContent = fr(100 * p[i], 1) + " %";
    });
    $("mEp").textContent = String(ep); $("mLoss").textContent = fr(losses[losses.length - 1], 3);
    $("mSpark").classList.toggle("gone", losses.length < 2);
    const hi = Math.log(W.length) * 1.02, lo = floor() * 0.96, m = Math.max(12, losses.length - 1);
    $("mLine").setAttribute("points", losses.map((v, i) => (4 + 292 * i / m).toFixed(1) + "," + (4 + 46 * (hi - v) / (hi - lo)).toFixed(1)).join(" "));
    const done = settled(); $("mB1").disabled = $("mB10").disabled = done;
    if (ep > 0) $("mSwap").textContent = "";
    $("mMsg").textContent = done ? T.done(W.map((w, i) => n[i] ? T.part(w, n[i], tot) : null).filter(Boolean).join(", ")) + " " + T.swapHint : last ? T.explain(W[last.k], n[last.k], tot, fr(100 * last.p, 1), last.up) : T.start;
  }
  $("mB1").onclick = () => { pass(); draw(); };
  $("mB10").onclick = () => { for (let i = 0; i < 10; i++) pass(); draw(); };
  $("mReset").onclick = reset;
  reset();

  /* C — change of scale: a schematic field of settings. Nothing is computed here. */
  let st = 0, seed = 7, timer = null; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const still = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let dots = [];
  function place(d) { d.e.setAttribute("cx", (d.x + d.r * 0.62 * Math.sin(d.a)).toFixed(1)); d.e.setAttribute("cy", (d.y - d.r * 0.62 * Math.cos(d.a)).toFixed(1)); }
  function field() {
    const n = T.scale[st][0], cols = Math.ceil(Math.sqrt(n * 320 / 180)), rows = Math.ceil(n / cols), step = Math.min(320 / cols, 180 / rows), r = step * 0.38, f = $("mField");
    f.innerHTML = ""; dots = []; const ox = (320 - cols * step) / 2 + step / 2, oy = (180 - rows * step) / 2 + step / 2;
    for (let i = 0; i < n; i++) {
      const x = ox + (i % cols) * step, y = oy + Math.floor(i / cols) * step, k = document.createElementNS(NS, "circle"), e = document.createElementNS(NS, "circle");
      k.setAttribute("cx", x.toFixed(1)); k.setAttribute("cy", y.toFixed(1)); k.setAttribute("r", r.toFixed(2)); k.setAttribute("fill", "#1f5c52");
      e.setAttribute("r", Math.max(0.7, r * 0.2).toFixed(2)); e.setAttribute("fill", "#e8a020"); e.setAttribute("class", "fdot");
      const d = { x, y, r, a: (rnd() * 2 - 1) * 2.3, e }; place(d); dots.push(d); f.append(k, e);
    }
    const end = st === T.scale.length - 1; $("mScaleT").textContent = T.scale[st][1] + (end ? " " + T.scaleEnd : ""); $("mScale").disabled = end;
  }
  const nudge = () => dots.forEach(d => { d.a = Math.max(-2.3, Math.min(2.3, d.a + (rnd() - 0.5) * 0.5)); place(d); });      // every setting slightly adjusted, as in a training pass
  /* a real model: the share of its texts that was read is computed from the two published figures */
  const read = T.realCorpus.read / T.realCorpus.avail, pc = Math.round(read * 100), epo = fr(read, 1);
  T.real(pc).forEach(r => { const d = el("div", "fact"); d.append(el("small", "", r[0]), el("b", "", r[1])); $("mRealFacts").appendChild(d); });
  $("mBarRead").style.width = (read * 100).toFixed(1) + "%"; $("mBarPct").textContent = T.barPct(pc); $("mBar").setAttribute("aria-label", T.barAlt(pc)); $("mReal2").textContent = T.pReal2(pc, epo);
  T.realSrc.forEach((x, i) => { const a = el("a", "", x[0]); a.href = x[1]; a.rel = "noopener"; if (i) $("mRealSrc").append(" · "); $("mRealSrc").appendChild(a); });
  $("mScale").onclick = () => { if (st < T.scale.length - 1) st++; field(); };
  $("mScale0").onclick = () => { st = 0; field(); };
  field();
  hooks.apprendre = () => { clearInterval(timer); if (!still) timer = setInterval(() => { if (!$("p-apprendre").classList.contains("on")) { clearInterval(timer); return; } if (!$("mAll").classList.contains("gone")) nudge(); }, 1200); };
  window.__lm = { pass: () => { pass(); draw(); }, reset, corpus: i => { c = i; reset(); }, state: () => ({ z: z.slice(), p: soft(z), ep, loss: losses[losses.length - 1], floor: floor(), settled: settled() }) };
})();

/* ---------------- 3. everything is computed ---------------- */
(function calc() {
  const T = S.calc, enc = new TextEncoder(), bin = n => n.toString(2).padStart(8, "0");
  let stage = 0, chars = [];
  $("txt").value = T.def;
  const load = text => { chars = Array.from(text).slice(0, 12).map(ch => { const b = Array.from(enc.encode(ch)); return { ch, bytes: b.slice(), orig: b }; }); };
  const shown = c => { if (c.bytes.length > 1) return c.ch; const n = c.bytes[0]; return n >= 33 && n <= 126 ? String.fromCharCode(n) : (n === 32 ? "␣" : "□"); };
  function render(animate) {
    const rows = $("rows"); rows.innerHTML = "";
    chars.forEach((c, ci) => {
      const r = el("div", "row" + (animate ? " reveal" : "")); if (animate) r.style.animationDelay = (ci * 60) + "ms";
      r.appendChild(el("div", "tile" + (c.bytes.some((b, i) => b !== c.orig[i]) ? " changed" : ""), shown(c)));
      const d = el("div", "bytes" + (stage < 1 ? " hidden" : "")), b = el("div", "bytes" + (stage < 2 ? " hidden" : ""));
      c.bytes.forEach((n, bi) => {
        d.appendChild(el("div", "dec", String(n)));
        const line = el("div", "bits");
        bin(n).split("").forEach((x, k) => {
          const bt = el("button", "bit" + (x === "1" ? " one" : "") + (((n ^ c.orig[bi]) >> (7 - k)) & 1 ? " flipped" : ""), x);
          bt.type = "button"; bt.setAttribute("aria-label", x);
          if (c.bytes.length > 1) bt.disabled = true; else bt.onclick = () => flip(ci, k);
          line.appendChild(bt);
        });
        b.appendChild(line);
      });
      r.append(d, b); rows.appendChild(r);
    });
    const nb = chars.reduce((s, c) => s + c.bytes.length, 0);
    $("sum").textContent = T.sum(chars.length, nb, nb * 8); $("sum").classList.toggle("gone", stage < 2 || !chars.length);
    const multi = chars.find(c => c.bytes.length > 1);                      // real byte count: 2, 3 or 4
    $("utf").textContent = multi ? T.utf(multi.ch, T.words[multi.bytes.length]) : ""; $("utf").classList.toggle("gone", stage < 1 || !multi);
    $("flipOnly").classList.toggle("gone", !multi);
  }
  function flip(ci, k) {
    const c = chars[ci], before = c.bytes[0], a = shown(c); c.bytes[0] = before ^ (1 << (7 - k));
    const after = c.bytes[0], b = shown(c);
    $("flipMsg").textContent = b === "□" ? T.flippedNone(before, after) : T.flipped(a, before, b, after); render(false);
  }
  $("txt").addEventListener("input", e => { load(e.target.value); $("flipMsg").textContent = ""; render(false); });
  $("b1").onclick = () => { stage = 1; $("hDec").classList.remove("hidden"); $("b1").classList.add("gone"); $("b2").classList.remove("gone"); $("real").classList.remove("gone"); render(true); };
  $("b2").onclick = () => { stage = 2; $("hBin").classList.remove("hidden"); $("b2").classList.add("gone"); $("fliphint").classList.remove("gone"); $("secAsk").classList.remove("gone"); $("secAsk").classList.add("reveal"); render(true); };
  $("cReset").onclick = () => { load($("txt").value); $("flipMsg").textContent = ""; render(false); };
  function pair(box, a, b, verdict) {
    const A = Array.from(enc.encode(a)), B = Array.from(enc.encode(b));
    const line = (w, X, Y) => { const d = el("div", "word"); d.appendChild(el("b", "", w)); const cs = el("div", "codes"); X.forEach((n, i) => cs.appendChild(el("span", "code" + (Y[i] !== n ? " diff" : ""), String(n)))); d.appendChild(cs); return d; };
    box.append(line(a, A, B), line(b, B, A), el("div", "verdict", verdict));
  }
  $("b3").onclick = () => { $("b3").classList.add("gone"); pair($("pairA"), ...T.pairs[0]); pair($("pairB"), ...T.pairs[1]); $("cmp").classList.remove("gone"); $("secMap").classList.remove("gone"); $("secMap").classList.add("reveal"); };
  T.mapWords.forEach(([w, x, y]) => { const t = document.createElementNS(NS, "text"); t.setAttribute("x", x); t.setAttribute("y", y); t.setAttribute("text-anchor", "middle"); t.textContent = w; $("mapWords").appendChild(t); });
  load($("txt").value); render(false);
  window.__calc = { all: () => { $("b1").click(); $("b2").click(); flip(0, 7); $("b3").click(); } };
})();

/* ---------------- 4. context changes everything ----------------
   Two separate interactions. (1) Change the verb: the sentence, the numbers of « avocat » and its meaning change together, in one view.
   (2) Optional: touch any word to see what that word can use. The second never touches the numbers of the first. */
(function ctxPage() {
  const T = S.ctx; let ctx = 0, sel = 3;
  const words = () => { const t = T.tokens.slice(); t[1] = T.contexts[ctx].verb; return t; };
  /* how much token i uses each earlier token; a token never uses what comes after it */
  const weights = i => i === 0 ? [] : i === 1 ? [1] : i === 2 ? [0.35, 0.65] : T.contexts[ctx].w;
  const pct = v => Math.round(Math.max(0.03, Math.min(1, v)) * 100) + "%";
  function arcs(svgId, sentId, s, y0, hmax) {
    const svg = $(svgId), box = svg.getBoundingClientRect(); svg.innerHTML = ""; if (!box.width) return;
    const toks = [...$(sentId).children], w = weights(s), cx = t => { const r = t.getBoundingClientRect(); return r.left + r.width / 2 - box.left; };
    w.forEach((wt, k) => {
      const x1 = cx(toks[s]), x2 = cx(toks[k]), h = Math.min(hmax, 22 + Math.abs(x1 - x2) * 0.32), o = (0.35 + wt * 0.65).toFixed(2);
      const mk = (d, sw) => { const p = document.createElementNS(NS, "path"); p.setAttribute("d", d); p.setAttribute("fill", "none"); p.setAttribute("stroke", "#e8a020"); p.setAttribute("stroke-linecap", "round"); p.setAttribute("stroke-width", sw); p.setAttribute("opacity", o); svg.appendChild(p); };
      mk(`M${x1},${y0} C${x1},${y0 - h} ${x2},${y0 - h} ${x2},${y0}`, (1.5 + wt * 11).toFixed(1));
      mk(`M${x2 - 7},${y0 - 10} L${x2},${y0} L${x2 + 7},${y0 - 10}`, "2.5");
    });
  }
  const told = (w, s, W) => { if (!w.length) return T.first; const m = Math.max(...w), flat = w.length > 1 && m - Math.min(...w) < 0.1; return flat ? T.looksEven(W[s]) : T.looks(W[s], W[w.indexOf(m)]); };
  const drawArcs = () => { arcs("arcs", "sent", 3, 60, 54); arcs("arcs2", "sent2", sel, 96, 88); };
  function render() {
    const C = T.contexts[ctx], W = words(), sent = $("sent"), sent2 = $("sent2"), P = $("pairs");
    [...$("verbs").children].forEach((b, i) => b.setAttribute("aria-pressed", String(i === ctx)));
    /* (1) the sentence, the paired numbers of « avocat », its meaning */
    if (!sent.children.length) W.forEach((_, i) => sent.appendChild(el("div", "tok" + (i === 1 ? " verb" : "") + (i === 3 ? " sel" : ""))));
    [...sent.children].forEach((d, i) => { d.textContent = W[i]; });
    $("under").textContent = told(weights(3), 3, W);
    const now = T.base.map((v, k) => v + C.shift[k]);
    if (!P.children.length) T.base.forEach(v => { const g = el("div", "vpair"), a = el("div", "pb base"), b = el("div", "pb ctx"); a.style.height = pct(v); g.append(a, b); P.appendChild(g); $("pnBase").appendChild(el("div", "", fr(v))); $("pnCtx").appendChild(el("div")); });
    now.forEach((v, k) => { P.children[k].lastChild.style.height = pct(v); $("pnCtx").children[k].textContent = fr(v); });
    P.setAttribute("aria-label", T.pairsAlt(C.verb, C.cardT));
    $("vCtxT").textContent = T.vCtx(C.verb); $("cardT").textContent = C.cardT; $("cardP").textContent = C.cardP;
    /* (2) optional: what each word can use */
    if (!sent2.children.length) W.forEach((_, i) => { const b = el("button", "tok" + (i === 1 ? " verb" : "")); b.type = "button"; b.dataset.later = T.later; b.onclick = () => { sel = i; render(); }; sent2.appendChild(b); });
    [...sent2.children].forEach((b, i) => { b.textContent = W[i]; b.classList.toggle("sel", i === sel); b.classList.toggle("later", i > sel); b.classList.toggle("firstlater", i === sel + 1); b.setAttribute("aria-pressed", String(i === sel)); });
    $("under2").textContent = told(weights(sel), sel, W);
    requestAnimationFrame(drawArcs);
  }
  T.contexts.forEach((c, i) => { const b = el("button", "", c.verb); b.type = "button"; b.onclick = () => { ctx = i; render(); }; $("verbs").appendChild(b); });
  window.addEventListener("resize", drawArcs);
  hooks.contexte = render;             // the links need the page to be visible to be measured
  render();
  window.__ctx = { set: (c, s) => { ctx = c; sel = s; render(); }, state: () => ({ ctx, sel, now: T.base.map((v, k) => v + T.contexts[ctx].shift[k]) }) };
})();

/* ---------------- 5. guessing what comes next ---------------- */
(function gen() {
  const T = S.gen; let ci = 0, picked = [], counts = {}, tries = 0;
  /* a real weighted draw, made by the visitor's device, over illustrative percentages */
  const draw = opts => { let r = Math.random() * opts.reduce((s, o) => s + o[1], 0); for (const o of opts) { r -= o[1]; if (r <= 0) return o[0]; } return opts[opts.length - 1][0]; };
  function optsView(box, opts, hit) {
    box.innerHTML = "";
    opts.forEach(([w, p]) => { const r = el("div", "opt" + (w === hit ? " picked" : "")); const tr = el("div", "track"), f = el("div", "fill"); f.style.width = p + "%"; tr.appendChild(f); r.append(el("b", "", w === "." ? "." : w), tr, el("span", "", p + " %")); box.appendChild(r); });
  }
  function sentence(node, pre, stem, words, open) {
    node.innerHTML = ""; if (pre) node.append(el("span", "pre", pre), " "); node.append(stem);
    words.forEach(w => { node.append(/^[.,]$/.test(w) ? "" : " "); node.append(el("span", "new", w)); });
    if (open) node.append(el("span", "cur"));
  }
  function render() {
    const C = T.contexts[ci];
    [...$("gCtx").children].forEach((b, i) => b.setAttribute("aria-pressed", String(i === ci)));
    sentence($("gSent"), C.pre, T.stem, picked, picked.length < 2);
    const second = picked.length ? T.step2[picked[0]] : null;
    optsView($("gOpts"), second || C.opts, picked.length === 2 ? picked[1] : null);
    $("gNew").textContent = picked.length ? T.newCtx(C.pre + " " + T.stem + " " + picked[0]) : "";   // the whole preceding text, nothing dropped
    $("gPick").disabled = picked.length >= 2;
    $("gMsg").textContent = picked.length === 1 ? T.joined : picked.length === 2 ? T.done : "";
    const parts = Object.entries(counts).sort((a, b) => b[1] - a[1]).map(([w, n]) => `${w} × ${n}`).join(", ");
    $("gTally").textContent = tries ? T.tally(tries, parts) : ""; $("gTallyNote").textContent = tries >= 2 ? T.tallyNote : "";
  }
  T.contexts.forEach((c, i) => { const b = el("button", "", c.pre); b.type = "button"; b.onclick = () => { ci = i; picked = []; counts = {}; tries = 0; render(); }; $("gCtx").appendChild(b); });
  $("gPick").onclick = () => { const C = T.contexts[ci]; if (picked.length === 0) { const w = draw(C.opts); picked.push(w); counts[w] = (counts[w] || 0) + 1; tries++; } else if (picked.length === 1) picked.push(draw(T.step2[picked[0]])); render(); };
  $("gAgain").onclick = () => { picked = []; render(); };
  // plausible is not the same as true
  let tw = null;
  function truth() { sentence($("tSent"), "", T.truthStem, tw ? [tw] : [], !tw); optsView($("tOpts"), T.truthOpts, tw); $("tVerdict").textContent = !tw ? "" : tw === T.truthAnswer ? T.ok : T.ko(tw); }
  $("tPick").onclick = () => { tw = draw(T.truthOpts); truth(); };
  render(); truth();
  window.__gen = { pick: () => $("gPick").click(), truth: w => { tw = w; truth(); } };
})();

/* ---------------- 6. going further ---------------- */
S.more.path.forEach(([a, b]) => { const li = el("li"); li.append(el("b", "", a), b); $("path").appendChild(li); });
S.more.src.forEach(([label, url]) => { const li = el("li"), a = el("a", "", label); a.href = url; a.rel = "noopener"; li.appendChild(a); $("src").appendChild(li); });

S.more.use.forEach(u => { const li = el("li"); li.append(el("b", "", u[0]), el("span", "", " " + u[1])); $("use").appendChild(li); });
route();
