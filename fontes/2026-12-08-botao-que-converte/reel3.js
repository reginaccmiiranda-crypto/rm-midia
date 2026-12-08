// v3 — Conceito B "Vidro escuro" (aprovado pela Régina): paleta RM, Montserrat + Playfair itálico, glassmorphism.
const END = 22.4, CAM = $("#cam");
const GOLD = "#C8A87A", GOLD2 = "#A8844F", CREAM = "#F5F0EB", BG = "#1d1d1d";
const IN = "cubic-bezier(.25,.75,.30,1)", OUT = "cubic-bezier(.7,0,.75,.3)", IO = "cubic-bezier(.65,0,.35,1)";
const B = (k) => +(0.2 + 0.475 * k).toFixed(3);
const T1 = B(10), T2 = B(18), T3 = B(31), T4 = B(36);
// fundo: dois brilhos dourados derivando devagar (contínuo no vídeo todo)
const bg = mk("div", "", `position:absolute;inset:0;background:${BG}`, "", CAM);
const o1 = mk("div", "abs", "left:300px;top:-200px;width:1100px;height:1100px;border-radius:50%;background:radial-gradient(closest-side,rgba(168,132,79,.55),transparent)", "", bg);
const o2 = mk("div", "abs", "left:-500px;top:1100px;width:1100px;height:1100px;border-radius:50%;background:radial-gradient(closest-side,rgba(120,96,60,.45),transparent)", "", bg);
A(o1, [{ transform: "translate(0,0)" }, { transform: "translate(-380px,700px)" }], 0, END, "ease-in-out");
A(o2, [{ transform: "translate(0,0)" }, { transform: "translate(420px,-600px)" }], 0, END, "ease-in-out");
function scene(t0, t1) { const L = mk("div", "L", "perspective:1800px", "", CAM); vis(L, t0, t1); return L; }
function line(L, html, { x = 80, y = 200, size = 92, color = CREAM, font = "800 {s}px/1.05 MS", w = 920, align = "left" } = {}) {
  const m = mk("div", "abs", `left:${x}px;top:${y - size * .15}px;width:${w}px;overflow:hidden;text-align:${align};padding:${size * .15}px 0 ${size * .12}px`, "", L);
  const t = mk("div", "", `font:${font.replace("{s}", size)};color:${color};white-space:nowrap;transform:translateY(130%)`, html, m); return t;
}
const rise = (el, t, d = .9) => A(el, [{ transform: "translateY(130%)" }, { transform: "none" }], t, d, IN);
function fadeUp(el, t, d = .8, dy = 40) { el.style.opacity = 0; A(el, [{ opacity: 0, transform: `translateY(${dy}px)` }, { opacity: 1, transform: "none" }], t, d, IN); }
const it = (s) => `<span style="font:italic 700 1.1em PF;color:${GOLD}">${s}</span>`;
function cursor(L, x, y) { return svg(90, 110, `<path d="M5 5 L5 85 L27 65 L42 100 L56 94 L41 60 L70 60 Z" fill="${CREAM}" stroke="#111" stroke-width="4"/>`, `left:${x}px;top:${y}px;z-index:30`, L).parentNode; }
function ripple(L, x, y, t) { const r = mk("div", "abs", `left:${x - 30}px;top:${y - 30}px;width:60px;height:60px;border-radius:50%;border:4px solid ${GOLD};opacity:0;z-index:29`, "", L);
  A(r, [{ opacity: 1, transform: "scale(.3)" }, { opacity: 0, transform: "scale(4)" }], t, .9, IN); }
