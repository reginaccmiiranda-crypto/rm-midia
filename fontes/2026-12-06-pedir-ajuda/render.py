import json,subprocess,sys
from playwright.sync_api import sync_playwright
W=json.load(open('w.json'));DUR=float(sys.argv[1]);N=int(DUR*30)
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':1080,'height':1920})
    pg.add_init_script(f"window.WORDS={json.dumps(W,ensure_ascii=False)};window.DUR={DUR};")
    pg.goto('file://'+__import__('os').path.abspath('index.html'));pg.wait_for_function('window.ready')
    json.dump(pg.evaluate('window.SFX'),open('sfx.json','w'))
    if len(sys.argv)>2:
        for t in sys.argv[2:]: pg.evaluate(f'__seek({t})');pg.screenshot(path=f'snap_{t}.jpg',type='jpeg',quality=70)
        sys.exit()
    ff=subprocess.Popen(['ffmpeg','-loglevel','error','-y','-f','image2pipe','-framerate','30','-c:v','mjpeg','-i','-','-c:v','libx264','-preset','veryfast','-crf','18','-pix_fmt','yuv420p','silent.mp4'],stdin=subprocess.PIPE)
    for i in range(N):
        pg.evaluate(f'__seek({i/30})');ff.stdin.write(pg.screenshot(type='jpeg',quality=90))
    ff.stdin.close();ff.wait();b.close()
