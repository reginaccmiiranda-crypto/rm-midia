// Tipografia cinética — vinho e rosa. Tempos alinhados à narração (times.js).
const T = TIMES.s, END = TIMES.end, CAM = $("#cam");
const PK = "#ff8fb5", INK = "#4a0d24", PAPER = "#fff1f4";
const nx = (i) => (i + 1 < T.length ? T[i + 1] : END);
function scene(bg, i) { const L = mk("div", "L", `background:${bg}`, "", CAM); if (i) { vis(L, T[i], nx(i)); sfx(T[i] - .08, "whoosh", .6); } else { L.style.opacity = 1; A(L, [{ opacity: 1 }, { opacity: 0 }], nx(0) - .01, .01, E.lin); } return L; }
function word(L, text, { cls = "K", size = 300, top = 960, color = INK, css = "" } = {}) {
  const wrap = mk("div", "abs", "inset:0", "", L);
  return mk("div", `abs tx ${cls}`, `left:50%;top:${top}px;font-size:${size}px;color:${color};transform:translate(-50%,-50%);${css}`, text, wrap);
}
const TC = "translate(-50%,-50%)";
function slam(el, t, from = 2.6) { A(el, [{ transform: `${TC} scale(${from})`, filter: "blur(18px)", opacity: 0 }, { transform: `${TC} scale(1)`, filter: "blur(0)", opacity: 1 }], t, .22, E.in); el.style.opacity = t > .1 ? 0 : 1; shake(el.parentNode, t + .2, 22, .28); sfx(Math.max(0, t + .2), "impact", .65); }
function drop(el, t, st = .035) { chars(el).forEach((c, i) => { c.style.opacity = 0; A(c, [{ transform: "translateY(-900px) rotate(-8deg)", opacity: 0 }, { transform: "none", opacity: 1 }], t + i * st, .35, E.back); }); sfx(t, "swish", .5); sfx(t + .3, "kick", .6); }
function stretch(el, t, d = .4) { el.style.opacity = 0; A(el, [{ opacity: 1 }, { opacity: 1 }], t, .01); A(el, [{ transform: `${TC} scaleX(3.2)`, letterSpacing: ".5em", filter: "blur(10px)" }, { transform: `${TC} scaleX(1)`, letterSpacing: "-.005em", filter: "blur(0)" }], t, d, E.out); sfx(t, "swish", .5); }
function glitch(el, t, d = .2) { A(el, [{ textShadow: "none", transform: TC }, { textShadow: `-14px 0 ${PK},14px 0 #fff`, transform: "translate(-51%,-50%) skewX(-8deg)" }, { textShadow: "none", transform: TC }], t, d, E.lin); sfx(t, "glitch", .35); }
function slide(el, t, dir = 1) { el.style.opacity = 0; A(el, [{ opacity: 0, transform: `translate(${dir * 110 - 50}%,-50%) scaleX(1.5)`, filter: "blur(20px)" }, { opacity: 1, transform: TC, filter: "blur(0)" }], t, .26, E.out); }
// etiqueta 1/3, 2/3, 3/3: barra que enche
function step(L, n, t, on, off) {
  for (let i = 0; i < 3; i++) { const b = mk("div", "abs", `left:${110 + i * 295}px;top:300px;width:270px;height:26px;border:5px solid ${on};box-sizing:border-box`, "", L);
    const f = mk("div", "abs", `inset:0;background:${on};transform-origin:0 50%;transform:scaleX(${i < n - 1 ? 1 : 0})`, "", b);
    if (i === n - 1) A(f, [{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }], t + .1, .4, E.inOut); }
  sfx(t + .12, "pop", .5);
}
// 1 LISTA DE / METAS (riscada)
{ const L = scene(PAPER, 0);
  const a = word(L, "LISTA DE", { cls: "W", size: 190, top: 640 });
  const b = word(L, "METAS?", { size: 325, top: 900 }); slam(b, -.23, 1.6);
  const x = mk("div", "abs", `left:70px;top:875px;width:940px;height:56px;background:${PK};transform:rotate(-7deg) scaleX(0);transform-origin:0 50%`, "", L);
  A(x, [{ transform: "rotate(-7deg) scaleX(0)" }, { transform: "rotate(-7deg) scaleX(1)" }], .55, .22, E.inOut); sfx(.55, "slash", .7);
  const c = word(L, "EU NÃO.", { cls: "W", size: 170, top: 1200, color: INK }); slide(c, 1.0, -1); sfx(1.0, "pop", .5); glitch(b, 1.5); }
