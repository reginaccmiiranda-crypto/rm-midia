import numpy as np,sys
SR=48000;D=float(sys.argv[1]);t=np.arange(int(D*SR))/SR;out=np.zeros_like(t)
ch=[[220,261.6,329.6],[174.6,220,261.6],[261.6,329.6,392],[196,246.9,293.7]];L=1.8
for k in range(int(D/L)+1):
  s=int(k*L*SR);n=min(int(L*SR),len(t)-s)
  if n<=0:break
  tt=np.arange(n)/SR;e=np.minimum(1,tt/.3)*np.minimum(1,(L-tt)/.3)
  for f in ch[k%4]:out[s:s+n]+=(np.sin(2*np.pi*f*tt)+.3*np.sin(2*np.pi*2*f*tt))*e*.12
  b=ch[k%4][0]/2
  for j in range(4):
    s2=s+int(j*.45*SR);m=min(int(.4*SR),len(t)-s2)
    if m>0:tb=np.arange(m)/SR;out[s2:s2+m]+=np.sin(2*np.pi*b*tb)*np.exp(-tb/.15)*.35
rng=np.random.default_rng(1)
for j in np.arange(.225,D,.45):
  s=int(j*SR);m=min(int(.05*SR),len(t)-s)
  if m>0:out[s:s+m]+=rng.standard_normal(m)*np.exp(-np.arange(m)/SR/.01)*.06
out*=np.clip(t/.5,0,1)*np.clip((D-t)/1,0,1)
(out/np.abs(out).max()*.8).astype(np.float32).tofile(sys.argv[2])
