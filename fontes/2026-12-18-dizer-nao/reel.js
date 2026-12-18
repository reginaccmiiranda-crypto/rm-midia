// Neon HUD em verde-musgo e creme: "a palavra mais difícil"
const T = TIMES, END = T.end, Y = "#f8edc8", P = "#b4d455";
const layer = (t0, t1) => { const L = mk("div", "L"); vis(L, t0 || -1, t1, .1, .1); if (t0) sfx(t0 - .12, "whoosh", .6); return L; };
const caption = (L, text, t) => { const c = mk("div", "cap", "", "", L); typer(c, text, t, 36, false); return c; };
function neonIn(el, t, d = .4) {
  A(el, [{ opacity: 0, filter: "blur(24px)", transform: "translate(-50%,-50%) scale(1.25)" }, { opacity: 1, filter: "blur(0)", transform: "translate(-50%,-50%) scale(1)" }], t, d, E.out);
  A(el, [{ opacity: 1 }, { opacity: .6 }, { opacity: 1 }, { opacity: .82 }, { opacity: 1 }], t + d, .25, E.lin); sfx(t, "zap", .4);
}
const big = (L, html, cls, size, top, css = "") => mk("div", `abs H ${cls}`, `left:50%;top:${top}px;font-size:${size}px;transform:translate(-50%,-50%);opacity:0;${css}`, html, L);
function comet(L, d, t, dur, color = Y, w = 5, hide) {
  const s = svg(1080, 1920, `<path d="${d}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" style="filter:drop-shadow(0 0 10px ${color})"/>`, "left:0;top:0", L);
  vis(s.parentNode, t, hide); draw(s.querySelector("path"), t, dur, "cubic-bezier(.5,0,.3,1)");
  const dot = mk("div", "abs", `left:-14px;top:-14px;width:28px;height:28px;border-radius:50%;background:#fff;box-shadow:0 0 20px 8px ${color},0 0 60px 20px ${color};offset-path:path('${d}');offset-rotate:0deg`, "", L);
  vis(dot, t, t + dur + .12); A(dot, [{ offsetDistance: "0%" }, { offsetDistance: "100%" }], t, dur, "cubic-bezier(.5,0,.3,1)");
}
const slideIn = (el, t, d = .28) => { A(el, [{ opacity: 0, clipPath: "inset(-20px 100% -20px -20px)" }, { opacity: 1, clipPath: "inset(-20px -20px -20px -20px)" }], t, d, E.out); sfx(t, "blip", .5); };
const popIn = (el, t, x = "") => { A(el, [{ opacity: 0, transform: x + " scale(.5)" }, { opacity: 1, transform: x + " scale(1)" }], t, .28, E.back); sfx(t, "pop", .55); };
{ const tc = mk("div", "hud", "right:60px;top:150px"); HOOKS.push((t) => { const f = Math.floor(t * 30 + .01); tc.textContent = `REC 00:${String(Math.floor(f / 30)).padStart(2, "0")}:${String(f % 30).padStart(2, "0")}`; });
  mk("div", "hud", "left:70px;top:150px", "RÉGINA_MIRANDA // BASTIDORES"); }
// karaokê: grupos de até 4 palavras, quebra na pontuação
{ const G = []; let g = []; WORDS.forEach((w) => { g.push(w); if (g.length >= 4 || /[.,:?!]$/.test(w.w)) { G.push(g); g = []; } }); if (g.length) G.push(g);
  const k = mk("div", "kara"); HOOKS.push((t) => {
    const i = G.findIndex((g, j) => t >= g[0].s - .05 && t < Math.min(g[g.length - 1].e + .3, G[j + 1] ? G[j + 1][0].s - .05 : 1e9));
    k.className = "kara" + (t >= T.nao && t < T.eu ? " inv" : "");
    k.innerHTML = i < 0 ? "" : G[i].map((w) => `<span class="${t >= w.s && t < w.e + .04 ? "on" : ""}">${w.w}</span>`).join(" ");
  }); }