// 2  3 PERGUNTAS
{ const L = scene(INK, 1), t = T[1];
  const n = word(L, "3", { size: 980, top: 760, color: PK }); slam(n, 2.5, 3);
  const c = word(L, "EU COMEÇO COM", { cls: "W", size: 98, top: 250, color: PAPER }); slide(c, t + .04, 1);
  const p = word(L, "PERGUNTAS", { size: 235, top: 1310, color: PAPER }); drop(p, 2.94, .03); }
// 3 O QUE FUNCIONOU -> REPETIR
{ const L = scene(PK, 2), t = T[2]; step(L, 1, t, INK);
  const a = word(L, "O QUE", { cls: "W", size: 190, top: 520 }); slide(a, t + .04, -1);
  const b = word(L, "FUNCIONOU", { size: 235, top: 770 }); slam(b, 4.2, 2.2);
  const s = svg(440, 440, `<g fill="none" stroke="${INK}" stroke-width="44"><path id="rp" d="M 370 130 A 175 175 0 1 0 395 220"/></g><polygon id="rh" points="300,150 430,150 410,30" fill="${INK}"/>`, "left:320px;top:920px", L);
  s.parentNode.style.opacity = 0; vis(s.parentNode, 5.2); draw($("#rp", s), 5.2, .5, E.inOut); sfx(5.2, "swish", .45);
  A(s.parentNode, [{ rotate: "0deg" }, { rotate: "-360deg" }], 5.55, .7, E.inOut);
  const r = word(L, "REPETIR", { cls: "W", size: 80, top: 1140, color: PAPER, css: `background:${INK};padding:.18em .3em` }); slam(r, 5.4, 2); }
// 4 O QUE ME CANSOU -> despenca
{ const L = scene(INK, 3), t = T[3]; step(L, 2, t, PK);
  const a = word(L, "O QUE ME", { cls: "W", size: 160, top: 560, color: PAPER }); slide(a, t + .04, 1);
  const b = word(L, "CANSOU", { size: 350, top: 850, color: PK }); slide(b, 6.6, -1);
  chars(b).forEach((c, i) => A(c, [{ transform: "none" }, { transform: `translateY(${[46, 14, 70, 28, 90, 52][i]}px) rotate(${[-7, 5, 11, -5, -12, 14][i]}deg)` }], 6.95 + i * .04, .5, E.back)); sfx(7.0, "kick", .6);
  const s = word(L, "NÃO CONTINUA", { cls: "W", size: 100, top: 1200, color: INK, css: `background:${PAPER};padding:.2em .3em;rotate:-4deg` }); slam(s, 7.6, 2.4); }
// 5 QUERO APRENDER / MESMO COM MEDO
{ const L = scene(PAPER, 4), t = T[4]; step(L, 3, t, INK);
  const a = word(L, "O QUE QUERO", { cls: "W", size: 125, top: 530 }); slide(a, t + .05, -1);
  const b = word(L, "APRENDER", { size: 270, top: 780 }); drop(b, 9.4, .03);
  const k = mk("div", "abs", `left:0;right:0;top:980px;height:360px;background:${PK};transform:translateX(-1100px)`, "", L);
  A(k, [{ transform: "translateX(-1100px)" }, { transform: "none" }], 10.28, .25, E.inOut); sfx(10.28, "swish", .5);
  const m = word(L, "MESMO COM", { cls: "W", size: 110, top: 1065 }); slide(m, 10.4, 1);
  const d = word(L, "MEDO", { size: 200, top: 1225, css: "letter-spacing:.06em" }); vis(d, 10.92); sfx(10.92, "pop", .6);
  for (let k2 = 0; k2 < 3; k2++) shake(d.parentNode, 10.95 + k2 * .2, 9, .2); }
// 6 META SEM RESPOSTA VIRA COBRANÇA (parede que aperta)
{ const L = scene(INK, 5), t = T[5];
  const col = mk("div", "abs", "left:-200px;right:-200px;top:-40px;display:flex;flex-direction:column;align-items:center;opacity:0", "", L);
  for (let i = 0; i < 12; i++) mk("div", "K", `font-size:170px;line-height:1;color:transparent;-webkit-text-stroke:3px rgba(255,143,181,.42);transform:translateX(${i % 2 ? -90 : 90}px)`, "COBRANÇA COBRANÇA", col);
  vis(col, 12.7); A(col, [{ transform: "scale(1.5)" }, { transform: "scale(1)" }], 12.7, 1.6, E.out); for (let k = 12.8; k < 14.2; k += .2) sfx(k, "tick", .3);
  const a = word(L, "META SEM", { cls: "W", size: 160, top: 620, color: PAPER }); slide(a, t + .04, 1);
  const b = word(L, "RESPOSTA", { size: 245, top: 830, color: PAPER }); stretch(b, 12.0, .35);
  const c = word(L, "VIRA COBRANÇA", { cls: "W", size: 100, top: 1120, color: INK, css: `background:${PK};padding:.22em .3em` }); slam(c, 12.6, 2.4); glitch(c, 13.4); }