// transição única: vidro fosco sobe pela tela
function frost(t) {
  const p = mk("div", "", "position:absolute;inset:0;z-index:60;background:rgba(40,36,30,.55);backdrop-filter:blur(40px);-webkit-backdrop-filter:blur(40px);border-top:2px solid rgba(255,255,255,.25);transform:translateY(100%)");
  A(p, [{ transform: "translateY(100%)" }, { transform: "none" }], t - .5, .5, IO);
  A(p, [{ transform: "none" }, { transform: "translateY(-100%)" }], t + .02, .6, IO); sfx(t - .45, "air", .5);
}
// ---------- 1  GANCHO 0 → 4.95
{ const L = scene(0, T1);
  rise(line(L, "Sua landing", { y: 190 }), 0); rise(line(L, "tem visita…", { y: 300 }), .45);
  const card = mk("div", "glass", "left:120px;top:540px;width:840px;height:820px", "", L);
  mk("div", "sk", "left:50px;top:50px;width:420px;height:26px", "", card); mk("div", "sk", "left:50px;top:100px;width:300px;height:26px;opacity:.6", "", card);
  mk("div", "abs", "left:50px;top:170px;width:740px;height:340px;border-radius:24px;background:linear-gradient(135deg,rgba(200,168,122,.35),rgba(255,255,255,.04))", "", card);
  [["Saiba mais", 50, 220], ["Ver planos", 290, 220], ["Enviar", 530, 260]].forEach(([s, x, w]) => mk("div", "pill", `left:${x}px;top:560px;width:${w}px;height:80px`, s, card));
  const zero = mk("div", "abs", `left:50px;top:690px;font:800 30px MS;color:${GOLD}`, "0 cliques hoje", card); fadeUp(zero, 2.6, .7, 20);
  A(card, [{ transform: "translateZ(-900px) rotateX(40deg) rotateY(-20deg)", opacity: 0 }, { transform: "rotateX(14deg) rotateY(-12deg)", opacity: 1 }], .3, 1.6, IN);
  A(card, [{ transform: "rotateX(14deg) rotateY(-12deg)" }, { transform: "rotateX(10deg) rotateY(-4deg)" }], 1.9, 3.0, "ease-in-out");
  const c = cursor(L, 980, 1500); A(c, [{ transform: "none" }, { transform: "translate(-420px,-350px)", offset: .5 }, { transform: "translate(-180px,-340px)" }], 1.4, 2.2, "ease-in-out");
  rise(line(L, it("ninguém clica."), { y: 1440, size: 110, font: "{s}px PF" }), 1.85, 1.0); sfx(1.85, "pluckLow", .7);
  ["01", "02", "03"].forEach((n, i) => { const g = mk("div", "glass", `left:${80 + i * 315}px;top:1610px;width:290px;height:120px;border-radius:24px;font:800 40px/120px MS;text-align:center;color:${CREAM}`, n, L);
    fadeUp(g, 3.62 + i * .16, .7, 30); sfx(3.62 + i * .16, "tick", .5); }); }
frost(T1);
// ---------- 2  AJUSTE 01 — os botões viram um só
{ const L = scene(T1, T2);
  rise(line(L, "AJUSTE 01", { y: 200, size: 30, color: GOLD, font: "800 {s}px MS;letter-spacing:.3em" }), T1 + .1, .7);
  rise(line(L, "Um botão " + it("só."), { y: 270, size: 100 }), 5.74);
  const card = mk("div", "glass", "left:120px;top:620px;width:840px;height:700px;transform:rotateX(8deg) rotateY(8deg)", "", L);
  mk("div", "abs", "left:50px;top:60px;width:740px;height:330px;border-radius:24px;background:linear-gradient(135deg,rgba(200,168,122,.3),rgba(255,255,255,.04))", "", card);
  const p1 = mk("div", "pill", "left:50px;top:450px;width:230px;height:120px", "Saiba mais", card);
  const p2 = mk("div", "pill", "left:305px;top:450px;width:230px;height:120px", "Ver planos", card);
  const p3 = mk("div", "pill", "left:560px;top:450px;width:230px;height:120px", "Enviar", card);
  fadeUp(card, T1 + .05, 1.0, 80);
  A(card, [{ transform: "rotateX(8deg) rotateY(8deg)" }, { transform: "rotateX(4deg) rotateY(-6deg)" }], T1, T2 - T1, "ease-in-out");
  [p1, p2].forEach((p) => A(p, [{ opacity: 1 }, { opacity: 0, transform: "translateY(30px)" }], 6.9, .45, OUT));
  A(p3, [{ left: "560px", width: "230px", background: "rgba(255,255,255,.1)", color: "#bbb" }, { left: "50px", width: "740px", background: GOLD, color: "#1d1d1d" }], 7.25, .9, IN);
  const lab = mk("div", "abs", `left:50px;top:450px;width:740px;height:120px;font:800 42px/120px MS;text-align:center;color:#1d1d1d;opacity:0`, "UMA AÇÃO CLARA", card);
  p3.textContent = "";
  const lbl0 = mk("div", "abs", `left:560px;top:450px;width:230px;height:120px;font:500 24px/120px MS;text-align:center;color:#bbb`, "Enviar", card);
  A(lbl0, [{ opacity: 1 }, { opacity: 0 }], 7.25, .3, OUT); A(lab, [{ opacity: 0 }, { opacity: 1 }], 7.8, .5, IN); sfx(7.6, "pop", .6); }
