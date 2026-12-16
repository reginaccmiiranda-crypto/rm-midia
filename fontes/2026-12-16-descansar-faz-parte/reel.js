// Tipografia cinética — grafite e ciano. Tempos vêm de window.TIMES (narração) ou padrão.
const TT = window.TIMES || { s: [0, 1.6, 3.1, 5.6, 7.3, 9.0, 10.6, 12.4, 15.2], end: 18.6 };
const T = TT.s, END = TT.end, CAM = $("#cam");
const CY = "#19d3e6", INK = "#1e2226", PAPER = "#eef1f2";
const nx = (i) => (i + 1 < T.length ? T[i + 1] : END);
function scene(bg, i) { const L = mk("div", "L", `background:${bg}`, "", CAM); vis(L, T[i], nx(i)); return L; }
function word(L, text, { cls = "K", size = 300, top = 960, color = INK, css = "" } = {}) {
  const w = mk("div", `abs ${cls}`, `left:50%;top:${top}px;font-size:${size}px;color:${color};transform:translate(-50%,-50%);${css}`, text, L);
  const wrap = mk("div", "abs", "inset:0", "", L); wrap.appendChild(w); return w;
}
function slam(el, t, from = 2.6) {
  A(el, [{ transform: `translate(-50%,-50%) scale(${from})`, filter: "blur(18px)", opacity: 0 }, { transform: "translate(-50%,-50%) scale(1)", filter: "blur(0)", opacity: 1 }], t, .22, E.in);
  shake(el.parentNode, t + .2, 22, .28); sfx(t + .2, "impact", .7);
}
function drop(el, t, st = .035) { chars(el).forEach((c, i) => A(c, [{ transform: "translateY(-900px) rotate(-8deg)", opacity: 0 }, { transform: "none", opacity: 1 }], t + i * st, .35, E.back)); sfx(t, "swish", .5); sfx(t + .3, "kick", .6); }
function stretch(el, t, d = .45) { A(el, [{ transform: "translate(-50%,-50%) scaleX(3.2)", letterSpacing: ".5em", filter: "blur(10px)" }, { transform: "translate(-50%,-50%) scaleX(1)", letterSpacing: "-.005em", filter: "blur(0)" }], t, d, E.out); sfx(t, "riser", .4); }
function glitch(el, t, d = .18) { A(el, [{ textShadow: "none" }, { textShadow: "-14px 0 rgba(255,0,90,.8),14px 0 rgba(0,230,255,.9)", transform: "translate(-51%,-50%) skewX(-8deg)" }, { textShadow: "none", transform: "translate(-50%,-50%)" }], t, d, E.lin); sfx(t, "glitch", .4); }
const starburst = (n = 14, r1 = 300, r2 = 190) => { let p = ""; for (let i = 0; i < n * 2; i++) { const r = i % 2 ? r2 : r1, a = (i / (n * 2)) * Math.PI * 2; p += `${(Math.cos(a) * r).toFixed(1)},${(Math.sin(a) * r).toFixed(1)} `; } return p; };
const cut = (i) => sfx(T[i], "whoosh", .6);

// 1 EU ACHAVA QUE / DESCANSAR
{ const L = scene(PAPER, 0), t = T[0];
  const a = word(L, "EU ACHAVA QUE", { cls: "W", size: 118, top: 760 }); whip(a.parentNode, t + .02, -1, .25, 900);
  const b = word(L, "DESCANSAR", { size: 235, top: 1020, color: INK }); slam(b, t + .3);
  const u = mk("div", "abs", `left:110px;top:1170px;width:860px;height:30px;background:${CY};transform-origin:0 50%;transform:scaleX(0)`, "", L);
  A(u, [{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }], t + .7, .3, E.inOut); sfx(t + .7, "pop", .5); }
// 2 ERA PERDER / TEMPO.
{ const L = scene(CY, 1), t = T[1]; cut(1);
  word(L, "ERA PERDER", { cls: "W", size: 140, top: 720, color: INK });
  const a = word(L, "TEMPO.", { size: 330, top: 1020, color: INK }); drop(a, t + .05); glitch(a, t + .7); }