// 7 COM RESPOSTA -> DIREÇÃO (seta)
{ const L = scene(PK, 6), t = T[6];
  const a = word(L, "COM RESPOSTA", { cls: "W", size: 112, top: 480 }); slide(a, t + .06, -1);
  const b = word(L, "DIREÇÃO", { size: 300, top: 850 }); slam(b, 15.6, 2.8);
  const v = word(L, "VIRA", { cls: "W", size: 100, top: 600 }); slide(v, 15.4, 1);
  const s = svg(900, 300, `<path id="ar" d="M 10 220 C 250 260 420 40 800 130" fill="none" stroke="${PAPER}" stroke-width="46"/><polygon id="ah" points="770,20 900,155 735,235" fill="${PAPER}"/>`, "left:90px;top:1030px", L);
  draw($("#ar", s), 15.85, .5, E.inOut); vis($("#ah", s), 16.25); sfx(15.85, "riser", .45); sfx(16.28, "pop", .6); }
// 8 SALVA + ano virando
{ const L = scene(INK, 7), t = T[7];
  const a = word(L, "SALVA", { size: 400, top: 530, color: PAPER }); slam(a, t + .02, 2.2);
  const bm = svg(120, 160, `<path d="M8 8 H112 V150 L60 108 L8 150 Z" fill="${PK}"/>`, "left:880px;top:110px", L).parentNode;
  A(bm, [{ transform: "translateY(-500px)" }, { transform: "none" }], 17.6, .4, E.back); sfx(17.85, "ding", .7);
  const b = word(L, "E RESPONDE ANTES DE", { cls: "W", size: 66, top: 800, color: PK }); slide(b, 18.64, -1);
  const y = mk("div", "abs K", `left:50%;top:860px;width:900px;margin-left:-450px;height:330px;font-size:330px;line-height:330px;color:${PAPER};text-align:center;overflow:hidden`, "", L); vis(y, 19.2); sfx(19.2, "kick", .6);
  const c = mk("span", "", "display:inline-block", "202", y), dg = mk("span", "", "display:inline-block;position:relative;height:330px;vertical-align:top", "<i style='font-style:normal;display:block'>6</i><i style='font-style:normal;display:block;color:" + PK + "'>7</i>", y);
  A(dg, [{ transform: "none" }, { transform: "translateY(-330px)" }], 20.0, .4, E.back); sfx(20.02, "click", .7); sfx(20.2, "shine", .5);
  const h = word(L, "@reginamiranda", { cls: "W", size: 66, top: 1300, color: INK, css: `background:${PK};padding:.35em .6em;text-transform:none` }); h.style.opacity = 0;
  A(h, [{ opacity: 0, transform: "translate(-50%,40%)" }, { opacity: 1, transform: TC }], 20.75, .35, E.back); sfx(20.8, "ding", .7); }
// legenda karaokê
{ const cap = mk("div", "", "position:absolute;left:60px;right:60px;top:1455px;z-index:70;text-align:center;font:800 52px/1.3 Inter", "", STAGE);
  const W = WORDS, lines = []; let cur = [];
  W.forEach((w, i) => { cur.push(i); if ((cur.length >= 5 && !/[.,?]$/.test((W[i + 1] || w).w)) || /[.,?]$/.test(w.w)) { lines.push(cur); cur = []; } }); if (cur.length) lines.push(cur);
  HOOKS.push((now) => { const ln = lines.find((l, k) => now < (lines[k + 1] ? W[lines[k + 1][0]].s : END)) || [];
    cap.innerHTML = now > 21.1 ? "" : `<span style="display:inline-block;background:#26040f;padding:10px 26px;border-radius:14px">` + ln.map((i) => `<span style="color:${now >= W[i].s ? PK : "#fff"}">${W[i].w}</span>`).join(" ") + "</span>"; }); }
boot(END);
