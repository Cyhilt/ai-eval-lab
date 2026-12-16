"""Generate a small, labelled video test set. Requires Pillow, NumPy and ffmpeg."""
import math, subprocess
from pathlib import Path
from functools import lru_cache
from PIL import Image, ImageDraw, ImageFilter, ImageEnhance
import numpy as np
W,H,FPS=640,360,20
root=Path(__file__).resolve().parent
clips=root/'clips'
clips.mkdir(exist_ok=True)
def draw_star(d,x,y,r):
    d.polygon([(x+math.sin(i*math.pi/5)*r*(.43 if i%2 else 1), y-math.cos(i*math.pi/5)*r*(.43 if i%2 else 1)) for i in range(10)], fill='#ffffff')
@lru_cache(maxsize=12)
def stage(green,apple,missing):
    Y,X=np.mgrid[0:H,0:W]
    rgb=np.array([177,216,189] if green else [212,221,228])
    light=1.085-.13*((X-175)/550)**2-.09*((Y-140)/320)**2
    light-=.09*np.exp(-((Y-239)/32)**2)
    light-=.28*np.exp(-((X-342)/124)**2-((Y-278)/15)**2)
    if apple:light-=.23*np.exp(-((X-apple)/54)**2-((Y-278)/10)**2)
    im=Image.fromarray(np.clip(light[:,:,None]*rgb,0,255).astype('uint8'))
    d=ImageDraw.Draw(im)
    if apple:
        d.line([apple,205,apple+6,183],fill='#70412d',width=5)
        d.ellipse((apple+5,181,apple+29,192),fill='#539350')
        for j in range(40):
            d.ellipse((apple-43+j*.7,195+j*.55,apple+43-j*1.2,280-j*1.4),fill=(147+j*2,28+j,39+j))
        d.ellipse((apple-25,211,apple-17,220),fill='#feaa82')
    for n,c in [(24,'#b65622'),(20,'#e07528'),(15,'#fa9533'),(9,'#ffa74e'),(4,'#ffbc64')]:
        d.rounded_rectangle((350-n/2,133-n/2,451+n/2,242+n/2),radius=42+n//2,outline=c,width=n)
    mask=Image.new('L',(W,H));m=ImageDraw.Draw(mask)
    m.rounded_rectangle((226,95,396,279),radius=23,fill=255);m.rectangle((226,95,396,185),fill=255)
    u=(X-311)/85
    f=.99-.34*u*u-.15*u+.24*np.exp(-((u+.66)/.11)**2)+.13*np.exp(-((u-.85)/.07)**2)-.12*np.exp(-((Y-276)/9)**2)
    im.paste(Image.fromarray(np.clip(f[:,:,None]*np.array([37,144,204]),0,255).astype('uint8')),(0,0),mask)
    d.ellipse((226,77,396,114),fill='#9bd9f6')
    d.ellipse((231,81,391,110),fill='#155685')
    d.arc((234,82,389,110),start=195,end=340,fill='#337aa6',width=3)
    if not missing:draw_star(d,311,190,39)
    return im
def frame(g,n,t):
    missing=n==2 and ((g!='E' and 2<=t<3) or (g=='E' and t>=2.5))
    im=stage(g=='B' and n!=3, (520 if n==3 else 131) if g=='D' else 0,missing)
    if g=='C' and n!=3:
        z=1+.24*(1-math.cos(t*math.pi/5))/2
        im=im.resize((W,H),Image.Resampling.BICUBIC,box=(320-320/z,180-180/z,320+320/z,180+180/z))
    if g=='A' and n==3:
        dx=int(33*math.sin(t*2*math.pi/5))
        im=im.transform((W,H),Image.Transform.AFFINE,(1,0,-dx,0,1,0),fillcolor='#cdd8e1')
    if g=='F' and n!=3:im=ImageEnhance.Brightness(im).enhance(1-.32*t/5)
    if g=='E':
        im=im.copy()
        d=ImageDraw.Draw(im)
        pos=min(max((t-1.5)*2,0),1)
        if n!=3:pos-=min(max((t-3)*2,0),1)
        top=round(366-245*(1-math.cos(pos*math.pi))/2)
        d.rounded_rectangle((232,top,393,top+265),radius=4,fill='#f2c275',outline='#d29d5b',width=2)
        d.line([236,top+3,390,top+3],fill='#ffe6ac',width=2)
    return im
if __name__=='__main__':
    frame('A',1,0).save(root/'reference.png')
    for g in 'ABCDEF':
        for n in range(1,4):
            dest=clips/f'{g}{n:02d}.mp4'
            with subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','rawvideo','-pix_fmt','rgb24','-s','640x360','-r',str(FPS),'-i','-','-an','-c:v','libx264','-threads','3','-preset','fast','-pix_fmt','yuv420p','-crf','16','-movflags','+faststart',str(dest)],stdin=subprocess.PIPE) as p:
                for k in range(5*FPS):p.stdin.write(frame(g,n,k/FPS).tobytes())
                p.stdin.close()
            if p.returncode:raise RuntimeError(dest)
