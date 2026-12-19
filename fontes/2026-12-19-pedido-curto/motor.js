// ===== Motor "reel quente" — determinístico: mesmo t = mesmo quadro =====
// cenas.js define: CFG, FALAS (blocos curtos de legenda), BEATS; opcionais: CURSOR, MASCOTE, CAM, EXTRA_SFX.
const $=s=>document.querySelector(s);
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
const p=(t,a,b)=>clamp((t-a)/(b-a));
const lerp=(a,b,k)=>a+(b-a)*k;
const E={out:x=>1-Math.pow(1-x,3),inOut:x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2,back:x=>{const c=1.7;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)}};
const ico=(n,s=40,c="currentColor",sw=2.2)=>(window.ICONS[n]||"").replace("<svg",`<svg class="ico" width="${s}" height="${s}" style="color:${c}" stroke-width="${sw}"`);
const SFX=[];const sfx=(t,type,gain=1)=>SFX.push({t:+(+t).toFixed(3),type,gain});
const get=n=>{try{return eval(n)}catch(e){return undefined}};

// --- primitivas (dentro de anim(L, raiz)) ---
function blurIn(el,L,a,d=.35,dy=30){const k=E.out(p(L,a,a+d));el.style.opacity=k;el.style.filter=`blur(${(1-k)*14}px)`;el.style.transform=`translateY(${(1-k)*dy}px)`;return k}
function pop(el,L,a,d=.45){const k=p(L,a,a+d);el.style.opacity=clamp(k*3);el.style.transform=`scale(${.4+.6*E.back(k)})`;return k}
function press(el,L,a){const k=p(L,a,a+.22);el.style.transform=`scale(${1-.06*Math.sin(k*Math.PI)})`}
function typeIn(el,L,a,txt,cps=16,caret=true){const n=Math.floor(clamp((L-a)*cps,0,txt.length));const blink=n<txt.length||Math.floor(L*2.4)%2===0;el.innerHTML=txt.slice(0,n).replace(/</g,"&lt;")+(caret&&L>=a?`<span class="caret" style="opacity:${blink?1:0}">▍</span>`:"")}
function count(el,L,a,d,from,to,fmt=v=>Math.round(v).toLocaleString("pt-BR")){el.textContent=fmt(lerp(from,to,E.out(p(L,a,a+d))))}
function wipe(el,L,a,d=.5,dir="x"){const k=E.inOut(p(L,a,a+d));el.style.clipPath=dir==="x"?`inset(0 ${100-k*100}% 0 0)`:`inset(0 0 ${100-k*100}% 0)`}
function float(el,L,amp=8,sp=1.4,ph=0){el.style.translate=`0 ${Math.sin(L*sp+ph)*amp}px`}
// leque 3D: cartas saem empilhadas do centro e abrem em arco
function fan(els,L,a,{gap=170,rot=9,lift=26,d=.6,stag=.07}={}){const n=els.length,m=(n-1)/2;els.forEach((el,i)=>{const k=E.back(p(L,a+i*stag,a+i*stag+d));const o=i-m;el.style.opacity=clamp(p(L,a+i*stag,a+i*stag+.15)*3);el.style.transform=`translateX(${o*gap*k}px) translateY(${Math.abs(o)*lift*k}px) rotate(${o*rot*k}deg) scale(${.7+.3*k})`})}
// anotação manuscrita com seta: desenha o texto e a seta
function hand(el,L,a){const k=p(L,a,a+.5);el.style.clipPath=`inset(-20% ${100-E.out(k)*100}% -20% -5%)`;el.style.opacity=k>0?1:0}

// --- legenda: blocos de 1–3 palavras perto do centro; [[palavra]] = fundo laranja; {{palavra}} = itálico serifado ---
function parse(txt){const out=[];const re=/\[\[(.+?)\]\]|\{\{(.+?)\}\}|(\S+)/g;let m;while((m=re.exec(txt))){if(m[1])out.push({w:m[1],k:"hl"});else if(m[2])out.push({w:m[2],k:"it"});else out.push({w:m[3],k:""})}return out}
function buildCaps(){const box=$("#cap");FALAS.forEach((f,i)=>{f.words=parse(f.txt);const ln=document.createElement("div");ln.className="capLine";ln.innerHTML=f.words.map(w=>`<span class="w ${w.k}">${w.w}</span>`).join(" ");box.appendChild(ln);f.el=ln;f.end=FALAS[i+1]?FALAS[i+1].t:CFG.dur;const dw=f.dw||CFG.dw;f.times=f.times||f.words.map((_,j)=>f.t+j*dw)})}
function renderCaps(T){FALAS.forEach(f=>{const on=T>=f.t-.02&&T<f.end;f.el.style.display=on?"block":"none";if(!on)return;f.el.style.top=(f.y||CFG.capY)+"px";
 [...f.el.children].forEach((s,j)=>{const k=p(T,f.times[j],f.times[j]+.18);s.style.opacity=clamp(k*3);s.style.transform=`scale(${.82+.18*E.back(k)})`})})}

