// tempos medidos na narração (faster-whisper + silencedetect)
const CFG={dur:25.2,dw:.16,capY:1440};
const G=[
 [["Você",.06],["sabia",.16],["que",.42]],
 [["a",.64],["inteligência",.68]],[["artificial",1.16]],
 [["erra",1.8],["[[mais]]",2.12]],[["quando",2.48],["o",2.7],["seu",2.88]],[["pedido",2.94],["é",3.3]],[["[[curto]]",3.4],["[[demais?]]",3.94]],
 [["Se",4.7],["você",4.88]],[["escreve",5.08],["só:",5.52]],
 [["faz",5.98],["um",6.34],["post",6.5]],[["da",6.74],["minha",6.94],["loja,",7.1]],[["ela",8.06],["[[chuta.]]",8.16]],
 [["Use",9.14],["[[quatro]]",9.34]],[["[[partes.]]",9.62]],
 [["[[Papel:]]",10.79]],[["quem",11.72],["ela",11.86]],[["deve",12.08],["ser.",12.28]],
 [["[[Contexto:]]",13.0]],[["o",14.18],["que",14.26],["você",14.38]],[["vende",14.64]],[["e",15.52],["pra",15.6],["quem.",15.74]],
 [["[[Tarefa:]]",16.62]],[["o",17.36],["que",17.5]],[["você",17.58],["quer.",17.82]],
 [["E",18.4],["[[formato:]]",18.5]],[["tamanho",19.24]],[["e",19.8],["tom.",20.2]],
 [["Comenta",20.72]],[["[[PROMPT]]",21.4]],[["que",21.9],["eu",22.04],["te",22.4]],[["mando",22.5],["o",22.8]],[["modelo",22.88],["pronto.",23.16]]];