frost(T2);
// ---------- 3  AJUSTE 02 — momento principal: o botão acende e é clicado
{ const L = scene(T2, T3);
  rise(line(L, "AJUSTE 02", { y: 200, size: 30, color: GOLD, font: "800 {s}px MS;letter-spacing:.3em" }), T2 + .1, .7);
  rise(line(L, "Troque o “enviar”", { y: 270, size: 88 }), 9.24);
  rise(line(L, "por um " + it("ganho."), { y: 380, size: 88 }), 11.2);
  const card = mk("div", "glass", "left:120px;top:640px;width:840px;height:760px", "", L);
  mk("div", "abs", "left:50px;top:60px;width:740px;height:330px;border-radius:24px;background:linear-gradient(135deg,rgba(200,168,122,.3),rgba(255,255,255,.04))", "", card);
  fadeUp(card, T2 + .05, 1.0, 80);
  A(card, [{ transform: "rotateX(10deg) rotateY(12deg)" }, { transform: "rotateX(4deg) rotateY(-8deg)" }], T2, T3 - T2, "ease-in-out");
  const btn = mk("div", "abs", `left:50px;top:440px;width:740px;height:150px;border-radius:26px;background:rgba(255,255,255,.1);overflow:hidden`, "", card);
  const glow = mk("div", "abs", `inset:0;background:linear-gradient(90deg,${GOLD2},${GOLD});opacity:0`, "", btn);
  const a = mk("div", "abs", `inset:0;font:500 40px/150px MS;text-align:center;color:#bbb`, "Enviar", btn);
  const b = mk("div", "abs", `inset:0;font:800 46px/150px MS;text-align:center;color:#1d1d1d;transform:translateY(150px)`, "QUERO MEU ORÇAMENTO", btn);
  const strike = mk("div", "abs", `left:290px;top:512px;width:260px;height:5px;background:${GOLD};transform-origin:0 50%;transform:scaleX(0)`, "", card);
  A(strike, [{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }], 10.66, .5, IN);
  A(strike, [{ opacity: 1 }, { opacity: 0 }], 13.2, .3, OUT);
  A(a, [{ transform: "none" }, { transform: "translateY(-150px)" }], 13.3, .5, OUT);
  A(glow, [{ opacity: 0 }, { opacity: 1 }], 13.35, .7, IN);
  A(b, [{ transform: "translateY(150px)" }, { transform: "none" }], 13.45, .9, IN); sfx(13.45, "chime", .7);
  const halo = mk("div", "abs", `left:30px;top:420px;width:780px;height:190px;border-radius:40px;box-shadow:0 0 90px 10px rgba(200,168,122,.6);opacity:0`, "", card);
  A(halo, [{ opacity: 0 }, { opacity: 1 }], 13.5, .8, IN);
  const c = cursor(L, 980, 1700); A(c, [{ transform: "none" }, { transform: "translate(-330px,-560px)" }], 12.6, 1.2, IN);
  A(c.firstChild, [{ transform: "scale(1)" }, { transform: "scale(.85)" }, { transform: "scale(1)" }], 14.0, .25, "ease-in-out");
  ripple(L, 690, 1180, 14.05); sfx(14.05, "tick", .7);
  const n = mk("div", "abs", `left:170px;top:1290px;font:800 30px MS;color:${GOLD};opacity:0`, "+1 orçamento pedido", card.parentNode);
  fadeUp(n, 14.2, .6, 20); }