// 1 gancho
{ const L = layer(0, T.nao);
  caption(L, "O que a [tecnologia] me ensinou:", 0);
  comet(L, "M-40 560 L 540 560", 0, .22, P, 5, .3); comet(L, "M1120 700 L 540 700", 0, .22, Y, 5, .3);
  flash(.22, Y, .3, .2);
  [["A PALAVRA", "gw", 150, 480, 0], ["MAIS", "gw", 150, 635, .12], ["DIFÍCIL", "gy", 205, 815, .24]].forEach(([w, c, z, y, t]) => { const e = big(L, w, c, z, y, "opacity:1"); A(e, [{ transform: "translate(-50%,-50%) scale(1.14)" }, { transform: "translate(-50%,-50%) scale(1)" }], t, .4, E.back); });  // visível já no quadro 0 (capa)
  const dz = L.querySelectorAll(".H")[2]; A(dz, [{ opacity: 1 }, { opacity: .45 }, { opacity: 1 }, { opacity: .7 }, { opacity: 1 }], .6, .35, E.lin); sfx(.02, "impact", .6); sfx(.6, "zap", .5);
  ["debug", "deploy", "framework"].forEach((w, i) => {
    const t = 1.45 + i * .28, n = mk("div", "node row", `left:190px;top:${990 + i * 135}px;width:700px;opacity:0`, `<span>${w}</span><b class="gp">✕</b>`, L); slideIn(n, t);
    const x = n.querySelector("b"); vis(x, T.ing - .05 + i * .13); sfx(T.ing - .05 + i * .13, "click", .8);
    const ln = mk("div", "abs", `left:28px;top:50%;height:6px;width:${w.length * 25 + 10}px;background:${P};box-shadow:0 0 12px ${P};transform:scaleX(0);transform-origin:left`, "", n);
    A(ln, [{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }], T.ing - .05 + i * .13, .2, E.out);
  }); sfx(0, "riser", .3); }
// 2 NÃO em tela creme
{ const L = layer(T.nao, T.eu); L.style.background = Y; L.style.zIndex = 61;
  const a = big(L, "Foi:", "", 130, 560, "color:#4a5c28;text-transform:none"), b = big(L, "NÃO.", "", 335, 850, "color:#1a2410");
  [[a, T.nao + .03, "pop"], [b, T.naoW - .05, "impact"]].forEach(([e, t, s]) => { A(e, [{ opacity: 0, transform: "translate(-50%,-50%) scaleX(2.6)", filter: "blur(12px)" }, { opacity: 1, transform: "translate(-50%,-50%) scaleX(1)", filter: "blur(0)" }], t, .35, E.out); sfx(t, s, .7); });
  const u = mk("div", "abs", "left:130px;top:1070px;width:820px;height:26px;background:#7f9a35;transform-origin:left;transform:scaleX(0)", "", L); A(u, [{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }], T.naoW + .2, .3, E.out); sfx(T.naoW + .2, "swish", .5);
}
// 3 sim pra tudo
{ const L = layer(T.eu, T.metade);
  caption(L, "Eu respondia no [automático]:", T.eu);
  neonIn(big(L, "SIM.", "gy", 270, 470), T.sim - .08, .3);
  [["só um ajuste", T.sim + .35], ["mais uma tela", T.mais - .05], ["mais um prazo", T.prazo - .05]].forEach(([w, t], i) => {
    const n = mk("div", "node row", `left:110px;top:${690 + i * 150}px;width:860px;opacity:0`, `<span>${w}</span><mark style="opacity:0;padding:.05em .4em;border-radius:10px">SIM</mark>`, L); slideIn(n, t); const m = n.querySelector("mark"); popIn(m, t + .38); });
  const lab = mk("div", "abs mono gp", "left:110px;top:1160px;font-size:36px;opacity:0", "MINHA AGENDA", L); vis(lab, T.mais);
  const bar = mk("div", "abs", "left:110px;top:1230px;width:860px;height:64px;border:3px solid #f8edc8;border-radius:14px;overflow:hidden;opacity:0", `<div style="height:100%;background:${P};box-shadow:0 0 24px ${P};transform-origin:left"></div>`, L); vis(bar, T.mais);
  A(bar.firstChild, [{ transform: "scaleX(.1)" }, { transform: "scaleX(.62)", offset: .45 }, { transform: "scaleX(1)" }], T.mais, T.metade - T.mais - .75, E.lin);
  const full = mk("div", "abs mono gy", "right:110px;top:1160px;font-size:36px;opacity:0", "LOTADA!", L); popIn(full, T.metade - .75); shake(bar, T.metade - .72, 16, .4); }
