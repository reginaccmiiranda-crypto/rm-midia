const CFG={dur:28,dw:.2,capY:1430};
const FALAS=[[0,"Você sabia"],[0.6,"que ter"],[0.94,"um [[logo]]"],[1.52,"não significa"],[2.4,"ter {{identidade}}"],[3.74,"visual,"],[4.7,"o logo é"],[5.68,"só a"],[6.3,"[[assinatura.]]"],[7.62,"A identidade é"],[8.42,"o sistema"],[8.86,"{{inteiro.}}"],[10.0,"[[Cores,]]"],[10.7,"[[fontes,]]"],[11.56,"[[ícones]] e"],[12.36,"o jeito de"],[12.8,"aplicar tudo"],[13.58,"isso no {{site,}}"],[14.76,"no {{Instagram}}"],[15.22,"e no {{cartão.}}"],[16.56,"Sem esse sistema,"],[17.72,"cada peça"],[18.38,"parece de uma"],[19.14,"marca [[diferente.]]"],[20.76,"Quer saber"],[21.26,"se a sua marca"],[22.0,"tem {{identidade?}}"],[23.34,"Comenta [[MARCA]]"],[24.12,"que eu te mando"],[25.0,"o briefing."]].map(([t,txt])=>({t,txt}));
const MASCOTE=[[0,540,1330,"some"],[1.4,540,1330],[4.7,760,560],[7.7,930,340],[16.6,820,520],[20.8,540,700],[23.4,830,700]];
const CAM=[[0,1,0,0],[4.6,1.04,0,-10],[4.75,1,0,0],[7.5,1.04,0,0],[7.65,1,0,0],[16.4,1.05,0,0],[16.55,1,0,0],[28,1.05,0,0]];
const EXTRA_SFX=[[.2,"riser",.4],[1.5,"impact",.6],[10,"pop",.5],[10.7,"pop",.5],[11.56,"pop",.5],[13.9,"swish",.5],[14.8,"swish",.5],[15.8,"swish",.5],[19.5,"alert",.5],[23.4,"ding",.8]];
const sw=c=>`<div style="width:130px;height:130px;border-radius:26px;background:${c};box-shadow:0 8px 18px rgba(0,0,0,.15)"></div>`;
const BEATS=[
 {a:0,b:4.6,html:`<div class="eyebrow" id="e0" style="top:250px">VOCÊ SABIA</div>
  <div class="title" id="t0" style="top:330px">ter um <span class="it">logo</span> não é ter <span class="it">identidade visual</span></div>
  <div id="fan" style="position:absolute;left:425px;top:880px">${[["pen-tool","logo"],["palette","cores"],["type","fontes"]].map(([i,n])=>`<div class="thumb fd" style="display:flex;flex-direction:column;align-items:center;justify-content:center;gap:24px">${ico(i,96,"#FF6B57")}<div style="font:800 34px Sora;color:#13254A">${n}</div></div>`).join("")}</div>`,
  anim(L,r){blurIn(r.querySelector("#e0"),L,.05);blurIn(r.querySelector("#t0"),L,.25,.5,40);fan([...r.querySelectorAll(".fd")],L,1.5,{gap:240})}},
 {a:4.7,b:7.55,html:`<div class="handTxt" id="hd" style="left:200px;top:470px">só a assinatura ↓</div>
  <div class="card" id="c1" style="left:190px;top:570px;width:700px;height:620px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:30px">
   <div style="width:230px;height:230px;border-radius:50%;background:#13254A;display:flex;align-items:center;justify-content:center;font:800 96px Sora;color:#FF6B57;letter-spacing:-.06em">Aa</div>
   <div style="font:800 54px Sora;letter-spacing:-.04em">sua marca</div><span class="soft">logo = 1 peça</span></div>`,
  anim(L,r){pop(r.querySelector("#c1"),L,0);hand(r.querySelector("#hd"),L,.5)}},
 {a:7.65,b:16.4,html:`<div class="eyebrow" id="e2" style="top:250px">O SISTEMA INTEIRO</div>
  <div class="card" id="c2" style="left:90px;top:340px;width:900px;height:560px;padding:40px">
   <div style="font:700 26px Inter;color:#9FB0C8;letter-spacing:.18em">CORES</div>
   <div id="sw" style="display:flex;gap:22px;margin:16px 0 30px">${sw("#13254A")+sw("#FF6B57")+sw("#F6EFE8")+sw("#3B6FD8")}</div>
   <div style="display:flex;gap:70px">
    <div id="ft"><div style="font:700 26px Inter;color:#9FB0C8;letter-spacing:.18em">FONTES</div><div style="font:800 110px Sora;letter-spacing:-.05em">Aa <span style="font:italic 400 110px Serif;color:#FF6B57">Aa</span></div></div>
    <div id="ic"><div style="font:700 26px Inter;color:#9FB0C8;letter-spacing:.18em">ÍCONES</div><div style="display:flex;gap:18px;margin-top:22px">${["heart","star","send"].map(n=>ico(n,70,"#13254A")).join("")}</div></div></div></div>
  <div id="ap" style="position:absolute;left:0;right:0;top:960px;display:flex;justify-content:center;gap:30px">
   ${[["monitor","site"],["camera","Instagram"],["credit-card","cartão"]].map(([i,n])=>`<div class="card apc" style="position:relative;width:270px;height:330px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:20px"><div style="width:100%;height:14px;background:#FF6B57;position:absolute;top:0"></div>${ico(i,90,"#13254A")}<div style="font:800 36px Sora">${n}</div></div>`).join("")}</div>`,
  anim(L,r){blurIn(r.querySelector("#e2"),L,0);pop(r.querySelector("#c2"),L,.1);wipe(r.querySelector("#sw"),L,2.3,.6);blurIn(r.querySelector("#ft"),L,3.0);blurIn(r.querySelector("#ic"),L,3.9);
   [...r.querySelectorAll(".apc")].forEach((e,i)=>pop(e,L,[6.2,7.1,8.1][i]))}},
 {a:16.5,b:20.6,html:`<div class="eyebrow" id="e3" style="top:300px">SEM SISTEMA</div>
  <div style="position:absolute;left:0;right:0;top:420px;display:flex;justify-content:center;gap:28px">
   ${[["#E8C547","Georgia,serif","#222"],["#7BC67E","Impact,sans-serif","#fff"],["#B06BD8","'Courier New',monospace","#fff"]].map(([b,f,c],i)=>`<div class="card bad" style="position:relative;width:290px;height:520px;background:${b};color:${c};display:flex;align-items:center;justify-content:center;transform:rotate(${(i-1)*5}deg)"><div style="font:700 64px ${f};text-align:center">sua<br>marca</div></div>`).join("")}</div>
  <div class="handTxt" id="h3" style="left:250px;top:1000px">3 peças, 3 marcas?</div>`,
  anim(L,r){blurIn(r.querySelector("#e3"),L,0);[...r.querySelectorAll(".bad")].forEach((e,i)=>pop(e,L,.2+i*.35));hand(r.querySelector("#h3"),L,2.8)}},
 {a:20.7,b:28,hold:true,html:`<div class="title" id="t4" style="top:320px">sua marca tem <span class="it">identidade?</span></div>
  <div class="card" id="c4" style="left:160px;top:720px;width:760px;height:440px;transform-origin:center;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:34px">
   <div style="font:800 74px Sora;letter-spacing:-.04em">Comenta</div><div class="pill" id="pl" style="transform:rotate(-4deg)">MARCA</div></div>
  <div class="handTxt" id="h4" style="left:250px;top:1200px">e receba o briefing ✓</div>`,
  anim(L,r){blurIn(r.querySelector("#t4"),L,0);const c=r.querySelector("#c4");pop(c,L,2.6);c.style.rotate="-3deg";hand(r.querySelector("#h4"),L,4.3)}},
];
