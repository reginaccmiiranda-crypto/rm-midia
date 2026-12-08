# Som desenhado (guia de motion): poucos efeitos, no tom de Dó, com reverberação e estéreo.
import sys, json, numpy as np
SR=48000; rng=np.random.default_rng(3); N=lambda d:int(d*SR)
def env(n,a=.003,r=.2): t=np.arange(n)/SR; e=np.exp(-t/r); na=max(1,int(a*SR)); e[:na]*=np.linspace(0,1,na); return e
def tone(f,d,r,a=.003,h=(1,.3,.1)): t=np.arange(N(d))/SR; return sum(g*np.sin(2*np.pi*f*(k+1)*t) for k,g in enumerate(h))*env(N(d),a,r)
def bp(x,lo,hi): X=np.fft.rfft(x); f=np.fft.rfftfreq(len(x),1/SR); X[(f<lo)|(f>hi)]=0; return np.fft.irfft(X,len(x))
def norm(x,p): return x/(np.abs(x).max()+1e-9)*p
C3,E4,G4,C4,C5,E5,G5,C2=130.8,329.6,392.0,261.6,523.3,659.3,784.0,65.4
def air(): d=.9; n=N(d); w=np.sin(np.linspace(0,np.pi,n))**3; return norm(bp(rng.standard_normal(n),400,3500)*w,.35)
S={
 "air": air,
 "tick": lambda: norm(tone(G5*2,.12,.025,.001,(1,.2))+bp(rng.standard_normal(N(.12)),2000,6000)*env(N(.12),.0005,.006)*.3,.3),
 "pop":  lambda: norm(tone(C5,.25,.07,.002,(1,.4)),.4),
 "pluckLow": lambda: norm(tone(C3,1.2,.35,.002,(1,.5,.25,.12))+tone(C2,1.2,.4,.005,(1,)),.55),
 "chime": lambda: norm(sum(np.pad(tone(f,1.6,.5,.002,(1,.15)),(N(i*.07),0))[:N(1.8)] if True else 0 for i,f in enumerate([C5,E5,G5])) if False else
          (lambda a,b,c: a+b+c)(*[np.pad(tone(f,1.6,.5,.002,(1,.15)),(N(i*.07),N(.2)-N(i*.07))) for i,f in enumerate([C5,E5,G5])]),.5),
 "logo": lambda: norm(sum(tone(f,2.5,.9,.004,(1,.25,.08)) for f in [C3,G4/2*1,C4,E4,G4])+tone(C2,2.5,1.0,.01,(1,))*1.5,.8),
}
def reverb(x,decay=1.4,mix=.28):
    n=N(decay); t=np.arange(n)/SR
    irL=rng.standard_normal(n)*np.exp(-t*6.9/decay); irR=rng.standard_normal(n)*np.exp(-t*6.9/decay)
    irL=bp(irL,150,7000); irR=bp(irR,150,7000)
    L=np.fft.irfft(np.fft.rfft(x,len(x)+n)*np.fft.rfft(irL,len(x)+n))[:len(x)]
    R=np.fft.irfft(np.fft.rfft(x,len(x)+n)*np.fft.rfft(irR,len(x)+n))[:len(x)]
    L=norm(L,np.abs(x).max()); R=norm(R,np.abs(x).max())
    return np.stack([x*(1-mix)+L*mix, x*(1-mix)+R*mix])
src,END,out=sys.argv[1],float(sys.argv[2]),sys.argv[3]
dry=np.zeros(N(END+2)); pan=np.zeros((2,N(END+2)))
for e in json.load(open(src)):
    x=S[e["type"]]()*e["gain"]; i=int(e["t"]*SR); x=x[:len(dry)-i]; dry[i:i+len(x)]+=x
y=reverb(dry)[:, :N(END)]
y=np.clip(y,-1,1).T.astype(np.float32); y.tofile(out); print("sfx2 ok")
