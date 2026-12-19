const {chromium}=require("playwright");const {spawn}=require("child_process");const fs=require("fs");const S=__dirname;
(async()=>{const b=await chromium.launch();const pg=await b.newPage({viewport:{width:1080,height:1920}});
await pg.goto(`file://${S}/index.html?render=1`);await pg.waitForFunction(()=>window.ready);
const total=await pg.evaluate(()=>window.TOTAL);fs.writeFileSync(`${S}/sfx.json`,JSON.stringify(await pg.evaluate(()=>window.SFX)));
const N=Math.ceil(total*30);const ff=spawn("ffmpeg",["-y","-f","image2pipe","-framerate","30","-c:v","mjpeg","-i","-","-c:v","libx264","-preset","veryfast","-crf","19","-pix_fmt","yuv420p",`${S}/video_tmp.mp4`],{stdio:["pipe","ignore","inherit"]});
for(let i=0;i<N;i++){await pg.evaluate(t=>window.__seek(t),i/30);const buf=await pg.screenshot({type:"jpeg",quality:92});if(!ff.stdin.write(buf))await new Promise(r=>ff.stdin.once("drain",r));if(i%300===0)console.log(i,"/",N)}
ff.stdin.end();await new Promise(r=>ff.on("close",r));fs.renameSync(`${S}/video_tmp.mp4`,`${S}/video.mp4`);console.log("done",total);await b.close()})();