// 3 nuvem: rotina sem fim -> criatividade?
{ const L = scene(INK, 2), t = T[2], d = nx(2) - t; cut(2);
  const col = mk("div", "abs", "left:0;right:0;top:0;display:flex;flex-direction:column;align-items:center", "", L);
  const ws = ["ATÉ TARDE.", "PROJETO.", "MAIS UM.", "PRAZO.", "OUTRO PROJETO.", "SEM PAUSA."];
  for (let i = 0; i < 18; i++) { const s = [125, 95, 145, 85, 115][i % 5]; mk("div", "W", `font-size:${s}px;color:${i % 4 === 2 ? CY : PAPER};line-height:.95`, ws[i % ws.length], col); }
  A(col, [{ transform: "translateY(1900px) scale(1.3)" }, { transform: "translateY(-2400px) scale(.75)" }], t, d * .7, "cubic-bezier(.5,0,.5,1)");
  for (let k = t; k < t + d * .7; k += .25) sfx(k, "tick", .25);
  const q = word(L, "E A IDEIA?", { size: 230, top: 960, color: CY }); vis(q, t + d * .7); stretch(q, t + d * .7, .35); }
// 4 CANSADA, / EU SÓ REPITO.
{ const L = scene(PAPER, 3), t = T[3]; cut(3);
  const a = word(L, "CANSADA,", { size: 300, top: 780 }); stretch(a, t + .02);
  const b = word(L, "EU SÓ REPITO.", { cls: "W", size: 120, top: 1080, css: "opacity:0" });
  A(b, [{ opacity: 0, transform: "translate(-50%,-30%)" }, { opacity: 1, transform: "translate(-50%,-50%)" }], t + .45, .25, E.out); sfx(t + .45, "pop", .5); }
// 5 DESCANSADA, / EU CRIO. + estrela
{ const L = scene(CY, 4), t = T[4]; cut(4);
  const star = svg(700, 700, `<polygon points="${starburst()}" transform="translate(350 350)" fill="${PAPER}"/>`, "left:190px;top:860px", L).parentNode;
  A(star, [{ transform: "scale(0) rotate(-90deg)" }, { transform: "scale(1) rotate(0)" }], t + .35, .4, E.back);
  A(star, [{ rotate: "0deg" }, { rotate: "25deg" }], t + .75, 1.2, E.lin); sfx(t + .35, "impact", .6);
  const a = word(L, "DESCANSADA,", { size: 185, top: 640, color: INK }); slam(a, t + .02, 2);
  const b = word(L, "EU CRIO.", { cls: "W", size: 190, top: 1210, color: INK }); whip(b.parentNode, t + .4, 1, .25, 900); }
// 6 PAUSA / ≠ PREGUIÇA
{ const L = scene(INK, 5), t = T[5]; cut(5);
  const a = word(L, "PAUSA", { size: 440, top: 760, color: PAPER }); slam(a, t + .02);
  const b = word(L, "NÃO É PREGUIÇA", { cls: "W", size: 112, top: 1110, color: CY, css: "opacity:0" }); vis(b, t + .45); glitch(b, t + .45); }
