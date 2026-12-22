// Neon HUD em grafite e ciano: "seu cliente sumiu?" (rmdesign.dev, CRM)
const T = TIMES, END = T.end, Y = "#3ee8ff", P = "#9ffff0", D = "#0b1a1f";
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
  mk("div", "hud", "left:70px;top:150px", "RMDESIGN.DEV // CRM_01"); }
// karaokê
{ const G = []; let g = []; WORDS.forEach((w) => { g.push(w); if (g.length >= 4 || /[.,:?!]$/.test(w.w)) { G.push(g); g = []; } }); if (g.length) G.push(g);
  const k = mk("div", "kara"); HOOKS.push((t) => {
    const i = G.findIndex((g, j) => t >= g[0].s - .05 && t < Math.min(g[g.length - 1].e + .3, G[j + 1] ? G[j + 1][0].s - .05 : 1e9));
    k.className = "kara" + (t >= T.as && t < T.crm ? " inv" : "");
    k.innerHTML = i < 0 ? "" : G[i].map((w) => `<span class="${t >= w.s && t < w.e + .04 ? "on" : ""}">${w.w}</span>`).join(" ");
  }); }
// 1 gancho: cliente sumiu
{ const L = layer(0, T.as);
  caption(L, "Seu cliente [sumiu]?", 0);
  comet(L, "M-40 520 L 540 520", 0, .22, P, 5, .3); comet(L, "M1120 660 L 540 660", 0, .22, Y, 5, .3); flash(.22, Y, .3, .2);
  const a = big(L, "CLIENTE", "gw", 190, 470, "opacity:1"), b = big(L, "SUMIU?", "gy", 230, 690, "opacity:1");
  [[a, 0], [b, .12]].forEach(([e, t]) => A(e, [{ transform: "translate(-50%,-50%) scale(1.14)" }, { transform: "translate(-50%,-50%) scale(1)" }], t, .4, E.back));
  A(b, [{ opacity: 1 }, { opacity: .45 }, { opacity: 1 }, { opacity: .7 }, { opacity: 1 }], .6, .35, E.lin); sfx(.02, "impact", .6); sfx(.6, "zap", .5);
  [["orçamento enviado", "✓"], ["visualizou", "✓✓"], ["sem resposta", "..."]].forEach(([w, s], i) => {
    const n = mk("div", "node row", `left:140px;top:${930 + i * 140}px;width:800px;opacity:0`, `<span>${w}</span><b class="gp">${s}</b>`, L); slideIn(n, .9 + i * .3); });
  shake(L.querySelectorAll(".node")[2], T.sumiu + 1.2, 12, .35); sfx(0, "riser", .3); }
// 2 não é o preço, é o esquecimento (tela ciano)
{ const L = layer(T.as, T.crm); L.style.background = Y; L.style.zIndex = 61;
  const a = big(L, "NÃO É O PREÇO.", "", 105, 600, `color:${D}`); A(a, [{ opacity: 0, transform: "translate(-50%,-50%) scaleX(2.6)", filter: "blur(12px)" }, { opacity: 1, transform: "translate(-50%,-50%) scaleX(1)", filter: "blur(0)" }], T.as + .05, .35, E.out); sfx(T.as + .05, "pop", .7);
  const ln = mk("div", "abs", `left:150px;top:600px;width:780px;height:16px;background:${D};transform-origin:left;transform:scaleX(0)`, "", L); A(ln, [{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }], T.preco + .35, .25, E.out); sfx(T.preco + .35, "slash", .7);
  const b = big(L, "É O", "", 120, 830, `color:${D}`), c = big(L, "ESQUECIMENTO.", "", 106, 990, `color:${D}`);
  [[b, T.esq - .45, "pop"], [c, T.esq - .05, "impact"]].forEach(([e, t, s]) => { A(e, [{ opacity: 0, transform: "translate(-50%,-50%) scaleX(2.6)", filter: "blur(12px)" }, { opacity: 1, transform: "translate(-50%,-50%) scaleX(1)", filter: "blur(0)" }], t, .35, E.out); sfx(t, s, .7); });
  A(L, [{ filter: "none" }, { filter: "invert(1)" }, { filter: "none" }], T.crm - .22, .18, E.lin); sfx(T.crm - .22, "glitch", .5); }
