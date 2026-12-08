import numpy as np,sys
SR=48000;D=float(sys.argv[1]);n=int(D*SR);x=np.zeros((2,n));bt=.475;ph=.2
ch=[[130.8,196,261.6,329.6],[98,146.8,196,246.9],[110,164.8,220,261.6],[87.3,130.8,174.6,220]]
for k in range(40):
    s=int((ph+k*4*bt-4*bt)*SR)
    for f in ch[k%4]:
        m=int(4*bt*SR); tt=np.arange(m)/SR; w=.09*np.sin(2*np.pi*f*tt)*np.minimum(1,tt*6)*np.exp(-tt*.5)
        a,b=max(0,s),min(n,s+m)
        if b>a:
            for c,d in enumerate([0,7]): 
                w2=np.roll(w,d*48); x[c,a:b]+=w2[a-s:b-s]
for j,b in enumerate(np.arange(ph,D,bt)):
    i=int(b*SR);m=min(n-i,int(.2*SR));tt=np.arange(m)/SR
    if j%2==0: x[:,i:i+m]+=.4*np.sin(2*np.pi*(45+70*np.exp(-tt*30))*tt)*np.exp(-tt*14)
    k=int((b+bt/2)*SR)
    if k+2400<n: x[:,k:k+2400]+=.05*np.random.default_rng(j).standard_normal(2400)*np.exp(-np.arange(2400)/300)
(x/np.abs(x).max()*.8).T.astype(np.float32).tofile('music2.f32')
