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

/* ---------------- 4. context changes everything ---------------- */
(function ctxPage() {
  const T = S.ctx; let ctx = 0, sel = 3;
  const words = () => { const t = T.tokens.slice(); t[1] = T.contexts[ctx].verb; return t; };
  /* how much token i uses each earlier token; a token never uses what comes after it */
  const weights = i => i === 0 ? [] : i === 1 ? [1] : i === 2 ? [0.35, 0.65] : T.contexts[ctx].w;
  function bars(id, nid, vals) {
    const b = $(id), n = $(nid);
    if (!b.children.length) vals.forEach(() => { b.appendChild(el("div", "bar")); n.appendChild(el("div")); });
    vals.forEach((v, k) => { b.children[k].style.height = Math.round(Math.max(0.03, Math.min(1, v)) * 100) + "%"; n.children[k].textContent = fr(v); });
  }
  function arcs() {
    const svg = $("arcs"), box = svg.getBoundingClientRect(); svg.innerHTML = ""; if (!box.width) return;
    const toks = [...$("sent").children], w = weights(sel), cx = t => { const r = t.getBoundingClientRect(); return r.left + r.width / 2 - box.left; }, y0 = 96;
    w.forEach((wt, j) => {
      const x1 = cx(toks[sel]), x2 = cx(toks[j]), h = Math.min(88, 26 + Math.abs(x1 - x2) * 0.32), o = (0.35 + wt * 0.65).toFixed(2);
      const mk = (d, sw) => { const p = document.createElementNS(NS, "path"); p.setAttribute("d", d); p.setAttribute("fill", "none"); p.setAttribute("stroke", "#e8a020"); p.setAttribute("stroke-linecap", "round"); p.setAttribute("stroke-width", sw); p.setAttribute("opacity", o); svg.appendChild(p); };
      mk(`M${x1},${y0} C${x1},${y0 - h} ${x2},${y0 - h} ${x2},${y0}`, (1.5 + wt * 11).toFixed(1));
      mk(`M${x2 - 7},${y0 - 10} L${x2},${y0} L${x2 + 7},${y0 - 10}`, "2.5");
    });
  }
  function render() {
    const C = T.contexts[ctx], W = words(), sent = $("sent");
    [...$("verbs").children].forEach((b, i) => b.setAttribute("aria-pressed", String(i === ctx)));
    if (!sent.children.length) W.forEach((_, i) => { const b = el("button", "tok" + (i === 1 ? " verb" : "")); b.type = "button"; b.dataset.later = T.later; b.onclick = () => { sel = i; render(); }; sent.appendChild(b); });
    [...sent.children].forEach((b, i) => { b.textContent = W[i]; b.classList.toggle("sel", i === sel); b.classList.toggle("later", i > sel); b.classList.toggle("firstlater", i === sel + 1); b.setAttribute("aria-pressed", String(i === sel)); });
    const w = weights(sel);
    if (!w.length) $("under").textContent = T.first;
    else { const m = Math.max(...w), flat = w.length > 1 && m - Math.min(...w) < 0.1; $("under").textContent = flat ? T.looksEven(W[sel]) : T.looks(W[sel], W[w.indexOf(m)]); }
    bars("bBase", "nBase", T.base); bars("bCtx", "nCtx", T.base.map((v, k) => v + C.shift[k]));
    $("vCtxT").textContent = T.vCtx(C.verb); $("cardT").textContent = C.cardT; $("cardP").textContent = C.cardP;
    requestAnimationFrame(arcs);
  }
  T.contexts.forEach((c, i) => { const b = el("button", "", c.verb); b.type = "button"; b.onclick = () => { ctx = i; sel = 3; render(); }; $("verbs").appendChild(b); });
  window.addEventListener("resize", arcs);
  hooks.contexte = render;             // the links need the page to be visible to be measured
  render();
  window.__ctx = { set: (c, s) => { ctx = c; sel = s; render(); } };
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

route();
