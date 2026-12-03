// gera icons.js só com os ícones Lucide citados entre aspas em cenas.js (file:// bloqueia máscara CSS com SVG externo)
const fs=require("fs"),path=require("path");const S=__dirname;
const src=fs.readFileSync(path.join(S,"cenas.js"),"utf8");const names=new Set([...src.matchAll(/"([a-z0-9]+(?:-[a-z0-9]+)*)"/g)].map(m=>m[1]).filter(n=>fs.existsSync(path.join(S,"node_modules/lucide-static/icons",n+".svg"))));
const out={};for(const n of names){const f=path.join(S,"node_modules/lucide-static/icons",n+".svg");
 out[n]=fs.readFileSync(f,"utf8").replace(/<!--[\s\S]*?-->/,"").replace(/\s*class="[^"]*"/,"").replace(/\s*(width|height)="24"/g,"").replace(/\s+/g," ").trim()}
fs.writeFileSync(path.join(S,"icons.js"),"window.ICONS="+JSON.stringify(out));console.log("ícones:",Object.keys(out).length);