// 3 um CRM simples: grafo
{ const L = layer(T.crm, T.card);
  caption(L, "A solução é [simples]:", T.crm);
  neonIn(big(L, "UM CRM", "gw", 170, 430), T.crm + .1, .3); neonIn(big(L, "SIMPLES", "gy", 170, 600), T.simples - .05, .3);
  const you = mk("div", "node", "left:540px;top:760px;opacity:0;transform:translateX(-50%);color:#fff;border-color:#fff", "SEU NEGÓCIO", L); popIn(you, T.simples + .25, "translateX(-50%)");
  ["CONTATOS", "ETAPAS", "LEMBRETES"].forEach((m, i) => { const y = 980 + i * 150, t = T.simples + .55 + i * .25;
    comet(L, `M540 870 L 540 ${y + 50} L 380 ${y + 50}`, t, .3, Y, 4);
    const n = mk("div", "node row", `left:110px;top:${y}px;width:270px;font-size:34px;padding:22px 24px;opacity:0`, `${m}`, L); n.style.width = "auto"; slideIn(n, t + .25);
    const ok = mk("div", "abs gp mono", `left:620px;top:${y + 18}px;font-size:56px;opacity:0`, "✓", L); popIn(ok, t + .35); }); }
// 4 card do contato (terminal)
{ const L = layer(T.card, T.todo);
  caption(L, "Cada contato vira um [card]:", T.card);
  const s = svg(940, 600, `<rect x="2" y="2" width="936" height="596" rx="18" fill="#121519" stroke="${Y}" stroke-width="3" style="filter:drop-shadow(0 0 10px ${Y})"/>`, "left:70px;top:420px", L);
  draw(s.querySelector("rect"), T.card + .05, .45, E.inOut); sfx(T.card + .05, "blip", .5);
  const head = mk("div", "abs mono", `left:110px;top:455px;font-size:26px;color:${Y};letter-spacing:.12em;opacity:0`, "CRM://CONTATO · CARD 01", L); vis(head, T.card + .4);
  const lines = [["Cliente: [Ana]", T.card + .45], ["Etapa: [proposta]", T.etapa - .1], ["Próximo: [ligar]", T.prox - .1], ["Retorno: [sexta]", T.data - .1]];
  lines.forEach(([tx, t], i) => { const r = mk("div", "abs mono", `left:110px;top:${530 + i * 112}px;width:860px;font-size:46px;color:#f2f8fa`, "", L); typer(r, tx, t, 45, false); });
  const tag = mk("div", "node", `left:540px;top:1120px;opacity:0;transform:translateX(-50%);background:${Y};color:${D}`, "LEMBRETE CRIADO", L); popIn(tag, T.todo - .7, "translateX(-50%)"); }
// 5 quem chamar hoje + nenhum parado
{ const L = layer(T.todo, T.quer);
  caption(L, "Todo dia, [quem chamar]:", T.todo);
  neonIn(big(L, "HOJE", "gy", 200, 440), T.todo + .1, .3);
  [["Ana", "retorno"], ["Bruno", "proposta"], ["Carla", "fechar"]].forEach(([nm, e], i) => {
    const n = mk("div", "node row", `left:110px;top:${600 + i * 145}px;width:860px;opacity:0`, `<span>${nm}</span><span class="gp">${e}</span>`, L); slideIn(n, T.quem - .2 + i * .22); });
  const lab = mk("div", "abs mono gw", "left:110px;top:1080px;font-size:34px;letter-spacing:.1em;opacity:0", "ORÇAMENTOS PARADOS", L); vis(lab, T.orc);
  const num = mk("div", "abs H gy", "left:110px;top:1130px;font-size:200px;opacity:0", "", L); counter(num, 9, 0, T.orc, T.parado - T.orc + .3); vis(num, T.orc);
  sfx(T.parado + .3, "ding", .5); }
// 6 CTA
{ const L = layer(T.quer, END);
  caption(L, "Do [tamanho] do seu negócio:", T.quer);
  const q = mk("div", "node", "left:540px;top:400px;font-size:40px;opacity:0;transform:translateX(-50%)", "Quer um CRM assim?", L); popIn(q, T.quer + .15, "translateX(-50%)");
  neonIn(big(L, "COMENTA", "gw", 175, 620), T.comenta - .1, .3);
  const c = big(L, "CRM", "gy", 330, 860); neonIn(c, T.comenta + .25, .3);
  const n = mk("div", "node", "left:540px;top:1060px;font-size:40px;opacity:0;transform:translateX(-50%)", "que eu te mando o link", L);
  A(n, [{ opacity: 0, clipPath: "inset(-20px 50% -20px 50%)" }, { opacity: 1, clipPath: "inset(-20px -20px -20px -20px)" }], T.link - .5, .4, E.inOut); sfx(T.link - .5, "blip", .6);
  sfx(T.link + .1, "ding", .9);
  vis(mk("div", "C mono", "top:1210px;font-size:36px;color:#3ee8ff", "@rmdesign.dev", L), T.link + .2, null, .2);
  A(L, [{ opacity: 1 }, { opacity: 0 }], END - .35, .33, E.lin); }
boot(END);
