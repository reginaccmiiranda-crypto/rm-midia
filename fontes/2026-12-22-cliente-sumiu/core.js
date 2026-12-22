// Núcleo "After Effects" determinístico: tudo é Web Animations API pausada + ganchos por quadro.
// seek(t) posiciona todas as animações no tempo t (s). Mesmo t = mesmo quadro.
const MS = 1000;
const $ = (s, r = document) => r.querySelector(s);
const SFX = [], sfx = (t, type, gain = 1) => SFX.push({ t: +t.toFixed(3), type, gain });
const HOOKS = [];                                   // funções (t) chamadas a cada quadro
const STAGE = $("#stage");
// ---- easings estilo AE (graph editor)
const E = {
  out: "cubic-bezier(.16,1,.3,1)",       // "easy ease out" forte
  inOut: "cubic-bezier(.76,0,.24,1)",    // expo in-out (whip)
  back: "cubic-bezier(.34,1.56,.64,1)",  // overshoot
  in: "cubic-bezier(.7,0,.84,0)",
  lin: "linear",
};
function A(el, frames, t, d, easing = E.out) {
  if (typeof el === "string") el = $(el);
  return el.animate(frames, { delay: t * MS, duration: Math.max(1, d * MS), fill: "forwards", easing });
}
// elemento rápido: mk("div","classe", "css", "html", pai)
function mk(tag, cls = "", css = "", html = "", parent = STAGE) {
  const e = document.createElement(tag); if (cls) e.className = cls; if (css) e.style.cssText = css; if (html) e.innerHTML = html;
  if (parent) parent.appendChild(e); return e;
}
const vis = (el, t0, t1, fi = .01, fo = .01) => {        // visível só entre t0 e t1
  el.style.opacity = 0;
  A(el, [{ opacity: 0 }, { opacity: 1 }], t0, fi, E.lin);
  if (t1 != null) A(el, [{ opacity: 1 }, { opacity: 0 }], t1 - fo, fo, E.lin);
};
// ---- texto por letra (para stagger, stretch, glitch)
function chars(el) {
  const txt = el.textContent; el.textContent = "";
  return [...txt].map((c) => mk("span", "ch", "display:inline-block;white-space:pre", c === " " ? " " : c, el));
}
// ---- máquina de escrever determinística (com marca-texto opcional: palavras entre [colchetes])
function typer(el, text, t, cps = 28, caret = true) {
  const plain = text.replace(/[\[\]]/g, "");
  HOOKS.push((now) => {
    const n = Math.max(0, Math.min(plain.length, Math.floor((now - t) * cps)));
    let i = 0, out = "", inHL = false;
    for (const c of text) {
      if (c === "[") { inHL = true; out += '<mark>'; continue; }
      if (c === "]") { inHL = false; out += "</mark>"; continue; }
      if (i >= n) break; out += c === "<" ? "&lt;" : c; i++;
    }
    if (inHL) out += "</mark>";
    const blink = caret && (n < plain.length || Math.floor(now * 2.2) % 2 === 0) && now >= t ? '<i class="caret"></i>' : "";
    el.innerHTML = out + blink;
  });
  for (let k = 0; k < plain.length; k += 3) sfx(t + k / cps, "key", .35);
  return t + plain.length / cps;
}
// ---- contador
function counter(el, from, to, t, d, fmt = (v) => Math.round(v)) {
  HOOKS.push((now) => { const p = Math.max(0, Math.min(1, (now - t) / d)); const e = 1 - Math.pow(1 - p, 3); el.textContent = fmt(from + (to - from) * e); });
}
// ---- traço de SVG desenhado (path/linha/retângulo). Retorna o elemento.
function draw(shape, t, d, easing = E.out) {
  const len = shape.getTotalLength(); shape.style.strokeDasharray = len; shape.style.strokeDashoffset = len;
  A(shape, [{ strokeDashoffset: len }, { strokeDashoffset: 0 }], t, d, easing); return shape;
}
function svg(w, h, inner, css = "", parent = STAGE) {
  return mk("div", "", `position:absolute;${css}`, `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" style="overflow:visible">${inner}</svg>`, parent).firstChild;
}
// ---- câmera: tremor, whip pan, zoom
function shake(target, t, amp = 18, d = .3) {
  const f = []; for (let i = 0; i <= 6; i++) { const k = (1 - i / 6) * amp; f.push({ transform: `translate(${i % 2 ? k : -k}px,${i % 3 ? -k * .6 : k * .5}px)` }); }
  A(target, f, t, d, E.lin);
}
function whip(el, t, dir = 1, d = .32, dist = 1400) {   // entra varrendo com desfoque de movimento
  A(el, [{ transform: `translateX(${dir * dist}px) scaleX(1.6)`, filter: "blur(28px)" }, { transform: "none", filter: "blur(0)" }], t, d, E.out);
  sfx(t, "whoosh", .7);
}
function whipOut(el, t, dir = -1, d = .26, dist = 1400) {
  A(el, [{ transform: "none", filter: "blur(0)" }, { transform: `translateX(${dir * dist}px) scaleX(1.6)`, filter: "blur(28px)" }], t, d, E.in);
}
function flash(t, color = "#fff", o = .9, d = .25) {
  const f = mk("div", "", `position:absolute;inset:0;background:${color};opacity:0;z-index:90;pointer-events:none`);
  A(f, [{ opacity: o }, { opacity: 0 }], t, d, E.lin);
}
// ---- aleatório com semente
let SEED = 7; const rnd = () => (SEED = (SEED * 16807) % 2147483647) / 2147483647;

// ---- motor
function boot(END) {
  window.SFX = SFX; window.TOTAL = END;
  document.getAnimations().forEach((a) => a.pause());
  window.seek = (t) => { const ms = t * MS; for (const a of document.getAnimations()) a.currentTime = ms; for (const h of HOOKS) h(t); };
  window.seek(0); window.ready = false;
  document.fonts.ready.then(() => Promise.all([...document.images].map((i) => i.decode().catch(() => 0)))).then(() => { window.ready = true; });
}
