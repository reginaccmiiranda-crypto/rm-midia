import numpy as np,json,wave,sys
SR=48000;rng=np.random.default_rng(7)
ev=json.load(open('sfx.json'));T=float(sys.argv[1])
N=int(T*SR);t_=lambda d:np.arange(int(d*SR))/SR
def env(n,a=.005,r=None):
    x=np.ones(n);ia=max(1,int(a*SR));x[:ia]=np.linspace(0,1,ia)
    if r: x*=np.exp(-np.arange(n)/SR/r)
    return x
def noise(d): return rng.standard_normal(int(d*SR))
def bp(x,lo,hi):
    X=np.fft.rfft(x);f=np.fft.rfftfreq(len(x),1/SR);X[(f<lo)|(f>hi)]=0;return np.fft.irfft(X,len(x))
S={}
t=t_(.03);S['click']=bp(noise(.03),1500,7000)*env(len(t),.001,.006)*.6
t=t_(.06);S['tick']=np.sin(2*np.pi*2400*t)*env(len(t),.001,.012)*.4
t=t_(.12);f=380+520*t/.12;S['pop']=np.sin(2*np.pi*np.cumsum(f)/SR)*env(len(t),.002,.04)*.6
t=t_(1.2);S['ding']=sum(np.sin(2*np.pi*h*t)*a for h,a in [(1318,.5),(1976,.3),(2637,.2)])*env(len(t),.002,.35)*.5
t=t_(.35);S['alert']=np.sin(2*np.pi*np.where(t<.17,880,660)*t)*env(len(t),.003,.12)*.35
t=t_(.4);S['strike']=bp(noise(.4),2500,9000)*np.sin(np.pi*t/.4)**2*.35
t=t_(1.0);f=140*np.exp(-t*3)+38;S['impact']=(np.sin(2*np.pi*np.cumsum(f)/SR)*env(len(t),.002,.35)+bp(noise(1.0),40,400)*env(len(t),.001,.12)*.5)*.8
t=t_(1.4);S['riser']=bp(noise(1.4),600,8000)*(t/1.4)**2.5*.35
t=t_(.55);S['whoosh']=bp(noise(.55),300,5000)*np.sin(np.pi*t/.55)**2*.45
S['swish']=bp(noise(.35),800,7000)*np.sin(np.pi*t_(.35)/.35)**2*.35
c=np.zeros(int(.9*SR))
for i in range(18):
    k=int(i*.05*SR);tt=t_(.04);c[k:k+len(tt)]+=np.sin(2*np.pi*(1800+i*60)*tt)*env(len(tt),.001,.01)*.25
S['count']=c
ty=np.zeros(int(1.0*SR))
for k in np.sort(rng.uniform(0,.95,14)):
    i=int(k*SR);ty[i:i+int(.02*SR)]+=bp(noise(.02),2000,8000)*env(int(.02*SR),.001,.004)*.5
S['type']=ty
sfx=np.zeros(N)
for e in ev:
    s=S[e['type']];i=int(e['t']*SR);j=min(N,i+len(s));sfx[i:j]+=s[:j-i]*e['gain']
bpm=100;beat=60/bpm;bar=beat*4
chords=[[57,60,64],[53,57,60],[48,55,64],[55,59,62]]
mid=lambda m:440*2**((m-69)/12)
mus=np.zeros(N)
nb=int(T/bar)+1
for b in range(nb):
    ch=chords[b%4];i0=int(b*bar*SR);i1=min(N,int((b+1)*bar*SR)+int(.4*SR));n=i1-i0
    if n<=0: continue
    t=np.arange(n)/SR;e=np.minimum(1,t/.4)*np.exp(-np.maximum(0,t-bar)/.3)
    pad=sum(np.sin(2*np.pi*mid(m)*t)+.35*np.sin(2*np.pi*mid(m)*2.003*t)+.2*np.sin(2*np.pi*mid(m)*.5*t) for m in ch)/len(ch)
    mus[i0:i1]+=pad*e*.16
    for k in range(8):
        m=ch[k%3]+12+(12 if k in(3,7) else 0);j0=i0+int(k*beat/2*SR);dur=int(.35*SR);j1=min(N,j0+dur)
        if j0>=N: break
        t2=np.arange(j1-j0)/SR;mus[j0:j1]+=np.sin(2*np.pi*mid(m)*t2)*np.exp(-t2/.12)*.07
    if b>=1:
        for k in (0,2):
            j0=i0+int(k*beat*SR);t2=np.arange(int(.3*SR))/SR;j1=min(N,j0+len(t2))
            if j0<N: mus[j0:j1]+=(np.sin(2*np.pi*np.cumsum(50+90*np.exp(-t2*30))/SR)*np.exp(-t2/.09)*.35)[:j1-j0]
    if b>=2:
        for k in range(4):
            j0=i0+int((k+.5)*beat*SR);h=bp(noise(.05),6000,14000)*env(int(.05*SR),.001,.015)*.12;j1=min(N,j0+len(h))
            if j0<N: mus[j0:j1]+=h[:j1-j0]
fade=np.ones(N);fi=int(1.5*SR);fade[:fi]=np.linspace(0,1,fi);fo=int(3*SR);fade[-fo:]=np.linspace(1,0,fo)
mix=mus*fade*.8+sfx*.5
mix/=max(1,np.abs(mix).max()/0.92)
st=np.stack([mix,mix],1)
w=wave.open('mix.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((st*32767).astype('<i2').tobytes());w.close()
print('ok',T,len(ev))
