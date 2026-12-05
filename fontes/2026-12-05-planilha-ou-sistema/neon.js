const END = 24.5, Y = "#ff7aa8", P = "#ffd1e2";
const layer = (t0, t1) => { const L = mk("div", "L"); vis(L, t0, t1, .12, .12); return L; };
function caption(L, text, t) { const c = mk("div", "cap", "", "", L); typer(c, text, t, 40, false); return c; }
function neonIn(el, t, d = .45) {
  A(el, [{ opacity: 0, filter: "blur(24px)", transform: "translate(-50%,-50%) scale(1.25)" }, { opacity: 1, filter: "blur(0)", transform: "translate(-50%,-50%) scale(1)" }], t, d, E.out);
  A(el, [{ opacity: 1 }, { opacity: .55 }, { opacity: 1 }, { opacity: .8 }, { opacity: 1 }], t + d, .25, E.lin);
  sfx(t, "zap", .5);
}
const big = (L, html, cls, size, top, css = "") => mk("div", `abs H ${cls}`, `left:50%;top:${top}px;font-size:${size}px;transform:translate(-50%,-50%);opacity:0;${css}`, html, L);
function comet(L, d, t, dur, color = Y, w = 6) {
  const s = svg(1080, 1920, `<path d="${d}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" style="filter:drop-shadow(0 0 10px ${color}) drop-shadow(0 0 24px ${color})"/>`, "left:0;top:0", L);
  draw(s.querySelector("path"), t, dur, "cubic-bezier(.5,0,.3,1)");
  const dot = mk("div", "abs", `left:-16px;top:-16px;width:32px;height:32px;border-radius:50%;background:#fff;box-shadow:0 0 20px 8px ${color},0 0 60px 20px ${color};offset-path:path('${d}');offset-rotate:0deg`, "", L);
  A(dot, [{ offsetDistance: "0%" }, { offsetDistance: "100%" }], t, dur, "cubic-bezier(.5,0,.3,1)");
  return { path: s.querySelector("path"), dot };
}
{ const tc = mk("div", "hud", "right:60px;top:60px"); HOOKS.push((t) => { const f = Math.floor(t * 30); tc.textContent = `RM://REC  00:${String(Math.floor(t)).padStart(2, "0")}:${String(f % 30).padStart(2, "0")}`; });
  mk("div", "hud", "left:60px;top:60px", "RMDESIGN.DEV // SINAIS");
  mk("div", "hud", "left:60px;bottom:60px", "9:16 · 30FPS · 1080×1920");
  mk("div", "hud", "right:60px;bottom:60px", "● LIVE"); }
// karaokê
{ const k = mk("div", "kara"); HOOKS.push((t) => {
  let c = KW.find((g) => t >= g[0][1] - .05 && t < g[g.length - 1][2] + .35);
  if (!c) { k.innerHTML = ""; return; }
  const pk = t >= 11.2 && t < 15.2; k.style.color = pk ? "#2a0612" : "#fff"; k.style.textShadow = pk ? "none" : "";
  k.innerHTML = c.map(([w, s, e]) => `<span class="${t >= s && t < e + .05 ? "on" : ""}">${w}</span>`).join(" ");
}); }
// 1 gancho 0–3.5
{ const L = layer(0, 3.5);
  caption(L, "Sua empresa [vive] de planilha?", .1);
  const c1 = comet(L, "M-40 980 L 540 980", .05, .4, P, 5); A(c1.dot, [{ opacity: 1 }, { opacity: 0 }], .45, .1, E.lin);
  const c2 = comet(L, "M1120 940 L 540 940", .1, .35, Y, 5);
  A(c2.dot, [{ opacity: 1 }, { opacity: 0 }], .45, .1, E.lin);
  flash(.45, Y, .35, .25);
  const a = big(L, "VIVE DE", "gw", 190, 840); neonIn(a, .45);
  const b = big(L, "PLANILHA?", "gy", 150, 1040); neonIn(b, 1.4);
  L.querySelectorAll("svg").forEach((s) => A(s.parentNode, [{ opacity: 1 }, { opacity: 0 }], .5, .1, E.lin));
  const slash = svg(1080, 1920, `<line x1="140" y1="1110" x2="940" y2="900" stroke="${P}" stroke-width="10" stroke-linecap="round" style="filter:drop-shadow(0 0 14px ${Y})"/>`, "left:0;top:0", L);
  draw(slash.querySelector("line"), 2.6, .2, E.in); sfx(2.6, "slash", .7); sfx(0, "riser", .35); }
// 2 3 sinais 3.5–7.0
{ const L = layer(3.5, 7.0); sfx(3.5, "whoosh", .6);
  const n = big(L, "3", "gy", 520, 760); neonIn(n, 3.58, .35);
  const a = big(L, "SINAIS", "gw", 170, 1080); neonIn(a, 3.84, .35);
  const s = svg(940, 200, `<rect x="2" y="2" width="936" height="196" rx="18" fill="rgba(30,5,14,.9)" stroke="${Y}" stroke-width="3" style="filter:drop-shadow(0 0 10px ${Y})"/>`, "left:70px;top:1220px", L);
  draw(s.querySelector("rect"), 4.6, .4, E.inOut);
  const body = mk("div", "abs mono", "left:110px;top:1265px;width:860px;font-size:42px;line-height:1.5;color:#fff", "", L);
  const end = typer(body, "> hora de um [sistema]_", 4.8, 26); sfx(6.18, "blip", .6); }
