# Uso: python3 render.py pagina.html saida.mp4   (vídeo + efeitos + mix, 30 fps)
import asyncio, os, sys, json, subprocess
from playwright.async_api import async_playwright
page,out=sys.argv[1],sys.argv[2]; FPS=30; base=os.path.splitext(out)[0]
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=["--allow-file-access-from-files"])
        pg=await b.new_page(viewport={"width":1080,"height":1920})
        await pg.goto("file://"+os.path.abspath(page)); await pg.wait_for_function("window.ready===true",timeout=90000)
        total=await pg.evaluate("TOTAL"); json.dump(await pg.evaluate("SFX"),open(base+".sfx.json","w"))
        ff=subprocess.Popen(["ffmpeg","-y","-loglevel","error","-f","image2pipe","-framerate",str(FPS),"-c:v","mjpeg","-i","-",
            "-c:v","libx264","-preset","veryfast","-crf","16","-pix_fmt","yuv420p",base+".v.mp4"],stdin=subprocess.PIPE)
        for i in range(int(round(total*FPS))):
            await pg.evaluate(f"seek({i/FPS})"); ff.stdin.write(await pg.screenshot(type="jpeg",quality=92))
        ff.stdin.close(); ff.wait(); await b.close(); return total
total=asyncio.run(main())
subprocess.run(["python3","sfx.py",base+".sfx.json",str(total),base+".f32"],check=True)
subprocess.run(f"ffmpeg -y -loglevel error -f f32le -ar 48000 -ac 1 -i {base}.f32 -af alimiter=limit=0.9 -c:a aac -b:a 192k {base}.m4a && ffmpeg -y -loglevel error -i {base}.v.mp4 -i {base}.m4a -map 0:v -map 1:a -c copy -shortest -movflags +faststart {out}",shell=True,check=True)
print("ok",out)