// 4 pela metade
{ const L = layer(T.metade, T.hoje);
  caption(L, "E o [resultado]?", T.metade);
  neonIn(big(L, "TUDO PELA", "gw", 140, 470), T.metade + .1, .3);
  const t = T.metW; [["inset(0 0 50% 0)", -1], ["inset(50% 0 0 0)", 1]].forEach(([c, s]) => { const m = big(L, "METADE", "gy", 188, 680, `clip-path:${c}`); vis(m, t - .05);
    A(m, [{ transform: "translate(-50%,-50%)" }, { transform: `translate(calc(-50% + ${s * 26}px),calc(-50% + ${s * 9}px))` }], t + .22, .2, E.back); }); sfx(t - .05, "zap", .5); sfx(t + .22, "slash", .7);
  ["tela", "ajuste", "prazo"].forEach((w, i) => { const t = T.metade + .3 + i * .16, y = 900 + i * 150, n = mk("div", "abs mono", `left:130px;top:${y}px;width:820px;font-size:42px;color:${Y};opacity:0`, `${w}<div style="margin-top:14px;height:30px;border:3px solid ${Y};border-radius:10px"><div style="height:100%;width:50%;background:${P};box-shadow:0 0 16px ${P};transform-origin:left"></div></div>`, L); slideIn(n, t); A(n.firstElementChild.firstElementChild, [{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }], t + .1, .6, E.out); }); }
// 5 três perguntas
{ const L = layer(T.hoje, T.se);
  caption(L, "[Hoje] eu faço diferente:", T.hoje);
  neonIn(big(L, "ANTES DO", "gw", 145, 420), T.hoje + .15, .3); neonIn(big(L, "SIM", "gy", 260, 620), T.sim2 - .08, .3);
  [["Cabe no prazo?", T.q1], ["Resolve o problema?", T.q2], ["Consigo fazer bem?", T.q3]].forEach(([w, t], i) => {
    const y = 830 + i * 195; comet(L, i ? `M160 ${y - 75} L 160 ${y}` : `M540 740 L 540 785 L 160 785 L 160 ${y}`, t - .32, .28, P, 5);
    const n = mk("div", "node", `left:90px;top:${y}px;width:900px;height:120px;display:flex;align-items:center;gap:34px;font-size:48px;opacity:0`, `<b style="display:grid;place-items:center;width:72px;height:72px;border-radius:50%;background:${Y};color:#1a2410">${i + 1}</b><span>${w}</span>`, L); slideIn(n, t - .04); }); }
// 6 outro caminho
{ const L = layer(T.se, T.salva);
  caption(L, "Se a resposta é [não]:", T.se);
  popIn(mk("div", "node", "left:540px;top:380px;opacity:0;transform:translateX(-50%)", "PEDIDO", L), T.se + .1, "translateX(-50%)");
  comet(L, "M540 490 L 540 690", T.se + .35, .35, Y);
  const x = big(L, "NÃO", "gy", 210, 800); neonIn(x, T.nao2 - .08, .3);
  comet(L, "M540 910 L 540 985 L 220 985 L 220 1120 L 540 1120 L 540 1180", T.outro - .45, .6, P, 7);
  neonIn(big(L, "OUTRO", "gw", 150, 1240), T.outro - .02, .25); const c = big(L, "CAMINHO", "gp", 165, 1385); neonIn(c, T.outro + .28, .25); }
// 7 CTA
{ const L = layer(T.salva, END);
  const bk = svg(220, 280, `<path d="M20 15 H200 V265 L110 195 L20 265 Z" fill="rgba(180,212,85,.0)" stroke="${P}" stroke-width="12" stroke-linejoin="round" style="filter:drop-shadow(0 0 16px ${P})"/>`, "left:430px;top:350px", L), pt = bk.querySelector("path");
  draw(pt, T.salva, .5, E.inOut); A(pt, [{ fill: "rgba(180,212,85,0)" }, { fill: P }], T.salva + .55, .2); sfx(T.salva + .55, "ding", .9);
  neonIn(big(L, "SALVA", "gy", 240, 790), T.salva + .08, .3); neonIn(big(L, "PRA LEMBRAR", "gw", 108, 980), T.salva + .5, .3);
  const n = mk("div", "node", "left:540px;top:1120px;font-size:44px;opacity:0;transform:translateX(-50%)", "Dizer não também é entregar bem", L); n.style.fontSize = "42px";
  A(n, [{ opacity: 0, clipPath: "inset(-20px 50% -20px 50%)" }, { opacity: 1, clipPath: "inset(-20px -20px -20px -20px)" }], T.salva + .95, .4, E.inOut); sfx(T.salva + .95, "blip", .6);
  vis(mk("div", "C mono", "top:1270px;font-size:36px;color:#f8edc8", "Régina Miranda", L), T.salva + 1.3, null, .2);
  A(L, [{ opacity: 1 }, { opacity: 0 }], END - .35, .33, E.lin); }
boot(END);
