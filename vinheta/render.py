# Gera ../public/videos/vinheta.mp4 a partir de vinheta.html
import subprocess, pathlib
from playwright.sync_api import sync_playwright
d=pathlib.Path(__file__).parent; out=d.parent/'public/videos'; out.mkdir(parents=True,exist_ok=True)
ff=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','image2pipe','-framerate','30','-c:v','mjpeg','-i','-','-c:v','libx264','-crf','24','-preset','slow','-pix_fmt','yuv420p','-movflags','+faststart',str(out/'vinheta.mp4')],stdin=subprocess.PIPE)
with sync_playwright() as p:
    b=p.chromium.launch(args=['--allow-file-access-from-files']); g=b.new_page(viewport={'width':1280,'height':720})
    g.goto((d/'vinheta.html').resolve().as_uri()); g.evaluate("document.fonts.load('900 40px Any')"); g.wait_for_timeout(300)
    for i in range(270):
        g.evaluate(f'frame({i})'); ff.stdin.write(g.screenshot(type='jpeg',quality=95))
        if i==68: g.screenshot(path=str(out/'vinheta.jpg'),type='jpeg',quality=80)
    b.close()
ff.stdin.close(); ff.wait()