const FALAS=G.map(g=>({t:g[0][1],txt:g.map(x=>x[0]).join(" "),times:g.map(x=>x[1])}));
const S3=9.02,S4=10.68,S5=20.62;
const BL=[[10.79,"PAPEL","user-round","Você é redatora de redes sociais."],[13.0,"CONTEXTO","store","Vendo doces caseiros para mães que fazem festa em casa."],[16.62,"TAREFA","target","Escreva um post para vender meu kit festa."],[18.45,"FORMATO","ruler","Até 80 palavras, tom leve e um convite no final."]];
const Y=i=>240+i*268;
const MASCOTE=[[0,860,905],[4.55,860,905],[5.0,900,372],[8.95,900,372,"some"],[10.6,900,240,"some"],[10.95,900,252],[13.15,900,Y(1)+2],[16.75,900,Y(2)+2],[18.6,900,Y(3)+2],[20.55,900,Y(3)+2,"some"],[21.1,540,612,"some"],[21.6,540,612]];
const CAM=[[0,1,0,0],[4.4,1.05,0,-10],[4.6,1,0,0],[8.0,1.02,0,0],[8.2,1.05,0,0],[8.95,1.05,0,0],[9.05,1,0,0],[20.5,1.02,0,0],[20.7,1,0,0],[25.2,1.04,0,0]];
const EXTRA_SFX=[[.02,"impact",.6],[6.0,"type",.7],[8.16,"pop",.7],[8.3,"alert",.6],[9.34,"count",.5],...BL.map(b=>[b[0],"pop",.7]),...BL.map(b=>[b[0]+.35,"type",.45]),[21.4,"ding",1]];
const BEATS=[
 {a:-1,b:4.5,html:`<div class="eyebrow" style="top:250px">VOCÊ SABIA</div>
  <div class="title" id="t0" style="top:320px;font-size:118px">A IA <span class="it">erra mais</span> quando o pedido é <span class="it">curto</span></div>
  <div class="card" id="c0" style="left:110px;top:900px;width:860px;height:330px"><div class="win" style="border-bottom:2px solid #ECE5FB;color:var(--mute)"><i style="background:var(--ac)"></i><i style="background:#D9CCF8"></i><i style="background:#D9CCF8"></i><span style="margin-left:10px">seu pedido</span></div>
  <div style="padding:44px 40px;font:700 56px Inter;letter-spacing:-.03em;display:flex;align-items:center;justify-content:space-between"><span>faz um post</span><span style="background:var(--ac);width:96px;height:96px;border-radius:50%;display:grid;place-items:center">${ico("arrow-up",54,"#fff",2.6)}</span></div>
  <div style="padding:0 40px;font:600 30px Inter;color:var(--mute)">só 3 palavras</div></div>`,
  anim(L,r){const T=L-1;pop(r.querySelector("#c0"),T,-.45,.5);const k=E.out(p(T,-.2,.3));r.querySelector("#t0").style.transform=`scale(${1.12-.12*k})`}},
 {a:4.6,b:8.95,html:`<div class="card dark" style="left:80px;top:370px;width:920px;height:860px"><div class="win" style="height:84px;font-size:30px"><i style="background:var(--lime)"></i><i></i><i></i><span style="margin-left:10px">conversa com a IA</span></div></div>
  <div class="bub" id="q" style="right:130px;top:500px;width:660px;min-height:108px;background:var(--ac);color:#fff"></div>
  <div class="bub" id="a" style="left:130px;top:680px;width:740px;background:#33245A;color:#F1EBFF">Venha conferir as novidades da nossa loja! Temos tudo o que você procura.</div>
  <div id="st" style="position:absolute;left:470px;top:1010px;width:460px;transform-origin:50% 50%"><div style="background:var(--lime);color:var(--ink);font:800 60px Sora;letter-spacing:-.04em;padding:26px 10px;text-align:center;border-radius:24px;rotate:-5deg">puro chute</div></div>`,
  anim(L,r){typeIn(r.querySelector("#q"),L,1.38,"faz um post da minha loja",17);blurIn(r.querySelector("#a"),L,3.1,.3);pop(r.querySelector("#st"),L,3.55)}},
 {a:S3,b:S4-.08,html:`<div id="n4" style="position:absolute;left:0;right:0;top:290px;text-align:center;font:800 620px/1 Sora;letter-spacing:-.06em;color:var(--ac)">4</div>
  <div class="title" id="pt" style="top:880px;font-size:120px">partes</div>
  ${["user-round","store","target","ruler"].map((n,i)=>`<div class="dq" style="position:absolute;left:${150+i*205}px;top:1080px;width:165px;height:165px;border-radius:40px;background:${i%2?"var(--lime)":"#1E1335"};display:grid;place-items:center">${ico(n,84,i%2?"#1B1030":"#fff")}</div>`).join("")}`,
  inD:.2,anim(L,r){pop(r.querySelector("#n4"),L,.12,.4);blurIn(r.querySelector("#pt"),L,.4,.25);r.querySelectorAll(".dq").forEach((e,i)=>pop(e,L,.45+i*.1,.35))}},
 {a:S4,b:S5-.1,inD:.2,html:BL.map((b,i)=>`<div class="bl" style="top:${Y(i)}px"><span class="k">${ico(b[2],34,"#fff",2.6)}${b[1]}</span><div class="tx"></div></div>`).join(""),
  anim(L,r){const T=L+S4;r.querySelectorAll(".bl").forEach((e,i)=>{const b=BL[i],nx=BL[i+1]?BL[i+1][0]:99;pop(e,T,b[0],.4);typeIn(e.querySelector(".tx"),T,b[0]+.3,b[3],34,T<nx);const on=T>=b[0]&&T<nx;e.style.outline=on?"8px solid #C8F031":"0 solid transparent"})}},
 {a:S5,b:25.2,hold:true,inD:.25,html:`<div class="card" id="cc" style="left:100px;top:610px;width:880px;height:600px;text-align:center"><div style="font:800 104px Sora;letter-spacing:-.05em;margin-top:66px">Comenta</div><div id="pl" style="margin-top:34px"><span class="pill" style="font-size:112px;padding:26px 70px;rotate:-3deg">PROMPT</span></div><div style="font:600 44px Inter;color:var(--mute);margin-top:54px">e receba o modelo pronto</div></div>
  <div id="hd" class="handTxt" style="left:0;right:0;text-align:center;top:360px;font-size:84px">copia, cola e preenche ↓</div>
  <div id="ar" style="position:absolute;left:0;right:0;top:1280px;text-align:center;font:700 44px Inter;color:var(--ac)">@rmdesign.dev</div>`,
  anim(L,r){const c=r.querySelector("#cc");pop(c,L,.02,.45);c.style.rotate="-1.5deg";pop(r.querySelector("#pl"),L,.75,.45);hand(r.querySelector("#hd"),L,1.9);blurIn(r.querySelector("#ar"),L,.5)}},
];
