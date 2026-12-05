# Efeitos sonoros sintetizados (sem música, sem narração). Uso: python3 sfx.py sfx.json DURACAO saida.f32 [bed=0.04]
import sys, json, numpy as np
SR=48000; rng=np.random.default_rng(7)
def env(n,a=.002,r=None):
    t=np.arange(n)/SR; e=np.ones(n); na=max(1,int(a*SR)); e[:na]=np.linspace(0,1,na)
    if r: e*=np.exp(-t/r)
    return e
N=lambda d:int(d*SR)
def sine(f,d,r=.1): t=np.arange(N(d))/SR; return np.sin(2*np.pi*f*t)*env(N(d),r=r)
def noise(d): return rng.standard_normal(N(d))
def bp(x,lo,hi):
    X=np.fft.rfft(x); f=np.fft.rfftfreq(len(x),1/SR); X[(f<lo)|(f>hi)]=0; return np.fft.irfft(X,len(x))
def sweep(f0,f1,d): f=np.geomspace(f0,f1,N(d)); return np.sin(2*np.pi*np.cumsum(f)/SR)
def norm(x,p=.9): return x/(np.abs(x).max()+1e-9)*p
def whoosh(d=.45):
    n=N(d); x=noise(d); w=np.sin(np.linspace(0,np.pi,n))**2
    return norm(bp(x,300,1500)*w+bp(x,1500,5000)*w*np.linspace(.3,1,n)*.6,.6)
def ramp(d,p=2): return np.linspace(0,1,N(d))**p
S={
 "click": lambda: norm(bp(noise(.03),1500,7000)*env(N(.03),.0005,.006)+sine(1800,.03,.008)*.5,.7),
 "key":   lambda: norm(bp(noise(.025),2000,8000)*env(N(.025),.0003,.005),.45),
 "tick":  lambda: norm(sine(2400,.05,.012)+sine(3600,.05,.008)*.4,.5),
 "blip":  lambda: norm(sine(1320,.09,.03)+sine(1980,.09,.02)*.5,.5),
 "pop":   lambda: norm(sweep(380,900,.09)*env(N(.09),.002,.03),.6),
 "ding":  lambda: norm(sine(1318,.8,.28)+sine(1976,.8,.16)*.5+sine(2637,.8,.08)*.3,.55),
 "notify":lambda: norm(np.concatenate([sine(988,.12,.06),sine(1480,.5,.18)]),.55),
 "kick":  lambda: norm(sweep(120,45,.25)*env(N(.25),.001,.09)+bp(noise(.25),2000,6000)*env(N(.25),.0005,.004)*.25,.8),
 "impact":lambda: norm(sweep(140,38,.7)*env(N(.7),.002,.22)+bp(noise(.7),60,1200)*env(N(.7),.001,.05)*.8,.95),
 "boom":  lambda: norm(sweep(90,32,1.6)*env(N(1.6),.01,.6)+bp(noise(1.6),40,300)*env(N(1.6),.01,.3)*.5,.9),
 "whoosh":lambda: whoosh(.5),
 "swish": lambda: whoosh(.3)*.8,
 "riser": lambda: norm(bp(noise(.6),800,6000)*ramp(.6)+sweep(200,900,.6)*ramp(.6)*.3,.5),
 "swell": lambda: norm((sine(220,1.4,9)+sine(330,1.4,9)*.6+sine(440,1.4,9)*.3)*ramp(1.4,1.5)*np.linspace(1,.2,N(1.4))**.3,.45),
 "shine": lambda: norm(sum(sine(f,1.0,.35)*.4**k for k,f in enumerate([2093,2637,3136,4186]))*env(N(1.0),.05,.35),.35),
 "glitch":lambda: norm(np.sign(np.sin(2*np.pi*np.repeat(rng.uniform(80,900,12),N(.02))*np.arange(N(.02)*12)/SR))*.5+bp(noise(.24),1000,8000)*.4,.45),
 "zap":   lambda: norm(sweep(2400,180,.28)*env(N(.28),.001,.1)+bp(noise(.28),3000,9000)*env(N(.28),.001,.03)*.4,.5),
 "slash": lambda: norm(bp(noise(.22),2500,10000)*np.sin(np.linspace(0,np.pi,N(.22)))**2+sweep(3000,700,.22)*.2,.6),
}
src,END,out=sys.argv[1],float(sys.argv[2]),sys.argv[3]; bedg=float(sys.argv[4]) if len(sys.argv)>4 else .04
mix=np.zeros(int((END+1)*SR))
for e in json.load(open(src)):
    x=S[e["type"]]()*e["gain"]; i=int(e["t"]*SR)
    if i<0: x=x[-i:]; i=0
    x=x[:len(mix)-i]; mix[i:i+len(x)]+=x
t=np.arange(len(mix))/SR   # zumbido grave de fundo (não é música), some no fim
bed=(np.sin(2*np.pi*55*t)+.5*np.sin(2*np.pi*82.4*t))*np.clip(t/1.2,0,1)*np.clip((END-.3-t)/1.0,0,1)*bedg
mix=mix*.5+bed
np.clip(mix,-1,1).astype(np.float32).tofile(out); print("sfx ok")