// 3 sinal 1: mesma info em vários lugares 7.0–11.2
{ const L = layer(7.0, 11.2); sfx(7.0, "whoosh", .6);
  const t1 = big(L, "SINAL <span class='gy'>1</span>", "gw", 120, 420); neonIn(t1, 7.1, .35);
  const hub = mk("div", "node", "left:50%;top:560px;transform:translateX(-50%);font-size:40px;color:#fff;border-color:#fff;opacity:0", "MESMA INFO", L);
  A(hub, [{ opacity: 0 }, { opacity: 1 }], 7.7, .3, E.out); sfx(7.7, "pop", .5);
  ["PLANILHA", "CADERNO", "E-MAIL", "PLANILHA_V2"].forEach((m, i) => {
    const y = 790 + i * 170, t = 8.6 + i * .4;
    comet(L, `M540 650 L 540 ${y + 40} L 760 ${y + 40}`, t, .35, Y, 4);
    const nd = mk("div", "node", `left:120px;top:${y}px;width:420px;display:flex;justify-content:space-between;opacity:0`, `${m}<span style="color:${P}">✎</span>`, L);
    A(nd, [{ opacity: 0, transform: "translateX(-40px)" }, { opacity: 1, transform: "none" }], t + .3, .25, E.out); sfx(t + .3, "blip", .45);
  }); }
// 4 sinal 2: só uma pessoa sabe 11.2–15.2 (tela rosa)
{ const L = layer(11.2, 15.2); L.style.background = Y;
sfx(11.2, "whoosh", .6);
  const t2 = mk("div", "C mono", "top:430px;font-size:44px;color:#2a0612;letter-spacing:.15em;opacity:0", "SINAL 2", L); vis(t2, 11.3);
  const a = big(L, "SÓ UMA", "", 210, 760, "color:#2a0612");
  const b = big(L, "PESSOA", "", 210, 960, "color:#2a0612");
  const c = big(L, "SABE.", "", 210, 1160, "color:#2a0612");
  [[a, 12.02], [b, 12.42], [c, 12.86]].forEach(([e, t]) => { A(e, [{ opacity: 0, transform: "translate(-50%,-50%) scaleX(3)", letterSpacing: ".4em", filter: "blur(10px)" }, { opacity: 1, transform: "translate(-50%,-50%) scaleX(1)", letterSpacing: "-.01em", filter: "blur(0)" }], t, .4, E.out); sfx(t, "impact", .45); });
  A(L, [{ filter: "none" }, { filter: "invert(1) hue-rotate(180deg)" }, { filter: "none" }], 14.9, .2, E.lin); sfx(14.9, "glitch", .45); }
// 5 sinal 3: erro descoberto pelo cliente 15.2–19.4
{ const L = layer(15.2, 19.4);
  const t3 = big(L, "SINAL <span class='gy'>3</span>", "gw", 120, 420); neonIn(t3, 15.25, .35);
  const s = svg(940, 520, `<rect x="2" y="2" width="936" height="516" rx="18" fill="rgba(30,5,14,.9)" stroke="${Y}" stroke-width="3" style="filter:drop-shadow(0 0 10px ${Y})"/>`, "left:70px;top:620px", L);
  draw(s.querySelector("rect"), 15.6, .45, E.inOut); sfx(15.6, "blip", .5);
  const head = mk("div", "abs mono", `left:110px;top:655px;font-size:24px;color:${Y};letter-spacing:.12em;opacity:0`, "ERRO://QUEM DESCOBRIU?", L); vis(head, 15.95);
  const body = mk("div", "abs mono", "left:110px;top:730px;width:860px;font-size:46px;line-height:1.6;color:#fff;white-space:pre-wrap", "", L);
  typer(body, "você?   ✗\nsua equipe?   ✗\no [cliente]   ✓", 16.2, 18);
  const r = big(L, "TARDE DEMAIS.", "gy", 110, 1300); neonIn(r, 18.4, .35); }
// 6 CTA 19.4–END
{ const L = layer(19.4, END); sfx(19.4, "whoosh", .6);
  const q = mk("div", "C", "top:520px;font:600 48px Inter;color:#f8eef2;opacity:0", "Reconheceu algum?", L); vis(q, 19.45, null, .2);
  const a = big(L, "COMENTA", "gw", 180, 820); neonIn(a, 20.64);
  const b = big(L, "SISTEMA", "gy", 190, 1010); neonIn(b, 21.2); sfx(21.25, "ding", .7);
  const url = mk("div", "abs node", "left:50%;top:1220px;transform:translateX(-50%);font-size:38px;opacity:0", "rmdesign.dev", L);
  A(url, [{ opacity: 0, clipPath: "inset(0 50% 0 50%)" }, { opacity: 1, clipPath: "inset(0 0 0 0)" }], 22.0, .4, E.inOut); sfx(22.0, "blip", .6);
  const pr = mk("div", "C mono", "top:1360px;font-size:30px;color:rgba(255,230,240,.7);opacity:0", "eu te mando o caminho ↵", L); vis(pr, 22.3, null, .3);
  A(L, [{ opacity: 1 }, { opacity: 0 }], END - .5, .45, E.lin); }
boot(END);