// --- mascote pixel: [[t, x, y, "some"?]] em coordenadas do palco; balança parado e pula entre posições ---
function renderMascote(T){const el=$("#masc");const K=get("MASCOTE")||[];if(!K.length){el.style.opacity=0;return}
 let x=K[0][1],y=K[0][2],op=1,hop=0,flip=1;
 for(let i=0;i<K.length;i++){const[t,X,Y,a]=K[i];if(T>=t){x=X;y=Y;op=a==="some"?0:1}const n=K[i+1];
  if(n&&T>=n[0]-.45&&T<n[0]){const m=E.inOut(p(T,n[0]-.45,n[0]));x=lerp(X,n[1],m);y=lerp(Y,n[2],m);hop=Math.sin(m*Math.PI)*90;flip=n[1]<X?-1:1;if(a==="some")op=m;if(n[3]==="some")op=1-m}}
 const bob=Math.abs(Math.sin(T*6))*6;el.style.opacity=op;el.style.transform=`translate(${x}px,${y-hop-bob}px) scaleX(${flip})`}

// --- câmera: [[t, escala, dx, dy]] aplicada ao palco central (empurrões suaves) ---
function renderCam(T){const K=get("CAM")||[];let s=1,x=0,y=0;for(let i=0;i<K.length;i++){const[t,S,X,Y]=K[i];if(T>=t){s=S;x=X;y=Y}const n=K[i+1];if(n&&T>=t&&T<n[0]){const m=E.inOut(p(T,t,n[0]));s=lerp(S,n[1],m);x=lerp(X,n[2],m);y=lerp(Y,n[3],m)}}
 $("#zone").style.transform=`translate(${x}px,${y}px) scale(${s})`}

function buildBeats(){const z=$("#zone");BEATS.forEach(bt=>{const d=document.createElement("div");d.className="beat";d.innerHTML=bt.html;z.appendChild(d);bt.el=d})}
function renderBeats(T){BEATS.forEach(bt=>{const vis=T>=bt.a-.01&&T<bt.b+.35;bt.el.style.display=vis?"block":"none";if(!vis)return;
 const kin=E.out(p(T,bt.a,bt.a+(bt.inD??.4))),kout=bt.hold?0:E.inOut(p(T,bt.b,bt.b+.35));
 bt.el.style.opacity=Math.min(kin,1-kout);bt.el.style.filter=`blur(${(1-kin)*18+kout*18}px)`;bt.el.style.transform=`translateY(${(1-kin)*60-kout*30}px) scale(${.94+.06*kin+.04*kout})`;
 bt.anim&&bt.anim(T-bt.a,bt.el)})}

function renderCursor(T){const c=$("#cursor"),r=$("#ripple");const K=get("CURSOR")||[];if(!K.length){c.style.opacity=0;r.style.opacity=0;return}
 let x=K[0][1],y=K[0][2],op=0,clk=null;
 for(let i=0;i<K.length;i++){const[t,X,Y,a]=K[i];if(T>=t){x=X;y=Y;op=a==="hide"?0:1;if(a==="click"&&T<t+.5)clk=t}
  const n=K[i+1];if(n&&T>=t&&T<n[0]){const m=E.inOut(p(T,Math.max(t,n[0]-.45),n[0]));x=lerp(X,n[1],m);y=lerp(Y,n[2],m);if(a==="hide"&&n[3]!=="hide")op=p(T,n[0]-.45,n[0]-.2)}}
 c.style.opacity=op;c.style.transform=`translate(${x}px,${y}px) scale(${clk!==null&&T<clk+.12?.85:1})`;
 if(clk!==null){const k=p(T,clk,clk+.45);r.style.opacity=1-k;r.style.transform=`translate(${x}px,${y}px) scale(${.3+1.4*k})`}else r.style.opacity=0}

function renderBg(T){$("#b1").style.transform=`translate(${Math.sin(T*.25)*120}px,${Math.cos(T*.2)*90}px)`;$("#b2").style.transform=`translate(${Math.cos(T*.22)*110}px,${Math.sin(T*.3)*80}px)`}
function render(T){renderBg(T);renderCam(T);renderBeats(T);renderCaps(T);renderMascote(T);renderCursor(T)}
function boot(){buildCaps();buildBeats();
 FALAS.forEach(f=>f.words.forEach((w,j)=>{if(w.k==="hl")sfx(f.times[j],"pop",.6)}));BEATS.forEach(b=>sfx(b.a,"whoosh",.45));(get("CURSOR")||[]).forEach(k=>{if(k[3]==="click")sfx(k[0],"click")});
 const M=get("MASCOTE")||[];M.forEach((k,i)=>{if(i)sfx(k[0]-.05,"tick",.5)});(get("EXTRA_SFX")||[]).forEach(([t,ty,g])=>sfx(t,ty,g));
 window.SFX=SFX;window.TOTAL=CFG.dur;window.__seek=async t=>{render(t)};render(0);
 if(!new URLSearchParams(location.search).has("render")){const t0=performance.now();(function loop(n){render(((n-t0)/1000)%CFG.dur);requestAnimationFrame(loop)})(t0)}
 window.ready=false;document.fonts.ready.then(()=>Promise.all([...document.images].map(i=>i.decode().catch(()=>0)))).then(()=>{window.ready=true})}
