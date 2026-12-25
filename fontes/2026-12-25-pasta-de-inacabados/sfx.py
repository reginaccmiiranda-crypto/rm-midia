import numpy as np,json,wave,sys
SR=48000;rng=np.random.default_rng(3);T=float(sys.argv[1]);N=int(T*SR)
def env(n,r):return np.exp(-np.arange(n)/SR/r)*np.minimum(1,np.arange(n)/(.003*SR))
def bp(x,lo,hi):
    X=np.fft.rfft(x);f=np.fft.rfftfreq(len(x),1/SR);X[(f<lo)|(f>hi)]=0;return np.fft.irfft(X,len(x))
tt=lambda d:np.arange(int(d*SR))/SR
S={'whoosh':bp(rng.standard_normal(int(.5*SR)),300,5000)*np.sin(np.pi*tt(.5)/.5)**2*.5,
'pop':np.sin(2*np.pi*np.cumsum(380+520*tt(.12)/.12)/SR)*env(int(.12*SR),.04)*.6,
'click':bp(rng.standard_normal(int(.04*SR)),1500,7000)*env(int(.04*SR),.008)*.8,
'ding':sum(np.sin(2*np.pi*h*tt(1.2))*a for h,a in[(1318,.5),(1976,.3),(2637,.2)])*env(int(1.2*SR),.35)*.6}
x=np.zeros(N)
for t,k in json.load(open('sfx.json')):
    s=S[k];i=int(t*SR);j=min(N,i+len(s));x[i:j]+=s[:j-i]
x=x/max(1e-9,np.abs(x).max())*.9
w=wave.open('sfx.wav','wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((x*32767).astype('<i2').tobytes());w.close()
# trilha sintética simples (lo-fi) para versão local
bar=2.4;mid=lambda m:440*2**((m-69)/12);ch=[[57,60,64],[53,57,60],[48,55,64],[55,59,62]];m=np.zeros(N)
for b in range(int(T/bar)+1):
    i0=int(b*bar*SR);n=min(N-i0,int((bar+.4)*SR))
    if n<=0:break
    t=np.arange(n)/SR;e=np.minimum(1,t/.3)*np.exp(-np.maximum(0,t-bar)/.3)
    m[i0:i0+n]+=sum(np.sin(2*np.pi*mid(q)*t)+.3*np.sin(2*np.pi*mid(q)*2*t) for q in ch[b%4])/3*e*.2
    for k in range(8):
        j0=i0+int(k*.3*SR);j1=min(N,j0+int(.3*SR))
        if j0<N:t2=np.arange(j1-j0)/SR;m[j0:j1]+=np.sin(2*np.pi*mid(ch[b%4][k%3]+12)*t2)*np.exp(-t2/.1)*.08
    for k in(0,2):
        j0=i0+int(k*.6*SR);t2=np.arange(int(.25*SR))/SR;j1=min(N,j0+len(t2))
        if j0<N:m[j0:j1]+=(np.sin(2*np.pi*np.cumsum(50+90*np.exp(-t2*30))/SR)*np.exp(-t2/.08)*.4)[:j1-j0]
m=m/np.abs(m).max()*.8
w=wave.open('trilha_local.wav','wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((m*32767).astype('<i2').tobytes());w.close()