// 7 PARTE DO / PROCESSO (glow)
{ const L = scene(INK, 6), t = T[6]; sfx(t, "impact", .9);
  const glow = mk("div", "abs", "left:-100px;top:560px;width:1280px;height:800px;border-radius:50%;background:radial-gradient(closest-side,rgba(25,211,230,.6),rgba(0,90,110,.25) 55%,transparent);opacity:0", "", L);
  A(glow, [{ opacity: 0, transform: "scale(.6)" }, { opacity: 1, transform: "scale(1)" }], t + .05, .5);
  const fl = mk("div", "abs", "left:-200px;top:958px;width:1480px;height:6px;background:linear-gradient(90deg,transparent,#fff,transparent);box-shadow:0 0 30px 8px rgba(25,211,230,.9);transform:scaleX(0)", "", L);
  A(fl, [{ transform: "scaleX(0)", opacity: 1 }, { transform: "scaleX(1)", opacity: 1, offset: .5 }, { transform: "scaleX(1.2)", opacity: 0 }], t + .07, .8, E.out);
  const p = word(L, "PARTE DO", { cls: "W", size: 130, top: 760, color: PAPER }); whip(p.parentNode, t + .1, -1, .25, 900);
  const lg = word(L, "PROCESSO", { size: 225, top: 1010, color: "#fff", css: "font-style:italic;text-shadow:0 0 40px rgba(25,211,230,.9),0 0 90px rgba(25,211,230,.6)" });
  chars(lg).forEach((c, i) => A(c, [{ transform: "scaleY(0) translateY(80px)", opacity: 0 }, { transform: "none", opacity: 1 }], t + .25 + i * .05, .35, E.back));
  sfx(t + .8, "shine", .5); }
// 8 PODE PARAR / UM POUCO. (digitando)
{ const L = scene(PAPER, 7), t = T[7]; cut(7);
  const s = mk("div", "abs W", `left:70px;top:520px;font-size:80px;color:${INK}`, "SEU SINAL:", L); whip(s, t + .02, -1, .25, 900);
  const a = mk("div", "abs K", `left:70px;top:680px;font-size:205px;color:${INK}`, "", L);
  const b = mk("div", "abs K", `left:70px;top:900px;font-size:205px;color:${CY};-webkit-text-stroke:4px ${INK}`, "", L);
  const e = typer(a, "PODE PARAR", t + .35, 16, false); typer(b, "UM POUCO.", e + .15, 16, true); }
// 9 SALVA / ESSE VÍDEO + @
{ const L = scene(INK, 8), t = T[8]; cut(8);
  const a = word(L, "SALVA", { size: 400, top: 640, color: PAPER }); slam(a, t + .02, 2.2);
  const b = word(L, "ESSE VÍDEO.", { size: 195, top: 980, color: CY }); slam(b, t + .35, 2.4); glitch(b, t + .75);
  const cta = mk("div", "C", "top:1180px;gap:22px;opacity:0", `<div class="W" style="font-size:60px;background:${CY};color:${INK};padding:24px 44px">@reginamiranda</div><div style="font:800 40px Inter;color:${PAPER}">pra lembrar no fim do ano</div>`, L);
  A(cta, [{ opacity: 0, transform: "translateY(80px)" }, { opacity: 1, transform: "none" }], t + 1.0, .35, E.back); sfx(t + 1.0, "ding", .7);
  A(L, [{ filter: "brightness(1)" }, { filter: "brightness(0)" }], END - .45, .4, E.in); }
// legenda karaokê (só com narração)
if (window.WORDS) {
  const cap = mk("div", "", "position:absolute;left:60px;right:60px;top:1560px;z-index:70;text-align:center;font:800 54px/1.25 Inter;color:#fff", "", STAGE);
  const W = window.WORDS, lines = []; let cur = [];
  W.forEach((w, i) => { cur.push(i); if (cur.length >= 4 || /[.,:?!]$/.test(w.w)) { lines.push(cur); cur = []; } }); if (cur.length) lines.push(cur);
  HOOKS.push((now) => {
    const ln = lines.find((l, k) => now < (lines[k + 1] ? W[lines[k + 1][0]].s : END)) || [];
    cap.innerHTML = now < W[0].s - .1 ? "" : `<span style="background:rgba(30,34,38,.85);padding:8px 20px;border-radius:14px;box-decoration-break:clone;-webkit-box-decoration-break:clone">` + ln.map((i) => `<span style="color:${now >= W[i].s ? CY : "#fff"}">${W[i].w}</span>`).join(" ") + "</span>";
  });
}
if (!window.NOBEAT) for (let t = 0, i = 0; t < END - .5; t += .45, i++) sfx(t, "kick", i % 4 ? .3 : .45);
boot(END);
