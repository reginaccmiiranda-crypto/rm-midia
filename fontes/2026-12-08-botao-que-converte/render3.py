import asyncio, os, sys, json, subprocess
from playwright.async_api import async_playwright
FPS=30
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=["--allow-file-access-from-files"])
        pg=await b.new_page(viewport={"width":1080,"height":1920})
        await pg.goto("file://"+os.path.abspath("v3.html")); await pg.wait_for_function("window.ready===true",timeout=90000)
        total=await pg.evaluate("TOTAL"); json.dump(await pg.evaluate("SFX"),open("sfx.json","w"))
        ff=subprocess.Popen(["ffmpeg","-y","-loglevel","error","-f","image2pipe","-framerate",str(FPS),"-c:v","mjpeg","-i","-","-c:v","libx264","-preset","veryfast","-crf","16","-pix_fmt","yuv420p","v3.mp4"],stdin=subprocess.PIPE)
        for i in range(int(round(total*FPS))):
            await pg.evaluate(f"seek({i/FPS})"); ff.stdin.write(await pg.screenshot(type="jpeg",quality=92))
        ff.stdin.close(); ff.wait(); await b.close()
    subprocess.run(["python3","sfx2.py","sfx.json",str(total),"sfx3.f32"],check=True)
asyncio.run(main())
