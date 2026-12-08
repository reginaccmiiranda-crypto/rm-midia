// v2 — aplicando o guia de motion: entradas desacelerando, saídas acelerando, revela sem deformar,
// uma transição por passagem (cortes no tempo da trilha), sem brilho/sombra/tremor, ~4 s por ideia.
const END = 22.4, CAM = $("#cam");
const GOLD = "#e8b931", INK = "#0b0b0b", PAPER = "#f4ecd8";
const IN = "cubic-bezier(.25,.75,.30,1)", OUT = "cubic-bezier(.7,0,.75,.3)";
const B = (k) => +(0.2 + 0.475 * k).toFixed(3);           // grade de batidas da trilha
function scene(bg, t0, t1) { const L = mk("div", "L", `background:${bg}`, "", CAM); vis(L, t0, t1); return L; }
// linha com máscara: o texto sobe de dentro da linha (revela, não deforma)
function line(L, text, { x = 80, y = 600, size = 160, color = INK, font = "Anton", align = "left", w = 920 } = {}) {
  const m = mk("div", "abs", `left:${x}px;top:${y - size * .14}px;width:${w}px;overflow:hidden;text-align:${align};padding:${size * .14}px 0 ${size * .08}px`, "", L);
  const t = mk("div", "", `font-family:${font};font-size:${size}px;line-height:1.02;color:${color};text-transform:uppercase;letter-spacing:-.01em;white-space:nowrap;transform:translateY(130%)`, text, m);
  return t;
}
const rise = (el, t, d = .9) => A(el, [{ transform: "translateY(130%)" }, { transform: "none" }], t, d, IN);
const fall = (el, t, d = .45) => A(el, [{ transform: "none" }, { transform: "translateY(-105%)" }], t, d, OUT);
function fadeUp(el, t, d = .8, dy = 40) { el.style.opacity = 0; A(el, [{ opacity: 0, transform: `translateY(${dy}px)` }, { opacity: 1, transform: "none" }], t, d, IN); }
function bar(L, x, y, w, h, color, t, d = .8) {
  const b = mk("div", "abs", `left:${x}px;top:${y}px;width:${w}px;height:${h}px;background:${color};transform-origin:0 50%;transform:scaleX(0)`, "", L);
  A(b, [{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }], t, d, IN); return b;
}
function button(L, text, x, y, w, { bg = GOLD, fg = INK, size = 64 } = {}) {
  return mk("div", "abs", `left:${x}px;top:${y}px;width:${w}px;height:${size * 2.3}px;background:${bg};color:${fg};border-radius:10px;display:flex;align-items:center;justify-content:center;font:${size}px Archivo;text-transform:uppercase;letter-spacing:.01em;overflow:hidden`, `<span>${text}</span>`, L);
}
// transição única do vídeo: painel da próxima cor cobre de baixo para cima e a cena nova aparece por baixo
function wipe(t, color) {
  const p = mk("div", "", `position:absolute;inset:0;background:${color};z-index:60;transform:translateY(100%)`);
  A(p, [{ transform: "translateY(100%)" }, { transform: "none" }], t - .45, .45, "cubic-bezier(.76,0,.24,1)");
  A(p, [{ transform: "none" }, { transform: "translateY(-100%)" }], t + .02, .55, "cubic-bezier(.76,0,.24,1)");
  sfx(t - .4, "air", .5);
}
const T1 = B(10), T2 = B(18), T3 = B(31), T4 = B(36);      // 4.95 · 8.75 · 14.925 · 17.3

// ---------- 1  GANCHO (preto) 0 → 4.95
{ const L = scene(INK, 0, T1);
  const a = line(L, "Sua landing", { y: 470, size: 170, color: PAPER }); rise(a, 0);
  const b = line(L, "tem visita.", { y: 650, size: 170, color: PAPER }); rise(b, .45);
  const c = line(L, "Ninguém", { y: 860, size: 230, color: GOLD }); rise(c, 1.85);
  const d = line(L, "clica.", { y: 1090, size: 230, color: GOLD }); rise(d, 2.2);
  sfx(1.85, "pluckLow", .7);
  [0, 1, 2].forEach((i) => { const n = mk("div", "abs", `left:${80 + i * 310}px;top:1370px;width:290px;border-top:6px solid ${PAPER};padding-top:18px;font:44px Archivo;color:${PAPER}`, `0${i + 1}`, L);
    fadeUp(n, 3.62 + i * .16, .7); });
  sfx(3.62, "tick", .5); sfx(3.78, "tick", .5); sfx(3.94, "tick", .6);
  const lbl = line(L, "3 ajustes", { y: 1470, size: 64, color: PAPER, font: "Inter;font-weight:800" }); rise(lbl, 4.0, .7); }
wipe(T1, GOLD);
// ---------- 2  AJUSTE 01 (dourado) 4.95 → 8.75
{ const L = scene(GOLD, T1, T2);
  const n = line(L, "01", { y: 330, size: 90 }); rise(n, T1 + .1);
  bar(L, 80, 440, 920, 6, INK, T1 + .1);
  const a = line(L, "Um botão", { y: 500, size: 230 }); rise(a, 5.74);
  const b = line(L, "só.", { y: 730, size: 230 }); rise(b, 6.5);
  const g1 = button(L, "Saiba mais", 80, 1060, 440, { bg: "rgba(11,11,11,.12)", fg: "rgba(11,11,11,.45)", size: 44 });
  const g2 = button(L, "Ver planos", 560, 1060, 440, { bg: "rgba(11,11,11,.12)", fg: "rgba(11,11,11,.45)", size: 44 });
  fadeUp(g1, 5.9, .7); fadeUp(g2, 6.0, .7);
  A(g1, [{ opacity: 1 }, { opacity: 0 }], 6.95, .4, OUT); A(g2, [{ opacity: 1 }, { opacity: 0 }], 6.95, .4, OUT);
  const ok = button(L, "Uma ação clara", 80, 1060, 920, { bg: INK, fg: GOLD, size: 60 }); fadeUp(ok, 7.3, .8, 30); sfx(7.3, "pop", .6); }