frost(T3);
// ---------- 4  AJUSTE 03 — página rola: botão depois de cada prova
{ const L = scene(T3, T4);
  rise(line(L, "AJUSTE 03", { y: 200, size: 30, color: GOLD, font: "800 {s}px MS;letter-spacing:.3em" }), T3 + .1, .7);
  rise(line(L, "Repita o botão", { y: 270, size: 88 }), 15.62); rise(line(L, "a cada " + it("prova."), { y: 380, size: 88 }), 16.28);
  const win = mk("div", "glass", "left:120px;top:600px;width:840px;height:900px;overflow:hidden", "", L);
  fadeUp(win, T3 + .05, .9, 80);
  const page = mk("div", "abs", "left:0;top:0;width:840px", "", win);
  [["Depoimento", "“Meu site finalmente vende.”"], ["Antes e depois", "▮▮▮  →  ▮▮▮▮▮▮"], ["Números", "+ pedidos · + contatos"]].forEach(([h, s], i) => {
    const y = 50 + i * 420;
    mk("div", "abs", `left:50px;top:${y}px;font:800 26px MS;letter-spacing:.25em;color:${GOLD}`, h.toUpperCase(), page);
    mk("div", "abs", `left:50px;top:${y + 50}px;width:740px;height:150px;border-radius:24px;background:rgba(255,255,255,.06);font:italic 400 40px/150px PF;color:${CREAM};padding-left:36px`, s, page);
    mk("div", "abs", `left:50px;top:${y + 230}px;width:740px;height:110px;border-radius:22px;background:linear-gradient(90deg,${GOLD2},${GOLD});font:800 36px/110px MS;text-align:center;color:#1d1d1d`, "QUERO MEU ORÇAMENTO", page);
    sfx(15.4 + i * .55, "tick", .45); });
  A(page, [{ transform: "none" }, { transform: "translateY(-430px)" }], 15.2, 2.0, "ease-in-out"); }
frost(T4);
// ---------- 5  CTA + MARCA
{ const L = scene(T4, END);
  rise(line(L, "Quer que a gente", { y: 260, size: 80, align: "center" }), 17.5); rise(line(L, "revise a " + it("sua?"), { y: 360, size: 80, align: "center" }), 17.95);
  const card = mk("div", "glass", "left:140px;top:600px;width:800px;height:700px;border-radius:44px", "", L);
  fadeUp(card, 17.6, 1.0, 80);
  const c1 = mk("div", "abs", `left:0;right:0;top:80px;text-align:center;font:500 44px MS;color:${CREAM}`, "Comenta", card); fadeUp(c1, 19.32, .7, 20);
  const big = mk("div", "abs", `left:0;right:0;top:150px;text-align:center;font:800 150px MS;letter-spacing:-.03em;background:linear-gradient(90deg,${GOLD2} 0%,${CREAM} 45%,${GOLD} 55%,${GOLD2} 100%);background-size:300% 100%;-webkit-background-clip:text;background-clip:text;color:transparent`, "LANDING", card);
  fadeUp(big, 19.68, .9, 30); A(big, [{ backgroundPosition: "100% 0" }, { backgroundPosition: "0% 0" }], 19.9, 1.6, IO); sfx(19.68, "pluckLow", .7);
  const c2 = mk("div", "abs", `left:0;right:0;top:350px;text-align:center;font:italic 400 46px PF;color:${GOLD}`, "e eu te mando o briefing", card); fadeUp(c2, 20.2, .7, 20);
  const logo = mk("div", "abs", `left:0;right:0;top:500px;text-align:center`, `<span style="font:900 80px PF;color:${GOLD};letter-spacing:-.04em">RM</span><span style="font:500 26px MS;letter-spacing:.4em;color:${CREAM};margin-left:22px;vertical-align:20px">DESIGN</span>`, card);
  fadeUp(logo, 20.75, 1.0, 20); sfx(20.75, "logo", .9); }
// ---- legenda karaokê em vidro
const W = window.WORDS || [];
const CAP = mk("div", "abs", "left:60px;right:60px;top:1770px;text-align:center;z-index:70", "", STAGE);
const groups = []; let g = [];
W.forEach((w, i) => { g.push(i); if (g.length >= 4 || /[.,?:"]$/.test(w[0])) { groups.push(g); g = []; } }); if (g.length) groups.push(g);
HOOKS.push((now) => {
  const gr = groups.find((gg) => now >= W[gg[0]][1] - .05 && now < (W[gg[gg.length - 1]][2] + .35)); if (!gr) { CAP.innerHTML = ""; return; }
  CAP.innerHTML = `<span style="display:inline-block;background:rgba(20,18,15,.72);border:1px solid rgba(255,255,255,.18);border-radius:16px;padding:12px 24px;font:800 46px MS;line-height:1.25;color:${CREAM}">` +
    gr.map((i) => `<span style="color:${now >= W[i][1] ? GOLD : CREAM}">${W[i][0]}</span>`).join(" ") + "</span>";
});
boot(END);