wipe(T2, PAPER);
// ---------- 3  AJUSTE 02 (papel) 8.75 → 14.925 — momento tipográfico: ENVIAR vira QUERO MEU ORÇAMENTO no mesmo botão
{ const L = scene(PAPER, T2, T3);
  const n = line(L, "02", { y: 330, size: 90 }); rise(n, T2 + .1);
  bar(L, 80, 440, 920, 6, INK, T2 + .1);
  const a = line(L, "Troque o", { y: 500, size: 180 }); rise(a, 9.24);
  const b = line(L, "“enviar”", { y: 680, size: 180, color: "#9c9381" }); rise(b, 9.8);
  const strike = bar(L, 80, 785, 560, 14, INK, 10.7, .6);
  const c = line(L, "por um ganho.", { y: 880, size: 150 }); rise(c, 11.2);
  const btn = button(L, "", 80, 1120, 920, { bg: INK, fg: PAPER, size: 62 });
  fadeUp(btn, 11.9, .8, 30);
  const s1 = mk("span", "abs", "", "Enviar", btn), s2 = mk("span", "abs", `color:${GOLD}`, "Quero meu orçamento", btn);
  s2.style.transform = "translateY(160px)";
  A(s1, [{ transform: "none" }, { transform: "translateY(-160px)" }], 13.3, .5, OUT);
  A(s2, [{ transform: "translateY(160px)" }, { transform: "none" }], 13.45, .9, IN);
  A(btn, [{ background: INK }, { background: INK }], 0, .01);
  sfx(13.45, "chime", .7); }
wipe(T3, GOLD);
// ---------- 4  AJUSTE 03 (dourado) 14.925 → 17.3
{ const L = scene(GOLD, T3, T4);
  const n = line(L, "03", { y: 330, size: 90 }); rise(n, T3 + .1);
  bar(L, 80, 440, 920, 6, INK, T3 + .1);
  const a = line(L, "Repita o botão", { y: 500, size: 150 }); rise(a, 15.62);
  const b = line(L, "a cada prova.", { y: 670, size: 150 }); rise(b, 16.28);
  [0, 1, 2].forEach((i) => { const r = mk("div", "abs", `left:80px;top:${880 + i * 190}px;width:920px;height:160px`, "", L);
    mk("div", "abs", `left:0;top:0;width:560px;height:22px;background:rgba(11,11,11,.18)`, "", r);
    mk("div", "abs", `left:0;top:36px;width:380px;height:22px;background:rgba(11,11,11,.18)`, "", r);
    const bt = button(r, "Quero meu orçamento", 0, 74, 920, { bg: INK, fg: GOLD, size: 34 }); bt.style.height = "80px";
    fadeUp(r, 16.0 + i * .3, .7, 30); sfx(16.0 + i * .3, "tick", .5); }); }
wipe(T4, INK);
// ---------- 5  CTA + MARCA (preto) 17.3 → fim. Marca ≤ 40% da largura, parada no fim.
{ const L = scene(INK, T4, END);
  const a = line(L, "Quer que a gente", { y: 380, size: 120, color: PAPER }); rise(a, 17.5);
  const b = line(L, "revise a sua?", { y: 510, size: 120, color: PAPER }); rise(b, 17.95);
  const c = line(L, "Comenta", { y: 740, size: 150, color: PAPER }); rise(c, 19.32);
  const d = line(L, "LANDING", { y: 900, size: 260, color: GOLD }); rise(d, 19.68, 1.0);
  sfx(19.68, "pluckLow", .7);
  const e = line(L, "e eu te mando o briefing.", { y: 1190, size: 56, color: PAPER, font: "Inter;font-weight:800" }); rise(e, 20.2, .8);
  const logo = mk("div", "abs", `left:540px;top:1460px;transform:translateX(-50%);width:400px;text-align:center`, `<div style="font:76px Archivo;color:${PAPER};letter-spacing:-.02em">RM<span style="color:${GOLD}">.</span></div><div style="font:800 30px Inter;color:${PAPER};letter-spacing:.32em;margin-top:6px">DESIGN</div>`, L);
  logo.style.opacity = 0; A(logo, [{ opacity: 0, transform: "translateX(-50%) translateY(30px)" }, { opacity: 1, transform: "translateX(-50%)" }], 20.7, 1.0, IN);
  sfx(20.75, "logo", .9);
 }
// ---- legenda karaokê (texto falado), sem caixa com sombra; faixa sólida discreta
const W = window.WORDS || [];
const CAP = mk("div", "abs", "left:60px;right:60px;top:1640px;text-align:center;z-index:70", "", STAGE);
const groups = []; let g = [];
W.forEach((w, i) => { g.push(i); if (g.length >= 4 || /[.,?:"]$/.test(w[0])) { groups.push(g); g = []; } }); if (g.length) groups.push(g);
HOOKS.push((now) => {
  const gr = groups.find((gg) => now >= W[gg[0]][1] - .05 && now < (W[gg[gg.length - 1]][2] + .35)); if (!gr) { CAP.innerHTML = ""; return; }
  CAP.innerHTML = '<span style="display:inline-block;background:#0b0b0b;padding:12px 24px;font:800 52px Inter;line-height:1.25;color:#f4ecd8">' +
    gr.map((i) => `<span style="color:${now >= W[i][1] ? GOLD : "#f4ecd8"}">${W[i][0]}</span>`).join(" ") + "</span>";
});
boot(END);
